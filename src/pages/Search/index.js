import {useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'
import MovieCard from '../../components/MovieCard'
import {searchMoviesUrl} from '../../utils/api'

const Search = () => {
  const location = useLocation()
  const [movies, setMovies] = useState([])

  const query = new URLSearchParams(location.search).get('q')

  useEffect(() => {
    if (!query) return

    const fetchMovies = async () => {
      const response = await fetch(searchMoviesUrl(query, 1))
      const data = await response.json()
      setMovies(data.results)
    }

    fetchMovies()
  }, [query])

  return (
    <div className="grid">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default Search
