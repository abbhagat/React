import React, { useMemo, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { MakeCellComponent } from "./MakeCellComponent.jsx";

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

export const AGGridTable = () => {

  // Row Data
  const [rowData, setRowData] = useState([
    { make: "Tesla", model: "Model Y", price: 64950, electric: true },
    { make: "Ford", model: "F Series", price: 33850, electric: false },
    { make: "Toyota", model: "Corolla", price: 29600, electric: false },
    { make: "Isuzu", model: "Corolla", price: 29600, electric: true },
    { make: "Honda", model: "Corolla", price: 29600, electric: false },
    { make: "Hyundai", model: "Corolla", price: 29600, electric: true },
    { make: "Skoda", model: "Corolla", price: 29600, electric: true },
    { make: "Wagon-R", model: "Corolla", price: 29600, electric: false },
    { make: "Maruti", model: "Corolla", price: 29600, electric: false },
    { make: "Swift", model: "Corolla", price: 29600, electric: false },
    { make: "Dzire", model: "Corolla", price: 29600, electric: true },
    { make: "Mercedes", model: "Corolla", price: 29600, electric: false },
    { make: "BMW", model: "Corolla", price: 29600, electric: true },
    { make: "Lamborghini", model: "Corolla", price: 29600, electric: true },
    { make: "Bugatti", model: "Corolla", price: 29600, electric: false },
    { make: "Renault", model: "Corolla", price: 29600, electric: true },
    { make: "Innova", model: "Corolla", price: 29600, electric: true },
    { make: "Dzire", model: "Corolla", price: 29600, electric: true },
    { make: "Mercedes", model: "Corolla", price: 29600, electric: false },
    { make: "BMW", model: "Corolla", price: 29600, electric: true },
    { make: "Lamborghini", model: "Corolla", price: 29600, electric: true },
    { make: "Bugatti", model: "Corolla", price: 29600, electric: false },
    { make: "Renault", model: "Corolla", price: 29600, electric: true },
    { make: "Innova", model: "Corolla", price: 29600, electric: true },
    { make: "Rolls-Royce", model: "Corolla", price: 29600, electric: false }
  ]);

  // Default Column Definition
  const defaultColDef = useMemo(() => ({
    flex: 1,
    editable: true,
    filter: true,
    sortable: true,
    floatingFilter: true
  }), []);

  const rowClassRules = useMemo(() => ({
    'red-row': props => props.data.make === 'Toyota'
  }), []);

  // Column Definitions
  const [colDefs, setColDefs] = useState([
    {
      field: "make",
      cellRenderer: MakeCellComponent,
      headerName: "Company",
      flex: 1,
      cellEditor: 'agSelectCellEditor',
      cellEditorParams: {values : ['Tesla', 'Ford', 'Toyota']},
      checkboxSelection: true
    },
    {
      field: "model",
      headerName: "Model"
    },
    {
      field: "price",
      headerName: "Price",
      valueFormatter: props => "$ " + props.value.toLocaleString(),
      cellClassRules: {
        'green-cell' : props => props.value > 30000
      }
    },
    {
      field: "electric",
      headerName: "Is Electric"
    }
  ]);

  return (
    <div className={'ag-theme-quartz'} style={{ height: 500 }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
        pagination={true}
        paginationPageSize={5}
        rowSelection={"multiple"} paginationPageSizeSelector={[10, 20]} rowClassRules={rowClassRules}/>
    </div>
  );
};