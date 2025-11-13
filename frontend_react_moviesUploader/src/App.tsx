import { useEffect, useState } from "react";
import axios from "axios";

interface Movie {
  id: number;
  name: string;
  videoPath: string;
  posterPath: string;
}

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [name, setName] = useState("");
  const [video, setVideo] = useState<File | null>(null);
  const [poster, setPoster] = useState<File | null>(null);
  const API_URL = "http://localhost:8080/api/movies";

  const fetchMovies = async () => {
    const res = await axios.get<Movie[]>(API_URL);
    setMovies(res.data);
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !video || !poster) {
      alert("Please fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("video", video);
    formData.append("poster", poster);

    await axios.post(API_URL, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setName("");
    setVideo(null);
    setPoster(null);
    fetchMovies();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Delete this movie?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchMovies();
    }
  };

  return (
    <div className="min-h-screen text-gray-800 p-6 bg-gray-400">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Application de téléchargement de films
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto mb-8"
      >
        <input
          type="text"
          placeholder="Movie name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          type="file"
          accept="video/*"
          onChange={(e) => setVideo(e.target.files?.[0] || null)}
          required
          className="w-full mb-3"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPoster(e.target.files?.[0] || null)}
          required
          className="w-full mb-3"
        />
        <button
          type="submit"
          className="bg-gray-950 text-white px-4 py-2 rounded hover:bg-pink-950 w-[50%] block mx-auto"
        >
          Upload Movie
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-white p-4 rounded-lg shadow-md text-center"
          >
            <h2 className="text-xl font-semibold mb-2">{movie.name}</h2>
            <img
              src={`http://localhost:8080${movie.posterPath}`}
              alt={movie.name}
              className="w-full h-48 object-cover rounded mb-3"
            />
            <video
              width="100%"
              controls
              src={`http://localhost:8080${movie.videoPath}`}
              className="rounded mb-3"
            ></video>
            <button
              onClick={() => handleDelete(movie.id)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
