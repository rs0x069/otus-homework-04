import axios from "axios";

const api_products = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 1000,
});

const api_checkout = axios.create({
  baseURL: "https://echo.free.beeceptor.com",
  timeout: 1000,
});

export { api_products, api_checkout };
