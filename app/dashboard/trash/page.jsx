import React from 'react'
import Header from '../../components/shared/Header';
import TrashTable from '@/app/components/trash/TrashTable';

export default function page() {
  return (
    <div className="w-full flex flex-col gap-9 p-4 sm:p-6 md:p-8 bg-transparent">
      <Header title='المهملات'/>
      <TrashTable />
    </div>
  )
}
