import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'
import toast from 'react-hot-toast'

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/wishlist')
    return data.wishlist?.products?.map(p => p._id || p) || []
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

export const toggleWishlist = createAsyncThunk('wishlist/toggle', async (productId, { rejectWithValue }) => {
  try {
    const { data } = await api.post(`/wishlist/toggle/${productId}`)
    if (data.action === 'added') {
      toast.success('Added to wishlist ♥')
    } else {
      toast.success('Removed from wishlist')
    }
    return { productId, action: data.action }
  } catch (err) {
    return rejectWithValue(err.response?.data?.message)
  }
})

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.items = action.payload
      })
      .addCase(toggleWishlist.fulfilled, (state, action) => {
        const { productId, action: act } = action.payload
        if (act === 'added') {
          state.items.push(productId)
        } else {
          state.items = state.items.filter(id => id !== productId)
        }
      })
  }
})

export default wishlistSlice.reducer
