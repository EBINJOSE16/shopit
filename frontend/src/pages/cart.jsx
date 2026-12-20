import { Button, Col, Container, Form, Image, Modal, Row, Table } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import './cartitems-thumb.css';
import { MdDelete } from "react-icons/md";
import { handlecartitem, qualitydecrement, quantityincrement } from "../redux/productslice";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";

const Cart = () => {
  const [show, setShow] = useState(false);
  const [removeitemid, setremoveitemid] = useState(null);
  const dispatch = useDispatch()
  const handleincrement = (_id) => {
    dispatch(quantityincrement(_id))
  }

  const handledecreament = (_id) => {
    dispatch(qualitydecrement(_id))
  }
  const handleremoveitem = () => {
    dispatch(handlecartitem(removeitemid))
    setShow(false)
    toast.success("item removed!")

  }
  const { cartitems } = useSelector((state) => state.productstate);

  const handleClose = () => setShow(false);
  const handleShow = (_id) => {
    setremoveitemid(_id);
    setShow(true);

  }


  const toalprice =  useMemo(()=>{
    // console.log("inside memo");
    
     const total= cartitems.reduce((total, item) => {
    return total += item.quantity * item.productprice;
  }, 0);
  return total;
  },[cartitems])
  // console.log("totalprice--->",toalprice);






  return (
    <Container className="mt-4">
      <Row>
        <Col><h2>cartpage</h2></Col>
      </Row>
      {cartitems.length > 0 ? (
        <Row>
          <Col>
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Product photo</th>
                  <th>Product Name</th>
                  <th>Product price</th>
                  <th>Quantity</th>
                  <th>Remove</th>
                </tr>
              </thead>
              <tbody>

                {cartitems.map((item, i) => (
                  <tr key={i}>
                    <td>
                      {i + 1}
                    </td>
                    <td>
                      <Image className="cartitems-thumb" src={item?.productphoto ?? 0} />

                    </td>
                    <td>{item?.productname ?? []}</td>
                    <td>₹{item?.productprice ?? 0} X {item?.quantity}=₹{item?.productprice * item?.quantity}</td>
                    <td>
                      <div className="d-flex">
                        <Button variant="success" onClick={() => handleincrement(item.id)}>+</Button>
                        <Form.Control className="add mx-3" type="text" readOnly value={item?.quantity} />
                        <Button disabled={item?.quantity < 2 ? true : false} variant="danger" onClick={() => handledecreament(item._id)} >-</Button>
                      </div>
                    </td>
                    <td >
                      <Button className="remove" onClick={() => handleShow(item._id)}><MdDelete /></Button></td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={6} className="text-end">
                    <h4>Total price:₹{toalprice}</h4>
                  </td>
                </tr>
              </tbody>
            </Table>
          </Col>
        </Row>
      ) : (
        <Row>
          <Col className="text-center"> <h4>your cart is empty!</h4> </Col>
        </Row>
      )}

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Remove</Modal.Title>
        </Modal.Header>
        <Modal.Body>Do you want to delete this item from cart</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="danger" onClick={handleremoveitem}>
            Remove
          </Button>
        </Modal.Footer>
      </Modal>

    </Container>
  )
}
export default Cart