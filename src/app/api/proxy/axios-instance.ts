import axios from 'axios';
import { generateJWT } from './generateJwt';

const API_KEY = process.env.APISIX_UAT_CONSUMER_KEY!;
const API_SECRET = process.env.APISIX_UAT_CONSUMER_SECRET!;
const BASE_URL = process.env.APISIX_UAT_BASE_URL;

const api = axios.create({
    baseURL: BASE_URL, // or the actual API base if not proxying
});

api.interceptors.request.use((config) => {
    const token = generateJWT(API_KEY, API_SECRET);
    config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default api;
