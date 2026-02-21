"use client";

import React, { useState } from 'react';
import { Trash2, X } from 'lucide-react';
import CanselBtn from '../ui/CanselBtn'; 

export default function DeleteModal({
  isOpen,
  setOpenModalDelete,
  itemName,
}) {

  const handleClose = () => {
    setOpenModalDelete(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] w-screen flex justify-center items-center bg-backgroundLayer ">
      <div className="bg-background2 dark:bg-background4 rounded-lg p-6 max-w-md w-full mx-4 shadow-xl transition-colors">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold  text-textBase">
            تأكيد الحذف
          </h2>
        </div>

        {/* Body */}
        <div className="space-y-4">
          <p className="text-textMain">
            هل أنت متأكد أنك تريد حذف <strong>{itemName}</strong>؟ 
             هذا الإجراء لا يمكن التراجع عنه.
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-end items-center gap-3 mt-6">
          <CanselBtn CloseFormModal={handleClose} />
          <button
            className="px-6 py-2 rounded-md font-medium transition-colors text-white cursor-not-allowed bg-red-600">
            حذف 
          </button>
        </div>
      </div>
    </div>
  );
}
