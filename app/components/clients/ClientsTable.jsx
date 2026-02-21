"use client";

import { MoreVertical, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import FiltersBar from '../shared/FiltersBar';
import TableLayout from "../shared/TableLayout";
import EditIcon from './../icons/EditIcon';
import { z } from "zod";
import FormModal from './../shared/FormModal';
import DeleteModal from './../shared/DeleteModal';

export default function ClientsTable() {
  const [openFormModal, setOpenFormModal] = useState(false);
  const [dataForm, setDataForm] = useState({});
  const [openModalDelete,setOpenModalDelete]=useState(false);


  const clients = [
    { id: 1, name: 'أحمد سامي', company: 'شركة النور', email: 'ahmed@example.com', status: 'نشط', checkbox: true, phone: '01000000000', date: '1 يناير' },
    { id: 2, name: 'منى خالد', company: 'شركة الفجر', email: 'mona@example.com', status: 'غير نشط', checkbox: false, phone: '01111111111', date: '15 فبراير' },
  ];
  const clientFields = [
    { name: "name", label: "اسم العميل", type: "text", width: "full" },
    { name: "company", label: "الشركة", type: "text", width: "half" },
    { name: "email", label: "البريد الإلكتروني", type: "email", width: "half" },
    { name: "phone", label: "رقم الهاتف", type: "text", width: "half" },
    { name: "date", label: "تاريخ الانضمام", type: "date", width: "half" },
  ];

  const clientSchema = z.object({
    name: z.string().min(1, "اسم العميل مطلوب"),
    company: z.string().min(1, "اسم الشركة مطلوب"),
    email: z.string().min(1, "البريد الإلكتروني مطلوب").email("البريد الإلكتروني غير صالح"),
    phone: z.string().min(1, "رقم الهاتف مطلوب").regex(/^01[0125][0-9]{8}$/, "رقم الهاتف غير صالح"),
    date: z.string().min(1, "تاريخ الانضمام مطلوب"),
  })
  const [clientData, setClientData] = useState(clients);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const toggleStatus = (id, checked) => {
    setClientData(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, checkbox: checked, status: checked ? 'نشط' : 'غير نشط' }
          : c
      )
    );
  };

  const filteredClients = clientData.filter(c => {
    const matchesSearch = c.name.includes(search) || c.company.includes(search) || c.email.includes(search);
    const matchesStatus = statusFilter === "all" ? true : c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredClients.slice(indexOfFirstItem, indexOfLastItem);

  const columns = [
    { label: "المعرّف" },
    { label: "اسم العميل" },
    { label: "الشركة" },
    { label: "البريد الإلكتروني" },
    { label: "رقم الهاتف" },
    { label: "تاريخ الانضمام" },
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
       nameTable={"عميل"}
      />
      <TableLayout
        columns={columns}
        totalItems={filteredClients.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
      >
        {currentItems.map(c => (
          <tr key={c.id} className="border-b border-border hover:bg-hoverRow transition">

            <td className="py-3 text-textMain">{c.id}</td>
            <td className="py-3 text-textMain">{c.name}</td>
            <td className="py-3 text-textMain">{c.company}</td>
            <td className="py-3 text-textMain">{c.email}</td>
            <td className="py-3 text-textMain">{c.phone}</td>
            <td className="py-3 text-textMain">{c.date}</td>

            <td className="py-5 text-center">
              <div className="flex justify-center w-full">
                <div className="flex items-center gap-3 flex-row-reverse" dir="ltr">
                <Switch
                  id={`status-${c.id}`}
                  checked={c.checkbox}
                  onCheckedChange={(val) => toggleStatus(c.id, val)}
                  className={`border border-border ${c.checkbox ? 'bg-textMain' : 'bg-transparent'}`}
                />
                <Label
                  htmlFor={`status-${c.id}`}
                  className={`cursor-pointer text-sm sm:text-base font-medium ${c.checkbox ? 'text-green-500' : 'text-red-500'}`}
                >
                  {c.status}
                </Label>
              </div>
              </div>
            </td>

            <td className="py-3">
              <div className='flex justify-center items-center gap-2'>
              <button className='text-textMain hover:text-red-500' onClick={()=>setOpenModalDelete(true)}>
                  <Trash2 className="w-5 h-5" />
                </button>
                <button className='text-textMain hover:text-green-500'>
                  <EditIcon className='w-5 h-5' />
                </button>
              </div>
            </td>

          </tr>
        ))}
      </TableLayout>

       <DeleteModal isOpen={openModalDelete} setOpenModalDelete={setOpenModalDelete} />
       <FormModal nameForm={"عميل"} setDataForm={setDataForm}  openFormModal={openFormModal} setOpenFormModal={setOpenFormModal} schema={clientSchema} fields={clientFields}/>
      
    </section>
  );
}
