import React from "react";
export default function SectionTitle({ kicker, title, action }) {
  return (
    <div className="section-title">
      <div>
        <span className="eyebrow orange">{kicker}</span>
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  );
}
