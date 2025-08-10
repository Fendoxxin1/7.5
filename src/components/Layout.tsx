import React from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
];

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-60 bg-white shadow-md p-4">
        <h2 className="text-xl font-bold mb-6">My App</h2>
        <ul className="space-y-2">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-md ${
                    isActive ? "bg-blue-500 text-white" : "hover:bg-gray-200"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow px-6 py-3 flex justify-between items-center">
          <h1 className="font-semibold">Dashboard</h1>
        </header>

        <main className="p-6 flex-1">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
