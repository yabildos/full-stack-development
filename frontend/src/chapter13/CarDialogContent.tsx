import DialogContent from '@mui/material/DialogContent'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import type { Car } from './types'

export default function CarDialogContent({ car, handleChange }: { car: Car; handleChange: (field: keyof Car, value: string) => void }) {
  return <DialogContent><Stack spacing={2} sx={{ pt: 1 }}>{(['brand', 'model', 'color', 'registrationNumber', 'modelYear', 'price'] as const).map(field => <TextField key={field} required label={field} value={car[field]} type={field === 'modelYear' || field === 'price' ? 'number' : 'text'} onChange={event => handleChange(field, event.target.value)} />)}</Stack></DialogContent>
}
