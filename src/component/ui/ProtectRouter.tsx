import { Navigate } from "react-router-dom";

export default function ProtectRouter({children}:{children:React.ReactNode}) {
    const isToken = localStorage.getItem('userToken') //هنا بجيب التوكن من لوكال ستورج عشان اتاكد انه موجود ولا لا
    if(!isToken)
        return<Navigate to={'/'}></Navigate> //لو التوكن مش موجود حيرجعني لصفحه الرئيسية
    else 
        return children //لو التوكن موجود حيديني للصفحه اللي انا عايز اروح ليها
}
