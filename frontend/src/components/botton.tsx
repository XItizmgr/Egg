import { type ReactNode } from "react";
interface buttonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
  onClick?: () => void;
  disabled?: boolean;
}
function Button({ children, variant = "primary", onClick, disabled = false }: buttonProps) {
  const buttonStyle = variant === "secondary"
    ? "border border-(--accent-color) bg-(--surface-color) text-(--accent-color)"
    : variant === "dark"
      ? "bg-black text-white"
      : "bg-(--accent-color) text-white";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${buttonStyle}`}
    >
      {children}
    </button>
  );
}
export default Button;
