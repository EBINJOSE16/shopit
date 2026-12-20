import * as formik from 'formik';
import { useState } from 'react';
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import * as yup from 'yup';

const Resetpassword = () => {
    const { Formik } = formik;

    const [requestOTPForm, setRequestOTPForm] = useState(true)
    const [enterOTPForm, setEntertOTPForm] = useState(false)
    const [enterNewPassword, setEnterNewPassword] = useState(false)

    const RequestOTPschema = yup.object().shape({
        email: yup.string().required("enter your email").email("pls type proper one"),
    });
    const EntertOTPschema = yup.object().shape({
        otp: yup.number().required("enter your OTP")
    });
    const EnterNewPasswordschema= yup.object().shape({
        newPassword: yup.number().required("enter your newPassword"),
        confirmNewPassword: yup.number().required("enter your confirmNewPassword").oneOf([yup.ref("newPassword")],"new password and confir password should be same"),
    });

    const handleOTPRequest = () => {
        setRequestOTPForm(false)
        setEntertOTPForm(true)

    }
    const handleOTPSubmit = () => {
   setEntertOTPForm(false)
   setEnterNewPassword(true)
}
 const handleResetPassword= () => {

 }


    return (
        <Container className="mt-4">
            <Row>
                <Col className="justyfy-content-center">
                    <h2>reset password</h2>
                </Col>
            </Row>
            <Row className={requestOTPForm ? 'd-block' : 'd-none'}>
                <Col>
                    <Formik
                        validationSchema={RequestOTPschema}
                        onSubmit={handleOTPRequest}
                        initialValues={{
                            email: "",

                        }}
                        validateOnMount={false}
                        validateOnBlur={true}
                    >
                        {({ handleSubmit, handleChange, handleBlur, values, errors, touched, setFieldValue }) => (

                            <Form noValidate onSubmit={handleSubmit} >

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
                                <div className="d-grid" >
                                    <Button type="submit">get otp</Button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </Col>
            </Row>
            <Row className={enterOTPForm ? 'd-block' : 'd-none'}>
                <Col>
                    <Formik
                        validationSchema={EntertOTPschema}
                        onSubmit={handleOTPSubmit}
                        initialValues={{
                            otp: "",

                        }}
                        validateOnMount={false}
                        validateOnBlur={true}
                    >
                        {({ handleSubmit, handleChange, handleBlur, values, errors, touched, setFieldValue }) => (

                            <Form noValidate onSubmit={handleSubmit} >

                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Label>Enter OTP</Form.Label>
                                    <Form.Control

                                        onChange={handleChange}
                                        name="otp" type="number"
                                        placeholder="xxxxx"
                                        value={values.otp}
                                        required
                                        isValid={touched.otp && !errors.otp}
                                        isInvalid={touched.otp && !!errors.otp}
                                        onBlur={handleBlur}

                                    />
                                    <Form.Control.Feedback type="invalid">{errors.otp}</Form.Control.Feedback>

                                </Form.Group>
                                <div className="d-grid" >
                                    <Button type="submit">Submit otp</Button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </Col>
            </Row>
            <Row className={enterNewPassword ? 'd-block' : 'd-none'}>
                <Col>
                    <Formik
                        validationSchema={EnterNewPasswordschema}
                        onSubmit={handleResetPassword}
                        initialValues={{
                            newPassword: "",
                            confirmNewPassword: "",
                        }}
                        validateOnMount={false}
                        validateOnBlur={true}
                    >
                        {({ handleSubmit, handleChange, handleBlur, values, errors, touched, setFieldValue }) => (

                            <Form noValidate onSubmit={handleSubmit} >

                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Label>Enter new password</Form.Label>
                                    <Form.Control

                                        onChange={handleChange}
                                        name="newPassword" type="password"
                                        placeholder="xxxxx"
                                        value={values.newPassword}
                                        required
                                        isValid={touched.newPassword && !errors.newPassword}
                                        isInvalid={touched.newPassword && !!errors.newPassword}
                                        onBlur={handleBlur}

                                    />
                                    <Form.Control.Feedback type="invalid">{errors.newPassword}</Form.Control.Feedback>

                                </Form.Group>
                                 <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Label>Enter confirm new password</Form.Label>
                                    <Form.Control

                                        onChange={handleChange}
                                        name="confirmNewPassword" type="password"
                                        placeholder="confirmNewPassword"
                                        value={values.confirmNewPassword}
                                        required
                                        isValid={touched.confirmNewPassword && !errors.confirmNewPassword}
                                        isInvalid={touched.confirmNewPassword && !!errors.confirmNewPassword}
                                        onBlur={handleBlur}

                                    />
                                    <Form.Control.Feedback type="invalid">{errors.confirmNewPassword}</Form.Control.Feedback>

                                </Form.Group>
                                <div className="d-grid" >
                                    <Button type="submit">Submit otp</Button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </Col>
            </Row>
        </Container>
    )
}
export default Resetpassword;