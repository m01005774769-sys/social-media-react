import type { Post } from "./Feed.interface"
import { BiLike } from "react-icons/bi";
import { RiChat3Line } from "react-icons/ri";
import { IoShareSocialOutline } from "react-icons/io5";
import { TimeAgo } from "./Time";
import CreateComment from "../features/comments/CreateComment";
import CommentItem from "../features/comments/CommentItem";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Decoded } from "../profile/decodeFun";
import DropDownCOM from '../feed/DropDownCOM'
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PostLike } from "../features/posts/PostLike/postLike.api";
import Loading from "../loading/Loading";
import { updatePost } from "./api/postUpdate.api";



export default function FeedItem({item,width="w-200"}:{item:Post,width?:string}) {
  const quary = useQueryClient()
 const [showComment, setShowComment] = useState(false)
 const [open , setOpen] = useState(false) // دي عشان الايديت بتاع بوستاتي عملتها هنا عشان محتاجه الاوبن هنا في شرط انه يفتح لي التيكست اريا
 const[body,setBody] = useState(item.body || '')
  
 const {data,mutate,isPending}= useMutation({mutationFn:PostLike,
  onSuccess:()=>{
    quary.invalidateQueries({queryKey:["getFeed"]
    })
  }
 })
   const {mutate:updateMutate } = useMutation({mutationFn:updatePost,
    onSuccess:()=>{
      quary.invalidateQueries ({queryKey:["getFeed"]});
      close()
    }
   })

const isLike = item.likes.includes(Decoded())   //هنا بقوله هل اللايكات دي فيها ال ايدي بتاعي ولا لا 
const like = data?.data.liked ?? isLike // هنا استخدمت دي ؟؟ لان الجزء اللي علي شمالها ممكن يرجه ب غير معروف وساعتها حيتنفذ الجزء اللي علي يمينها    
 function toogleComment(){
    setShowComment(!showComment)
  }
function close()
{
setOpen(false)
}
function postLikeFun(){
  mutate(item._id)
}
function getBody(e: React.ChangeEvent<HTMLTextAreaElement>){
  setBody (e.target.value)
}
function save(){
 const formData  = new FormData
 formData.append('body',body)
 updateMutate({id:item._id,formData})
}
if(isPending)
  return <Loading/>


  return (
    
  <div className={`bg-white border border-gray-200 rounded-lg shadow-sm  ${width} mx-auto my-10 overflow-hidden`}>
  <div className="p-4">
    {/* Post Header */}
    <div className="flex justify-between items-start mb-3">
      <div className="flex items-center space-x-3">
        <img className="w-12 h-12 rounded-full object-cover flex-shrink-0" src={item.user.photo} alt="User Avatar" />
        <div className="text-sm min-w-0">
          <Link to= {`/profile/${item.user._id}`}className="font-semibold text-primary hover:underline hover:text-blue-700 dark:hover:text-blue-400">
            {item.user.name}
          </Link>
          
          <p className="text-xs text-secondary flex items-center ">
           {TimeAgo(item.createdAt)}    •    
            <svg className="w-3 h-3 text-secondary mx-1" fill="currentColor" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8zm8-6.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM6 8a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V8zm5.472.088a1.144 1.144 0 0 0-1.944-.972 1.144 1.144 0 1 0 1.944.972zM4.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" /></svg>
            <span>{item.privacy}</span>
          </p>
        </div>
      </div>
      {(item.user._id === Decoded()) && 
      <DropDownCOM id={item._id} body ={item.body || '' } prop={setOpen}/>}
      
    </div>
    {open && 
    <>
    <textarea value={body} onChange={getBody}  className="description p-3 h-25 border border-gray-300 outline-none rounded w-full resize: none " spellCheck="false" />
    <div className="flex justify-end gap-2 mt-2">
      <button onClick={close} className="bg-white border border-mist-500 rounded-2xl p-2 font-bold cursor-pointer">close</button>
      <button onClick={save}  className="bg-white border border-mist-500 rounded-2xl p-2 font-bold cursor-pointer">save</button>
    </div>
    {item.image && <img className="w-full object-cover h-100 object-center"  src={item.image}/>}
    </>
    }
    {/* Post Content */}
   
    {!open &&
    <> 
    <div className="text-sm text-primary mb-3 break-words">
    <p>{body}</p>
    </div>
    {/* Media (Optional - Example Image) */}
    {item.image && <div className="mb-3 -mx-4 sm:mx-0 sm:rounded-lg overflow-hidden">
      <img src={item.image} alt="Post media content" className="w-full object-cover h-100 object-center" />
    </div>}
    </> 
    
    }
    {/* Engagement Stats */}
    <div className="flex items-center justify-between text-xs text-secondary mb-2">
      <div className="flex items-center space-x-1">
        {!like?
        <BiLike className="text-black  rounded-2xl bg-white w-6 h-6" />:
        <BiLike className="text-black  rounded-2xl bg-blue-500 w-6 h-6" />
        }
        <span className="hover:text-blue-600 hover:underline cursor-pointer ">{item.likesCount} likes</span>
      </div>
      <div className="space-x-2">
        <span className="hover:text-blue-600 hover:underline cursor-pointer">{item.commentsCount} comments</span>
        <span>•</span>
        <span className="hover:text-blue-600 hover:underline cursor-pointer">{item.sharesCount} shares</span>
        <Link to={`/PostDetails/${item._id}`} className="hover:text-blue-600 hover:bg-blue-100 cursor-pointer">View details</Link>
      </div>
    </div>
    {/* Action Bar */}
    <div className="border-t linkedin-border pt-2 flex justify-around text-sm font-medium text-gray-600 dark:text-gray-300">
      <button onClick={postLikeFun}  aria-label="Like" className="flex items-center space-x-1.5 hover:bg-gray-100 p-2 rounded w-full justify-center transition-colors duration-150">
        <BiLike className="text-2xl text-black" />
        <span className="text-xl text-black">Like</span>
      </button>
      <button onClick={toogleComment}  aria-label="Comment" className="flex items-center space-x-1.5 hover:bg-gray-100  p-2 rounded w-full justify-center transition-colors duration-150">
      <RiChat3Line className="text-2xl text-black" />
        <span className="text-xl text-black" >Comment</span>
      </button>
      <button aria-label="Repost" className="flex items-center space-x-1.5 hover:bg-gray-100  p-2 rounded w-full justify-center transition-colors duration-150">
        <IoShareSocialOutline className="text-2xl text-black" />
        <span className="text-xl text-black">Share</span>
      </button>
    </div>
    
    
    {/* get all comments*/}
    <CommentItem id={item._id}/>


   {showComment && <>
    {/* creat my comment*/}
    <CreateComment id={item._id}/>
   </>
    }
  </div>
</div>
  )
}
