import React from "react";
import "./Header.css";
import SearchIcon from "../../../assets/searchIcon.svg?react";
import UserIcon from "../../../assets/UserIcon.svg?react";
import OpenLabIcon from "../../../assets/OpenLabIcon.svg?react";
import { Link } from "react-router-dom";

const Header = () => {
  const links = [
    {
      label: "CATEGORY",
      path: "/Category",
      children: [],
    },
    {
      label: "RESEARCH",
      children: [
        { label: "Project", path: "/Project" },
        { label: "Publications", path: "/Publications" },
        { label: "News", path: "/News" },
        { label: "Student Project", path: "/StudentProjects" },
      ],
    },
    {
      label: "ABOUT",
      children: [
        { label: "About Us", path: "/About" },
        { label: "Contact", path: "/Contact" },
      ],
    },
  ];

  return (
    <nav className="navbar">
      <div>
        <div className="logo-container">
          <Link className="logo-icon">OPENLAB</Link>
        </div>

        <div className="header-container">
          <div className="header-center">
            {links.map((group) => (
              <div key={group.label} className="menu-group">
                <span className="cube">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
                <p className="category-name">{group.label}</p>

                {/* {group.children && group.children.length > 0 && (
                <ul className="submenu">
                  {group.children.map((sublink) => (
                    <li key={sublink.label}>
                      <Link to={sublink.path}>{sublink.label}</Link>
                    </li>
                  ))}
                </ul>
              )} */}
              </div>
            ))}
          </div>

          <div className="header-right">
            <div className="search-wrapper">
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
        </div>
      </div>
    </nav>
  );
};

export default Header;
