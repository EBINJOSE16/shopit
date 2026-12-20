import { Button, Card, Col, Container, Row } from "react-bootstrap";
import Product from "../components/productitem";
import { useSelector } from "react-redux";

const Products=()=>{//{product,cartitems, setCartItems}
  const { products } = useSelector((state) => state.productstate)

   // console.log({product});
      const truncateText = (str,maxLength)=>{
        if(str.length>maxLength){
           return (str.substring(0, maxLength)+"...")
        }
        else{
            return str;
        }
            
    }
      const handleAddToKart = () => {
        setCartItems(cartitems + 1)
    }
    
    return(
        <>
          <Container>
            <Row>
                {products.map((product,index)=>
               (
             <Product key={index} product={product}/>
                  ))}
           </Row>

            </Container>
        </>
               

 );
}
export default Products;