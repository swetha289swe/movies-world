import  { useEffect, useState } from "react";
// import MovieCard from "../components/MovieCard";
// import movies from "../data/movies";
import MovieCard from "./moviecard";
// @ts-ignore
import api from "../services/api"
// import movies from './layout/movies';
// import axios from "axios";
const Watchlist = () => {
    const [movies,setMovies]:any = useState([]);
    const loadMovies = async() =>{
        await api.get("/watch/getAllMovies").then((res:any)=>{
                const data = res;
                setMovies(data.data)
                console.log(data.data,movies,"MOVIES")
          });
    }
     useEffect(  () =>{
        loadMovies();
    },[]);

  return (
    <div>
      <div className="watchlist-header">
        <h1>My List</h1>
        <select>
          <option>Recently Added</option>
        </select>
      </div>

      <p className="subtitle">
        Curated selection of stories you've saved to watch.
      </p>

      <div className="grid">
        {/* {
        movies.length != 0 ? */}
             { movies.length != 0 ?
             movies.map((movie:any) => (
                <MovieCard key={movie.id} movie={movie} />
                // <>{movie.title}</>
              ))
            : <>No movies</>}
             {/* : <></>}  */}
       
        {/* : <></>} */}
      </div>
    </div>
  );
};

export default Watchlist;