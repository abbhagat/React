import {useEffect, useMemo, useRef, useState} from "react";
import {AgGridReact} from "ag-grid-react";
import 'ag-grid-enterprise';
import {AllEnterpriseModule} from "ag-grid-enterprise";
import {AllCommunityModule, ModuleRegistry} from "ag-grid-community";
import {CellRenderer} from "./CellRenderer.jsx";
// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule, AllEnterpriseModule]);

export const Athlete = () => {

  const gridRef = useRef(null);

  const [rowData, setRowData] = useState();

  const [colDefs, setColDefs] = useState([
    {field: 'athlete', cellRenderer: CellRenderer},
    {field: 'age'},
    {field: 'country'},
    {field: 'year'},
    {field: 'date'},
    {field: 'sport'},
    {field: 'gold'},
    {field: 'silver'},
    {field: 'bronze'},
    {field: 'total'}
  ]);

  const defaultColDef = useMemo(() => ({
    flex: 1,
    editable: true,
    filter: true,
    sortable: true,
    floatingFilter: true,
    enableRowGroup: true
  }), []);

  useEffect(() => {
    fetch('https://www.ag-grid.com/example-assets/olympic-winners.json')
      .then(result => result.json())
      .then(rowData => setRowData(rowData))
  }, [])

  return (
    <div className="ag-theme-alpine" style={{ height: '700px', width: '115%' }}>
      <AgGridReact ref={gridRef}
                   rowData={rowData}
                   animateRows={true}
                   columnDefs={colDefs}
                   pagination={true}
                   paginationPageSize={50}
                   paginationPageSizeSelector={[50, 100, 200, 500, 1000]}
                   defaultColDef={defaultColDef}/>
    </div>
  );
}