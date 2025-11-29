import React from "react";
import "./Header.css";
import SearchIcon from "../../../assets/searchIcon.svg?react";
import UserIcon from "../../../assets/UserIcon.svg?react";
import OpenLabIcon from "../../../assets/OpenLabIcon.svg?react";

const Header = () => {
  const links = [
    {
      name: "Category",
      path: "/Category",
    },
    {
      name: "About Us",
      path: "/About",
    },
    {
      name: "Contact",
      path: "/Contact",
    },
  ];

  return (
    <nav className="navbar">
      <div className="header-left">
        <a className="logo-icon" href="/">
          OpenLab
        </a>
      </div>

      <div className="header-center">
        {links.map((link) => (
          <li className="nav-items" key={link.name}>
            <a key={link} className="nav-link" to={link.path}>
              {link.name}
            </a>
          </li>
        ))}
      </div>

      <div className="header-right">
        <div className="search-form">
          <input
            type="text"
            placeholder="Search"
            className="search-input"
            // value={}
            // onChange={}
          />
          <SearchIcon className="search-icon" />
        </div>
        <UserIcon className="login-icon" />
      </div>
    </nav>
  );
};

export default Header;
