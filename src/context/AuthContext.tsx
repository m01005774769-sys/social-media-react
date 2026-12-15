
//لفايل ده بعمله عشان اخلي التوكن متشاف علي الابلكيشن بتاعي كله 

import { useState } from "react"
import { createContext } from "react"
type userType = {
    name:string,
    username:string,
    email:string,
}
type AuthContextType = {
    token:null|string,
    setToken:(token:null|string)=>void
    user:null|userType,
    setUser:(user:null|userType)=>void
}

export const authcontext = createContext<AuthContextType | null>(null)
export default function AuthContextProvider({children}:{children: React.ReactNode}) {
    // lazy initialization بحط الستات جواها فانكشن عشان يجيب لي التوكن مره واحده مش مع كل ريندر للصفحه يروح يجيبه تاني 
    const [token,setToken] = useState<string|null>(()=>localStorage.getItem('userToken'))  //حطيب التوكين اللي في لوكال ستورج جوه ال ستات عشان اول ما افتح الصفحه الاقيه موجود عندي
    const [user,setUser] = useState<userType|null>(()=>JSON.parse(localStorage.getItem ('userData') || 'null'))  //حطيب اليوسر اللي في لوكال ستورج جوه ال ستات عشان اول ما افتح الصفحه الاقيه موجود عندي
 
    return (
    <authcontext.Provider value={{ token, setToken, user ,setUser}}>
        {children}
    </authcontext.Provider>
)
}
