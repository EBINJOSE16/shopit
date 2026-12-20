import { Col, Container, Row } from "react-bootstrap"

 function About() {
   return(
    
           <Container>
                <Row>
                  <Col>
    <h1 className="display-4">About page</h1>
    <p className="text-muted">welcome to about page</p>
    </Col>
</Row>
<Row>
  <Col >
  <img src="https://dummyimage.com/250/ffffff/000000" alt="our company" style={{border:"2px solid black", height:"250px"} }/>
  </Col>
 <Col>col2</Col>
</Row>
</Container> 
   )
 }
export default About