import Header from './components/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './components/Footer';
import About from './About';
import Home from './pages/Home';
import Contact from './pages/Contact'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Products from './pages/Products';
import Cart from './pages/cart';
import { useEffect } from 'react';
import Productdetails from './pages/Productdetails';
import { ToastContainer } from "react-toastify";
import Login from './pages/Login';
import Register from './pages/Register';
import "react-toastify/dist/ReactToastify.css";
import Addproduct from './pages/admin/Addproduct';
import Listproducts from './pages/admin/Listproducts';
import Editproduct from './pages/admin/admin-editproduct';
import { useDispatch } from 'react-redux';
import Protectedroute from './utils/Protectedroute';
import Listusers from './pages/admin/Listusers';
import axios from 'axios';
import { setproduct } from './redux/productslice'; // ✅ fixed typo from setpoduct
import instance from './axious';
import Profile from './pages/Profile';
import Resetpassword from './pages/Reset-password';


function App() {

  const dispatch = useDispatch()

  // ✅ removed broken cartItemAdded function that used undefined variables

  useEffect(() => {
    const fetchProduct = async () => {
      try {
       const { data } = await instance.get("/product/all")
        // const { data } = await axios.get("http://localhost:4000/api/v1/product/all"); 
         // ✅ fixed port & endpoint
        // console.log("API Response:", data); // 👈 check your console to confirm key name
        dispatch(setproduct(data.products))
      
         // ✅ fixed action name (change to data.product if needed)

      } catch (error) {
        console.log("Fetch error:", error.message);
      }
    }
    fetchProduct();
  }, [dispatch]) // ✅ added dispatch to dependency array

  return (
    <>
      <BrowserRouter>
        <Header />
        <ToastContainer position='top-right' autoClose={2000} />
        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/product/:id' element={<Productdetails />} />
          <Route path='/reset-password' element={<Resetpassword />} />
         
          <Route path='/admin-add' element={
           <Protectedroute>
              <Addproduct />
            </Protectedroute>
          } />
          <Route path='/admin-listusers' element={
            <Protectedroute>
              <Listusers />
            </Protectedroute>
          } />
          <Route path='/admin-listproducts' element={<Listproducts />} />
          <Route path="/admin-editproduct/:id" element={<Editproduct />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App