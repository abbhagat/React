import React, {useMemo, useState} from 'react';
import {flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import {COLUMNS} from './columns.js';
import MOCK_DATA from './MOCK_DATA.json';
import './BasicTable.css';

export const BasicTable = () => {

  const columns = useMemo(() => COLUMNS,   []);
  const data    = useMemo(() => MOCK_DATA, []);
  const [sorting, setSorting] = useState([]);

  const tableInstance = useReactTable({
    columns,
    data,
    state: {
      sorting
    },
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <>
      <div className="table-container">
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
