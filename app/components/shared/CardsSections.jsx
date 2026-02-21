"use client";
import React from "react";
import CustomCard from "../ui/CustomCard";

export default function CardsSections({ cards }) {
  return (
    <div className="flex gap-7 w-full">
      {cards?.map((c, i) => (
        <CustomCard
          key={i}
          count={c.count}
          label={c.label}
          percentage={c.percentage}
          color={c.color}
          icon={c.icon}
        />
      ))}
    </div>
  );
}
