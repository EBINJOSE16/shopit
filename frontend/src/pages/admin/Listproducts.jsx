import { Col, Container, Image, Row, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Products from "../Products";
import "./liststyle.css";
import { Link } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";
import { deleteproduct } from "../../redux/productslice";


const Listproducts = () => {
    const dispach = useDispatch()
    const { products } = useSelector((state) => state.productstate)

    const handedelete = (productid) => {
        dispach(deleteproduct(productid));
        toast.success("Product deleted successfully");
    };

    //  console.log("welll",products);

    return (
        <>
            <Container>
                <Row>
                    <Col className="mt-4"><h4>product list</h4></Col>
                </Row>
<Row>
    {products.length > 0 ? (

                        <Col className="mt-3">

                            <Table striped bordered hover>
                                <thead>
                                    <tr>
                                        <th>product photo</th>
                                        <th>product name</th>
                                        <th>product price</th>
                                        <th>Edit</th>
                                        <th>Delete</th>
                                    </tr>
                                </thead>
                                <tbody >
                                    {products.map((product, i) => (

                                        <tr key={i} >
                                            <td> <Image className="liststyle" src={product?.productphoto ?? null} /> </td>
                                            <td>{product?.productname ?? "dff"}</td>
                                            <td>{product?.productprice ?? 0}</td>
                                            <td>
                                                <Link to={`/admin-editproduct/${product.id}`}>
                                                    <FaEdit size={20} />
                                                </Link>
                                            </td>
                                            <td>
                                                <MdDelete
                                                    className="text-danger"
                                                    size={20}
                                                    onClick={() => handedelete(product.id)}
                                                />
                                            </td>
                                        </tr>
                                    ))}



                                </tbody>
                            </Table>

                        </Col>
                    ) : (
                        <Col>
                            <h4 className="text-center">Product not found</h4>
                        </Col>
                    )}                </Row>
            </Container>
        </>

    )

}
export default Listproducts;