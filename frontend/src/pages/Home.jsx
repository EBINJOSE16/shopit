import { Button, Card, Col, Container, Row } from "react-bootstrap"

import Carouselmain from "../components/Carouselmain";
import { Link } from "react-router-dom";
import Product from "../components/productitem";
import { useSelector } from "react-redux";



const Home = () => {
    
    const { products } = useSelector(state => state.productstate) || [];
// console.log("---.",products);
// console.log("cjhh",product);
    // let cartitems = 0;

    return (
        <>
            <Carouselmain />
            <Container>
                <Row>
                    {products?.map((item, index) => (
                        <Product key={index} product={item} />
                    ))}

                </Row>

            </Container>
        </>
    );
}

export default Home;