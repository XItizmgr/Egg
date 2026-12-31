import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiFetch } from "../services/api";
export interface MemoryResponse {
  id: number;
  egg_id: number;
  title: string;
  content: string;
}
export interface EggResponse {
  id: number;
  title: string;
  user_id: number;
  open_date: string;
  is_sealed: boolean;
}
interface UserResponse {
  id: number;
  name: string | null;
  username: string;
  email: string;
}
export function EggDetails() {
  const { id } = useParams<{ id: string }>();

  const [egg, setEgg] = useState<EggResponse | null>(null);
  const [memory, setMemory] = useState<MemoryResponse | null>(null);

  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
      const token = localStorage.getItem("access_token");
      if (!token) {
        window.location.href = "/login";
        return;
      }
    }, []);

  useEffect(() => {
    async function fetchEggMetadata() {
      if (!id) {
        setError("Egg not found.");
        setPageLoading(false);
        return;
      }

      try {
        setPageLoading(true);
        setError("");

        const user: UserResponse = await apiFetch("/api/users/me");
        const allEggs: EggResponse[] = await apiFetch(`/api/eggs/user/${user.id}`);
        const currentEgg = allEggs.find((eggItem) => eggItem.id === Number(id));

        if (!currentEgg) {
          setError("Egg not found.");
          setEgg(null);
          return;
        }

        setEgg(currentEgg);
      } catch (e) {
        console.error("Failed to fetch egg metadata:", e);

        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError("Failed to load this egg.");
        }
      } finally {
        setPageLoading(false);
      }
    }

    fetchEggMetadata();
  }, [id]);
  useEffect(() => {
    if (!egg) return;
    const targetDate = new Date(egg.open_date).getTime();
    function updateTimer() {
      const now = Date.now();
      const difference = targetDate - now;

      if (difference <= 0) {
        setIsUnlocked(true);
        setTimeLeft(null);
        return;
      }
      setIsUnlocked(false);

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      });
    }
    updateTimer();

    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [egg]);

  useEffect(() => {
    async function fetchMemory() {
      if (!isUnlocked || !id) {
        return;
      }

      try {
        setError("");

        const data: MemoryResponse[] = await apiFetch(`/api/eggs/${id}/memories`);

        if (data.length > 0) {
          setMemory(data[0]);
        } else {
          setMemory(null);
        }
      } catch (e) {
        console.error("Failed to fetch memory:", e);

        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError("Egg is locked or unavailable.");
        }
      }
    }

    fetchMemory();
  }, [id, isUnlocked]);

  if (pageLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center font-poppins">
        <p className="text-base text-(--dark-brown)">Loading Time Capsule...</p>
      </main>
    );
  }

  if (!egg) {
    return (
      <main className="min-h-screen font-poppins flex justify-center items-center px-6">
        <div className="text-center">
          <h1 className="text-[30px] font-bold text-(--dark-brown)">Egg not found</h1>

          {error && <p className="mt-3 text-(--light-brown)">{error}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen font-poppins px-6 py-12 max-w-3xl mx-auto flex flex-col items-center">
      <div className="w-full text-center mb-8">
        <h1 className="mb-2 text-2xl font-bold text-(--dark-brown) md:text-3xl">{egg.title}</h1>
      </div>

      {!isUnlocked ? (
        <div className="flex w-full flex-col items-center justify-center border border-(--border-color) bg-white p-6">
          <h2 className="mb-2 text-center text-lg font-medium text-(--dark-brown)">This Egg is locked!</h2>

          <p className="mb-6 text-center text-(--light-brown)">This memory will automatically unlock when the timer expires.</p>

          {timeLeft && (
            <div className="flex gap-4 sm:gap-6 justify-center w-full">
              <CountdownBox value={timeLeft.days} label="Days" />
              <span className="text-[28px] font-bold text-(--dark-brown) self-start mt-2">:</span>
              <CountdownBox value={timeLeft.hours} label="Hours" />
              <span className="text-[28px] font-bold text-(--dark-brown) self-start mt-2">:</span>
              <CountdownBox value={timeLeft.minutes} label="Minutes" />
              <span className="text-[28px] font-bold text-(--dark-brown) self-start mt-2">:</span>
              <CountdownBox value={timeLeft.seconds} label="Seconds" />
            </div>
          )}
        </div>
      ) : (
        <div className="w-full flex flex-col items-center">
          {error && <div className="mb-6 w-full border border-neutral-300 bg-neutral-50 p-4 text-center">{error}</div>}
          {memory ? (
            <div className="w-full border border-(--border-color) bg-white p-6">
              <h2 className="mb-4 border-b border-(--border-color) pb-3 text-xl font-semibold text-(--dark-brown)">{memory.title}</h2>

              <p className="whitespace-pre-wrap leading-relaxed text-(--light-brown)">{memory.content}</p>
            </div>
          ) : (
            !error && <p className="text-(--light-brown)">No memory content found in this egg.</p>
          )}
        </div>
      )}
    </main>
  );
}
function CountdownBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-12 w-12 items-center justify-center border border-(--border-color) bg-white sm:h-14 sm:w-14">
        <span className="text-xl font-semibold text-(--dark-brown)">{value.toString().padStart(2, "0")}</span>
      </div>
      <span className="mt-2 text-xs font-medium uppercase tracking-wide text-(--light-brown)">{label}</span>
    </div>
  );
}
