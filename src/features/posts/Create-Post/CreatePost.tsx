import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react"
import { IoIosCloseCircleOutline } from "react-icons/io";
import { addPost } from "./CreatPost.api";
import { toast } from "react-toastify";
import {getMyProfile} from '../../../profile/myProfile.api'
import { FaEarthAmericas } from "react-icons/fa6";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

export default function CreatePost() {
    const [body, setBody] = useState('')
    const[image, setImage] = useState<File|null>(null)
    const[reviewImag, setReviewImage] = useState('')
    const quary = useQueryClient()
    const {data}= useQuery({queryKey:['profile'],queryFn:getMyProfile})
    const{photo,name} = data.data.user
    const{mutate,isPending} = useMutation({mutationFn:addPost,
        onSuccess:()=>{
            closeButt()
            quary.invalidateQueries({queryKey:['getFeed']})
        },
        onError:()=>{
            toast.error('something wrong')
        }
        })
    function getBody(e:React.ChangeEvent<HTMLTextAreaElement>){
        setBody(e.target.value)
    }

    function getImage (e:React.ChangeEvent<HTMLInputElement>){
        const imagFile = e.target.files?.[0] //هنا بجيب مسار الصوره اللي اخترتها بس ده مسار فيييك
        if(!imagFile) return;
        setImage(imagFile) // هنا بقوله خد المسار ده واحفظه هنا عشان ده اللي حبعته ل باك اند
        const imagSrc = URL.createObjectURL(imagFile) // هنا بحول المسار ده لمسار طبيعي جوه حاجه اسمها blob
        setReviewImage(imagSrc)
    }
    function close(){
       setReviewImage ('')
       setImage(null)
    }
    function closeButt(){
        close()
        setBody('')
    }

    function addPostFun(){
        const formData = new FormData() //هنا انا ببعت الداتا عل هيئه فورم لانها صوره وكلام مش كلام بس وبالتالي عندي فورم جاهزه حاخد منها نسخه
        formData.append('body',body) //كده انا بملي الفورم بالعنصر الاول وهو الكلام
        if(image)
        formData.append('image',image) // بملاها بالعنصر التاني اللي هي الصورة
        mutate(formData) // ميوتات هنا بتحل محل الفانكشن ادد بوست فانا كده يعتبر اديتها ال برامتر بتاعها
    }
  return (
    <div className="mt-10">
  {/* component */}
  <style dangerouslySetInnerHTML={{__html: "\n  body {background:white !important;}\n" }} />

  <div className="editor mx-auto  flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg rounded-xl ">
    <div className="flex gap-3">
      <img
          src= {photo}
          alt="profile"
          className="size-12 rounded-full object-cover"
        />
       <div>
         <h3 className="font-bold text-xl">{name}</h3>
       <div className="relative w-40">
 <div className="relative">
  <FaEarthAmericas className="absolute left-3 top-6" />
  <select
    className="h-10 w-full my-3 cursor-pointer appearance-none rounded-full
               border-none bg-slate-100 pl-12 pr-10 text-base
               text-slate-700 outline-none hover:bg-slate-200"
  >
    <option value="public">Public</option>
    <option value="friends">Followers</option>
    <option value="private">Only me</option>
  </select>
  <MdOutlineKeyboardArrowDown className="absolute left-27 top-6" />
 </div>

 
</div>
       </div>
    </div>
       

    <textarea value={body} onChange={getBody} className="description bg-gray-100 sec p-3 h-25 border border-gray-300 outline-none" spellCheck="false" placeholder="Describe everything about this post here" />
   {reviewImag && <div className = 'relative'>
    <img src={reviewImag} className="rounded-xl max-h-60 object-cover mt-2  w-full"/>
   <IoIosCloseCircleOutline onClick={close} className="absolute top-5 left-4 text-2xl cursor-pointer" />
   </div>}
    {/* icons */}
    <div className="icons flex text-gray-500 m-2">
      <input onChange={getImage}  type="file"  id='file' className="hidden"/>
      <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      
      <label htmlFor="file">
      <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
      </label>
      
      <div className="count ml-auto text-gray-400 text-xs font-semibold">0/300</div>
    </div>
    {/* buttons */}
    <div className="buttons flex">
      <div onClick={closeButt} className="btn border border-gray-300 p-1 px-4 font-semibold cursor-pointer text-gray-500 ml-auto">Cancel</div>
      <div onClick={addPostFun} className="btn border border-indigo-500 p-1 px-4 font-semibold cursor-pointer text-gray-200 ml-2 bg-indigo-500">{isPending?'posting...':'post'}</div>
    </div>
  </div>
</div>

  )
}
