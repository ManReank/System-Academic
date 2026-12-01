import React from "react";
import { Link } from "react-router-dom";

export function Breadcrumb({ items }) {
  return (
    <div className="breadcrumb">
      {items.map((item, i) => (
        <React.Fragment key={item.label}>
          <Link
            className={i === items.length - 1 ? "current" : ""}
            to={item.to || "#"}
          >
            {item.label}
          </Link>
          {i < items.length - 1 && <span>/</span>}
        </React.Fragment>
      ))}
    </div>
  );
}
