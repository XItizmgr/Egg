import { NavLink } from "react-router-dom";
import type { NavLinkRenderProps } from "react-router-dom";
import Button from "./botton";
import { useState } from "react";

const getNavLinkClass = ({ isActive }: NavLinkRenderProps): string =>
  `inline-block py-1 text-sm ${
    isActive ? "font-semibold text-(--accent-color)" : "text-neutral-600"
  }`;

export function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen((open) => !open);

  const navLinks = (
    <>
      <NavLink to="/" onClick={() => setIsMenuOpen(false)} className={getNavLinkClass}>Home</NavLink>
      <NavLink to="/cursed" onClick={() => setIsMenuOpen(false)} className={getNavLinkClass}>Cursed Msg</NavLink>
      <NavLink to="/farm" onClick={() => setIsMenuOpen(false)} className={getNavLinkClass}>My Farm</NavLink>
      <NavLink to="/account" onClick={() => setIsMenuOpen(false)} className={getNavLinkClass}>Account</NavLink>
    </>
  );

  return (
    <nav className="relative flex items-center justify-between border-b border-(--border-color) bg-(--bg-color) px-6 py-4 md:px-10">
      <NavLink to="/" className="flex items-center gap-2 text-lg font-semibold uppercase tracking-tight text-(--dark-brown)">
        <svg aria-hidden="true" viewBox="0 0 24 28" className="h-6 w-5">
          <path d="M12 1.5C7.2 1.5 3.5 10.2 3.5 16.5a8.5 8.5 0 0 0 17 0C20.5 10.2 16.8 1.5 12 1.5Z" fill="var(--egg-color)" stroke="var(--accent-color)" strokeWidth="1.5" />
          <path d="M8 9c-1.2 2.2-1.8 4.5-1.8 6.5" fill="none" stroke="white" strokeLinecap="round" strokeWidth="1.5" />
        </svg>
        Egg
      </NavLink>
      <div className="hidden items-center gap-8 md:flex">{navLinks}      </div>
      <div className="hidden items-center gap-5 md:flex">
        <NavLink to="/cursed">
          <Button variant="secondary">Cursed submit</Button>
        </NavLink>
      </div>
      <div className="md:hidden flex items-center">
        <button onClick={toggleMenu} className="cursor-pointer border border-(--border-color) px-3 py-2 text-sm" aria-expanded={isMenuOpen} aria-label="Toggle menu">
          {isMenuOpen ? "Close" : "Menu"}
        </button>
      </div>
      {isMenuOpen && (
        <div className="absolute left-0 top-full z-50 flex w-full flex-col gap-4 border-b border-(--border-color) bg-(--bg-color) px-6 py-4 md:hidden">
          {navLinks}
          <NavLink to="/cursed" onClick={() => setIsMenuOpen(false)} className="w-fit">
            <Button variant="secondary">Cursed submit</Button>
          </NavLink>
          <NavLink to="/register" onClick={() => setIsMenuOpen(false)} className="w-fit">
            <Button variant="secondary">Start To Plant</Button>
          </NavLink>
        </div>
      )}
    </nav>
  );
}
