import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

function MovieDetails({ selectedPosterId, movieDetail, setMovieDetail }) {
    const popMovieList = useSelector(state => state.movie.popularMovies ?? []);

    const movie = popMovieList.find(movie => selectedPosterId === movie.id);

    const [modalFade, setModalFade] = useState('');
    
    const modalRef = useRef(null);

    useEffect(() => {
        let AnimationTimer;
        if (movieDetail) {
            //렌더 이후 애니메이션 변경
            AnimationTimer = setTimeout(() => {
                setModalFade('fade-end');
            }, 10);
        }

        const handleClickOutside = (e) => {
            if (modalRef.current && !modalRef.current.contains(e.target)) {
            //contains는 modalRef가 contains의 파라미터를 포함하고있는지 확인해줌
                setModalFade('');
                setTimeout(() => setMovieDetail(false), 200); // 트랜지션 시간과 맞춤
            }
        }

         document.addEventListener("mousedown", handleClickOutside);//이벤트리스너 제거

        return () => {
            clearTimeout(AnimationTimer);
            setModalFade('');
            document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [movieDetail])

    if (!movie) return <div>loading...</div>;

    if (movieDetail) {
        return (
            <div className={`black-bg fade-start ${modalFade}`}>
                <div className="popup-modal" ref={modalRef}>
                    <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}></img>
                    <div className="modal-title-overview">
                        <h3>{movie.title}</h3>
                        <p>{movie.overview}</p>
                    </div>
                </div>
            </div>
        )
    }

}

export default MovieDetails;