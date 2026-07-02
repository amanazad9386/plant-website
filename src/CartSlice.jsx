import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
    name: 'cart',

    initialState: {
        items: [],
        numOfItems: 0
    },

    reducers: {
        addItem: (state, action) => {
            const { name, image_url, cost } = action.payload;

            const existingItem = state.items.find(
                item => item.name === name
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({
                    name,
                    image_url,
                    cost,
                    quantity: 1
                });
            }

            state.numOfItems += 1;
        },

        removeItem: (state, action) => {
            const { name } = action.payload;

            const existingItem = state.items.find(
                item => item.name === name
            );

            if (existingItem) {
                state.numOfItems -= existingItem.quantity;

                state.items = state.items.filter(
                    item => item.name !== name
                );

                if (state.numOfItems < 0) {
                    state.numOfItems = 0;
                }
            }
        },

        updateQuantity: (state, action) => {
            const { name, quantity } = action.payload;

            const existingItem = state.items.find(
                item => item.name === name
            );

            if (existingItem) {
                state.numOfItems =
                    state.numOfItems -
                    existingItem.quantity +
                    quantity;

                existingItem.quantity = quantity;
            }
        },

        clearCart: (state) => {
            state.items = [];
            state.numOfItems = 0;
        }
    }
});

export const {
    addItem,
    removeItem,
    updateQuantity,
    clearCart
} = CartSlice.actions;

export default CartSlice.reducer;