import axios from "axios";

export async function updatePost({id,formData}: { id: string; formData: FormData }) {
    const token = localStorage.getItem('userToken')
    if(!token){
        throw new Error('No authentication token found')
    }
    const{data} = await axios.put(`https://route-posts.routemisr.com/posts/${id}`,formData,{
        headers:{
            AUTHORIZATION : `Bearer ${token}`
        }
    })

  return data
}