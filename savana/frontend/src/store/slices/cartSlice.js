import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'
import toast from 'react-hot-toast'

export const fetchCart = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/cart')
    return data.cart
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const addToCart = createAsyncThunk('cart/add', async (item, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/cart/add', item)
    toast.success('Added to cart 🛒')
    return data.cart
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const updateCartItem = createAsyncThunk('cart/update', async ({ itemId, quantity }, { rejectWithValue }) => {
  try {
    const { data } = await api.put('/cart/update', { itemId, quantity })
    return data.cart
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const removeFromCart = createAsyncThunk('cart/remove', async (itemId, { rejectWithValue }) => {
  try {
    const { data } = await api.delete(`/cart/remove/${itemId}`)
    toast.success('Removed from cart')
    return data.cart
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const clearCart = createAsyncThunk('cart/clear', async (_, { rejectWithValue }) => {
  try {
    await api.delete('/cart/clear')
    return { items: [] }
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    loading: false,
    isOpen: false,
  },
  reducers: {
    openCart: (state) => { state.isOpen = true },
    closeCart: (state) => { state.isOpen = false },
    toggleCart: (state) => { state.isOpen = !state.isOpen },
    setLocalCart: (state, action) => {
      state.items = action.payload
    }
  },
  extraReducers: (builder) => {
    const setCart = (state, action) => {
      state.loading = false
      state.items = action.payload?.items || []
    }
    builder
      .addCase(fetchCart.pending, (state) => { state.loading = true })
      .addCase(fetchCart.fulfilled, setCart)
      .addCase(fetchCart.rejected, (state) => { state.loading = false })
      .addCase(addToCart.pending, (state) => { state.loading = true })
      .addCase(addToCart.fulfilled, setCart)
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false
        toast.error(action.payload || 'Failed to add to cart')
      })
      .addCase(updateCartItem.fulfilled, setCart)
      .addCase(removeFromCart.fulfilled, setCart)
      .addCase(clearCart.fulfilled, (state) => { state.items = [] })
  }
})

export const { openCart, closeCart, toggleCart, setLocalCart } = cartSlice.actions
export default cartSlice.reducer
