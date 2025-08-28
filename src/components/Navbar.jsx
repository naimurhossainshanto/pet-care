import { useState } from "react";
import { MdOutlineManageSearch } from "react-icons/md";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* desktop menu */}
      <div>
        <div>Logo</div>
        <div className="hidden md:flex">
          <a href="#">Home</a>
          <a href="#">Product</a>
          <a href="#">Promo</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <span><MdOutlineManageSearch /></span>
        </div>
      </div>

      {/* mobile menu */}
      <div className="md:hidden">
        <button onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>

        {open && (
          <div>
            <a href="#">Home</a>
            <a href="#">Product</a>
            <a href="#">Promo</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;

