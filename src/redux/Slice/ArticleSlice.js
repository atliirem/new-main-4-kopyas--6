import { createSlice } from '@reduxjs/toolkit';
import { 
  getAllArticles, 
  getArticleBySlug, 
  addFavorite, 
  removeFavorite, 
  updateArticle,
  removeArticle
} from '../../../api';

const articlesSlice = createSlice({
  name: 'articles',
  initialState: {
    list: [],
    selectedArticle: null,
    loading: false,
    error: null,
  },
  reducers: {
    addArticle: (state, action) => {
      state.list.unshift(action.payload); // yeni makale en başa eklenir
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Tüm makaleler
      .addCase(getAllArticles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllArticles.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(getAllArticles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Makaleler getirilemedi';
      })

      // ✅ Tek makale
      .addCase(getArticleBySlug.fulfilled, (state, action) => {
        state.selectedArticle = action.payload;
      })

      // ✅ Favori ekle/çıkar
      .addCase(addFavorite.fulfilled, (state, action) => {
        const updated = action.payload;
        const index = state.list.findIndex((a) => a.slug === updated.slug);
        if (index !== -1) state.list[index] = updated;
        if (state.selectedArticle?.slug === updated.slug) {
          state.selectedArticle = updated;
        }
      })
      .addCase(removeFavorite.fulfilled, (state, action) => {
        const updated = action.payload;
        const index = state.list.findIndex((a) => a.slug === updated.slug);
        if (index !== -1) state.list[index] = updated;
        if (state.selectedArticle?.slug === updated.slug) {
          state.selectedArticle = updated;
        }
      })

      // ✅ Makale güncelle
      .addCase(updateArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateArticle.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload;
        const index = state.list.findIndex((a) => a.slug === updated.slug);
        if (index !== -1) state.list[index] = updated;
        if (state.selectedArticle?.slug === updated.slug) {
          state.selectedArticle = updated;
        }
      })
      .addCase(updateArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message || "Makale güncellenemedi";
      })

      // ✅ Makale sil
      .addCase(removeArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeArticle.fulfilled, (state, action) => {
        state.loading = false;
        const slug = action.meta.arg.slug;
        state.list = state.list.filter((a) => a.slug !== slug);
        if (state.selectedArticle?.slug === slug) {
          state.selectedArticle = null;
        }
      })
      .addCase(removeArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message || "Makale silinemedi";
      });
  },
});

export const { addArticle } = articlesSlice.actions;
export default articlesSlice.reducer;
