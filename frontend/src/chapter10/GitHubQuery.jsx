import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

async function repositories() { const { data } = await axios.get('https://api.github.com/search/repositories', { params: { q: 'react' } }); return data.items }
export default function GitHubQuery() { const query = useQuery({ queryKey: ['github-react'], queryFn: repositories }); return <section className="content-card"><h2>GitHub repositories with React Query</h2>{query.isLoading && <p>Loading…</p>}{query.isError && <p role="alert">Could not load repositories.</p>}<ul>{(query.data || []).slice(0, 10).map(item => <li key={item.id}><a href={item.html_url}>{item.full_name}</a></li>)}</ul></section> }
