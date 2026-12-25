
import { useQuery } from "@tanstack/react-query"
import { getUserPosts } from "./getUserPosts.api"
import FeedItem from "../../../feed/FeedItem"
import type { Post } from "../../../feed/Feed.interface"
import Loading from "../../../loading/Loading"

export default function UserPosts({id}:{id:string}) {
    const{data,isLoading,isError} = useQuery({queryKey:["getUserPosts",id],queryFn:()=>getUserPosts(id)})

    if (isLoading) return <Loading/>
    if (isError) return <div>Error loading posts</div>;
    
  return (
    <div>
        {data?.data?.posts.map((item:Post)=>{
           return  <FeedItem  key={item._id}  item={item} width='w-full'  />
        })} 
        
    </div>
  )
}
