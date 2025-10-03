import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";

function formatDate(date) {
  if (!date) {
    return ""
  }

  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })
}

function isValidDate(date) {
  if (!date) {
    return false
  }
  return !isNaN(date.getTime())
}

function MonthYearSelect() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState(
    new Date("2025-06-01")
  )
  const [month, setMonth] = React.useState(date)
  const [value, setValue] = React.useState(formatDate(date))
  
  const handleDropdown=()=>{
    console.log("Dropdown clicked");
    setOpen(!open);
  };

  return (
    <div className="flex flex-col gap-3">
      <Label htmlFor="date" className="px-1">
        Subscription Date
      </Label>
      <Button onClick={()=>{handleDropdown()}}>Select Month & Year </Button>
      <div>
              <div>
                
              </div>
            </div>
    </div>
  )
}

export default MonthYearSelect;
