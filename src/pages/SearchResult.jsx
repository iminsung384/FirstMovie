import Poster from "../sub-components/card";
import { useSelector } from "react-redux";


function SearchResult({ searchResult, searchInput, setMovieDetail, setSelectedPosterId }) {

    const popMovieList = useSelector(state => state.movie.popularMovies ?? []);//가져온 영화 객체들 리덕스 스토어에 저장

    return (
        <div>
            <h3>"{searchInput}"와 관련된 검색결과</h3>
            <div className="d-flex bg-black search-shelf">
                {searchResult.length > 0 ? (
                    searchResult.map((item) => {
                        return (
                            <Poster
                                setMovieDetail={setMovieDetail}
                                key={item.id}  // map에서 key 필수
                                movie={item}
                                posterRef={null}
                                onClick={()=>{
                                    setSelectedPosterId(item.id)
                                }}
                            />
                        )
                    })
                ) : (
                    <h1>검색 결과 없음</h1>
                )

                }

            </div>
        </div>
    )
}

export default SearchResult;