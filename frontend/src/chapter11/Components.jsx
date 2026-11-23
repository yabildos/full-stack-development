import { useState } from 'react'
import { Link, Outlet, Route, Routes } from 'react-router-dom'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import TextField from '@mui/material/TextField'
import DatePicker from 'react-date-picker'
import 'react-date-picker/dist/DatePicker.css'
import 'react-calendar/dist/Calendar.css'

const repositories = [{ id: 1, full_name: 'facebook/react', html_url: 'https://github.com/facebook/react' }, { id: 2, full_name: 'vitejs/vite', html_url: 'https://github.com/vitejs/vite' }]
function GridExample() { const columns = [{ field: 'id', sortable: true, filter: true, width: 90 }, { field: 'full_name', sortable: true, filter: true, flex: 1 }, { field: 'html_url', sortable: true, filter: true, flex: 1.4 }, { headerName: 'Actions', width: 180, cellRenderer: params => <button className="grid-action" onClick={() => alert(params.data.full_name)}>Press me</button> }]; return <div className="ag-theme-alpine" style={{ height: 400 }}><AgGridReact rowData={repositories} columnDefs={columns} defaultColDef={{ cellStyle: { textAlign: 'center' } }} pagination paginationPageSize={10} /></div> }
function ShoppingList() { const [items, setItems] = useState([]); const [open, setOpen] = useState(false); const [product, setProduct] = useState(''); const [amount, setAmount] = useState(''); return <section className="component-page"><h2>Shopping list</h2><Button variant="outlined" onClick={() => setOpen(true)}>Add item</Button><List>{items.map((item, index) => <ListItem key={index}><ListItemText primary={item.product} secondary={item.amount} /></ListItem>)}</List><Dialog open={open} onClose={() => setOpen(false)}><DialogTitle>New item</DialogTitle><DialogContent><TextField label="Product" value={product} onChange={event => setProduct(event.target.value)} /><TextField label="Amount" value={amount} onChange={event => setAmount(event.target.value)} /></DialogContent><DialogActions><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="contained" onClick={() => { setItems([...items, { product, amount }]); setProduct(''); setAmount(''); setOpen(false) }}>Save</Button></DialogActions></Dialog></section> }
function CalendarExample() { const [date, setDate] = useState(new Date()); return <section className="component-page"><h2 className="date-picker-title">Date picker</h2><div className="date-picker-wrap"><DatePicker value={date} onChange={setDate} calendarIcon={null} clearIcon={null} /></div></section> }
function Contact() { return <section className="component-page"><h2>Contact</h2><div className="contact-links"><Link to="london">London</Link> · <Link to="paris">Paris</Link></div><Outlet /></section> }
export default function Components() { return <><div className="chapter-nav"><Link to="grid">AG Grid</Link><Link to="shopping">MUI shopping list</Link><Link to="calendar">Date picker</Link><Link to="contact">Contact</Link></div><Routes><Route index element={<h2>Third-party components</h2>} /><Route path="grid" element={<section className="component-page"><h2>AG Grid</h2><GridExample /></section>} /><Route path="shopping" element={<ShoppingList />} /><Route path="calendar" element={<CalendarExample />} /><Route path="contact" element={<Contact />}><Route path="london" element={<p>London office</p>} /><Route path="paris" element={<p>Paris office</p>} /></Route><Route path="*" element={<p>Page not found</p>} /></Routes></> }
