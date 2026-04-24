import {createSlice} from "@reduxjs/toolkit";

const CartSlice = createSlice({
    name:"cart",

    initialState:{
        items:[]
    },

    reducer:{
        //Action type:cart/additem

        addItem:(state,action)=>{
            console.log("Action type",action.type);
            console,log("payload: ".action.payload);

            state.items.push(action.payload);
        }
    }
}) ;

export const {addItem} =CartSlice.actions;

export default CartSlice.reducer;