import { configureStore, createSlice } from '@reduxjs/toolkit'

const movieSlice = createSlice({
  //movieSlice라는 소규모 slice를 생성
  name: 'movie',
  initialState : {
    popularMovies: [],
    reviewedMovie: []
  },
  reducers: {//action.payload를 받아서 slice의 state를 업데이트하는 함수
    setPopularMovies: (state, action) => {
      state.popularMovies = action.payload;
    },
    setReviewedMovie: (state, action) => {
      state.reviewedMovie = action.payload;
    }
  }
})

export const { setPopularMovies, setReviewedMovie } = movieSlice.actions;//액션 익스포트

export default configureStore({//전체 스토어임
  reducer: {
    movie: movieSlice.reducer//위에서 만든 movieSlice를 전체 스토어에 편입
  }
});