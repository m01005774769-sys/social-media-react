import { useEffect, useState } from "react"
import { getFeed } from "./api.feed"
import type { Post } from "./Feed.interface"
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
        <h3 className="ms-2 ">Feed</h3>
      </div>
      <div className="flex m-5 text-xl font-bold">
        <LuSparkles />
        <h3 className="ms-2 ">My Posts</h3>
      </div>
      <div className="flex m-5 text-xl font-bold">
        <LuGlobe />
        <h3 className="ms-2 ">Community</h3>
      </div>
      <div className="flex m-5 text-xl font-bold">
        <LuBookmark />
        <h3 className="ms-2 ">Saved</h3>
      </div>
    </div>
<div>
  <CreatePost></CreatePost>
  {data?.data?.posts.map((post)=><FeedItem key={post._id} item = {post} ></FeedItem> )}
</div>
    

    </div>
   
    </>
    
  )
}

