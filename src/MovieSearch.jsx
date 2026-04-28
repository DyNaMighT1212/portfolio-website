import React, { useState } from "react";

function MovieSearch() {
  const [search, setSearch] = useState("");

  const movies = [
    { id: 1, title: "Avengers", year: 2019, rating: 8.5 },
    { id: 2, title: "Inception", year: 2010, rating: 8.8 },
    { id: 3, title: "Interstellar", year: 2014, rating: 8.6 },
    { id: 4, title: "Titanic", year: 1997, rating: 7.8 }
  ];

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search movie..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Movie List</h2>

      {filteredMovies.length === 0 && <p>No movies found</p>}

      {filteredMovies.map((movie) => (
        <div key={movie.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{movie.title}</h3>
          <p>Year: {movie.year}</p>
          <p>Rating: {movie.rating}</p>
        </div>
      ))}
    </div>
  );
}

export default MovieSearch;