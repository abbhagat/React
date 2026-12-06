import React, {useMemo, useState} from 'react';
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
  createColumnHelper
} from '@tanstack/react-table';
import {COLUMNS} from './columns.js';
import MOCK_DATA from './MOCK_DATA.json';
import './BasicTable.css';
import { useDebounce } from './useDebounce';

export const BasicTable = () => {

  const data                              = useMemo(() => MOCK_DATA, []);
  const [sorting, setSorting]             = useState([]);
  const [globalFilter, setGlobalFilter]   = useState('');
  const [columnFilters, setColumnFilters] = useState([]);
  const debouncedFilter                   = useDebounce(globalFilter, 1000);
  const [pagination, setPagination]       = useState({
                                                                      pageIndex: 0,
                                                                      pageSize: 10
                                                                    });

  const [pageNumber, setPageNumber]       = useState('1');
  const [rowSelection, setRowSelection]   = useState({});
  const columnHelper                      = createColumnHelper();

  const selectionColumn = columnHelper.display({
    id: 'select',

    header: ({ table }) => (
      <input
        type="checkbox"
        checked={table.getIsAllPageRowsSelected()}
        ref={el => {
          if (el) {
            el.indeterminate = table.getIsSomePageRowsSelected();
          }
        }}
        onChange={table.getToggleAllPageRowsSelectedHandler()}
      />
    ),

    cell: ({ row }) => (
      <input
        type="checkbox"
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onChange={row.getToggleSelectedHandler()}
      />
    )
  });

  const columns                           = useMemo(() => [selectionColumn, ...COLUMNS],[]);

  const tableInstance = useReactTable({
    columns,
    data,
    state: {
      sorting,
      globalFilter: debouncedFilter,
      columnFilters,
      pagination,
      rowSelection
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    enableRowSelection: true,
    getRowId: row => String(row.id),
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  });

  const handleSubmitSelectedRows = async () => {
    console.log("Selected Rows:", tableInstance.getSelectedRowModel().rows.map(row => row.original));
    const selectedRows = tableInstance
      .getSelectedRowModel()
      .rows
      .map(row => row.original);

    if (selectedRows.length === 0) {
      alert("Please select at least one row");
      return;
    }

    try {
      const response = await fetch("/api/users/selected", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(selectedRows),
      });

      if (!response.ok) {
        throw new Error("Failed to submit selected rows");
      }

      const result = await response.json();

      console.log("API Response:", result);
      alert("Selected rows submitted successfully!");

      // Clear selection after successful submission
      setRowSelection({});

    } catch (error) {
      console.error("Error submitting selected rows:", error);
      alert("Error submitting selected rows");
    }
  };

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
        <button onClick={handleSubmitSelectedRows} disabled={Object.keys(rowSelection).length === 0}>Submit Selected Rows ({Object.keys(rowSelection).length}) </button>
        {/*Setting the page size for pagination*/}
        <div className="page-size">
          <label>Rows per page: </label>
          <select value={tableInstance.getState().pagination.pageSize} onChange={e => tableInstance.setPageSize(Number(e.target.value))}>
            {
              [5, 10, 20, 50, 100].map(size => (<option key={size} value={size}> {size}</option>))
            }
          </select>
        </div>
        {/*Pagination logic being below*/}
        <div className="pagination">

          <button onClick={() => tableInstance.previousPage()} disabled={!tableInstance.getCanPreviousPage()}>Previous</button>
          <span>
            Page {tableInstance.getState().pagination.pageIndex + 1} {' '}of{' '} {tableInstance.getPageCount()}
          </span>

          <button onClick={() => tableInstance.nextPage()} disabled={!tableInstance.getCanNextPage()}>Next</button>

          <div className="page-navigation">
            <input type="number" min="1" max={tableInstance.getPageCount()} value={pageNumber} onChange={e => setPageNumber(e.target.value)} placeholder="Page number"/>
            <button onClick={() => {
                                     const page = Number(pageNumber);
                                     if (Number.isInteger(page) && page >= 1 && page <= tableInstance.getPageCount()) {
                                       tableInstance.setPageIndex(page - 1);
                                     }
                                  }
                            }
            >
            Go
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
