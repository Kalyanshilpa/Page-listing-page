import React, { useState } from "react";
import "./TopBar.css";

const TopBar = ({ toggleFilter }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [selected, setSelected] = useState("RECOMMENDED");

  const options = [
    "RECOMMENDED",
    "NEWEST FIRST",
    "POPULAR",
    "PRICE : HIGH TO LOW",
    "PRICE : LOW TO HIGH"
  ];

  return (
    <div className="topbar">

      {/* 🔹 Desktop View */}
      <div className="topbar-desktop">

        <div className="topbar-left">
          <span className="items">3425 ITEMS</span>

          <button className="filter-btn" onClick={toggleFilter}>
            HIDE FILTER
          </button>
        </div>

        <div className="topbar-right">
          <div className="dropdown">

            <div
              className="dropdown-header"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              {selected} ⌄
            </div>

            {showDropdown && (
              <div className="dropdown-menu">
                {options.map((item, index) => (
                  <div
                    key={index}
                    className="dropdown-item"
                    onClick={() => {
                      setSelected(item);
                      setShowDropdown(false);
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>

      {/* 🔥 Mobile View */}
      <div className="topbar-mobile">

        <button className="mobile-filter" onClick={toggleFilter}>
          FILTER
        </button>

        <div className="divider"></div>

        <div
          className="mobile-sort"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          {selected} ⌄
        </div>

        {showDropdown && (
          <div className="dropdown-menu mobile-dropdown">
            {options.map((item, index) => (
              <div
                key={index}
                className="dropdown-item"
                onClick={() => {
                  setSelected(item);
                  setShowDropdown(false);
                }}
              >
                {item}
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default TopBar;