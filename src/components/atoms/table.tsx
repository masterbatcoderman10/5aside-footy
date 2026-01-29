import * as React from "react"

import {
  Table as ShadcnTable,
  TableBody as ShadcnTableBody,
  TableCaption as ShadcnTableCaption,
  TableCell as ShadcnTableCell,
  TableFooter as ShadcnTableFooter,
  TableHead as ShadcnTableHead,
  TableHeader as ShadcnTableHeader,
  TableRow as ShadcnTableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

type TableProps = React.ComponentProps<typeof ShadcnTable>

function Table({ className, ...props }: TableProps) {
  return (
    <ShadcnTable
      className={cn("text-foreground", className)}
      {...props}
    />
  )
}

const TableHeader = ShadcnTableHeader
const TableBody = ShadcnTableBody
const TableFooter = ShadcnTableFooter
const TableRow = ShadcnTableRow
const TableHead = ShadcnTableHead
const TableCell = ShadcnTableCell
const TableCaption = ShadcnTableCaption

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
}
