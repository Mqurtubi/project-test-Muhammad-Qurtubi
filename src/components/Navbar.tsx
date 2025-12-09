import { NavLink } from "react-router-dom";
import { linkNavbar } from "../data/linkNavbar";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";
import { useState } from "react";
import useScroll from "../hooks/useScroll";
export default function Navbar() {
  const [drawer, setDrawer] = useState(false);
  const { scrollDir, atTop } = useScroll(5);
  return (
    <div
      className={`${
        atTop ? "bg-orange-500" : "bg-orange-500/80"
      } flex items-center justify-between py-4 lg:px-30 md:px-20 px-5 fixed  right-0 left-0 transition-all duration-300 z-50 ${
        scrollDir === "down" ? "-top-24" : "top-0"
      }`}
    >
      <div>
        <img src="./suitmedia_logo.png" alt="" width={125} />
      </div>
      <div className="md:hidden">
        {drawer ? (
          <RxCross1
            className="text-2xl text-white"
            onClick={() => setDrawer(!drawer)}
          />
        ) : (
          <RxHamburgerMenu
            className="text-2xl text-white"
            onClick={() => setDrawer(!drawer)}
          />
        )}

        <div
          className={`${
            drawer && scrollDir === "up" ? "flex" : "hidden"
          } absolute  flex-col right-5 bg-orange-500 top-22 px-8 py-3 text-white transition-all duration-300`}
        >
          {linkNavbar.map((item, index) => (
            <NavLink
              to={item.href}
              key={index}
              className={({ isActive }) => `py-2 
              ${isActive ? " border-b-4" : ""} `}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
      <div className="hidden space-x-7 md:flex">
        {linkNavbar.map((item, index) => (
          <NavLink
            to={item.href}
            key={index}
            className={({ isActive }) => `py-2 text-white
              ${isActive ? " border-b-4" : ""} `}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
