import { useState } from 'react'
import Chapter10 from './chapter10/Chapter10.jsx'
import Components from './chapter11/Components.jsx'
import CarShop from './chapter12/CarShop.tsx'
import './App.css'

export default function App() {
  const [page, setPage] = useState('chapter10')
  return <main><nav><button onClick={() => setPage('chapter10')}>Chapter 10</button><button onClick={() => setPage('chapter11')}>Chapter 11</button><button onClick={() => setPage('chapter12')}>Chapters 12–13</button></nav>{page === 'chapter10' ? <Chapter10 /> : page === 'chapter11' ? <Components /> : <CarShop />}</main>
}
