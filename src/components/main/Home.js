import React, { useState } from 'react';
import { Button, Navbar, Container, Nav } from 'react-bootstrap';
import { Routes, Route, Link, useNavigate, Outlet } from 'react-router-dom';
import axios from 'axios';
import data from 'C:/ai_agent/frontworkspace/frontfruitshop/src/db/fruit.js';
import Title from './Title.js';
import Title2 from './Title2.js';
import Products from './Products.js';
import ComVeggie from './ComVeggie.js';
import veggie from './../../db/veggie';
import data2 from "C:/ai_agent/frontworkspace/frontfruitshop/src/db/veggie";

const Home = ({fruit, setFruit}) => {

    let [count, setCount] = useState(1);
    let [veggie, setVeggie] = useState(data2);

    const sortByName = () => {
    let sortedFruit = [...fruit].sort((a, b) => (a.title > b.title ? 1 : -1));
    setFruit(sortedFruit);
    };

    const sortByPriceLowToHigh = () => {
    let sortedFruit = [...fruit].sort((a, b) => a.price - b.price);
    setFruit(sortedFruit);
    };

    const sortByPriceHighToLow = () => {
    let sortedFruit = [...fruit].sort((a, b) => b.price - a.price);
    setFruit(sortedFruit);
    };

    return (
         <div>
        <div className="slider"></div>

        <Title/>

        <div class="container">
        <div class="row">
            <div style={{ textAlign: "center" }}>
            <Button variant="outline-primary" onClick={sortByName}> 이름순 정렬 </Button>{" "}
            <Button variant="outline-secondary" onClick={sortByPriceLowToHigh}>낮은가격순 정렬</Button>{" "}
            <Button variant="outline-success" onClick={sortByPriceHighToLow}>높은가격순 정렬</Button>{" "}
            </div>
        </div>
        </div>
        
        <div className="container">
        <div className="row">
        {
            fruit.map((ele,i) => {
            return(
                <Products fruit={fruit[i]}  i={i} key={fruit[i].id} />
            )
            })
        }
        </div>
        </div>

        <div class="container">
        <div class="row">
            <div style={{ textAlign: "center" }}>
            <Title2 />

            <Button variant="outline-success" count = {count} onClick={() => {
                if (count == 1) {
                axios.get('https://JeonJungHyun.github.io/react_data/veggie2.json').then((result) => {
                    let copy10 =[...veggie, ...result.data];
                    setVeggie(copy10);  
                    setCount(count + 1);
                })
                } else if (count == 2) {
                axios.get('https://JeonJungHyun.github.io/react_data/veggie3.json').then((result) => {
                    let copy11 =[...veggie, ...result.data];
                    setVeggie(copy11);
                    setCount(count + 1);
                })   
                }
    
                if (count === 3) {
                alert("더이상 상품이 없습니다.");  
                }
            }}> + 3개 상품 더 보기 </Button>{' '}
            </div>
        </div>
        </div>

        <div className="container" style={{ marginTop: "30px" }}>
        <div className="row">
            {
            veggie.map((ele, i) => {
                return <ComVeggie veggie={veggie[i]} key={veggie[i].id} />;
            })
            }
        </div>
        </div>
    </div>
    );
};

export default Home;