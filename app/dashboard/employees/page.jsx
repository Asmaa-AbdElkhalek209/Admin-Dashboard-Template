import React from 'react'
import Header from '../../components/shared/Header';
import EmployeesTable from './../../components/employees/EmployeesTable';

export default function page() {

  return (
    <div className="w-full flex flex-col gap-9 p-4 sm:p-6 md:p-8 bg-transparent">
      <Header title='الموظفين'/>
      <EmployeesTable />
    </div>
  )
}
