import axios from "axios";
import type { feedResponse } from "./Feed.interface";

export async function getFeed():Promise<feedResponse> {
    const token = localStorage.getItem('userToken')
    if(!token){
        throw new Error('No authentication token found')
    }
    const{data} = await axios.get('https://route-posts.routemisr.com/posts',{
        headers:{
            AUTHORIZATION : `Bearer ${token}`
        }
    })
console.log(data)
  return data
}
