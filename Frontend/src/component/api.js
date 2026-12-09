import axios from "axios"

const API = axios.create({
    baseURL:"https://pulsework-ai-1chm.vercel.app"
})

export default API;