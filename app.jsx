import { useState } from "react";

function MovieCard({ movie, onDelete }) {
  return (
    <div
      style={{
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        padding: "12px",
        marginBottom: "10px",
        backgroundColor: "#fafafa",
      }}
    >
      <h3>{movie.title}</h3>
      <p>{"⭐".repeat(movie.rating)} ({movie.rating}/5)</p>
      <p>{movie.review}</p>
      <button
        onClick={() => onDelete(movie.id)}
        style={{
          backgroundColor: "#dc2626",
          color: "#fff",
          border: "none",
          padding: "6px 12px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Remove
      </button>
    </div>
  );
}

export default function App() {
  const [movies, setMovies] = useState([
    { id: 1, title: "Interstellar", rating: 5, review: "Great soundtrack and visuals." },
  ]);
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");

  function addMovie(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const item = {
      id: Date.now(),
      title: title.trim(),
      rating: Number(rating),
      review: review.trim() || "No review.",
    };

    setMovies([...movies, item]);
    setTitle("");
    setRating(5);
    setReview("");
  }

  function removeMovie(id) {
    setMovies(movies.filter((m) => m.id !== id));
  }

  return (
    <div style={{ maxWidth: "480px", margin: "24px auto", fontFamily: "sans-serif" }}>
      <h2>Movies Watch List</h2>

      <form onSubmit={addMovie} style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Movie name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px" }}
        />

        <select value={rating} onChange={(e) => setRating(e.target.value)} style={{ padding: "8px" }}>
          <option value={1}>1 Star</option>
          <option value={2}>2 Stars</option>
          <option value={3}>3 Stars</option>
          <option value={4}>4 Stars</option>
          <option value={5}>5 Stars</option>
        </select>

        <textarea
          placeholder="Comment review"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          rows={3}
          style={{ padding: "8px" }}
        />

        <button
          type="submit"
          style={{
            backgroundColor: "#16a34a",
            color: "#fff",
            border: "none",
            padding: "10px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Add Movie
        </button>
      </form>

      {movies.length === 0 ? (
        <p>No movies added yet.</p>
      ) : (
        movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onDelete={removeMovie} />
        ))
      )}
    </div>
  );
}
