// import React from "react";

const MovieCard = ({ movie }:any) => {
  return (
    <div className="card">
      {/* <img src={movie.image} alt={movie.title} /> */}

      <div className="overlay">
        {/* {movie.added ? (
          <button className="added">✔</button>
        ) : (
          <button className="add">+</button>
        )} */}
      </div>

      <h3><b>{movie.title}</b></h3>
      <p className="text-red-300">
         • {movie.releaseYear}
      </p>
      <p className="text-lime-400">
         •  { movie.genres.map((moviegenre:any,i:any) => (
                <>{moviegenre}{i < movie.genres.length -1 ? <>/</> : <></> }</>
              ))}
            </p>
    </div>
  );
};

export default MovieCard;