// import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { sidebarAtom } from "../recoil/sidebarAtom ";
import { useRecoilState } from "recoil";

export default function Sidebar() {
  const [open, setOpen] = useRecoilState(sidebarAtom);

  const links = [
    { to: "/", label: "Home" },
    { to: "/registration", label: "Registration" },
    { to: "/products", label: "Products" },
  ];

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        className="fixed top-4 left-4 z-40 md:hidden bg-white dark:bg-gray-900 p-2 rounded shadow"
        onClick={() => setOpen(true)}
      >
        <Bars3Icon  className="w-6 h-6 text-gray-900 dark:text-gray-100" />
      </button>

      {/* Sidebar Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed z-40 inset-y-0 left-0 transform
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:inset-auto
          transition-transform duration-300 ease-in-out
          w-64 min-h-screen p-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-lg
        `}
      >
        <div className="flex justify-between items-center mb-6 md:block">
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <button
            className="md:hidden"
            onClick={() => setOpen(false)}
          >
            <XMarkIcon  className="w-6 h-6 text-gray-900 dark:text-gray-100" />
          </button>
        </div>

        <nav className="flex flex-col space-y-3">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-200 dark:hover:bg-gray-700"
                }`
              }
              onClick={() => setOpen(false)} // close sidebar on mobile
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
