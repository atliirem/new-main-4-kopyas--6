import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authReducer, { logout } from "./Slice/AuthSlice";
import articlesReducer from "./Slice/ArticleSlice";
import getArticlesReducer from "./Slice/GetArticle";
import commentsReducer from "./Slice/AddComment";
import profileReducer from "./Slice/ProfileSlice";
import favoriteReducer from "./Slice/FavoriteSlice";
import logger from "redux-logger";
// import logoutReducer from './Slice/logoutSlice';

const reducer = combineReducers({
  auth: authReducer,
  articles: articlesReducer,
  getArticles: getArticlesReducer,
  favorite: favoriteReducer,
  comments: commentsReducer,
  profile: profileReducer,
  articles: articlesReducer,
  // logout: logoutReducer,
});

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});
