// src/api.js

import axios from 'axios';

const api = axios.create({
    baseURL: 'http://10.29.65.213:3000', // Your backend URL for local testing

});

export default api;