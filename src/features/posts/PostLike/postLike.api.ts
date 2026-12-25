import axios from "axios";
import type { postLike } from "./postLike.interfase";


export async function PostLike(id:string):Promise<postLike> {
    const token = localStorage.getItem('userToken')
    if(!token){
        throw new Error('No authentication token found')
    }
    const{data} = await axios.put(`https://route-posts.routemisr.com/posts/${id}/like`,null,{
        headers:{
            AUTHORIZATION : `Bearer ${token}`
        }
    })

  return data
}