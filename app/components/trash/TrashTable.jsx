"use client";

import { Trash2, Edit2 } from 'lucide-react';
import React, { useState } from 'react';
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import FiltersBar from '../shared/FiltersBar';
import TableLayout from "../shared/TableLayout";
import EditIcon from './../icons/EditIcon';

export default function TrashTable() {

  const trashItems = [
    { id: 1, checkbox: true, itemName: 'أحمد علي', itemType: 'موظف', section: "الموارد البشرية", deleteDate: "15/12/2025", responsible: "علي احمد" },
    { id: 2, checkbox: false, itemName: ' اسماء عبدالخالق', itemType: 'مهمة', section: "القسم ب", deleteDate: "10/12/2025", responsible: "محمد خالد" },
    { id: 3, checkbox: true, itemName: 'مريم سعيد', itemType: 'موظف', section: "الموارد البشرية", deleteDate: "12/12/2025", responsible: "سارة محمود" }
  ];

  const [trashData, setTrashData] = useState(trashItems);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const toggleStatus = (id, checked) => {
    setTrashData(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, checkbox: checked }
          : item
      )
    );
  };

  const filteredItems = trashData.filter(item => {
    const matchesSearch =
      item.itemName.includes(search) ||
      item.itemType.includes(search) ||
      item.section.includes(search);

    return matchesSearch;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

  const columns = [
    { label: "المعرّف" },
    { label: "اسم  العنصر" },
    { label: "نوع  العنصر" },
    { label: "القسم / الجهة" },
    { label: "تاريخ  الحذف" },
    { label: "الموظف  المسؤول" },
    { label: "الحالة" },
    { label: "الإجراءات" },
  ];

  return (
    <section className='bg-background4 flex flex-col gap-5 p-4 md:p-6 rounded-xl'>

      <FiltersBar
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        hiddenAddBtn="trash&messages"
      />

      <TableLayout
        columns={columns}
        totalItems={filteredItems.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={itemsPerPage}
      >

        {currentItems.map(item => (
          <tr key={item.id} className="border-b border-border hover:bg-hoverRow transition">

            {/* ID */}
            <td className="py-3 text-textMain">
              {item.id}
            </td>

            {/* Item Name */}
            <td className="py-3 text-textMain">
              {item.itemName}
            </td>

            {/* Item Type */}
            <td className="py-3 text-textMain">
              {item.itemType}
            </td>

            {/* Section */}
            <td className="py-3 text-textMain">
              {item.section}
            </td>

            {/* Delete Date */}
            <td className="py-3 text-textMain">
              {item.deleteDate}
            </td>

            {/* Responsible */}
            <td className="py-3 text-textMain">
              {item.responsible}
            </td>

            {/* Status */}
            <td className="py-5 text-center">
              <div className="flex justify-center w-full">
                <div className="flex items-center gap-3 flex-row-reverse" dir="ltr">
                  
                  <Switch
                    id={`status-${item.id}`}
                    checked={item.checkbox}
                    onCheckedChange={(val) => toggleStatus(item.id, val)}
                    className={`border border-border ${
                      item.checkbox ? 'bg-textMain' : 'bg-transparent'
                    }`}
                  />

                  <Label
                    htmlFor={`status-${item.id}`}
                    className={`cursor-pointer text-sm sm:text-base font-medium ${
                      item.checkbox ? 'text-green-500' : 'text-red-500'
                    }`}
                  >
                    {item.checkbox ? "قابل للاسترجاع" : "محذوف نهائيًا"}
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
