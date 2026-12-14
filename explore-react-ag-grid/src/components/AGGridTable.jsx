import React, {useMemo, useState} from "react";
import {AgGridReact} from 'ag-grid-react';
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import {MakeCellComponent} from "./MakeCellComponent.jsx";

export const AGGridTable = () => {

  // Row Data
  const [rowData, setRowData] = useState([
    {make: "Tesla", model: "Model Y", price: 64950, electric: true},
    {make: "Ford", model: "F Series", price: 33850, electric: false},
    {make: "Toyota", model: "Corolla", price: 29600, electric: false}
  ]);

  const defaultColDef = useMemo( () => {
    return {
      flex: 1,
      filter: true
    }
  })

  // Column Definitions : Defines columns to be displayed
  const [colDefs, setColDefs] = useState([
    {
      field: "make",
      // valueGetter: p => p.data.make + '-' + p.data.price,
      cellRenderer: MakeCellComponent,
      headerName: "Company",
      flex: 2
    },
    {
      field: "model",
      headerName: "Model",
    },
    {
      field: "price",
      headerName: "Price",
      valueFormatter: p => "$ " + p.value.toLocaleString(),
    },
    {
      field: "electric",
      headerName: "IsElectric",
    },
  ]);

  return (
    <div className={'ag-theme-quartz'} style={{height:500}}>
      <AgGridReact
        rowData={rowData}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}>
      </AgGridReact>
    </div>
  )
}
