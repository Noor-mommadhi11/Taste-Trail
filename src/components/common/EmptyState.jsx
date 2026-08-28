import React from "react";
import { Utensils } from "lucide-react";
export default function EmptyState({ title, text }) {
  return (
    <div className="empty">
      <Utensils size={34} />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
