import React, { useState } from 'react';
import { Button, Navbar, Container, Nav } from 'react-bootstrap';
import { Routes, Route, Link, useNavigate, Outlet } from 'react-router-dom'
import axios from 'axios'
import data from './db/fruit.js';
import Products from './components/main/Products.js';
import Detail from './components/main/Detail.js';
//import About from './components/About';
import Title from './components/main/Title.js';
import Title2 from './components/main/Title2.js';
import data2 from "./db/veggie";
import ComVeggie from "./components/main/ComVeggie.js";
import Footer from './components/main/Footer.js';
import Home from './components/main/Home.js';

function App() {
  let [fruit, setFruit] = useState(data);
  let [veggie, setVeggie] = useState(data2);

  let navigate = useNavigate();

  return (
    <div className="App">
      <>
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand onClick={() => { navigate('/') }}>과일농장</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link onClick={() => { navigate('/') }}>홈으로</Nav.Link>
              <Nav.Link onClick={() => { navigate('/detail/1') }}>상세페이지</Nav.Link>
              <Nav.Link onClick={() => { navigate('/cart') }}>장바구니</Nav.Link> 
              <Nav.Link onClick={() => { navigate('/about') }}>회사소개</Nav.Link> 
            </Nav>
          </Container>
        </Navbar>

        <Routes>
          <Route path="/" element={<Home

            fruit={fruit}

            setFruit={setFruit}

            
          />}/>
          
          <Route path="detail/:paramId" element={<Detail fruit={fruit}/>} />
          <Route path="about" element={<About/>} />
          <Route path="member" element={<Member/>} />
          <Route path="location" element={<Location/>} />
        </Routes>
        <Footer/>
      </>
    </div>
  );
}

//app 아래, export default App; 위에

function About() {
  return(
    <>
      <h4>회사정보임</h4>
    </>
  );
}

function Member() {
  return(
    <>
      <h4>Member</h4>
    </>
  );
}

function Location() {
  return(
    <>
      <h4>Location</h4>
    </>
  );
}

export default App;