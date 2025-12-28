import {Link, useHistory} from 'react-router-dom'
import {useState} from 'react'
import './index.css'

const Navbar = () => {
  const [query, setQuery] = useState('')
  const history = useHistory()

  const onSearch = () => {
    if (query.trim()) {
      history.push(`/search?q=${query}`)
      setQuery('')
    }
  }

  return (
    <nav className="navbar">
      <h1 className="logo">movieDB</h1>

      <div className="nav-links">
        <Link to="/">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search movies"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="button" onClick={onSearch}>
          Search
        </button>
      </div>
    </nav>
  )
}

export default Navbar
