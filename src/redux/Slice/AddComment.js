import { createSlice } from '@reduxjs/toolkit';
import { getComments, addComment, removeComment } from '../../../api';

const initialState = {
  list: [],
  isLoading: false,
  error: null,
};

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    resetComments: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      
      .addCase(getComments.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getComments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload || [];
      })
      .addCase(getComments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error?.message || 'Yorumlar getirilemedi';
      })

   
      .addCase(addComment.fulfilled, (state, action) => {
        const newComment = action.payload;
        if (newComment) {
          state.list.push(newComment);
        }
      })

    
      .addCase(removeComment.fulfilled, (state, action) => {
        const deletedId = action.payload;
        state.list = state.list.filter((c) => c.id !== deletedId);
      });
  },
});

export const { resetComments } = commentsSlice.actions;
export default commentsSlice.reducer;
