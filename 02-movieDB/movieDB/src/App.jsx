import { useEffect, useState } from 'react';
import {getPopularMovies, searchMovies} from './services/api';
import MovieCard from './components/MovieCard';
import './App.css';


function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadMovies();
  },[])

  const loadMovies = async () => {
    const data = await getPopularMovies();
    setMovies(data);
  }

  const handleSearch = async (e) => {

    e.preventDefault()

    if (!search) return

    const data =  await searchMovies(search);
    setMovies(data)
  }

  return (
    <div className="container">

    <h1>🎬 Filmes Populares</h1>

    <form onSubmit={handleSearch}> <input type="text" placeholder="Buscar filme..." value={search} onChange={(e) => setSearch(e.target.value)}/>
      <button type="submit">Buscar</button>
     </form>
      <div className="movies-grid">
        {movies.map((movie)=> (<MovieCard key={movie.id} movie={movie}/>))}

      </div>
    </div>
  )


};

export default App;
