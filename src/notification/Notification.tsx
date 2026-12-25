import {useQuery } from "@tanstack/react-query";
import {UnreadCount} from './apis/UnreadCount.api'
import {getNotification} from './apis/getNotification.api'
import { TimeAgo } from "../feed/Time";



export default function Notification() {
  const {data}= useQuery({queryKey:['unreadCount'],queryFn:UnreadCount})
  const {data:notificationData}= useQuery({queryKey:['notification'],queryFn:getNotification})
  console.log(notificationData)
  return (
    <>
    
  <main dir="ltr" className="min-h-screen bg-gray-100 p-3 sm:p-6">
      <section className="rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm">
        <header className="border-b border-slate-200 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-3xl font-extrabold">Notifications</h1>
              <p className="mt-1 text-slate-500">
                Realtime updates for likes, comments, shares, and follows.
              </p>
            </div>
            <button disabled className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 font-semibold">
              ✓✓ Mark all as read
            </button>
          </div>

          <div className="mt-5 flex gap-2 font-semibold">
            <button disabled className="rounded-full bg-blue-600 px-5 py-2 text-white">
              All
            </button>
            <button disabled className="rounded-full bg-slate-100 px-5 py-2">
              Unread
              <span className="ml-2 rounded-full bg-white px-2 py-1 text-sm text-blue-600">{data?.data.unreadCount}</span>
            </button>
          </div>
        </header>
{notificationData?.data.notifications.map((item) =>(
        <article key={item._id} className="m-3 flex gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-3 sm:m-5 sm:gap-5 sm:p-5">
          <div className="relative text-4xl sm:text-5xl">
            <img className="w-20" src={item?.actor?.photo}/>
            <span className="absolute -bottom-1 -right-2 rounded-full bg-white px-1.5 text-xl text-rose-500">{item.type == 'comment_post' &&   <i className="fa-regular fa-comment text-blue-500"></i> }
           {item.type == 'like_post' && <i className="fa-regular fa-heart text-red-500"></i>}
           {item.type == 'follow_user' && <i className="fa-solid fa-user-plus text-blue-500"></i>}
           
            </span>
          </div>
          <div className="flex-1">
            <p><strong>{item.actor.name}</strong> {item.type =='like_post'&& 'Liked Your Post' }
            {item.type =='follow_user'&& 'Followed You' }
            {item.type =='comment_post'&& 'Commended on Your Post' }
            </p>
            <p className="my-2 text-slate-500">{item.entity.body}</p>
            <button disabled className="rounded-lg border border-blue-100 bg-white px-3 py-1 text-sm font-semibold text-blue-600">
              ✓ Mark as read
            </button>
          </div>
          <span className="text-sm text-slate-500">
            {TimeAgo(item.createdAt)} <span className="ml-2 text-blue-600">•</span>
          </span>
        </article>))}
      </section>
    </main>
    
    </>
  )
}
