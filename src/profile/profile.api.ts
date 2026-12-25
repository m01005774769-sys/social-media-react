
import axios from "axios"
export async function getProfile(userId:string){
  const token = localStorage.getItem('userToken')
  const{data} = await axios.get(`https://route-posts.routemisr.com/users/${userId}/profile`,{
    headers:{
      AUTHORIZATION:`Bearer ${token}` 
    }
  })
  return data
}
