import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      const plant = action.payload;
      if (!state.some(item => item.id === plant.id))
        state.push({ ...plant, quantity: 1 });
    },
    removeItem: (state, action) => {
      const plantId = action.payload;
      return state.filter(item => item.id !== plantId);

    },
    updateQuantity: (state, action) => {
      const { plantId, upd } = action.payload;
      const item = state.find((item) => item.id === plantId);
      if (item && item.quantity + upd >= 0) {
        item.quantity += upd;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
