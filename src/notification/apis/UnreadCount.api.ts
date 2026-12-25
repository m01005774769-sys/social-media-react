import axios from "axios";

export async function UnreadCount() {
    const token = localStorage.getItem('userToken')
    if(!token){
        throw new Error('No authentication token found')
    }
    const{data} = await axios.get('https://route-posts.routemisr.com/notifications/unread-count',{
        headers:{
            AUTHORIZATION : `Bearer ${token}`
        }
    })

  return data
}