"use client";
import React from "react";
import ExportPdf from "../ui/ExportPdf";
import { DatePicker } from "../ui/DatePicker";

export default function Header({ title }) {
  const [selectedDate, setSelectedDate] = React.useState(null);

  return (
    <header className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 px-4 md:px-6 text-textBase">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold font-poppins">
        {title}
      </h1>

      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
        <DatePicker value={selectedDate} onChange={setSelectedDate} placeholder="20 سبتمبر 2025" />
        <ExportPdf />
      </div>
    </header>
  );
}
