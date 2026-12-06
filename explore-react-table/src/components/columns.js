export const COLUMNS = [
  {
    accessorKey: 'id',
    header: 'Id',
    footer: 'Id',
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
