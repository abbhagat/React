import React, {useMemo, useState} from 'react';
import {flexRender, getCoreRowModel, getSortedRowModel, getFilteredRowModel, useReactTable } from '@tanstack/react-table';
import {COLUMNS} from './columns.js';
import MOCK_DATA from './MOCK_DATA.json';
import './BasicTable.css';
import { useDebounce } from './useDebounce';

export const BasicTable = () => {

  const columns                           = useMemo(() => COLUMNS,   []);
  const data                              = useMemo(() => MOCK_DATA, []);
  const [sorting, setSorting]             = useState([]);
  const [globalFilter, setGlobalFilter]   = useState('');
  const [columnFilters, setColumnFilters] = useState([]);
  const debouncedFilter                   = useDebounce(globalFilter, 1000);

  const tableInstance = useReactTable({
    columns,
    data,
    state: {
      sorting,
      globalFilter: debouncedFilter,
      columnFilters
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel()
  });

  return (
    <>
      <div className="table-container">

        {/* Global Search */}
        <input type="text" value={globalFilter ?? ''} onChange={(e) => setGlobalFilter(e.target.value)} placeholder="Search all columns..." className="global-filter"/>

        <table>

          <thead>
          {
            tableInstance.getHeaderGroups()
                         .map((headerGroup) => (
                                                 <tr key={headerGroup.id}>
                                                   {
                                                     headerGroup.headers
                                                                .map((header) => (
                                                                    <th key={header.id}
                                                                        onClick={header.column.getToggleSortingHandler()}
                                                                        className={header.column.getCanSort() ? 'sortable' : ''}
                                                                    >
                                                                                  {
                                                                                    flexRender(header.column.columnDef.header, header.getContext())
                                                                                  }
                                                                                  {
                                                                                    {
                                                                                      asc:  '🔼',
                                                                                      desc: '🔽'
                                                                                    }[header.column.getIsSorted()] ?? null
                                                                                  }
                                                                                </th>
                                                                              )
                                                                            )
                                                   }
                                                 </tr>
                                                )
                                              )
          }
          {/* Individual column filters */}
          <tr>
            {
              tableInstance.getHeaderGroups()[0].headers.map(header => (
                             <th key={header.id}>
                               {
                                 header.column.getCanFilter() && (
                                       <input type="text" value={String(header.column.getFilterValue() ?? '')} onChange = {e => header.column.setFilterValue(e.target.value)}
                                              placeholder={`Filter ${header.column.id}`}
                                              className="column-filter"
                                       />
                                 )
                               }
                             </th>
                            ))
            }
          </tr>
          </thead>

          <tbody>
          {
            tableInstance.getRowModel().rows
                        .map((row) => (
                              <tr key={row.id}>
                                {
                                  row.getVisibleCells()
                                     .map((cell) => (
                                                               <td key={cell.id}>
                                                                 {
                                                                   flexRender(cell.column.columnDef.cell, cell.getContext())
                                                                 }
                                                               </td>
                                                           ))
                                }
                              </tr>
                            )
                           )
          }
          </tbody>

          <tfoot>
          {
            tableInstance.getFooterGroups()
                         .map(footerGroup => (
                                 <tr key={footerGroup.id}>
                                   {
                                     footerGroup.headers
                                                .map(header => (
                                                               <td key={header.id}>
                                                                 {
                                                                   flexRender(header.column.columnDef.footer, header.getContext())
                                                                 }
                                                               </td>
                                                              )
                                                            )
                                   }
                                 </tr>
                          ))
          }
          </tfoot>
        </table>
      </div>
    </>
  );
};
