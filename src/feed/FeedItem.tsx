import type { Post } from "./Feed.interface"
import { BiLike } from "react-icons/bi";
import { RiChat3Line } from "react-icons/ri";
import { IoShareSocialOutline } from "react-icons/io5";
import { TimeAgo } from "./Time";
import CreateComment from "../features/comments/CreateComment";

export default function FeedItem({item}:{item:Post}) {
  return (
    
  <div className="bg-white border border-gray-200 rounded-lg shadow-sm  w-200 mx-auto my-10 overflow-hidden">
  <div className="p-4">
    {/* Post Header */}
    <div className="flex justify-between items-start mb-3">
      <div className="flex items-center space-x-3">
        <img className="w-12 h-12 rounded-full object-cover flex-shrink-0" src={item.user.photo} alt="User Avatar" />
        <div className="text-sm min-w-0">
          <a href="#" className="font-semibold text-primary hover:underline hover:text-blue-700 dark:hover:text-blue-400">
            {item.user.name}
          </a>
          
          <p className="text-xs text-secondary flex items-center ">
           {TimeAgo(item.createdAt)}    •    
            <svg className="w-3 h-3 text-secondary mx-1" fill="currentColor" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M0 8a8 8 0 1 0 16 0A8 8 0 0 0 0 8zm8-6.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM6 8a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V8zm5.472.088a1.144 1.144 0 0 0-1.944-.972 1.144 1.144 0 1 0 1.944.972zM4.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" /></svg>
            <span>{item.privacy}</span>
          </p>
        </div>
      </div>
      <button aria-label="More options" className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1.5 -mt-1 -mr-1.5">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" /></svg>
      </button>
    </div>
    {/* Post Content */}
    <div className="text-sm text-primary mb-3 break-words">
      <p>{item.body}</p>
    </div>
    {/* Media (Optional - Example Image) */}
    {item.image && <div className="mb-3 -mx-4 sm:mx-0 sm:rounded-lg overflow-hidden">
      <img src={item.image} alt="Post media content" className="w-full object-cover h-100 object-center" />
    </div>}
    {/* Engagement Stats */}
    <div className="flex items-center justify-between text-xs text-secondary mb-2">
      <div className="flex items-center space-x-1">
        <BiLike className="text-white  rounded-2xl bg-blue-500 w-6 h-6" />
        <span className="hover:text-blue-600 hover:underline cursor-pointer ">{item.likesCount} likes</span>
      </div>
      <div className="space-x-2">
        <span className="hover:text-blue-600 hover:underline cursor-pointer">{item.commentsCount} comments</span>
        <span>•</span>
        <span className="hover:text-blue-600 hover:underline cursor-pointer">{item.sharesCount} shares</span>
      </div>
    </div>
    {/* Action Bar */}
    <div className="border-t linkedin-border pt-2 flex justify-around text-sm font-medium text-gray-600 dark:text-gray-300">
      <button aria-label="Like" className="flex items-center space-x-1.5 hover:bg-gray-100 p-2 rounded w-full justify-center transition-colors duration-150">
        <BiLike className="text-2xl text-black" />
        <span className="text-xl text-black">Like</span>
      </button>
      <button aria-label="Comment" className="flex items-center space-x-1.5 hover:bg-gray-100  p-2 rounded w-full justify-center transition-colors duration-150">
      <RiChat3Line className="text-2xl text-black" />
        <span className="text-xl text-black">Comment</span>
      </button>
      <button aria-label="Repost" className="flex items-center space-x-1.5 hover:bg-gray-100  p-2 rounded w-full justify-center transition-colors duration-150">
        <IoShareSocialOutline className="text-2xl text-black" />
        <span className="text-xl text-black">Share</span>
      </button>
    </div>
    
    <CreateComment id={item._id}/>
  </div>
</div>
  )
}
