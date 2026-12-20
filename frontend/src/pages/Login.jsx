import { useEffect, useRef, useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { userLogin } from "../redux/userslice";
import instance from "../axious";

const login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const { isAuthenticated } = useSelector((state) => state.userstate);

    const [validated, setValidated] = useState(false);
    const [logindata, setlogindata] = useState({
        email: "",
        password: "",
    })
    const emailref = useRef(null);
    const handlekeyup = (e) => {
        setlogindata((prev) => {
            const updatedata = { ...prev }
            updatedata[e.target.name] = e.target.value;
            return updatedata;


        })

    }
    useEffect(() => {
        if (emailref.current) {
            emailref.current.focus();
        }

    }, [])




    const handlesubmit = async (e) => {

        e.preventDefault();
        const form = e.currentTarget;
        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
            return;
        }


        try {
            const { data } = await instance.post("/user/login", logindata)
console.log("data--->",data);

            dispatch(userLogin(data?.user));
            toast.success(data?.message);
            navigate("/");
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        }



        setTimeout(() => {

        }, 500);

    };


    // console.log("logindata--->", logindata);


    return (
        <>

            <Container className="mt-4">
                <Row>
                    <Col className="justyfy-content-center">
                        <h2>login</h2>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        {isAuthenticated ? (
                            <Navigate to="/" />
                        ) : (
                            <Form noValidate validated={validated} onSubmit={(event) => handlesubmit(event)}>
                                <Form.Group className="mb-3" controlId="exampleForm.ContlInput1">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control onKeyUp={(event) => handlekeyup(event)}
                                        name="email" type="email"
                                        placeholder="name@example.com"
                                        required
                                        ref={emailref}
                                    />
                                    <Form.Control.Feedback type="invalid">Please enter the email!</Form.Control.Feedback>

                                </Form.Group>

                                <Form.Group className="mb-3" controlId="exampleForm.CtrolTextarea1">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control onKeyUp={(event) => handlekeyup(event)}
                                        name="password" type="Password"
                                        placeholder="xxxxxxxxx"
                                        required />
                                    <Form.Control.Feedback type="invalid">Please enter the password!</Form.Control.Feedback>
                                </Form.Group>
                                <div className="d-grid" >
                                    <Button type="submit">Login</Button>
                                </div>
                            </Form>
                        )}

                    </Col>
                </Row>
                <Row>
                    <Col className="text-center mt-4">
                        <h4> If you don't have an acount <Link to="/register">Register</Link></h4>

                    </Col>

                </Row>
                 <Row>
                    <Col className="text-center mt-4">
                        <h4> forget password <Link to="/reset-password">Reset password</Link></h4>

                    </Col>

                </Row>


            </Container>
        </>
    )
}
export default login;