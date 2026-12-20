import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import './Header.css'
import { Link, useNavigate } from "react-router-dom";
import { IoBagCheck } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { userLogout } from "../redux/userslice";



const Header = () => {
  const navigate = useNavigate()
  const { cartitems } = useSelector((state) => state.productstate);
  const { isAuthenticated } = useSelector((state) => state.userstate);
  const dispatch = useDispatch()
  // console.log("cart items----->",cartitems);

  const handlelogout = () => {
    dispatch(userLogout());
    toast.success("User logged out successfully");
    navigate("/login");
  };



  return (
    <Navbar expand="lg" className="bg-color">
      <Container>
        <Navbar.Brand as={Link} to="/home"><img style={{ width: "70px" }} src="/images.png" alt="" />shopit</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/home">Home</Nav.Link>
            <Nav.Link as={Link} to="/contact">contact</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/products">Products</Nav.Link>
          </Nav>
          {isAuthenticated ? (
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/cart" className="position-relative">
                <IoBagCheck size={25} />
                <span className="cart1">{cartitems.length}</span>
              </Nav.Link>

              <NavDropdown title={<FaUser size={25} />} id="basic-nav-dropdown">

                <NavDropdown.Item as={Link} to="/admin-add">
                  add product
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin-listproducts">Listproducts</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin-listusers">list user</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/profile">profile</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handlelogout}>
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          ) : (
            <Nav.Link as={Link} to="/login">login</Nav.Link>

          )}

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;