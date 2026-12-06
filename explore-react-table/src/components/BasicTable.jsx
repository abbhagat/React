import React, {useMemo} from 'react';
import {flexRender, getCoreRowModel, useReactTable} from '@tanstack/react-table';
import {COLUMNS} from './columns.js';
import MOCK_DATA from './MOCK_DATA.json';
import './BasicTable.css';

export const BasicTable = () => {

  const columns = useMemo(() => COLUMNS,   []);
  const data    = useMemo(() => MOCK_DATA, []);

  const tableInstance = useReactTable({
    columns,
    data,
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
                                                                                <th key={header.id}>
                                                                                  {
                                                                                    flexRender(header.column.columnDef.header, header.getContext())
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
