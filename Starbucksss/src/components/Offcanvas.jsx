import { useState } from "react";
import { FaBars } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function Offcanvas() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Button */}
      <button 
        onClick={() => setOpen(true)}
        className='block md:hidden'
        >
        <FaBars  /> 
      </button>

      {/* Overlay */}
      <div 
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 transition-opacity ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Offcanvas (Left Sidebar) */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl p-5 transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button onClick={() => setOpen(false)} className="mb-4 text-xl">
          ✖
        </button>
        <p className="font-semibold text-lg mb-3">Menu</p>
        <ul className="flex flex-col gap-3">
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/menu'>Menu</Link></li>
          <li><a href="#">Rewards</a></li>
          <li><a href="#">Gift Cards</a></li>
        </ul>
      </div>
    </>
  );
}
