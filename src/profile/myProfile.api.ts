import axios from "axios"
export async function getMyProfile(){
  const token = localStorage.getItem('userToken')
  const{data} = await axios.get("https://route-posts.routemisr.com/users/profile-data",{
    headers:{
      AUTHORIZATION:`Bearer ${token}` 
    }
  })
  return data
}