import axios from 'axios';

export const login = (username, password) => async dispatch => {
  const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
  dispatch({ type: 'LOGIN_SUCCESS', payload: res.data.token });
};

export const register = (username, password) => async dispatch => {
  const res = await axios.post('http://localhost:5000/api/auth/register', { username, password });
  dispatch({ type: 'LOGIN_SUCCESS', payload: res.data.token });
};

export const logout = () => ({ type: 'LOGOUT' });