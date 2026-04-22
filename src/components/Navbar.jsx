import React from "react";
import Btn from "./Button";

const Navbar = () => {
  return (
    <nav>
      <h3 className="logo">Recipe App</h3>

      <ul>
        <li>Home</li>
        <li>Recipes</li>
        <li>Blog</li>
        <li>About us</li>
        <li>Contact</li>
      </ul>

      <Btn>Contact us</Btn>
    </nav>
  );
};

export default Navbar;
