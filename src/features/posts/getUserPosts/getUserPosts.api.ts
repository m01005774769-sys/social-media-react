import axios from "axios";


export async function getUserPosts(id:string) {
    const token = localStorage.getItem('userToken')
    if(!token){
        throw new Error('No authentication token found')
    }
    const{data} = await axios.get(`https://route-posts.routemisr.com/users/${id}/posts`,{
        headers:{
            AUTHORIZATION : `Bearer ${token}`
        }
    })

  return data
}