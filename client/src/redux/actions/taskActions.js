import axios from 'axios';

export const getTasks = () => async dispatch => {
  const res = await axios.get('http://localhost:5000/api/tasks', {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });
  dispatch({ type: 'GET_TASKS', payload: res.data });
};