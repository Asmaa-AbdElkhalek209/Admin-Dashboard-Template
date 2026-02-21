"use client";

import { Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import FiltersBar from '../shared/FiltersBar';
import TableLayout from "../shared/TableLayout";
import EditIcon from './../icons/EditIcon';

export default function MessagesTable() {

  const initialMessages = [
    { id: 1, checkbox: true, name: 'هبه عبدالله', email: 'heba12@gmail.com', phone: "01012345678", date: "15/12/2025", message: "أود معرفة تفاصيل أكثر عن باقات تنظيم الحفلات.", status: "غير مقروء" },
    { id: 2, checkbox: true, name: 'هبه عبدالله', email: 'heba12@gmail.com', phone: "01012345678", date: "15/12/2025", message: "أود معرفة تفاصيل أكثر عن باقات تنظيم الحفلات.", status: "مقروء" },
    { id: 3, checkbox: false, name: 'خالد احمد', email: 'khalid@mail.com', phone: "01022222222", date: "16/12/2025", message: "استفسار بخصوص خدمات تنظيم المؤتمرات.", status: "غير مقروء" }
  ];

  const [messages, setMessages] = useState(initialMessages);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const toggleStatus = (id, checked) => {
    setMessages(prev =>
      prev.map(m =>
        m.id === id
          ? { ...m, checkbox: checked, status: checked ? "مقروء" : "غير مقروء" }
          : m
      )
    );
  };

  const filteredMessages = messages.filter(m => {
    const matchesSearch = m.name.includes(search) || m.email.includes(search);
    const matchesStatus =
      statusFilter === "all" ? true : m.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredMessages.slice(indexOfFirstItem, indexOfLastItem);

  const messageColumns = [
    { label: "المعرّف" },
    { label: "الاسم" },
    { label: "البريد الإلكتروني" },
    { label: "رقم الهاتف" },
    { label: "التاريخ" },
    { label: "الرسالة" },
    { label: "الحالة" },
    { label: "الإجراءات" },
  ];

  return (
    <section className='bg-background4 flex flex-col gap-5 p-4 md:p-6 rounded-xl shadow-md'>

      <FiltersBar
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        hiddenAddBtn="trash&messages"
      />

      <TableLayout
        columns={messageColumns}
        totalItems={filteredMessages.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
      >

        {currentItems.map(msg => (
          <tr key={msg.id} className="border-b border-border hover:bg-hoverRow transition">

            <td className="py-3 text-textMain">
              {msg.id}
            </td>

            <td className="py-3 text-textMain">
              {msg.name}
            </td>

            <td className="py-3 text-textMain">
              {msg.email}
            </td>

            <td className="py-3 text-textMain">
              {msg.phone}
            </td>

            <td className="py-3 text-textMain">
              {msg.date}
            </td>

            <td className="py-3 text-textMain w-[300px] truncate">
              {msg.message}
            </td>

            {/* Status */}
            <td className="py-5 text-center">
              <div className="flex justify-center w-full">
                <div className="flex items-center gap-3 flex-row-reverse" dir="ltr">

                  <Switch
                    id={`status-${msg.id}`}
                    checked={msg.checkbox}
                    onCheckedChange={(val) => toggleStatus(msg.id, val)}
                    className={`border border-border ${
                      msg.checkbox ? 'bg-textMain' : 'bg-transparent'
                    }`}
                  />

                  <Label
                    htmlFor={`status-${msg.id}`}
                    className={`cursor-pointer text-sm sm:text-base font-medium ${
                      msg.checkbox ? 'text-green-500' : 'text-red-500'
                    }`}
                  >
                    {msg.status}
                  </Label>

                </div>
              </div>
            </td>

            {/* Actions */}
            <td className="py-3">
              <div className='flex justify-center items-center gap-1'>
                
                <button className='text-textMain hover:text-red-500'>
                  <Trash2 className="w-5 h-5 me-3" />
                </button>

                {/* <button className='text-textMain hover:text-green-500'>
                  <EditIcon className='w-5 h-5' />
                </button> */}

              </div>
            </td>

          </tr>
        ))}

      </TableLayout>

    </section>
  );
}
