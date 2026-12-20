import { Col, Container, Image, ListGroup, Row } from "react-bootstrap";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

function Productdetails() {

  const { products } = useSelector((state) => state.productstate);
  const { id } = useParams();


  const product = products.find((pr) => pr._id === id);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <h2>Product Details</h2>

      <Container>
        <Row>
          <Col>
            <Image src={product.productphoto} fluid />
          </Col>

          <Col>
            <ListGroup>
              <ListGroup.Item>
                <h1>{product.productname}</h1>
              </ListGroup.Item>

              <ListGroup.Item>
                <h3>₹ {product.productprice}</h3>
              </ListGroup.Item>
            </ListGroup>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Productdetails;