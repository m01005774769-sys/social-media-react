import { jwtDecode } from "jwt-decode";


type Token = {
    user:string
}
export function Decoded(){
    const token = localStorage.getItem('userToken');
    const decoded:Token = jwtDecode(token!);
    return decoded.user
}