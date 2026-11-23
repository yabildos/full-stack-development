import { useState } from 'react'
import WeatherApp from './WeatherApp.jsx'
import GitHubSearch from './GitHubSearch.jsx'
import GitHubQuery from './GitHubQuery.jsx'

export default function Chapter10() {
  const [tab, setTab] = useState('fetch')
  return <section><div className="chapter-nav"><button onClick={() => setTab('fetch')}>Fetch weather</button><button onClick={() => setTab('axios')}>Axios GitHub</button><button onClick={() => setTab('query')}>React Query GitHub</button></div>{tab === 'fetch' ? <WeatherApp /> : tab === 'axios' ? <GitHubSearch /> : <GitHubQuery />}</section>
}
