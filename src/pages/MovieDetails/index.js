import {useParams} from 'react-router-dom'
import {useEffect, useState} from 'react'
import {movieDetailsUrl, movieCreditsUrl, IMAGE_URL} from '../../utils/api'

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    fetch(movieDetailsUrl(id))
      .then(res => res.json())
      .then(setMovie)
    fetch(movieCreditsUrl(id))
      .then(res => res.json())
      .then(data => setCast(data.cast))
  }, [id])

  if (!movie) return null

  return (
    <div>
      <img src={`${IMAGE_URL}${movie.poster_path}`} alt={movie.title} />
      <h2>{movie.title}</h2>
      <p>{movie.overview}</p>

      <h3>Cast</h3>
      <div className="grid">
        {cast.map(actor => (
          <div key={actor.id}>
            <p>{actor.name}</p>
            <p>{actor.character}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieDetails
