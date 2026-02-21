'use client'

import * as React from 'react'
import { ChevronDown, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { ar } from 'date-fns/locale'

import { Button } from '@/components/ui/button'
import { Calendar as CalendarComponent } from '@/components/ui/calendar'
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'

export function DatePicker({
  value,
  onChange,
  placeholder = 'اختر التاريخ',
  disabled = false,
}) {
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="default"
          disabled={disabled}
          className="
            justify-between gap-2 
            h-10 
            px-3 sm:px-4
            rounded-sm
            cursor-pointer
            bg-transparent border-2 border-border text-textMain
            font-poppins font-normal text-sm sm:text-base hover:bg-transparent
          "
        >
          {/* Calendar icon + text */}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>
              {value ? format(value, 'dd MMMM yyyy', { locale: ar }) : placeholder}
            </span>
          </div>

          {/* Chevron icon */}
          <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0" align="start">
        <CalendarComponent
          mode="single"
          selected={value}
          onSelect={(date) => {
            if (onChange) onChange(date)
            setOpen(false)
          }}
          disabled={disabled}
        />
      </PopoverContent>
    </Popover>
  )
}
