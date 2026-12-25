import axios from "axios";


export async function CreatComment({id}:{id:string}){
    const token = localStorage.getItem('userToken')
    if(!token){
        throw new Error('No authentication token found')
    }
    const {data} = await axios.get(`https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,{
        headers:{
            AUTHORIZATION : `Bearer ${token}`}
            
    })
    return data
}