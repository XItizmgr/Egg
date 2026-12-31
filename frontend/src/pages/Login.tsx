import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";
import { useNavigate } from "react-router-dom";

export function Login() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();


   useEffect(() => {
      const token = localStorage.getItem("access_token");
      if (token) {
        navigate("/farm")
        return;
      }
    }, []);

  async function handleLogin() {
    setError("");
    if (!username.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    setIsLoading(true);
    try {
      const formData = new URLSearchParams();
      formData.append("username", username);
      formData.append("password", password);
      const result = await apiFetch<{ access_token: string }>("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
      });
      localStorage.setItem("access_token",result.access_token)
      window.location.href = "/farm"
    } catch (e) {
      setError("Invalid username or password");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen w-full justify-center p-4 font-poppins">
      <div className="flex h-fit w-full max-w-md flex-col gap-3 border border-neutral-300 bg-white p-6">
        <h2 className="text-xl font-semibold text-(--dark-brown)">Login to your account</h2>
        {error && <div className="w-full border border-neutral-300 bg-neutral-50 p-3 text-[15px]">{error}</div>}
        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setusername(e.target.value)}
          className="w-full border border-neutral-300 bg-white px-3 py-2 text-base text-black outline-none focus:border-(--accent-color)"
        />
        <div className="flex gap-2 items-center">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className="w-full border border-neutral-300 bg-white px-3 py-2 text-base text-black outline-none focus:border-(--accent-color)"
          />
          <button
            type="button"
            className="cursor-pointer border border-neutral-300 px-3 py-2 text-sm"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={(e) => {
              e.preventDefault();
              showPassword == true ? setShowPassword(false) : setShowPassword(true);
            }}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <div className="flex justify-center items-center gap-3 w-full text-(--bg-color)">
          <button
            disabled={isLoading}
            type="button"
            onClick={() => handleLogin()}
            className="w-full cursor-pointer bg-(--accent-color) py-3 text-base font-medium text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? <span>Loading...</span> : <span>Login</span>}
          </button>
          <a href={"/register"} className="w-full cursor-pointer py-3 text-center text-base text-(--dark-brown)">
            Register
          </a>
        </div>
      </div>
    </main>
  );
}
