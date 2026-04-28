"use client";

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState
} from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { useMemo, useState } from "react";
import type { DistrictAggregate } from "@education/domain";
import { formatRubles, formatScore, studyFormLabel } from "@education/domain";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";

type DistrictRatingTableProps = {
  readonly districts: readonly DistrictAggregate[];
};

export function DistrictRatingTable({ districts }: DistrictRatingTableProps): React.ReactNode {
  const [sorting, setSorting] = useState<SortingState>([{ id: "opportunityScore", desc: true }]);
  const [globalFilter, setGlobalFilter] = useState("");
  const data = useMemo(() => [...districts], [districts]);
  const columns = useMemo<ColumnDef<DistrictAggregate>[]>(() => createColumns(), []);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  });

  return (
    <div className="grid gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          className="max-w-sm"
          placeholder="Фильтр по району или направлению"
          value={globalFilter}
          onChange={(event) => setGlobalFilter(event.target.value)}
        />
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>
            Страница {table.getState().pagination.pageIndex + 1} из {table.getPageCount()}
          </span>
          <Button disabled={!table.getCanPreviousPage()} type="button" variant="outline" onClick={() => table.previousPage()}>
            Назад
          </Button>
          <Button disabled={!table.getCanNextPage()} type="button" variant="outline" onClick={() => table.nextPage()}>
            Вперед
          </Button>
        </div>
      </div>

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

const sortableHeader = (title: string, columnId: string): ColumnDef<DistrictAggregate>["header"] =>
  ({ table }) => {
    const column = table.getColumn(columnId);

    return (
      <Button className="-ml-3" type="button" variant="ghost" onClick={() => column?.toggleSorting(column.getIsSorted() === "asc")}>
        {title}
        <ArrowUpDown className="h-4 w-4" />
      </Button>
    );
  };

const createColumns = (): ColumnDef<DistrictAggregate>[] => [
  {
    accessorKey: "district",
    header: sortableHeader("Район", "district")
  },
  {
    accessorKey: "totalPlaces",
    header: sortableHeader("Места", "totalPlaces")
  },
  {
    accessorKey: "campusesCount",
    header: sortableHeader("Корпуса", "campusesCount")
  },
  {
    accessorKey: "averagePrice",
    header: sortableHeader("Средняя цена", "averagePrice"),
    cell: ({ row }) => formatRubles(row.original.averagePrice)
  },
  {
    accessorKey: "demandScore",
    header: sortableHeader("Спрос", "demandScore"),
    cell: ({ row }) => formatScore(row.original.demandScore)
  },
  {
    accessorKey: "popularDirections",
    header: "Популярные направления",
    cell: ({ row }) => row.original.popularDirections.join(", ")
  },
  {
    accessorKey: "studyForms",
    header: "Формы",
    cell: ({ row }) => row.original.studyForms.map((form) => studyFormLabel[form]).join(", ")
  },
  {
    accessorKey: "opportunityScore",
    header: sortableHeader("Индекс", "opportunityScore"),
    cell: ({ row }) => <strong>{formatScore(row.original.opportunityScore)}</strong>
  }
];
