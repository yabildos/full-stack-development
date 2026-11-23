import { useState } from 'react'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogTitle from '@mui/material/DialogTitle'
import CarDialogContent from './CarDialogContent'
import type { Car } from './types'

const blank: Car = { brand: '', model: '', color: '', registrationNumber: '', modelYear: 0, price: 0 }
export default function AddCar({ onSave }: { onSave: (car: Car) => void }) {
  const [open, setOpen] = useState(false); const [car, setCar] = useState(blank)
  const change = (field: keyof Car, value: string) => setCar({ ...car, [field]: field === 'modelYear' || field === 'price' ? Number(value) : value } as Car)
  return <><Button variant="outlined" onClick={() => setOpen(true)}>Add car</Button><Dialog open={open} onClose={() => setOpen(false)} fullWidth><DialogTitle>New car</DialogTitle><CarDialogContent car={car} handleChange={change} /><DialogActions><Button onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => { onSave(car); setCar(blank); setOpen(false) }}>Save</Button></DialogActions></Dialog></>
}
