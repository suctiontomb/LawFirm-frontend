import { useState, useEffect } from "react";

function useFetch(url,onLogout){
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchData() {
            const token =  localStorage.getItem('token')
            const response = await fetch(url, {
                headers: {
                    'Authorization': `Bearer ${token}`}
            })
            if (response.status == 401){
                onLogout()
                return 
            }
            const data = await response.json()
            setData(data)
            setLoading(false)
        }
        fetchData()
    }, [url])

    return {data, loading}
}
export default useFetch 