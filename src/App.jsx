import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.scss'
import 'bootstrap/dist/css/bootstrap.min.css';
//컴포넌트
import NavScroll from './sub-components/main-navbar'
import Poster from './sub-components/card';
import MovieDetails from "./sub-components/movie-details";

//페이지
import SearchResult from './pages/SearchResult';


import { setPopularMovies, setReviewedMovie } from './store';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux'
import { Route, Routes, Link, useNavigate, Outlet } from 'react-router-dom';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function App() {

  const dispatch = useDispatch();
  const popMovieList = useSelector(state => state.movie.popularMovies ?? []);//가져온 영화 객체들 리덕스 스토어에 저장
  const reviewedMovie = useSelector(state => state.movie.reviewedMovie ?? []);//리뷰한 영화들 리덕스 스토어에 저장

  const posterRefs = useRef([]);//포스터 요소의 DOM요소 저장


  const [selectedPosterId, setSelectedPosterId] = useState(null);//포스터 선택 state

  let [searchResult, setsearchResult] = useState([]);//검색 결과 배열
  let [searchInput, setsearchInput] = useState('');//검색창 안의 글자

  const [movieDetail, setMovieDetail] = useState(false);
  //무비 디테일 모달창

  useEffect(() => {
    axios.get(`https://api.themoviedb.org/3/movie/popular`, {
      params: {
        api_key: API_KEY,
        language: 'en-US',
        page: 1
      }
    })
      .then((result) => {//요청 성공시
        dispatch(setPopularMovies(result.data.results));

        dispatch(setReviewedMovie([result.data.results[0].id, result.data.results[1].id, result.data.results[2].id, result.data.results[3].id]))//잘 작동하는지 확인 코드
      })
      .catch((err) => console.error(err))//요청 실패시

  }, [dispatch]);

  return (
    <div className='main-container'>
      <NavScroll
        searchResult={searchResult}
        setsearchResult={setsearchResult}
        searchInput={searchInput} 
        setsearchInput={setsearchInput}
        >
      </NavScroll>

      <MovieDetails 
      selectedPosterId={selectedPosterId} 
      movieDetail={movieDetail} 
      setMovieDetail={setMovieDetail}/>
      {/* 숨겨뒀다가 영화 포스터 클릭할 때 나타남 */}

      <Routes>
        <Route path="/" element={<>
          <div className='main-shelf-bg'>
            <div className={`main-shelf`}>
              {reviewedMovie.length > 0 && popMovieList.length > 0 && (
                reviewedMovie.map((id, i) => {
                  const reviewMovie = popMovieList.find(movie => id === movie.id);//영화 선택
                  if (!reviewMovie) return null; // 안전 체크

                  return (
                    <Poster movie={reviewMovie} posterRef={(el) => (posterRefs.current[i] = el)}
                      //popMovieList는 여러 영화 객체로 이루어짐
                      //PosterRef는 현재 선택한 요소의 DOM을 가르킴
                      key={id}
                      setMovieDetail={setMovieDetail}
                      onClick={() => {
                        posterRefs.current[i].scrollIntoView({
                          //scrollIntoView는 해당 ref가 적용된 DOM요소까지 스크롤 해주는 기능
                          behavior: "smooth",
                          inline: "center",
                          block: "nearest",
                        });
                        setSelectedPosterId(reviewMovie.id)
                      }}
                    />
                  )
                })
              )}
            </div>
          </div>
        </>} />
        {/* 메인 페이지중 shelf부분을 라우터로 묶음 */}

        <Route path='/searchResult' element={
          <SearchResult
            searchInput={searchInput} 
            setsearchInput={setsearchInput}
            searchResult={searchResult}
            setsearchResult={setsearchResult}
            setMovieDetail={setMovieDetail}
            setSelectedPosterId={setSelectedPosterId}
          />} />


      </Routes>
    </div>
  )
}



export default App;
