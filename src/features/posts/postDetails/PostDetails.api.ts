import axios from "axios";


export async function PostDetails(id:string){
    const token = localStorage.getItem('userToken')
    if(!token){
        throw new Error('No authentication token found')
    }
    const {data} = await axios.get(`https://route-posts.routemisr.com/posts/${id}`,{
        headers:{
            AUTHORIZATION : `Bearer ${token}`}
            
            
    })
    return data
}