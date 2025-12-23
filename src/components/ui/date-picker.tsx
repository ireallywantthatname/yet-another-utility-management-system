"use client"

import * as React from "react"
import { format, parseISO } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

export interface DatePickerProps {
    date?: Date
    onDateChange?: (date: Date | undefined) => void
    placeholder?: string
    className?: string
    disabled?: boolean
}

export function DatePicker({
    date,
    onDateChange,
    placeholder = "Pick a date",
    className,
    disabled = false,
}: DatePickerProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    disabled={disabled}
                    data-empty={!date}
                    className={cn(
                        "w-70 justify-start text-left font-normal data-[empty=true]:text-muted-foreground",
                        className
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>{placeholder}</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={onDateChange} />
            </PopoverContent>
        </Popover>
    )
}

/**
 * FormDatePicker - A date picker that works with ISO string values (YYYY-MM-DD)
 * Ideal for use with form state that stores dates as strings
 */
export interface FormDatePickerProps {
    value?: string
    onChange?: (value: string) => void
    placeholder?: string
    className?: string
    disabled?: boolean
    id?: string
}

export function FormDatePicker({
    value,
    onChange,
    placeholder = "Pick a date",
    className,
    disabled = false,
    id,
}: FormDatePickerProps) {
    const date = value ? parseISO(value) : undefined

    const handleDateChange = (newDate: Date | undefined) => {
        if (onChange) {
            onChange(newDate ? format(newDate, "yyyy-MM-dd") : "")
        }
    }

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    id={id}
                    variant="outline"
                    disabled={disabled}
                    data-empty={!date}
                    className={cn(
                        "w-full justify-start text-left font-normal data-[empty=true]:text-muted-foreground",
                        className
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>{placeholder}</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={handleDateChange} />
            </PopoverContent>
        </Popover>
    )
}

export interface DateOfBirthPickerProps {
    date?: Date
    onDateChange?: (date: Date | undefined) => void
    placeholder?: string
    className?: string
    disabled?: boolean
    startYear?: number
    endYear?: number
}

export function DateOfBirthPicker({
    date,
    onDateChange,
    placeholder = "Pick your date of birth",
    className,
    disabled = false,
    startYear = 1900,
    endYear = new Date().getFullYear(),
}: DateOfBirthPickerProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    disabled={disabled}
                    data-empty={!date}
                    className={cn(
                        "w-70 justify-start text-left font-normal data-[empty=true]:text-muted-foreground",
                        className
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>{placeholder}</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={onDateChange}
                    captionLayout="dropdown"
                    defaultMonth={date}
                    startMonth={new Date(startYear, 0)}
                    endMonth={new Date(endYear, 11)}
                />
            </PopoverContent>
        </Popover>
    )
}

export interface DateRangePickerProps {
    dateRange?: DateRange
    onDateRangeChange?: (range: DateRange | undefined) => void
    placeholder?: string
    className?: string
    disabled?: boolean
    numberOfMonths?: number
}

export function DateRangePicker({
    dateRange,
    onDateRangeChange,
    placeholder = "Pick a date range",
    className,
    disabled = false,
    numberOfMonths = 2,
}: DateRangePickerProps) {
    const formatDateRange = () => {
        if (!dateRange?.from) return null
        if (!dateRange.to) return format(dateRange.from, "LLL dd, y")
        return `${format(dateRange.from, "LLL dd, y")} - ${format(dateRange.to, "LLL dd, y")}`
    }

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    disabled={disabled}
                    data-empty={!dateRange?.from}
                    className={cn(
                        "w-75 justify-start text-left font-normal data-[empty=true]:text-muted-foreground",
                        className
                    )}
                >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formatDateRange() || <span>{placeholder}</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={onDateRangeChange}
                    numberOfMonths={numberOfMonths}
                />
            </PopoverContent>
        </Popover>
    )
}
