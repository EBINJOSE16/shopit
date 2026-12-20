import { Button, Col, Container, Form, Row } from "react-bootstrap"
import * as formik from 'formik';
import * as yup from 'yup';
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import instance from "../axious";



const Register = () => {
    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const schema = yup.object().shape({
        fullname: yup.string().required("please enter your  fullname").min(2, "name must be more than two characters"),
        email: yup.string().required("enter your email").email("pls type proper one"),
        password: yup.string().required("enter your password").min(4, "password must be more than 4 characters").max(10, "password should be below 10 characters"),
        profilePhoto: yup.mixed().nullable()
            .test("fileSize","file size should be less than 1mb",(value ) => {
                if (!value||!(value instanceof File)) {
                    return true
                }
                return value.size <= 1024 * 1024 * 1;
            })
             .test("fileType","unsupported file format-- only support JPG,JPEG,PNG format",(value ) => {
                if (!value||!(value instanceof File)) {
                    return true
                }
                return ["image/jpeg","image/jpg","image/png"].includes(value.type); 
            }),
    });


    const handleregister = async (values) => {
        console.log("values--->", values);
            const formdata = new FormData();
            for (let key in values ) {
               formdata.append(key,values[key]);                
            }
        try {
            const { data } = await instance.post("/user/register", formdata)
            toast.success(data?.message);
            navigate("/login")

        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        }

        // dispatch(userRegister(values))


    }
    return (
        <>
            <Container className="mt-4">
                <Row>
                    <Col className="justyfy-content-center">
                        <h2>Register</h2>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <Formik
                            validationSchema={schema}
                            onSubmit={handleregister}
                            initialValues={{
                                fullname: "",
                                email: "",
                                password: "",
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
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control

                                            onChange={handleChange}
                                            name="password" type="Password"
                                            placeholder="xxxxxxxxx"
                                            required
                                            value={values.password}
                                            isValid={touched.password && !errors.password}
                                            isInvalid={touched.password && !!errors.password}
                                            onBlur={handleBlur}

                                        />
                                        <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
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
                                    <div className="d-grid" >
                                        <Button type="submit">Register</Button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </Col>
                </Row>


            </Container>
        </>
    )
}
export default Register;