import axios from 'axios'
import type{LoginData}  from './Login'


export async function signIn(formData:LoginData){
    const{data} = await axios.post ('https://route-posts.routemisr.com/users/signin',formData)
    return(data)

}
