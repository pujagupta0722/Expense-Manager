import axios from 'axios'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
const instance = axios.create({ baseURL: apiBaseUrl })
let token = null
instance.setToken = t => { token = t; instance.defaults.headers.common['Authorization'] = `Bearer ${t}` }
instance.postToken = async (url, body) => instance.post(url, body)
export default instance
