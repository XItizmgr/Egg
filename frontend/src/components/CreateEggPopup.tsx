export interface CreateEggPopupProps {
  title: string;
  description: string;
  unlockDate: string;
  modalvisible: boolean;
  error: string;
  isLoading: boolean;
  memory: string;
  setmodalvisible: (visible: boolean) => void;
  settitle: (title: string) => void;
  setdescription: (desc: string) => void;
  setunlockdate?: (date: string) => void;
  onSubmit?: () => void;
  seterror: (error: string) => void;
  setmemory: (memory: string) => void;
}
export default function CreateEggPopup({
  title,
  description,
  unlockDate,
  memory,
  error,
  isLoading,
  setmemory,
  settitle,
  setdescription,
  setmodalvisible,
  onSubmit,
  setunlockdate,
}: CreateEggPopupProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 font-poppins">
      <div className="w-full max-w-md border border-(--border-color) bg-white p-6 flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-(--dark-brown)">Create New Egg</h2>
        {error && <div className="w-full border border-neutral-300 bg-neutral-50 p-3 text-[15px]">{error}</div>}
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => settitle(e.target.value)}
          className="w-full border border-neutral-300 bg-white px-3 py-2 text-base text-black outline-none focus:border-(--accent-color)"
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setdescription(e.target.value)}
          className="w-full border border-neutral-300 bg-white px-3 py-2 text-base text-black outline-none focus:border-(--accent-color)"
        />
        <input
          type="date"
          value={unlockDate}
          onChange={(e) => setunlockdate?.(e.target.value)}
          className="w-full border border-neutral-300 bg-white px-3 py-2 text-base text-black outline-none focus:border-(--accent-color)"
        />
        <input
          type="text"
          placeholder="Memory"
          value={memory}
          onChange={(e) => setmemory(e.target.value)}
          className="w-full border border-neutral-300 bg-white px-3 py-2 text-base text-black outline-none focus:border-(--accent-color)"
        />
        <div className="flex justify-center items-center gap-3 w-full text-(--bg-color)">
          <button
            disabled={isLoading}
            type="button"
            onClick={onSubmit}
            className="w-full cursor-pointer bg-(--accent-color) py-3 text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? "Loading..." : <span>Create</span>}
          </button>

          <button
            type="button"
            onClick={() => {
              setmodalvisible(false);
              settitle("");
              setdescription("");
              setmemory("");
              setunlockdate?.("");
            }}
            className="w-full cursor-pointer border border-(--accent-color) py-3 text-(--accent-color)"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
