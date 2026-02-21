"use client";

import { Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import FiltersBar from '../shared/FiltersBar';
import TableLayout from "../shared/TableLayout";
import EditIcon from './../icons/EditIcon';
import Image from 'next/image';
import FormModal from './../shared/FormModal';
import { z } from "zod";
import DeleteModal from './../shared/DeleteModal';

export default function PagesTable() {

  const initialPages = [
    { id: 1, checkbox: true, title: 'من نحن', content: 'شركة متخصصة في تنظيم الفعاليات والمؤتمرات...', cover: '', lastUpdate: "15/12/2025", status: "نشط" },
    { id: 2, checkbox: true, title: 'من نحن', content: 'شركة متخصصة في تنظيم الفعاليات والمؤتمرات...', cover: '', lastUpdate: "15/12/2025", status: "مسودة" },
    { id: 3, checkbox: false, title: 'خدماتنا', content: 'نقدم خدمات متكاملة لإدارة وتنفيذ الفعاليات.', cover: '', lastUpdate: "14/12/2025", status: "نشط" }
  ];

  const [openFormModal,setOpenFormModal]=useState(false);
  const [dataForm,setDataForm]=useState({});
  const [openModalDelete,setOpenModalDelete]=useState(false);


  const [pages, setPages] = useState(initialPages);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;


const fields = [
  { name: "title", label: "عنوان الصفحة", type: "text", width: "full" },
  { name: "content", label: "محتوى الصفحة", type: "textarea", width: "full" },
  { name: "cover", label: "صورة الغلاف", type: "file", width: "full" },
  // { name: "status", label: "الحالة", type: "select", width: "full", options: [
  //   { value: "نشط", label: "نشط" },
  //   { value: "مسودة", label: "مسودة" }
  // ]},
];

const schema = z.object({
  title: z.string().min(1, "عنوان الصفحة مطلوب").min(2, "العنوان لا يقل عن حرفين"),
  content: z.string().min(1, "محتوى الصفحة مطلوب").min(10, "المحتوى قصير جداً"),
  cover: z.any().refine((files) => files?.length > 0, "الرجاء رفع صورة الغلاف"),
  status: z.enum(["نشط", "مسودة"], { required_error: "الحالة مطلوبة" }),
});

  const toggleStatus = (id, checked) => {
    setPages(prev =>
      prev.map(p => {
        if (p.id === id) {
          let newStatus = checked ? "نشط" : "مسودة";
          return { ...p, checkbox: checked, status: newStatus };
        }
        return p;
      })
    );
  };

  const filteredPages = pages.filter(p => {
    const matchesSearch = p.title.includes(search) || p.content.includes(search);
    const matchesStatus = statusFilter === "all" ? true : p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filteredPages.slice(indexOfFirst, indexOfLast);

  const pageColumns = [
    { label: "المعرّف" },
    { label: "عنوان الصفحة" },
    { label: "محتوى الصفحة" },
    { label: "صورة الغلاف" },
    { label: "آخر تعديل" },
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
        nameTable={"صفحة"}
        
      />

      <TableLayout
        columns={pageColumns}
        totalItems={filteredPages.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
      >
        {currentItems.map(page => (
          <tr
            key={page.id}
            className="border-b border-border hover:bg-hoverRow transition"
          >

            {/* ID */}
            <td className="py-5 text-textMain">{page.id}</td>

            {/* Title */}
            <td className="py-5 text-textMain">{page.title}</td>

            {/* Content */}
            <td className="py-5 text-textMain truncate max-w-[250px]">
              {page.content}
            </td>

            {/* Cover image */}
            <td className="py-5">
              {page.cover ? (
                <Image
                  src={page.cover}
                  alt="cover"
                  className="w-[50px] h-[50px] rounded-md object-cover m-auto"
                />
              ) : (
                <span className="text-[#777]">—</span>
              )}
            </td>

            {/* Last update */}
            <td className="py-5 text-textMain">
              {page.lastUpdate}
            </td>

            {/* Status + Switch */}
            <td className="py-5">
              <div className="flex justify-center items-center gap-3" dir="ltr">
                <Switch
                  checked={page.checkbox}
                  onCheckedChange={(val) => toggleStatus(page.id, val)}
                />
                <Label
                  className={`text-sm font-medium ${
                    page.status === "نشط"
                      ? "text-green-500"
                      : "text-gray-300"
                  }`}
                >
                  {page.status}
                </Label>
              </div>
            </td>

            {/* Actions */}
            <td className="py-5">
              <div className='flex justify-center items-center gap-3'>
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
      <FormModal nameForm={"صفحة"} setDataForm={setDataForm}  openFormModal={openFormModal} setOpenFormModal={setOpenFormModal} schema={schema} fields={fields}/>

    </section>
  );
}
