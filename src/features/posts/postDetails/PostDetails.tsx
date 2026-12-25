import { useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { PostDetails } from "./PostDetails.api"
import FeedItem from "../../../feed/FeedItem"
import { Link } from "react-router-dom"
import { FaArrowLeft } from "react-icons/fa6";




export default function PostDetailsFun() {
    const {id} = useParams()
    const {data,isLoading, isError }= useQuery({queryKey:['post',id],queryFn:() => PostDetails(id!)})
    

     if (isLoading) {
        return <div>Loading...</div>
    }

    if (isError) {
        return <div>Error loading profile</div>
    }
    
  return (
    <>
     <Link to='/feed'>
     <div className="bg-white border border-gray-200 rounded-lg shadow-sm  w-30 h-10  mt-3 cursor-pointer flex font-bold  ">
        <FaArrowLeft className="my-2.5 mx-2" />
     <button>Back</button>
     </div>
     </Link>
   <FeedItem item = {data?.data?.post} width='w-full' />
    </>
   
  
  )
}
