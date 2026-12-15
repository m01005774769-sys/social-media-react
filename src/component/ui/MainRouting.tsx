
import { Navigate } from "react-router-dom";

export default function MainRouting({children}:{children:React.ReactNode}) {
    const isToken = localStorage.getItem('userToken') //هنا بجيب التوكن من لوكال ستورج عشان اتاكد انه موجود ولا لا
    if(isToken)
        return<Navigate to={'/feed'}></Navigate> //لو التوكن  موجود حيروح لصفحة الفيد
    else 
        return children //لو التوكن مش موجود حيديني للصفحه الرئيسية
}
