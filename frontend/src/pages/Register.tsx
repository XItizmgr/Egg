import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";
import { useNavigate } from "react-router-dom";

export function Register() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [displayname, setdisplayname] = useState("");
  const [email, setemail] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const isValidUsername = (str: string) => /^[a-zA-Z0-9_-]{3,20}$/.test(str);
  const sanitizeInput = (str: string) => str.normalize("NFKC").trim();
  const isValidDisplayName = (str: string) => /^[\p{L}\p{N}\s'-]{2,30}$/u.test(str);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      navigate("/farm")
      return;
    }
  }, []);

  async function handleRegister() {
    setError("");
    const cleanEmail = sanitizeInput(email);
    const cleanDisplayName = sanitizeInput(displayname);
    const cleanUsername = sanitizeInput(username);
    const cleanPassword = password.trim();
    if (!cleanEmail || !cleanDisplayName || !cleanUsername || !cleanPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (!isValidUsername(cleanUsername)) {
      setError("Username can only contain letters, numbers, _, and - (3-20 chars).");
      return;
    }
    if (!isValidDisplayName(cleanDisplayName)) {
      setError("Display name contains invalid characters or symbols.");
      return;
    }
    if (!cleanEmail.includes("@") || !cleanEmail.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (cleanPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    setIsLoading(true);

    try {
      await apiFetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: displayname,
          username,
          email,
          password,
        }),
      });
      navigate("/login")
    } catch (e) {
      setError("Please make sure your details are valid");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen w-full justify-center p-4 pt-8 font-poppins">
      <div className="flex h-fit w-full max-w-md flex-col gap-3 border border-neutral-300 bg-white p-6">
        <h2 className="text-xl font-semibold text-(--dark-brown)">Create your account</h2>
        {error && <div className="w-full border border-neutral-300 bg-neutral-50 p-3 text-[15px]">{error}</div>}
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
          className="w-full border border-neutral-300 bg-white px-3 py-2 text-base text-black outline-none focus:border-(--accent-color)"
        />
        <input
          type="text"
          placeholder="display name"
          value={displayname}
          onChange={(e) => setdisplayname(e.target.value)}
          className="w-full border border-neutral-300 bg-white px-3 py-2 text-base text-black outline-none focus:border-(--accent-color)"
        />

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
            onClick={() => handleRegister()}
            className="w-full cursor-pointer bg-(--accent-color) py-3 text-base font-medium text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? <span>Loading...</span> : <span>Register</span>}
          </button>
          <a href={"/login"} className="w-full cursor-pointer py-3 text-center text-base text-(--dark-brown)">
            Login
          </a>
        </div>
      </div>
    </main>
  );
}
