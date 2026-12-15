import axios from "axios";


export async function CreatComment({id,formData}:{id:string,formData:FormData}){
    const token = localStorage.getItem('userToken')
    if(!token){
        throw new Error('No authentication token found')
    }
    const {data} = await axios.post(`https://route-posts.routemisr.com/posts/${id}/comments`,formData,{
        headers:{
            AUTHORIZATION : `Bearer ${token}`}
            
    })
    return data
}