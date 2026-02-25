import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig} from "axios";

const baseURL = process.env.NEXT_PUBLIC_BASE_URL;
console.log("baseURL", baseURL);    

const api = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
    },
});

const onRequest = async(request: InternalAxiosRequestConfig) => {
    console.log("request", request);
    return request;
}

const onRequestError = async(error: AxiosError): Promise<AxiosError> => {
    return Promise.reject(error);
}

const onResponse = async(response: AxiosResponse): Promise<AxiosResponse> => {
    return response;
}

const onResponseError = async(error: AxiosError): Promise<AxiosError> => {
    if (typeof window !== "undefined") {
        return Promise.reject(error);
    }

    return Promise.reject(error);
}

api.interceptors.request.use(onRequest, onRequestError);
api.interceptors.response.use(onResponse, onResponseError);

export default api;