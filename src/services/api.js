import axios from 'axios';

const api = axios.create({
    baseURL: 'http://13.201.34.44:8000',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
