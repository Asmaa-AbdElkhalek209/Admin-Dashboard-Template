"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import InputWithLabel from "./../ui/InputWithLabel";
import TextareaFiled from './../ui/TextareaFiled';
import AddBtn from './../ui/AddBtn';
import CanselBtn from './../ui/CanselBtn';
import { X } from "lucide-react";


export default function FormModal({ nameForm, setOpenFormModal, openFormModal ,fields, schema,setDataForm}) {


  const { register, handleSubmit, formState: { errors } ,reset} = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur"
  });

  const onSubmit = (data) => {
    if (data.descriptionFile && data.descriptionFile.length > 0) {
      data.descriptionFile = Array.from(data.descriptionFile);
    }
    console.log("Form Data:", data);
    setDataForm(data)
    //api
    reset();
    CloseFormModal()
    
  };
   const CloseFormModal = () => {setOpenFormModal(false)
  reset();
  };

  return (
    openFormModal && (
      <div className="bg-backgroundLayer fixed inset-0 z-[110] w-screen h-screen flex justify-center items-center overflow-auto py-20">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col bg-background2 rounded-lg min-w-[40%] max-w-3xl mx-auto p-6"
        >
          <div className="flex justify-between items-center py-5 mb-4 px-4 text-textBase">
            <h2 className="text-2xl font-semibold font-poppins ">
              إضافة {nameForm}
            </h2>
            <button type="button" onClick={CloseFormModal}>
              <X size={28} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {fields.map((field) => {
              if (field.type === "textarea") {
                return (
                  <div key={field.name} className="col-span-2">
                    <TextareaFiled
                      name={field.name}
                      label={field.label}
                      register={register}
                      error={errors[field.name]?.message} 
                    />
                  </div>
                );
              } else {
                return (
                  <div
                    key={field.name}
                    className={field.width === "full" ? "col-span-2" : "col-span-2 lg:col-span-1"}
                  >
                    <InputWithLabel
                      label={field.label}
                      type={field.type}
                      name={field.name} 
                      register={register}
                      error={errors[field.name]?.message}
                    />
                  </div>
                );
              }
            })}
          </div>

          <div className="flex justify-end items-center gap-3 mt-6">
            <CanselBtn CloseFormModal={CloseFormModal} />
            <AddBtn text={nameForm} />
          </div>
        </form>
      </div>
    )
  );
}