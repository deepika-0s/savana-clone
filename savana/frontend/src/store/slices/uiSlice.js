import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    searchOpen: false,
    mobileMenuOpen: false,
  },
  reducers: {
    toggleSearch: (state) => { state.searchOpen = !state.searchOpen },
    closeSearch: (state) => { state.searchOpen = false },
    toggleMobileMenu: (state) => { state.mobileMenuOpen = !state.mobileMenuOpen },
    closeMobileMenu: (state) => { state.mobileMenuOpen = false },
  }
})

export const { toggleSearch, closeSearch, toggleMobileMenu, closeMobileMenu } = uiSlice.actions
export default uiSlice.reducer
