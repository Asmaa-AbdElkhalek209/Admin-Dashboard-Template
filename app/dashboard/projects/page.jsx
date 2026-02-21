"use client";

import React from 'react';
import Header from "../../components/shared/Header";
import CardsSections from '../../components/shared/CardsSections';
import { Rocket, SquareKanban, Archive } from "lucide-react";
import ProjectsTable from './../../components/projects/ProjectsTable';

export default function Page() {
  const cards = [
    { 
      label: 'عدد المشاريع', 
      count: 55, 
      percentage: '+2.5', 
      color: '#1E9E6C',
      icon: <SquareKanban className="w-6 sm:w-8 md:w-13 text-primary" />
    },
    { 
      label: 'عدد المشاريع النشطة', 
      count: 34, 
      percentage: '+3.24', 
      color: '#1E9E6C',
      icon: <Rocket className="w-6 sm:w-8 md:w-13 text-primary" />
    }, 
    { 
      label: 'عدد المشاريع المؤرشفة', 
      count: 12, 
      percentage: '+1.1', 
      color: '#F56B6B',
      icon: <Archive className="w-6 sm:w-8 md:w-13 text-primary" />
    },  
  ];

  return (
    <div className="w-full flex flex-col gap-9 p-4 sm:p-6 md:p-8 bg-transparent">
      <Header title='المشاريع' />
      <CardsSections cards={cards} />
      <ProjectsTable />
    </div>
  );
}
