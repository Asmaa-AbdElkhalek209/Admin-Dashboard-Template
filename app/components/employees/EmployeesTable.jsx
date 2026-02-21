"use client";

import { MoreVertical, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import FiltersBar from '../shared/FiltersBar';
import TableLayout from "../shared/TableLayout";
import EditIcon from './../icons/EditIcon';
import FormModal from './../shared/FormModal';
import { z } from "zod";
import DeleteModal from './../shared/DeleteModal';


export default function EmployeesTable() {
  const [openFormModal, setOpenFormModal] = useState(false);
  const [dataForm, setDataForm] = useState({});
  const [openModalDelete,setOpenModalDelete]=useState(false);

  const employees = [
    { id: 1, name: 'فاطمة عزيز', job: 'مبرمج', department: "تقنية", status: 'نشط', checkbox: true, date: "25 أكتوبر", phone: "01000000000" },
    { id: 2, name: 'علي محمد', job: 'مصمم', department: "تصميم", status: 'مؤجل', checkbox: false, date: "12 نوفمبر", phone: "01111111111" },
    { id: 3, name: 'محمد سامي', job: 'محاسب', department: "مالية", status: 'مؤجل', checkbox: false, date: "10 ديسمبر", phone: "01222222222" },
  ];

  const employeeFields = [
    { name: "name", label: "اسم الموظف", type: "text", width: "full" },
    { name: "job", label: "المسمى الوظيفي", type: "text", width: "half" },
    { name: "department", label: "القسم", type: "text", width: "half" },
    { name: "phone", label: "رقم الهاتف", type: "text", width: "half" },
    { name: "date", label: "تاريخ التعيين", type: "date", width: "half" },
  ];

  const employeeSchema = z.object({
    name: z.string().min(1, "اسم الموظف مطلوب"),
    job: z.string().min(1, "المسمى الوظيفي مطلوب"),
    department: z.string().min(1, "القسم مطلوب"),
    phone: z.string().min(1, "رقم الهاتف مطلوب").regex(/^01[0125][0-9]{8}$/, "رقم الهاتف غير صالح"),
    date: z.string().min(1, "تاريخ التعيين مطلوب"),
  });

  const [employeeData, setEmployeeData] = useState(employees);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const toggleStatus = (id, checked) => {
    setEmployeeData(prev =>
      prev.map(emp =>
        emp.id === id
          ? { ...emp, checkbox: checked, status: checked ? 'نشط' : 'مؤجل' }
          : emp
      )
    );
  };

  const filteredEmployees = employeeData.filter(emp => {
    const matchesSearch = emp.name.includes(search);
    const matchesStatus = statusFilter === "all" ? true : emp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredEmployees.slice(indexOfFirstItem, indexOfLastItem);

  const columns = [
    { label: "المعرّف" },
    { label: "اسم الموظف" },
    { label: "المسمى الوظيفي" },
    { label: "القسم" },
    { label: "تاريخ التعيين" },
    { label: "رقم الهاتف" },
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
        nameTable={"موظف "}
      />

      <TableLayout
        columns={columns}
        totalItems={filteredEmployees.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
      >
        {currentItems.map(emp => (
          <tr key={emp.id} className="border-b border-border hover:bg-hoverRow">

            <td className="py-3 text-textMain">{emp.id}</td>
            <td className="py-3 text-textMain">{emp.name}</td>
            <td className="py-3 text-textMain">{emp.job}</td>
            <td className="py-3 text-textMain">{emp.department}</td>
            <td className="py-3 text-textMain">{emp.date}</td>
            <td className="py-3 text-textMain">{emp.phone}</td>

            <td className="py-5 text-center">
              <div className="flex justify-center w-full">
                <div className="flex items-center gap-3 flex-row-reverse" dir="ltr">
                <Switch
                  id={`status-${emp.id}`}
                  checked={emp.checkbox}
                  onCheckedChange={(val) => toggleStatus(emp.id, val)}
                  className={`border border-border ${emp.checkbox ? 'bg-textMain' : 'bg-transparent'}`}
                />
                <Label
                  htmlFor={`status-${emp.id}`}
                  className={`cursor-pointer text-sm sm:text-base font-medium ${emp.checkbox ? 'text-green-500' : 'text-red-500'}`}
                >
                  {emp.status}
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
     <FormModal nameForm={"موظف"} setDataForm={setDataForm}  openFormModal={openFormModal} setOpenFormModal={setOpenFormModal} schema={employeeSchema} fields={employeeFields}/>
     </section>
  );
}
