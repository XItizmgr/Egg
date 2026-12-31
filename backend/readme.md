# MEMORY EGG - backend API
RESTful api backend for **memory egg**, a digital time capsule where users seal memories or messages into virtual eggs that cannot be opened until a designated unlock date

## live at
The API is hosted separately from the frontend. Configure `DATABASE_URL` (or Railway's `MYSQL_URL`) in the backend host and `VITE_API_URL` in the frontend deployment with the backend's current public URL.

For local development, the backend uses `sqlite:///./egg.db` if no database URL is set. Railway deployments must set a database URL; the service will fail at startup if one is missing rather than silently using an ephemeral local database.

**Interactive Swagger Docs:** [https://egg-drab.vercel.app/docs](https://egg-drab.vercel.app/docs)
## TECH STACK
fastAPI
SQLALchemy 2.0 & SQLite/MySQL
Pydantic v2
OAuth pass bearer, JWT, Passlib
server- Uvicorn 
Hosted on railway

## contribution

I made and deployed the full backend of this project .
list of things I did-
- complete REST API : made all the endpoints for registration , egg creation , profile setting
-created time lock system.
- Database - used sqlalchemy to connect users to their eggs.
-deployment - deployed the backend live to cloud hosting , Railway

Made with 💓 by Naitik .
