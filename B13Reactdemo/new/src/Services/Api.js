import axios from "axios";

const Api = axios.create({
    baseURL:"https://ecombackend-1-qwhr.onrender.com/api",
});

export default Api