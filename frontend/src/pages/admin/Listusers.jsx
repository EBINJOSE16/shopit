import { Col, Container, Form, Image, Row, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import "./liststyle.css";
import { Link } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";
import { deleteproduct } from "../../redux/productslice";
import { deleteuser, updateuserrole, updateuserstatus } from "../../redux/userslice";


const Listusers = () => {
    const dispatach = useDispatch()
    const { users } = useSelector((state) => state.userstate)

    const handedelete = (id) => {
        dispatach(deleteuser(id));
        toast.success("user deleted successfully");
    };
    const handleuserrole = (id, role) => {
        dispatach(updateuserrole({ id, role }))
        toast.success("user role updated successfuly")

    }
     const handleuserstatus = (id) => {
        dispatach(updateuserstatus(id))
        toast.success("user status updated successfuly")

    }

    //  console.log("welll",products);

    return (
        <>
            <Container>
                <Row>
                    <Col className="mt-4"><h4>user list</h4></Col>
                </Row>
                <Row>.
                    {users > 0 ? (
                        <Col>
                            <h4 className="text-center"> users is not found</h4>
                        </Col>


                    ) : (

                        <Col className="mt-3">

                            <Table striped bordered hover>
                                <thead>
                                    <tr>

                                        <th>user name</th>
                                        <th>Email</th>
                                        <th>status</th>
                                        <th>Role</th>
                                        <th>Delete</th>
                                    </tr>
                                </thead>
                                <tbody >
                                    {users.map((user, i) => (

                                        <tr key={i} >

                                            <td>{user?.Fullname ?? ""}</td>
                                            <td>{user?.email ?? ''}</td>
                                            <td>
                                               
                                                <Form.Check // prettier-ignore
                                                onChange={()=>handleuserstatus(user.id)}
                                                checked={user ?.status}
                                                    type="switch"
                                                    id={user.id}
                                                    label= {user?.status ? 'Active' : 'inactive'}
                                                />
                                            </td>
                                            <td>
                                                <Form.Select
                                                    defaultValue={user?.role} onChange={(event) => handleuserrole(user.id, event.target.value)}
                                                >

                                                    <option value="admin">Admin</option>
                                                    <option value="seller">Seller</option>
                                                    <option value="user">User</option>
                                                </Form.Select>
                                            </td>

                                            <td>
                                                <MdDelete
                                                    className="text-danger"
                                                    size={20}
                                                    onClick={() => handedelete(users.id)}
                                                />
                                            </td>
                                        </tr>
                                    ))}



                                </tbody>
                            </Table>

                        </Col>
                    )}

                </Row>
            </Container>
        </>

    )

}
export default Listusers;