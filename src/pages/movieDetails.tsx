import { useNavigate, useParams } from "react-router-dom";
import { movies } from "../mock/movieApiMockData";


const MovieDetails: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const movie = movies.find((m) => m.id === Number(id));

    if (!movie) return <h2>Movie not found</h2>;

    return (
        <div className="details-wrapper">
            <div className="details-card">
                <h1>{movie.title}</h1>
                <img src={movie.image} alt={movie.title} />
                <p>{movie.description}</p>

                <button onClick={() => navigate("/")}>
                    Go To Home
                </button>
            </div>
        </div>
    );
};

export default MovieDetails;