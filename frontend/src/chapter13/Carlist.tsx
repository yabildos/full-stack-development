import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Snackbar from '@mui/material/Snackbar'
import { DataGrid, GridToolbar, type GridColDef } from '@mui/x-data-grid'
import AddCar from './AddCar'
import EditCar from './EditCar'
import { addCar, deleteCar, getCars, updateCar } from './carapi'
import type { Car } from './types'

export default function Carlist() {
  const client = useQueryClient(); const cars = useQuery({ queryKey: ['cars'], queryFn: getCars }); const [message, setMessage] = useState('')
  const refresh = useMutation({ mutationFn: async (change: { kind: string; car?: Car; url?: string }) => change.kind === 'add' ? addCar(change.car!) : change.kind === 'edit' ? updateCar({ url: change.url!, car: change.car! }) : deleteCar(change.url!), onSuccess: async (_, change) => { setMessage(`${change.kind} successful`); await client.invalidateQueries({ queryKey: ['cars'] }) } })
  const save = (kind: string, car: Car) => refresh.mutate({ kind, car, url: car._links?.self.href })
  const columns: GridColDef<Car>[] = [
    ...(['brand', 'model', 'color', 'registrationNumber', 'modelYear', 'price'] as const).map(field => ({ field, headerName: field, flex: 1, sortable: true, filterable: true })),
    { field: 'actions', headerName: 'Actions', width: 180, sortable: false, filterable: false, disableExport: true, renderCell: ({ row }) => <><EditCar car={row} onSave={car => save('edit', car)} /><Button size="small" onClick={() => row._links && window.confirm(`Delete ${row.brand} ${row.model}?`) && refresh.mutate({ kind: 'delete', url: row._links.self.href })}>Delete</Button></> },
  ]
  return <><AddCar onSave={car => save('add', car)} />{cars.isError && <Alert severity="error" action={<Button onClick={() => cars.refetch()}>Retry</Button>}>Could not load cars. Start the backend on localhost:8080.</Alert>}<DataGrid autoHeight rows={cars.data || []} loading={cars.isLoading} columns={columns} getRowId={row => row._links?.self.href || row.id!} slots={{ toolbar: GridToolbar }} pageSizeOptions={[5, 10, 25]} /><Snackbar open={!!message} autoHideDuration={3000} onClose={() => setMessage('')}><Alert severity="success">{message}</Alert></Snackbar></>
}
