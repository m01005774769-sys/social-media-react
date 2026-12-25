import axios from "axios";
import type {notification} from '../interfaces/notification.interface'

export async function getNotification():Promise<notification> {
    const token = localStorage.getItem('userToken')
    if(!token){
        throw new Error('No authentication token found')
    }
    const{data} = await axios.get('https://route-posts.routemisr.com/notifications?unread=false&page=1&limit=10',{
        headers:{
            AUTHORIZATION : `Bearer ${token}`
        }
    })

  return data
}