import {createSlice} from '@reduxjs/toolkit'
import Product from '../components/productitem';
import Products from '../pages/Products';
const productsice=createSlice({
      name:"productslice",
      initialState:{
        products:JSON.parse(localStorage.getItem('products'))||[],
        cartitems:JSON.parse(localStorage.getItem('cartitems'))||[],
        loading:false,
        error:null
      },
      reducers:{
        addproduct:(state,action)=>{
            state.products.push(action.payload)
            localStorage.setItem('products',JSON.stringify(state.products))
        },
        setproduct:(state,action)=>{
            state.products=action.payload;
           
        },

         updateproduct:(state,action)=>{
             const productindex = state.products.findIndex((pr) => pr._id === action.payload._id);
        if(productindex !==-1){
              state.products[productindex]=action.payload;
               localStorage.setItem('products',JSON.stringify(state.products));
        }
      },
       deleteproduct:(state,action)=>{
             const productindex = state.products.findIndex((pr) => pr._id === action.payload);
        if(productindex !==-1){
              state.products.splice(productindex,1)
               localStorage.setItem('products',JSON.stringify(state.products));
        }
      },
        addcartitem:(state,action)=>{
          const itemindex=state.cartitems.findIndex((it)=>it._id===action.payload._id)
          if(itemindex !==-1){
            state.cartitems[itemindex].quantity++;
          }else{
            state.cartitems.push({...action.payload,quantity:1})
          }
         
          localStorage.setItem('cartitems',JSON.stringify(state.cartitems));
        },
        quantityincrement:(state,action)=>{
            const itemindex=state.cartitems.findIndex((it)=>it._id===action.payload)
          if(itemindex !==-1){
              state.cartitems[itemindex].quantity++;
               localStorage.setItem('cartitems',JSON.stringify(state.cartitems));
        }
      },
       qualitydecrement:(state,action)=>{
            const itemindex=state.cartitems.findIndex((it)=>it._id===action.payload)
          if(itemindex !==-1){
              state.cartitems[itemindex].quantity--;
               localStorage.setItem('cartitems',JSON.stringify(state.cartitems));
        }
      },   handlecartitem:(state,action)=>{
            const itemindex=state.cartitems.findIndex((it)=>it._id===action.payload)
          if(itemindex !==-1){
              state.cartitems.splice(itemindex,1)
               localStorage.setItem('cartitems',JSON.stringify(state.cartitems));
        }
      }
    }

});
export const {addproduct,addcartitem,quantityincrement,qualitydecrement,handlecartitem,updateproduct,deleteproduct,setproduct}=productsice.actions;
export default productsice.reducer;
