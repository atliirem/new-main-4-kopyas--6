// src/api/index.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';



export const api = axios.create({
  baseURL: 'https://api.realworld.show/api',
  headers: {
    'Content-Type': 'application/json'
  },
});

// her isteğe token eklenmesi için
api.interceptors.request.use((config) => {
  return AsyncStorage.getItem('@TOKEN').then((token) => {
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  });
});



export const signUpThunk = createAsyncThunk(
  'auth/signUp',
  async ({ username, email, password }) => {
    try {
      const res = await api.post('/users', { user: { username, email, password } });
      const user = res.data.user;

      // token ve user'ı saklıyoruz burada ve her seferinde yazmıyoruz.
      await AsyncStorage.setItem('@TOKEN', user.token);
      await AsyncStorage.setItem('@USER', JSON.stringify(user));

      return user;
    } catch (err) {
      const hata =

        'Kayıt başarısız';
      throw new Error(hata);
    }
  }
);


export const loginThunk = createAsyncThunk(
  'auth/login',
  async ({ email, password }) => {
    try {
      const res = await api.post('/users/login', { user: { email, password } });
      const user = res.data.user;

      await AsyncStorage.setItem('@TOKEN', user.token);
      await AsyncStorage.setItem('@USER', JSON.stringify(user));

      return user;
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.email?.[0] ||
        err?.response?.data?.errors?.['email or password']?.[0] ||
        err?.message ||
        'Giriş başarısız';
      throw new Error(msg);
    }
  }
);

export const getMeThunk = createAsyncThunk('auth/getMe', async () => {
  const res = await api.get('/user');
  return res.data.user;
});

export const getComment = createAsyncThunk('articles/comments', async () => {
  const res = await api.get(`/articles/${username}/comments`);
  return res.data.articles;
});

export const createArticle = createAsyncThunk(
  'article/create',
  async ({ title, description, body, }) => {
    try {
      const res = await api.post('/articles', {
        article: { title, description, body },
      });
      return res.data.article;
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.body?.[0] ||
        err?.message ||
        'Makale oluşturulamadı';
      throw new Error(msg);
    }
  }
);

export const getArticlesByAuthorThunk = createAsyncThunk(
  'articles/getByAuthor',
  async (username) => {
    console.log(username, 'user')
    const res = await api.get(`/articles?author=${username}`);
    return res.data.articles;
  }
);

export const getArticleBySlug = createAsyncThunk(
  'articles/getBySlug',
  async (slug) => {
    const res = await api.get(`/articles/${slug}`);
    return res.data.article;
  }
);

export const getAllArticles = createAsyncThunk(
  'articles/articles',
  async () => {
    const res = await api.get(`/articles`);
    return res.data.articles;
  }
);


export const addFavorite = createAsyncThunk(
  'article/favorite',
  async ({ slug }) => {
    try {
      const res = await api.post(`/articles/${slug}/favorite`);
      return res.data.article;
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.body?.[0] ||
        err?.message ||
        'Favoriye eklenemedi';
      throw new Error(msg);
    }
  }
);
export const removeFavorite = createAsyncThunk(
  'article/unfavorite',
  async ({ slug }) => {
    try {
      const res = await api.delete(`/articles/${slug}/favorite`);
      return res.data.article;
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.body?.[0] ||
        err?.message ||
        'Favoriden çıkarılamadı';
      throw new Error(msg); // sadece throw
    }
  }
);

export const getAllArticlesByFavorite = createAsyncThunk(
  'articles/getFavorite',
  async (username) => {
    const res = await api.get(`/articles?favorited=${username}`);
    return res.data.articles;
  }
);

export const getComments = createAsyncThunk(
  'comment/getAll',
  async (slug) => {
    try {
      const res = await api.get(`/articles/${slug}/comments`);
      return res.data.comments; // 
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.body?.[0] ||
        err?.message ||
        'Yorumlar getirilemedi';
      throw new Error(msg);
    }
  }
);

export const removeComment = createAsyncThunk(
  'article/removeComment',
  async ({ slug, commentId }) => {
    try {
      const res = await api.delete(`/articles/${slug}/comments/${commentId}`);
      return res.data.comments;
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.body?.[0] ||
        err?.message ||
        'Yorum silinemedi';
      throw new Error(msg); // sadece throw
    }
  }
);

export const addComment = createAsyncThunk(
  'comment/addComment',
  async ({ slug, body }) => {
    try {
      const res = await api.post(`/articles/${slug}/comments`, {
        comment: { body },
      });
      return res.data.comments;
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.body?.[0] ||
        err?.message ||
        'Yorum eklenemedi';
      throw new Error(msg);
    }
  }
);

export const updateArticle = createAsyncThunk(
  'articles/update',
  async ({ slug, title, description, body }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/articles/${slug}`, {
        article: { title, description, body },
      });
      return res.data.article; // backend updated article döndürüyor
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.body?.[0] ||
        err?.message ||
        'Makale güncellenemedi';
      return rejectWithValue(msg);
    }
  }
);
// api/index.js
export const removeArticle = createAsyncThunk(
  'articles/remove',
  async ({ slug }) => {
    try {
      await api.delete(`/articles/${slug}`);
      return slug; // ✅ Silinen slug'ı geri döndürüyoruz
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.body?.[0] ||
        err?.message ||
        'Makale silinemedi';
      throw new Error(msg);
    }
  }
);
