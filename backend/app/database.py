import os

from sqlalchemy import create_engine, inspect, text
from sqlalchemy.orm import DeclarativeBase , sessionmaker

SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL") or os.getenv("MYSQL_URL")
if not SQLALCHEMY_DATABASE_URL:
    if os.getenv("RAILWAY_ENVIRONMENT"):
        raise RuntimeError("Set DATABASE_URL or MYSQL_URL in the Railway environment.")
    SQLALCHEMY_DATABASE_URL = "sqlite:///./egg.db"
elif SQLALCHEMY_DATABASE_URL.startswith("mysql://"):
    SQLALCHEMY_DATABASE_URL = SQLALCHEMY_DATABASE_URL.replace(
        "mysql://", "mysql+pymysql://", 1
    )

engine_options = {
    "pool_recycle": 3600,
    "pool_pre_ping": True,
}
if SQLALCHEMY_DATABASE_URL.startswith("sqlite"):
    engine_options["connect_args"] = {"check_same_thread": False}

engine = create_engine(SQLALCHEMY_DATABASE_URL, **engine_options)

SessionLocal =sessionmaker(autocommit= False, autoflush=False, bind=engine) #produces sessions


class Base(DeclarativeBase):
    pass

def migrate_database():
    """Adds missing columns to existing tables without wiping data."""
    inspector = inspect(engine)
    if "memories" in inspector.get_table_names():
        existing_columns = {col["name"] for col in inspector.get_columns("memories")}
        if "title" not in existing_columns:
            with engine.begin() as connection:
                connection.execute(
                    text("ALTER TABLE memories ADD COLUMN title VARCHAR(200) NOT NULL DEFAULT ''")
                )

def get_db():
    db = SessionLocal()
    try:
        yield db #save queries 
    finally:
        db.close()
 
