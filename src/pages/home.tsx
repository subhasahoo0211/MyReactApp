import React, { useState } from "react";
import { Movie } from "../types/Movie";
import { movies } from "../mock/movieApiMockData";
import MovieCard from "../components/movieCard";
import MovieModal from "../components/movieModal";

const Home: React.FC = () => {
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

    return (
        <div className="container">
            <h1>Movie List</h1>

            <div className="card-container">
                {movies.map(movie =>
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onClick={() => setSelectedMovie(movie)} />
                )}
            </div>

            {/* call modal to close the description */}
            <div>
                {selectedMovie &&
                    <MovieModal
                        movie={selectedMovie}
                        onClose={() => setSelectedMovie(null)}
                    />}
            </div>
        </div>
    );
};

export default Home;