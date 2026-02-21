'use client';

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from "@/components/ui/select";
import { Search } from "lucide-react";
import AddProjectButton from '../ui/AddProjectButton';

export default function FiltersBar({nameTable, search, setSearch, statusFilter, setStatusFilter ,setOpenFormModal,openFormModal,hiddenAddBtn}) {

  const handleOpenModal=()=>{setOpenFormModal(true)
    console.log("openFormModal"+openFormModal);
    
  };


  return (
    <div className="w-full flex flex-col py-4 md:flex-row items-center justify-between gap-4 font-poppins rounded-md">

      <div className="flex flex-1 flex-col md:flex-row items-center gap-4 w-full ">

        {/* Search */}
        <div className="relative flex  md:w-[40%]">
          <Input
            placeholder="ابحث عن اسم المشروع / العميل"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="no-focus w-full h-12 px-4 pr-12 text-right bg-transparent border border-border text-textMain rounded-md placeholder:text-[#777] text-[16px]"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-textMain" size={20} />
          <Button className="hover:bg-primary absolute left-0 top-1/2 -translate-y-1/2 h-12 px-4 rounded-md bg-primary text-[16px] font-normal text-white">
            بحث
          </Button>
        </div>

        {/* Filter */}
        <Select value={statusFilter} onValueChange={setStatusFilter} className="flex-none w-full md:w-[30%]">
          <SelectTrigger className="h-12 text-[16px] w-[10%] rounded-md bg-transparent border border-border text-textMain flex flex-row-reverse justify-between px-4">
            <SelectValue placeholder="الكل" />
          </SelectTrigger>
          <SelectContent className="bg-border text-[16px]">
            <SelectItem value="all">الكل</SelectItem>
            <SelectItem value="نشط">نشط</SelectItem>
            <SelectItem value="مؤجل">مؤجل</SelectItem>
          </SelectContent>
        </Select>

      </div>
      
     {hiddenAddBtn !=="trash&messages" &&
      <div className="flex-none w-full md:w-auto">
        <AddProjectButton onOpen={handleOpenModal} nameTable={nameTable} />
      </div>
       }

    </div>
  );
}
