import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fakeCheckout } from '../fakeCheckout.js';
import { cartCount } from '../products.js';

export const checkout = createAsyncThunk('cart/checkout', (_arg, { getState }) =>
  fakeCheckout(cartCount(getState().cart.items)),
);

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: {}, status: 'idle', error: null },
  reducers: {
    // Looks like mutation. Immer turns it into an immutable update.
    added(state, action) {
      state.items[action.payload] = (state.items[action.payload] ?? 0) + 1;
    },
    removed(state, action) {
      delete state.items[action.payload];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkout.pending, (state) => {
        state.status = 'pending';
        state.error = null;
      })
      .addCase(checkout.fulfilled, (state) => {
        state.items = {};
        state.status = 'done';
      })
      .addCase(checkout.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      });
  },
});

export const { added, removed } = cartSlice.actions;
export default cartSlice.reducer;
