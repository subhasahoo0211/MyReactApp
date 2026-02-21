import { Movie } from "../types/Movie";


interface Props {
    movie: Movie,
    onClose: () => void
}

const MovieModal: React.FC<Props> = ({ movie, onClose }) => {
    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>{movie.title}</h2>
                <p>{movie.description}</p>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
};

export default MovieModal;