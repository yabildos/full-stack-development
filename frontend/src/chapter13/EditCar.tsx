import { useState } from 'react'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogTitle from '@mui/material/DialogTitle'
import CarDialogContent from './CarDialogContent'
import type { Car } from './types'

export default function EditCar({ car, onSave }: { car: Car; onSave: (car: Car) => void }) {
  const [open, setOpen] = useState(false); const [draft, setDraft] = useState(car)
  const change = (field: keyof Car, value: string) => setDraft({ ...draft, [field]: field === 'modelYear' || field === 'price' ? Number(value) : value } as Car)
  return <><Button size="small" onClick={() => { setDraft(car); setOpen(true) }}>Edit</Button><Dialog open={open} onClose={() => setOpen(false)} fullWidth><DialogTitle>Edit car</DialogTitle><CarDialogContent car={draft} handleChange={change} /><DialogActions><Button onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => { onSave(draft); setOpen(false) }}>Save</Button></DialogActions></Dialog></>
}
