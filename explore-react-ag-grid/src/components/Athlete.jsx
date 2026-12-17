import {useEffect, useMemo, useRef, useState} from "react";
import {AgGridReact} from "ag-grid-react";
import 'ag-grid-enterprise';
import {AllEnterpriseModule} from "ag-grid-enterprise";
import {AllCommunityModule, ModuleRegistry} from "ag-grid-community";
import {CellRenderer} from "./CellRenderer.jsx";
import {CellRendererSelector} from "./CellRendererSelector.jsx";
import {WastedRenderer} from "./WastedRenderer.jsx";
// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule, AllEnterpriseModule]);

export const Athlete = () => {

  const gridRef = useRef(null);

  const [rowData, setRowData] = useState();

  const [colDefs, setColDefs] = useState([
    {
      field: 'athlete',
      cellRenderer: CellRenderer,
      cellRendererParams: {
        buttonText: '='
      },
      filter: 'agTextColumnFilter',
      filterParams: {
        debounceMs: 2000,
        buttons: ['apply', 'clear', 'cancel', 'reset']
      }
    },
    {
      field: 'age',
      cellRenderer: CellRenderer,
      cellRendererParams: {
        buttonText: '#'
      },
      filter: 'agNumberColumnFilter',
      filterParams: {
        debounceMs: 2000,
        buttons: ['apply', 'clear', 'cancel', 'reset']
      }
    },
    {
      field: 'country',
      cellRenderer: props => <><b>Country is :</b>{props.value}</>
    },
    {
      field: 'year',
      cellRendererSelector: CellRendererSelector
    },
    {
      field: 'date',
      filter: 'agDateColumnFilter',
      filterParams: {
        debounceMs: 2000,
        buttons: ['apply', 'clear', 'cancel', 'reset']
      }
    }
    // {field: 'sport'},
    // {field: 'gold'},
    // {field: 'silver'},
    // {field: 'bronze'},
    // {field: 'total'}
  ]);

  const defaultColDef = useMemo(() => ({
    flex: 1,
    editable: true,
    filter: true,
    sortable: true,
    floatingFilter: true,
    enableRowGroup: true,
    cellRenderer: WastedRenderer
  }), []);

  useEffect(() => {
    fetch('https://www.ag-grid.com/example-assets/olympic-winners.json')
      .then(result => result.json())
      .then(rowData => setRowData(rowData))
  }, [])

  return (
    <div className="ag-theme-alpine" style={{ height: '500px', width: '100%' }}>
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