import React from "react";
import { Link } from "react-router-dom";
function Header() {
  const menu = [
    {
      to: "/",
      title: "Home",
    },
    {
      to: "/about",
      title: "About",
    },
    {
      to: "/course",
      title: "Course",
    },
    {
      to: "/contact",
      title: "Contact",
    },
    {
      to: "/pricing",
      title: "Pricing",
    },
  ];

  return (
    <div>
      {menu.map((item) => (
        <li>
          <Link to={item.to}>{item.title}</Link>
        </li>
      ))}
    </div>
  );
}

export default Header;
