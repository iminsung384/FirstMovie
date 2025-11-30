import { useState } from "react";

function Poster({ movie, posterRef, setMovieDetail, onClick}) {
  //onClick을 props로 넘김

  const [isHover, setIsHover] = useState(false); // 내부 hover 상태
  return (
    <div className={`card-container ${isHover ? 'larger' : ''}`} >
      <div style={{ cursor: 'pointer' }} 
      ref={posterRef} 
      onClick={() => {
          setMovieDetail(true);
          setIsHover(false);
          if (onClick) onClick(); // 부모에서 받은 onClick 호출
        }}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}>
        <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}></img>
        <div className='card-info'>
          <h4>{movie.title}</h4>
        </div>
      </div>
    </div>
  )
}

export default Poster;