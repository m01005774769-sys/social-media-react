
import { getFeed } from "./api/api.feed"
import FeedItem from "./FeedItem"
import { useQuery } from "@tanstack/react-query"
import { toast } from "react-toastify"
import {
    LuNewspaper,
    LuSparkles,
    LuGlobe,
    LuBookmark
} from "react-icons/lu";
import Loading from "../loading/Loading"
import CreatePost from "../features/posts/Create-Post/CreatePost"
import { useState } from "react";
import UserPosts from "../features/posts/getUserPosts/UserPosts";
import { Decoded } from "../profile/decodeFun";


export default function Feed() {

// const [loading,setloading] = useState<boolean>(false)
// const [error,seterror] = useState<string | null>(null)
// const [feed,setfeed] = useState <null|Post[]>(null)

// async function getFeedFunc(){
//   setloading(true)
//   try{
//     const dataLoaded = await getFeed()
//       setfeed(dataLoaded.data.posts)
//       console.log(dataLoaded.data.posts)
//       seterror(null)
//     }catch (error:any){
//       seterror(error.response.data.message)
//   }
//   finally{
//     setloading(false)
//   }
// }
// useEffect(()=>{
//     getFeedFunc()
//   },[])
const [active , setActive] = useState('feed')
const token = localStorage.getItem('userToken')
const{data,isLoading,isError,error} = useQuery({queryKey:["getFeed"],queryFn:getFeed,
  enabled:!!token //هنا بربط شرط ظهور الداتا بان يكون عندي توكين
})
console.log(data)
if (isLoading)
  return<Loading/>
if (isError)
 toast.error(error.message)

  return (
    <>
    <div className="flex gap-5 items-start">
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm w-60 my-10 overflow-hidden ">
      <div className="flex m-5 text-xl font-bold">
        <LuNewspaper/>
        <button onClick={()=>setActive('feed')} className="ms-2 cursor-pointer">Feed </button>
      </div>
      <div className="flex m-5 text-xl font-bold">
        <LuSparkles />
        <button  onClick={()=>setActive('myPosts')} className="ms-2 cursor-pointer">My Posts</button>
      </div>
      <div className="flex m-5 text-xl font-bold">
        <LuGlobe />
        <button onClick={()=>setActive('community')}  className="ms-2  ">Community</button>
      </div>
      <div className="flex m-5 text-xl font-bold">
        <LuBookmark />
        <button  onClick={()=>setActive('saved')} className="ms-2 ">Saved</button>
      </div>
    </div>
<div>
  <CreatePost></CreatePost>
  {active === 'feed' && 
  data?.data?.posts.map((post)=><FeedItem key={post._id} item = {post} ></FeedItem> )}
  {active === 'myPosts' &&
  <UserPosts id={Decoded()}/>
   }
</div>
    </div>
   
    </>
    
  )
}

