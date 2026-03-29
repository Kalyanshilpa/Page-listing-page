import React, { useState } from "react";
import "./Sidebar.css";

const Sidebar = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const filters = [
    {
      title: "IDEAL FOR",
      options: ["Men", "Women", "Baby & Kids"]
    },
    {
      title: "OCCASION",
      options: ["Casual", "Formal", "Party"]
    },
    {
      title: "WORK",
      options: ["Office", "Outdoor"]
    },
    {
      title: "FABRIC",
      options: ["Cotton", "Wool", "Polyester"]
    },
    {
      title: "SEGMENT",
      options: ["Premium", "Budget"]
    },
    {
      title: "SUITABLE FOR",
      options: ["Summer", "Winter"]
    },
    {
      title: "RAW MATERIALS",
      options: ["Natural", "Synthetic"]
    },
    {
      title: "PATTERN",
      options: ["Solid", "Printed"]
    }
  ];

  return (
    <div className="sidebar">

      {/* Customizable */}
      <div className="customize">
        <input type="checkbox" />
        <label>CUSTOMIZABLE</label>
      </div>

      {/* Filters */}
      {filters.map((section, index) => (
        <div key={index} className="filter-section">

          {/* Header */}
          <div
            className="filter-header"
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
          >
            <span>{section.title}</span>
            <span>{openIndex === index ? "⌃" : "⌄"}</span>
          </div>

          {/* Content */}
          {openIndex === index && (
            <div className="filter-content">

              <p className="all">All</p>

              {section.options.map((item, i) => (
                <label key={i} className="option">
                  <input type="checkbox" />
                  {item}
                </label>
              ))}

            </div>
          )}

        </div>
      ))}

    </div>
  );
};

export default Sidebar;