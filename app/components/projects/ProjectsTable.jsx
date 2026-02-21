"use client";

import { MoreVertical, Trash2, Plus } from 'lucide-react';
import React, { useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import Image from 'next/image';
import userImg from '../../assets/user.jpg';
import FiltersBar from '../shared/FiltersBar';
import TableLayout from "../shared/TableLayout";
import EditIcon from './../icons/EditIcon';
import FormModal from './../shared/FormModal';
import { z } from "zod";
import DeleteModal from './../shared/DeleteModal';

export default function ProjectsTable() {
  const [openFormModal,setOpenFormModal]=useState(false);
  const [dataForm,setDataForm]=useState({});
  const [openModalDelete,setOpenModalDelete]=useState(false);



  const projects = [
    { id: 1, name: 'مهرجان الإبداع السنوي', category: 'زفاف', client: 'هبة عبدالله', avatarUrl: userImg, team: 'فريق إدارة المقاولات', status: 'نشط', statusColor: 'text-green-400', date: '25 أكتوبر', checkbox: true },
    { id: 2, name: 'مهرجان الإبداع السنوي', category: 'مؤثر', client: 'هبة عبدالله', avatarUrl: userImg, team: 'فريق إدارة المقاولات', status: 'غير نشط', statusColor: 'text-red-400', date: '25 أكتوبر', checkbox: false },
  ];

  const [projectData, setProjectData] = useState(projects);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const toggleStatus = (id, checked) => {
    setProjectData(prev =>
      prev.map(p =>
        p.id === id
          ? {
              ...p,
              checkbox: checked,
              status: checked ? "نشط" : "غير نشط",
              statusColor: checked ? "text-green-400" : "text-red-400",
            }
          : p
      )
    );
  };

  const filteredProjects = projectData.filter((p) => {
    const matchesSearch = p.name.includes(search) || p.client.includes(search);
    const matchesStatus = statusFilter === "all" ? true : p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProjects.slice(indexOfFirstItem, indexOfLastItem);

  const columns = [
    { label: "المعرّف" },
    { label: "اسم المشروع" },
    { label: "فئة المشروع" },
    { label: "العميل" },
    { label: "الفريق المسؤول" },
    { label: "تاريخ الإضافة" },
    { label: "الحالة" },
    { label: "الإجراءات" },
  ];

  const fields = [
    { name: "projectName", label: "اسم المشروع", type: "text", width: "half" },
    { name: "projectCategory", label: "فئة المشروع", type: "text", width: "half" },
    { name: "clientName", label: "اسم العميل", type: "text", width: "half" },
    { name: "teamResponsible", label: "الفريق المسؤول", type: "text", width: "half" },
    { name: "startDate", label: "تاريخ البدء", type: "date", width: "half" },
    { name: "endDate", label: "تاريخ الانتهاء", type: "date", width: "half" },
    { name: "descriptionFile", label: "رفع صورة او فيديو ", type: "file", width: "full" },
    { name: "description", label: "الوصف", type: "textarea", width: "full" },
  ];
  
  const schema = z.object({
    projectName: z.string().min(1, "اسم المشروع مطلوب").min(2, "الاسم لا يقل عن حرفين"),
    projectCategory: z.string().min(1, "فئة المشروع مطلوبة").min(2, "لا يقل عن حرفين"),
    clientName: z.string().min(1, "اسم العميل مطلوب").min(2, "لا يقل عن حرفين"),
    teamResponsible: z.string().min(1, "الفريق المسؤول مطلوب").min(2, "لا يقل عن حرفين"),
    startDate: z.string().min(1, "تاريخ البدء مطلوب").regex(/^\d{4}-\d{2}-\d{2}$/, "الرجاء إدخال تاريخ صحيح"),
    endDate: z.string().min(1, "تاريخ الانتهاء مطلوب").regex(/^\d{4}-\d{2}-\d{2}$/, "الرجاء إدخال تاريخ صحيح"),
    descriptionFile: z.any().refine((files) => files?.length > 0, "الرجاء رفع صورة"),
    description: z.string().optional(),
  });
  

  return (
    <section className='bg-background4 flex flex-col gap-5 p-4 md:p-6 rounded-xl shadow-md'>
      
      <FiltersBar
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        openFormModal={openFormModal}
        setOpenFormModal={setOpenFormModal}
        nameTable={"مشروع"}
      />
      <TableLayout
        columns={columns}
        totalItems={filteredProjects.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
      >

        {currentItems.map((project) => (
          <tr key={project.id} className="border-b border-border hover:bg-hoverRow transition">

            <td className="py-3 text-textMain">{project.id}</td>
            <td className="py-3 text-textMain">{project.name}</td>
            <td className="py-3 text-textMain">{project.category}</td>
            <td className="py-3 text-center text-textMain">
                <div className="flex justify-center items-center gap-3 w-full">
                  <div className='w-10 h-10 sm:w-14 sm:h-14'>
                    <Image width={28} height={28} src={project.avatarUrl} alt={project.client} className="rounded-full object-cover w-full h-full" />
                  </div>
                  <span>{project.client}</span>
                </div>
              </td>


            <td className="py-3 text-textMain">{project.team}</td>
            <td className="py-3 text-textMain">{project.date}</td>

            <td className="py-5 text-center">
              <div className="flex justify-center w-full">
                <div className="flex items-center gap-3 flex-row-reverse" dir="ltr">

                <Switch
                  id={`status-${project.id}`}
                  checked={project.checkbox}
                  onCheckedChange={(val) => toggleStatus(project.id, val)}
                  className={` border border-border ${
                    project.checkbox ? 'bg-textMain' : 'bg-transparent'
                  }`}
                />

                  <Label
                    htmlFor={`status-${project.id}`}
                    className={`cursor-pointer text-sm sm:text-base font-medium ${
                    project.checkbox ? 'text-green-500' : 'text-red-500'
                     }`} >
                     {project.status}
                  </Label>

                </div>
              </div>
            </td>

            {/* الإجراءات */}
            <td className="py-3">
                <div className='flex justify-center items-center gap-1'>
              <button className='text-textMain hover:text-red-500' onClick={()=>setOpenModalDelete(true)}>
                <Trash2 className="w-5 h-5 me-3" />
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
      <FormModal nameForm={"مشروع"} setDataForm={setDataForm}  openFormModal={openFormModal} setOpenFormModal={setOpenFormModal} schema={schema} fields={fields}/>
    </section>
  );
}
