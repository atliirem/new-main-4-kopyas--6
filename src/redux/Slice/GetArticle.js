import { createSlice } from '@reduxjs/toolkit';
import { getArticleBySlug } from '../../../api';

const initialState = {
  list: [],       // listeyi ekledik
  current: null,
  loading: false,
  error: null,
};

const getArticlesSlice = createSlice({
  name: 'getArticles',
  initialState,
  reducers: {
    addArticle: (state, action) => {
      state.list.unshift(action.payload); // yeni makale en başa
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getArticleBySlug.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getArticleBySlug.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(getArticleBySlug.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Makale getirilemedi';
      });
  },
});

export const { addArticle } = getArticlesSlice.actions; // action export
export default getArticlesSlice.reducer;
