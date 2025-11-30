import { useState } from 'react';
import { NavLink } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useSelector } from 'react-redux';
import { Route, Routes, Link, useNavigate, Outlet, Navigate } from 'react-router-dom';

function NavScroll({ searchResult, setsearchResult, searchInput, setsearchInput}) {

    const popMovieList = useSelector(state => state.movie.popularMovies ?? []);//가져온 영화 객체들 리덕스 스토어에 저장

    const [isFocus, setIsFocus] = useState(false);

    const navigate = useNavigate();

    return (
        <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary fixed-top"
        >
            <Container fluid>
                <Navbar.Brand className={'navbar-brand'} onClick={()=> {navigate('/')}}>Movie Rater</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="me-auto my-2 my-lg-0"
                        style={{ maxHeight: '100px' }}
                        navbarScroll
                    >
                        <Nav.Link 
                        as="a" href="/"
                        onClick={()=> navigate('/')}>Home</Nav.Link>
                        <Nav.Link href="#action2">Link</Nav.Link>
                        <NavDropdown title="Link" id="navbarScrollingDropdown">
                            <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
                            <NavDropdown.Item href="#action4">
                                Another action
                            </NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#action5">
                                Something else here
                            </NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link href="#" disabled>
                            Link
                        </Nav.Link>
                    </Nav>
                    <Form className="d-flex">
                        <div style={{ flexGrow: 1, position: 'relative' }}>
                            <Form.Control
                                type="search"
                                placeholder="Search"
                                className="me-2 search-input"
                                aria-label="Search"
                                value={searchInput}
                                onFocus={() => setIsFocus(true)}
                                onBlur={() => setIsFocus(false)}
                                onChange={
                                    (e) => {
                                        const value = e.target.value;//현재 입력값
                                        setsearchInput(value);//state변경으로 재랜더링해줌

                                        if (!value.trim()) {
                                            setsearchResult([]);
                                            return;
                                        }//검색 결과값 비어있다면 리턴

                                        const regex = new RegExp(value, "i");
                                        //입력값으로 정규식생성
                                        const results = popMovieList.filter(movie =>
                                            regex.test(movie.title)
                                        );
                                        //title이 일치하는 영화들의 배열을 생성

                                        setsearchResult(results);
                                    }
                                }
                            />
                            {
                                (searchResult.length > 0 && isFocus) && (
                                    //검색 결과가 있다면
                                    <ul className='search-downbar'>
                                        {
                                            searchResult.map((movie) => {
                                                return (
                                                    <li
                                                    key={movie.id}
                                                    >{movie.title}</li>
                                                )
                                            })
                                        }
                                    </ul>
                                )
                            }
                        </div>
                        <Button variant="outline-success" 
                        onClick={() => {
                            navigate('/searchResult')
                            //검색버튼 누르면 검색페이지로
                        }}
                        >Search</Button>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavScroll;