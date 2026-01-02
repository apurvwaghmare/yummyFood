import React from "react"
import Hero from "./Hero"
import Delivery from  "./Delivery"
import TopPicks from './TopPicks';
const Home = ({handleCart}) => {
    return (
        <>
            <div>
                <Hero/>
                <Delivery/>
                <TopPicks handleCart={handleCart}/>
            </div>
        </>
    );
};

export default Home;