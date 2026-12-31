export interface CreateEggCardProps {
    onClick?: () => void;
}

export default function CreateEggCard({onClick}:CreateEggCardProps){
    return(
        <button onClick={onClick} className="w-full border border-dashed border-(--accent-color) bg-(--surface-color) px-6 py-3 font-poppins font-medium text-(--accent-color) cursor-pointer">
            <div className="flex h-full w-full items-center justify-center gap-3">
                <span className="text-xl">Create new</span>
                <span className="text-2xl">+</span>
            </div>
        </button>
    )
}