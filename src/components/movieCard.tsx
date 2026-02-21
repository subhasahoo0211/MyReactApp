import { Link } from "react-router-dom";
import { Movie } from "../types/Movie";


interface Props {
    movie: Movie,
    onClick: () => void
}
const MovieCard: React.FC<Props> = ({ movie, onClick }) => {
    return (
        <div className="card">
            <img src={movie.image} alt={movie.title} />
            <h3>{movie.title}</h3>
            {/* button for see the description */}
            <button onClick={onClick}>Quick View</button>

            <Link to={`/movie/${movie.id}`}>
                <button>View Details</button>
            </Link>
        </div>
    );
}

export default MovieCard;
