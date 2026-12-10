import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { moviesData } from "../Data"
import { Button } from "react-bootstrap";

const Trailer = () => {
  const navigate = useNavigate(); 
  const {id} = useParams();
  const [movie, setMovie] = useState({});

  useEffect(() => {
    const result = moviesData.find((movie) => movie.id === Number(id))
    setMovie(result)
  }, [id])
  
  return (
    
    <div className="container text-center py-5">
      <div className="d-flex justify-content-start">
      <Button onClick={() => navigate(-1)}>↩️</Button>
      </div>
      <p>Rating: {movie.rate}</p>
      <h2>{movie.title}</h2>
      <iframe width="936" height="503" src={movie.trailer} title={movie.title} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
  )
}

export default Trailer
