import React, { useState } from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import "./profile.css"
import * as formik from 'formik';
import * as yup from 'yup';
import instance from "../axious";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


const Profile = () => {
    const { user } = useSelector((state) => state.userstate);
    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [editMode, setEditMode] = useState(false)


    const schema = yup.object().shape({
        fullname: yup.string().required("please enter your  fullname").min(2, "name must be more than two characters"),
        email: yup.string().required("enter your email").email("pls type proper one"),
        profilePhoto: yup.mixed().nullable()
            .test("fileSize", "file size should be less than 1mb", (value) => {
                if (!value || !(value instanceof File)) {
                    return true
                }
                return value.size <= 1024 * 1024 * 1;
            })
            .test("fileType", "unsupported file format-- only support JPG,JPEG,PNG format", (value) => {
                if (!value || !(value instanceof File)) {
                    return true
                }
                return ["image/jpeg", "image/jpg", "image/png"].includes(value.type);
            }),
    });

    const handleEdit = (event) => {
        setEditMode(!editMode);
    }

    const handleupdateprofile = async (values) => {
    
        const formdata = new FormData();
        for (let key in values) {
            formdata.append(key, values[key]);
        }
        try {
            const { data } = await instance.patch("/user/profile", formdata)
            
            toast.success(data?.message);
             setEditMode(false);    
            navigate("/profile")

        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        }


    }


    return (
        <Container className="mt-4" >
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow" >
                        <Card.Header className=" bg-primary text-light">
                            <h3>profile</h3>
                        </Card.Header>

                        <div className="d-flex flex-column align-items-center  mt-4">
                            <Card.Img variant="top" src={`${import.meta.env.VITE_SERVER_URL}/${user?.profilePhoto}`}
                                alt={user.fullname}
                                className="profilepic rounded-circle"

                            />
                        </div>

                        {editMode ? (

                            <Formik
                                validationSchema={schema}
                                onSubmit={handleupdateprofile}
                                initialValues={{
                                    fullname: user?.fullname || "",
                                    email: user?.email || "",
                                    profilePhoto: null,
                                }}

                                validateOnMount={false}
                                validateOnBlur={true}
                            >
                                {({ handleSubmit, handleChange, handleBlur, values, errors, touched, setFieldValue }) => (

                                    <Form noValidate onSubmit={handleSubmit} >
                                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
                                            <Form.Label>Full Name</Form.Label>
                                            <Form.Control


                                                onChange={handleChange}
                                                name="fullname" type="text"
                                                placeholder="Full Name"
                                                required
                                                value={values.fullname}
                                                isValid={touched.fullname && !errors.fullname}
                                                isInvalid={touched.fullname && !!errors.fullname}
                                                onBlur={handleBlur}

                                            />
                                            <Form.Control.Feedback type="invalid">{errors.fullname}</Form.Control.Feedback>

                                        </Form.Group>
                                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                            <Form.Label>Email address</Form.Label>
                                            <Form.Control

                                                onChange={handleChange}
                                                name="email" type="email"
                                                placeholder="name@example.com"
                                                value={values.email}
                                                required
                                                isValid={touched.email && !errors.email}
                                                isInvalid={touched.email && !!errors.email}
                                                onBlur={handleBlur}

                                            />
                                            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>

                                        </Form.Group>
                                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                                            <Form.Label>profile Photo</Form.Label>
                                            <Form.Control

                                                onChange={(event) => {
                                                    const file = event?.currentTarget?.files[0] ?? null;
                                                    setFieldValue("profilePhoto", file);
                                                }}
                                                name="profilePhoto" type="file"
                                                placeholder="xxxxxxxxx"
                                                isInvalid={errors.profilePhoto}
                                                onBlur={handleBlur}

                                            />
                                            <Form.Control.Feedback type="invalid">{errors.profilePhoto}</Form.Control.Feedback>
                                        </Form.Group>
                                        <div className="d-flex gap-2 mb-2 ">
                                            <Button type="submit" variant="success">Update</Button>

                                            <Button
                                                variant="danger" type="button" onClick={() => setEditMode(false)}> Cancel </Button>
                                        </div>
                                    </Form>
                                )}
                            </Formik>

                        ) :
                            (

                                <div>
                                    <Card.Body className="d-flex flex-column align-items-center">
                                        <Card.Title>Full name: {user?.fullname}</Card.Title>

                                        <div>User ID : {user?._id}</div>
                                        <div>Email : {user?.email}</div>
                                        <div>Role : {user?.role}</div>
                                        <div>


                                        </div>
                                        <Button className="mt-3" variant="primary" onClick={handleEdit}>Edit Profile</Button>

                                    </Card.Body>
                                </div>
                            )}




                    </Card>
                </Col>
            </Row >
        </Container >
    )
}
export default Profile