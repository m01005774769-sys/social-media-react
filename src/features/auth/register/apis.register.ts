import axios from 'axios'
import type{RegisterData}  from './Register'


export async function sendData(formData:RegisterData){
    const{data} = await axios.post ('https://route-posts.routemisr.com/users/signup',formData)
    return(data)

}
