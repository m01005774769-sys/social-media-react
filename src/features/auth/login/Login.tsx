import { Button, Label, TextInput } from "flowbite-react";
import { MdAlternateEmail } from "react-icons/md";
import { IoKeyOutline } from "react-icons/io5";
import { FaSpinner } from "react-icons/fa";
import { toast } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import {loginScheme} from './Login.scheme';
import { signIn } from "./apis.login";
import { useNavigate } from "react-router-dom";
import { authcontext } from "../../../context/AuthContext";


export  type LoginData= {
      email:string,
      password:string,
   } 
export default function Login() {
  
    const [loading,setloading] = useState(false)
    const navigate = useNavigate() //عشان يوديني لصفحه معينه لما ادخل بياناتي صح
    const Context = useContext(authcontext) //هنا بجيب الكونتكست اللي عملته عشان اخزن فيه التوكن بتاعي
    if(!Context)
      throw new Error('AuthContext is not provided') //لو الكونتكست مش موجود حيرمي ايرور
    const{token,setToken, user ,setUser } = Context 
    // console.log(token) //هنا بعمل لوج للتوكن عشان اتاكد انه اتحفظ في الكونتكست



  const {register,handleSubmit,formState:{errors}} = useForm <LoginData>({
    mode: "onChange",
    resolver:zodResolver(loginScheme), //هنا بديله الفالديشن اللي عملته
    defaultValues:{  
      email:'',  
      password:'',
    }
   })
  async function submit(data:LoginData){
    setloading(true)
      try{
        const loadedData =await signIn(data) 
        if(loadedData){
          toast.success('Login suceessfully') // الرساله اللي حتظهر لي  
          localStorage.setItem('userToken',loadedData.data.token) //هنا بخزن التوكين في لوكال ستورج
          localStorage.setItem('userData',JSON.stringify(loadedData.data.user)) //هنا بخزن (الاسم-الايميل) في لوكال ستورج
          setToken(loadedData.data.token)
          setUser(loadedData.data.user) //هنا بخزن (الاسم-الايميل) في الكونتكست
          setTimeout(()=>{navigate('/feed')},3100) // المكان اللي حروح عليه بعد ما الرساله تختفي
        }
      }catch(error:any){``
        toast.error(error.response.data.message) 
      }
      finally{
        setloading(false)
      }
    }

  return (
    <div>
      <div className="ms-6">
        <h2 className="text-3xl font-bold">Log in to Route Posts</h2>
        <p className="font-thin mt-2">Log in and continue your social journey.</p>
      </div>
      <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4 justify-center mx-5 mb-5 ">
            <div>
              <div className="mb-2 block">
                <Label color="black" htmlFor="email">Email address:</Label>
              </div>
              <TextInput icon={MdAlternateEmail} {...register('email')} theme={{field:{input:{colors:{gray:'!bg-buffer-medium !text-gray-950'}}}}} id="email" type="email" placeholder="Enter your email" shadow />
              <p className="text-red-500 text-sm">{errors.email?.message}</p>
            </div>
            <div>
              <div className="mb-2 block">
                <Label color="black" htmlFor="password">Your password:</Label>
              </div>
              <TextInput icon={IoKeyOutline} {...register('password')} theme={{field:{input:{colors:{gray:'!bg-buffer-medium !text-gray-950'}}}}} id="password" type="password" placeholder="Enter your password" shadow />
              <p className="text-red-500 text-sm">{errors.password?.message}</p>
            </div>
            
            <Button type="submit">{loading? <FaSpinner></FaSpinner>:"Log In"}</Button>
            <p className="text-indigo-950 text-center ">Forgot password?</p>
       </form>

    </div>
  )
}
