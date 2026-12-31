export interface EggCardProps {
  title: string;
  description: string;
  unlockDate: string;
  isLocked?: boolean;
  onClick?: () => void;
}

export default function Eggcard({title, description, isLocked, onClick, unlockDate}: EggCardProps){
    return(
        <button
            type="button"
            aria-label={`${title}, ${description}, ${unlockDate}${isLocked ? ", locked" : ""}`}
            className="w-full border border-(--border-color) border-l-2 border-l-(--accent-color) bg-white p-4 text-left font-poppins cursor-pointer"
            onClick={onClick}
        >
            <div className="flex flex-col">
                <span className="text-xl font-medium text-(--dark-brown)">{title}</span>
                <span className="truncate text-sm text-(--light-brown)">{description}</span>
            </div>
            <div className="flex justify-between w-full content-center items-center">
                <span className="mt-3 text-sm text-(--light-brown)">{unlockDate}</span>
            </div>
        </button>
    )
}