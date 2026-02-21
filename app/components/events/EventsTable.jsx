"use client";

import { Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import FiltersBar from '../shared/FiltersBar';
import TableLayout from "../shared/TableLayout";
import EditIcon from './../icons/EditIcon';
import { z } from "zod";
import FormModal from './../shared/FormModal';
import DeleteModal from './../shared/DeleteModal';

export default function EventsTable() {

  const initialEvents = [
    { id: 1, name: "مهرجان الإبداع السنوي", type: "ترفيه", client: "شركة رؤية", start: "10 أكتوبر", end: "15 أكتوبر", checkbox: true, status: "نشط" },
    { id: 2, name: "مؤتمر التقنية الدولي", type: "تقنية", client: "وزارة الاتصالات", start: "1 نوفمبر", end: "3 نوفمبر", checkbox: false, status: "غير نشط" },
    { id: 3, name: "معرض الكتاب", type: "ثقافي", client: "دار الحكمة", start: "20 ديسمبر", end: "25 ديسمبر", checkbox: false, status: "غير نشط" },
  ];



  const eventFields = [
    { name: "name", label: "اسم الفعالية", type: "text", width: "full" },
    { name: "type", label: "نوع الفعالية", type: "text", width: "half" },
    { name: "client", label: "العميل", type: "text", width: "half" },
    { name: "start", label: "تاريخ البدء", type: "date", width: "half" },
    { name: "end", label: "تاريخ الانتهاء", type: "date", width: "half" },
  ];

  const eventSchema = z.object({
    name: z.string().min(1, "اسم الفعالية مطلوب"),
    type: z.string().min(1, "نوع الفعالية مطلوب"),
    client: z.string().min(1, "العميل مطلوب"),
    start: z.string().min(1, "تاريخ البدء مطلوب"),
    end: z.string().min(1, "تاريخ الانتهاء مطلوب"),
  });

  const [openFormModal, setOpenFormModal] = useState(false);
  const [dataForm, setDataForm] = useState({});
  const [openModalDelete,setOpenModalDelete]=useState(false);

  const [events, setEvents] = useState(initialEvents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const toggleStatus = (id, checked) => {
    setEvents(prev =>
      prev.map(ev =>
        ev.id === id
          ? { ...ev, checkbox: checked, status: checked ? "نشط" : "غير نشط" }
          : ev
      )
    );
  };

  const filteredEvents = events.filter(ev => {
    const matchesSearch = ev.name.includes(search) || ev.client.includes(search);
    const matchesStatus = statusFilter === "all" ? true : ev.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredEvents.slice(indexOfFirstItem, indexOfLastItem);

  const columns = [
    { label: "المعرّف" },
    { label: "اسم الفعالية" },
    { label: "نوع الفعالية" },
    { label: "العميل" },
    { label: "تاريخ البدء" },
    { label: "تاريخ الانتهاء" },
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
        openFormModal={openFormModal}
        setOpenFormModal={setOpenFormModal}
        nameTable={"فاعلية"}
      />

      <TableLayout
        columns={columns}
        totalItems={filteredEvents.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
      >
        {currentItems.map(ev => (
          <tr key={ev.id} className="border-b border-border hover:bg-hoverRow transition">

            <td className="py-3 text-textMain">{ev.id}</td>
            <td className="py-3 text-textMain">{ev.name}</td>
            <td className="py-3 text-textMain">{ev.type}</td>
            <td className="py-3 text-textMain">{ev.client}</td>
            <td className="py-3 text-textMain">{ev.start}</td>
            <td className="py-3 text-textMain">{ev.end}</td>

            {/* STATUS SAME AS PROJECT TABLE */}
            <td className="py-5 text-center">
              <div className="flex justify-center items-center gap-3 flex-row-reverse" dir="ltr">
                
                <Switch
                  id={`status-${ev.id}`}
                  checked={ev.checkbox}
                  onCheckedChange={(val) => toggleStatus(ev.id, val)}
                  className={`border border-border ${ev.checkbox ? "bg-textMain" : "bg-transparent"}`}
                />

                <Label
                  htmlFor={`status-${ev.id}`}
                  className="cursor-pointer text-sm sm:text-base font-medium text-textMain"
                >
                  {ev.status}
                </Label>

              </div>
            </td>

            {/* ACTIONS */}
            <td className="py-3">
              <div className="flex justify-center items-center gap-2">
              <button className='text-textMain hover:text-red-500' onClick={()=>setOpenModalDelete(true)}>
                  <Trash2 className="w-5 h-5" />
                </button>
                <button className="text-textMain hover:text-green-500">
                  <EditIcon className="w-5 h-5" />
                </button>
              </div>
            </td>

          </tr>
        ))}
      </TableLayout>
     <DeleteModal isOpen={openModalDelete} setOpenModalDelete={setOpenModalDelete} />
     <FormModal nameForm={"فاعلية"} setDataForm={setDataForm}  openFormModal={openFormModal} setOpenFormModal={setOpenFormModal} schema={eventSchema} fields={eventFields}/>

    </section>
  );
}
