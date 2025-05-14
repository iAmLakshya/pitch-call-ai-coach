'use client';

import * as React from 'react';
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import {
  ArrowUpDown,
  ChevronDown,
  DeleteIcon,
  EyeIcon,
  MoreHorizontal,
  Trash2Icon,
} from 'lucide-react';

import { Button } from '@/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/ui/dropdown-menu';
import { Input } from '@/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/ui/table';
import { Agent, HttpMethod, PaginationResult, UserCallDetails } from '@/types';
import { useApi } from '@/hooks/use-api';
import { Avatar, AvatarFallback, AvatarImage } from '@/ui/avatar';
import { formatTime } from '@/utils/format-time';

export function CallListDataTable() {
  const { data } = useApi<any, PaginationResult<UserCallDetails>>(
    '/me/calls',
    HttpMethod.GET,
    { autoFetch: true }
  );
  // Define table state
  // const [pageIndex, setPageIndex] = React.useState(0);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  // Define columns
  const columns: ColumnDef<UserCallDetails>[] = [
    {
      accessorKey: 'agent',
      header: 'VC',
      cell: ({ row }) => {
        const agent = row.getValue('agent') as Agent;
        return (
          <div className="flex  items-center">
            <Avatar className="size-12">
              <AvatarImage
                src={agent?.displayImage || ''}
                className="size-12 rounded-full"
              />
              <AvatarFallback>
                <span className="text-sm font-semibold uppercase">
                  {agent?.name?.charAt(0) || ''}
                </span>
              </AvatarFallback>
            </Avatar>
            <div className=" flex-1" style={{ paddingLeft: 10 }}>
              <span className="block text-semibold"> {agent?.name}</span>
              <span
                className="block text-xs text-gray-600 truncate line-clamp-1 max-w-xs"
                style={{ maxWidth: '20rem' }}
              >
                {agent?.description}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: 'platform',
      header: 'Platform',
      cell: ({ row }) => <div>{row.getValue('platform')}</div>,
    },
    {
      accessorKey: 'duration',
      header: ({ column }) => {
        return (
          <span
            className="flex gap-1.5 items-center cursor-pointer "
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Duration
            <ArrowUpDown className="ml-2 h-4 w-4 " />
          </span>
        );
      },
      cell: ({ row }) => <div>{formatTime(row.getValue('duration') || 0)}</div>,
    },

    {
      accessorKey: 'score',
      header: ({ column }) => {
        return (
          <span
            className="flex gap-1.5 items-center cursor-pointer"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Pitch Score
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </span>
        );
      },
      cell: ({ row }) => <div>{row.getValue('score') || '---'}</div>,
    },
    {
      accessorKey: 'id',
      header: 'Action',
      cell: ({ row }) => (
        <div>
          <Button variant="ghost" className="mr-2">
            <a
              href={`/calls/${row.getValue('id')}`}
              className="flex items-center justify-center gap-1"
              target="_blank"
              rel="noreferrer"
            >
              <EyeIcon /> View
            </a>
          </Button>
          <Button
            variant="ghost"
            onClick={() => console.log('Delete')}
            className="mr-2"
          >
            <Trash2Icon />
            Delete
          </Button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: data?.data || [],
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input placeholder="Search ..." className="max-w-sm" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Columns <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} of{' '}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
