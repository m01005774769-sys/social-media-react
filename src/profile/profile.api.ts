
import axios from "axios"
export async function getProfile(){
  const token = localStorage.getItem('userToken')
  const{data} = await axios.get('https://route-posts.routemisr.com/users/profile-data',{
    headers:{
      AUTHORIZATION:`Bearer ${token}` 
    }
  })
  return data
}
