import {configureStore} from '@reduxjs/toolkit';
import productReducer from "./productslice"
import userReducer from "./userslice"

const store =configureStore({
        reducer:{
            productstate:productReducer,
            userstate:userReducer
        },
          devTools: true 
 

});
export default store;