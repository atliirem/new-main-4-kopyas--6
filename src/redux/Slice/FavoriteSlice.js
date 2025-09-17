// redux/slices/favoriteSlice.js
import { createSlice } from '@reduxjs/toolkit';
import {
  addFavorite,
  removeFavorite,
  getAllArticlesByFavorite,
} from '../../../api';

const initialState = {
  data: [],
  isLoading: false,
  error: null,
};

const favoriteSlice = createSlice({
  name: 'favorite',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllArticlesByFavorite.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAllArticlesByFavorite.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload || [];
      })
      .addCase(getAllArticlesByFavorite.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })

  
      .addCase(addFavorite.fulfilled, (state, action) => {
        const article = action.payload;
        if (!state.data.find(a => a.slug === article.slug)) {
          state.data.push(article);
        }
      })
      .addCase(removeFavorite.fulfilled, (state, action) => {
        const article = action.payload;
        state.data = state.data.filter(a => a.slug !== article.slug);
      });
  },
});

export default favoriteSlice.reducer;
