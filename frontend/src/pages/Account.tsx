import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";
import { useNavigate } from "react-router-dom";

interface UserResponse {
  id: number;
  name: string | null;
  username: string;
  email: string;
}

type EditField = "name" | "username" | "email" | null;

export function Account() {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [modalvisible, setModalVisible] = useState(false);
  const [editingField, setEditingField] = useState<EditField>(null);
  const [inputValue, setInputValue] = useState("");
  const [modalLoading, setModalLoading] = useState(false)
  const navigate = useNavigate()
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchUser();
  }, []);

  async function fetchUser() {
    try {
      const data = await apiFetch<UserResponse>("/api/users/me");
      setUser(data);
    } catch (err) {
      localStorage.removeItem("access_token");
      window.location.href = "/login";
    } finally {
      setLoading(false);
    }
  }

  function openEditModal(field: "name" | "username" | "email") {
    setEditingField(field);
    setInputValue(user?.[field] || "");
    setError("");
    setModalVisible(true);
  }

  async function submitUpdate() {
    if (!editingField) return;

    if (!inputValue || inputValue.trim() === "" || inputValue === user?.[editingField]) {
      setError("Please provide a new value");
      return;
    }

    try {
      setError("");
      setModalLoading(true)
      const updatedUser = await apiFetch<UserResponse>("/api/users/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [editingField]: inputValue.trim() }),
      });
      
      setUser(updatedUser);
      setModalVisible(false);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(`Failed to update ${editingField}`);
      }
    } finally {
      setModalLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem("access_token");
    window.location.href = "/login";
  }

  if (loading) {
    return (
      <div className="pt-12 flex justify-center text-[20px] text-(--dark-brown) font-poppins min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <>
      <main className="pt-12 px-4 font-poppins flex justify-center min-h-screen">
        <div className="w-full h-fit max-w-md border border-(--border-color) px-6 py-5">
          {error && !modalvisible && (
            <div className="mb-4 w-full border border-neutral-300 bg-neutral-50 p-3 text-[15px]">
              {error}
            </div>
          )}

          <div className="mb-6 flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-xl font-medium leading-none text-(--dark-brown)">
                {user?.name || "Display name"}
              </span>
              <span className="mt-1 text-sm text-(--light-brown)">
                @{user?.username}
              </span>
            </div>
            <button type="button" className="cursor-pointer border border-neutral-300 px-3 py-2 text-sm" onClick={() => openEditModal("name")}>
              Edit
            </button>
          </div>

          <div className="gap-3 flex-col flex">
            <button
              onClick={() => openEditModal("username")}
              type="button"
              className="w-full cursor-pointer bg-(--accent-color) py-3 text-base text-white"
            >
              change username
            </button>
            
            <button
              onClick={() => openEditModal("email")}
              type="button"
              className="w-full cursor-pointer bg-(--accent-color) py-3 text-base text-white"
            >
              change email
            </button>
            
            <button
              onClick={() => logout()}
              type="button"
              className="mt-4 w-full cursor-pointer border border-neutral-400 py-3 text-base text-black"
            >
              Logout
            </button>
          </div>
        </div>
      </main>

      {modalvisible && editingField && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 font-poppins">
          <div className="flex w-full max-w-md flex-col gap-4 border border-(--border-color) bg-white p-6">
            
            <h2 className="text-xl font-semibold text-(--dark-brown) capitalize">
              Change {editingField}
            </h2>
            
            {error && (
              <div className="w-full border border-neutral-300 bg-neutral-50 p-3 text-[15px]">
                {error}
              </div>
            )}
            
            <input
              type={editingField === "email" ? "email" : "text"}
              placeholder={`Enter new ${editingField}`}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full border border-neutral-300 bg-white px-3 py-2 text-base text-black outline-none focus:border-(--accent-color)"
            />
            
            <div className="flex justify-center items-center gap-3 w-full text-(--bg-color) mt-2">
              <button
                disabled={modalLoading}
                type="button"
                onClick={submitUpdate}
                className="w-full cursor-pointer bg-(--accent-color) py-3 text-white disabled:cursor-not-allowed disabled:opacity-70"
              >
                {modalLoading ? "Loading..." : "Save"}
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setModalVisible(false);
                  setError("");
                }}
                className="w-full cursor-pointer border border-(--accent-color) py-3 text-(--accent-color)"
              >
                  Cancel
              </button>
            </div>
            
          </div>
        </div>
      )}
    </>
  );
}