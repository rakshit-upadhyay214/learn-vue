import axios from 'axios'
import { useUserStore } from '@/store/userStore'

export function useApi() {
    const userStore = useUserStore()

    const api = axios.create({
        baseURL: 'https://localhost:8443/api', 
    })

    api.interceptors.request.use((config) => {
        if (userStore.token) {
            config.headers.Authorization = `Bearer ${userStore.token}`
        }
        return config
    })

    const post = async (url: string, data?: any) => {
        const res = await api.post(url, data)
        return res.data
    }

    const get = async (url: string, params?: any) => {
        const res = await api.get(url, { params })
        return res.data
    }
    return { get, post }
}