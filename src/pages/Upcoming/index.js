import {useEffect, useState} from 'react'
import MovieCard from '../../components/MovieCard'
import {upcomingMoviesUrl} from '../../utils/api'

const Upcoming = () => {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    const fetchMovies = async () => {
      const response = await fetch(upcomingMoviesUrl(1))
      const data = await response.json()
      setMovies(data.results)
    }

    fetchMovies()
  }, [])

  return (
    <div className="grid">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default Upcoming
