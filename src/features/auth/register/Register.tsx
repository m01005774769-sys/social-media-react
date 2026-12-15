
// طريقه دي في الفورم اسمها {controlled}
// export default function Register() {
//   const [person,setperson] = useState({name:'',age:''})
//   function getPerson(e:any){
//     setperson({...person,[e.target.id]:e.target.value })
//   }
//   function handleForm(e: Event){
//     e.preventDefault()
//     console.log(person)
//   }
//   return (
//     <div >
//       <form onSubmit={handleForm}>
//         <input type="text" id='name' onChange={getPerson}/>
//         <h2>thrh</h2>
//         <input type="text" id='age' onChange={getPerson} />
//         <h2>tryhrt</h2>
//         <button >Create New Acount</button>
//       </form>
//     </div>
//   )
// }

//طريقه {unconrolled}
// export default function Register() {
//   const name = useRef(null)
//   const age = useRef(null)
  
//   function handleForm(e: Event){
//     e.preventDefault()
//     console.log(name.current)
//     console.log(age.current)
//   }
//   return (
//     <div >
//       <form onSubmit={handleForm}>
//         <input type="text" ref={name} />
       
//         <input type="text" ref={age}/>
        
//         <button >Create New Acount</button>
//       </form>
//     </div>
//   )
// }


import { Button, Label,Select, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { GoPerson } from "react-icons/go";
import { MdAlternateEmail } from "react-icons/md";
import { IoMdPerson } from "react-icons/io";
import { MdOutlineDateRange } from "react-icons/md";
import { IoKeyOutline } from "react-icons/io5";
import {registerScheme} from './register.scheme';
import { zodResolver } from "@hookform/resolvers/zod";
import { sendData } from "./apis.register";
import { useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


export  type RegisterData= {
   name:string,
    email:string,
    gender:'female'|'male',
    dateOfBirth:string,
    password:string,
    rePassword:string,
 } 
export function Register() {
  const [loading,setloading] = useState(false)
  const navigate = useNavigate()
const {register,handleSubmit,formState:{errors}} = useForm <RegisterData>({
  mode: "onChange",
  resolver:zodResolver(registerScheme),
  defaultValues:{
    name:'',
    email:'',
    gender:'female',
    dateOfBirth:'',
    password:'',
    rePassword:'',
  }
 })
async function submit(data:RegisterData){
  setloading(true)
    try{
      const loadedData =await sendData(data)
      if(loadedData){
        toast.success('acount created')
        setTimeout(()=>{navigate('/feed')},3100)
      }
    }catch(error:any){
      toast.error(error.response.data.message)
    }
    finally{
      setloading(false)
    }
 }
  return (
   
      <div>
        <div className="ms-6">
        <h2 className="text-3xl font-bold">Create a new account</h2>
        <p className="font- mt-2 font-thin">It is quick and easy.</p>
      </div>
         <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4 justify-center mx-5 mb-5 ">
      <div>
        <div className="mb-2 block">
          <Label color="black" htmlFor="name">Name:</Label>
        </div>
        <TextInput icon={GoPerson} {...register('name')} theme={{field:{input:{colors:{gray:'!bg-buffer-medium !text-gray-950'}}}}} id="name" type="text" placeholder="Enter full name" shadow />
        <p className="text-red-500 text-sm">{errors.name?.message}</p>
      </div>
      <div>
        <div className="mb-2 block">
          <Label color="black" htmlFor="email">Email address:</Label>
        </div>
        <TextInput icon={MdAlternateEmail} {...register('email')} theme={{field:{input:{colors:{gray:'!bg-buffer-medium !text-gray-950'}}}}} id="email" type="email" placeholder="Enter your email" shadow />
        <p className="text-red-500 text-sm">{errors.email?.message}</p>
      </div>

      <div className="max-w-md">
      <div className="mb-2 block">
        <Label color="black" htmlFor="gender">Select your gender:</Label>
      </div>
      <Select icon={IoMdPerson } {...register('gender')} theme={{field:{select:{colors:{gray:'!bg-buffer-medium !text-gray-950'}}}}}  id="gender" required>
        <option>Select gender</option>
        <option value='male'>Male</option>
        <option value='female'>Female</option>
      </Select>
    </div>
      <div>
        <div className="mb-2 block">
          <Label color="black" htmlFor="date">Your birth:</Label>
        </div>
        <TextInput icon={MdOutlineDateRange} {...register('dateOfBirth')} theme={{field:{input:{colors:{gray:'!bg-buffer-medium !text-gray-950'}}}}} id="date" type="date"   shadow />
        <p className="text-red-500 text-sm">{errors.dateOfBirth?.message}</p>
     
      </div>
      <div>
        <div className="mb-2 block">
          <Label color="black" htmlFor="password">Your password:</Label>
        </div>
        <TextInput icon={IoKeyOutline} {...register('password')} theme={{field:{input:{colors:{gray:'!bg-buffer-medium !text-gray-950'}}}}} id="password" type="password" placeholder="Enter your password" shadow />
        <p className="text-red-500 text-sm">{errors.password?.message}</p>
      </div>
      <div>
        <div className="mb-2 block">
          <Label color="black" htmlFor="repeat-password">Confirm password:</Label>
        </div>
        <TextInput icon={IoKeyOutline} {...register('rePassword')} theme={{field:{input:{colors:{gray:'!bg-buffer-medium !text-gray-950'}}}}} id="repeat-password" type="password" placeholder="Confirm your password" shadow />
        <p className="text-red-500 text-sm">{errors.rePassword?.message}</p>
      </div>
      
      <Button type="submit">{loading? <FaSpinner></FaSpinner>:"Create new account"}</Button>
         </form>
      </div>
        
     

    
  );
}
