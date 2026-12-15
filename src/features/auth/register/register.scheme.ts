import * as z from 'zod'

export const registerScheme = z.object({
    name:z.string().nonempty('This field is requried').min(3).max(20),
    email:z.string().nonempty('This field is requried'),
    gender:z.enum(['female','male']),
    dateOfBirth:z.string().nonempty('This field is requried').refine((date)=>{
        const currentDate = new Date().getFullYear();
        const userDate = new Date(date).getFullYear();
        return currentDate - userDate >15
    },{error:'date < 15'}),
    password:z.string().nonempty('This field is requried').regex( /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    "Password must contain uppercase, lowercase, number and special character"),
    rePassword:z.string().nonempty('This field is requried')
}).refine((data)=> data.password === data.rePassword,{error:'Password and confirm password must match.'} )