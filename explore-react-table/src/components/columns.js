import {formatDate} from "date-fns/format";

export const COLUMNS = [
  {
    accessorKey: 'id',
    header: 'Id',
    footer: 'Id',
    filterFn: 'includesString',
    enableColumnFilter: false
  },
  {
    accessorKey: 'first_name',
    header: 'First Name',
    footer: 'First Name',
  },
  {
    accessorKey: 'last_name',
    header: 'Last Name',
    footer: 'Last Name',
  },
  {
    accessorKey: 'date_of_birth',
    header: 'Date of Birth',
    footer: 'Date of Birth',
    cell: val => formatDate(new Date(val.getValue()), 'dd/MM/yyyy'),
  },
  {
    accessorKey: 'country',
    header: 'Country',
    footer: 'Country',
  },
  {
    accessorKey: 'phone',
    header: 'Phone',
    footer: 'Phone',
  }
];

export const GROUPED_COLUMNS = [
  {
    header: 'Id',
    footer: 'Id',
    accessorKey: 'id',
  },
  {
    header: 'Name',
    footer: 'Name',
    columns: [
      {
        accessorKey: 'first_name',
        header: 'First Name',
        footer: 'First Name',
      },
      {
        accessorKey: 'last_name',
        header: 'Last Name',
        footer: 'Last Name',
      },
    ],
  },
  {
    header: 'Info',
    footer: 'Info',
    columns: [
      {
        accessorKey: 'date_of_birth',
        header: 'Date of Birth',
        footer: 'Date of Birth',
      },
      {
        accessorKey: 'country',
        header: 'Country',
        footer: 'Country',
      },
      {
        accessorKey: 'phone',
        header: 'Phone',
        footer: 'Phone',
      },
    ],
  }
]
