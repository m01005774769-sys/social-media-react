
import { useQuery } from "@tanstack/react-query"
import { getProfile } from "./profile.api"
import { useState } from "react";
export default function Profile() {
  const {data,isLoading, isError }= useQuery({queryKey:['profile'],queryFn:getProfile})
   const [activeTab, setActiveTab] = useState("posts");

    if (isLoading) {
        return <div>Loading...</div>
    }

    if (isError) {
        return <div>Error loading profile</div>
    }

    if (!data?.data?.user) {
        return <div>No user data</div>
    }
  console.log(data)
  const{cover,email,username,photo,name} = data.data.user
  
    

  return (
    <div>
        <div className="min-h-screen bg-gray-100 p-4 md:p-6">

            {/* Profile Container */}
            <div className="max-w-7xl mx-auto">

                <div className="bg-white rounded-3xl shadow-sm overflow-hidden">

                    {/* Cover Photo */}
                    <div className="relative h-56 md:h-64 bg-linear-to-r from-slate-900 via-blue-950 to-sky-600">

                        <button className="absolute top-4 right-4 bg-black/40 text-white px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer">
                            <i className="fa-solid fa-camera mr-2"></i>
                            Add cover
                        </button>

                    </div>

                    {/* Profile Information */}
                    <div className="relative -mt-16 mx-4 md:mx-8 bg-white/95 rounded-3xl p-5 md:p-7">

                        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

                            {/* User Information */}
                            <div className="flex flex-col sm:flex-row items-center gap-4">

                                <img
                                    src={photo}
                                    alt="Profile"
                                    className="w-28 h-28 rounded-full border-4 border-blue-100 object-cover shadow-sm"
                                />

                                <div className="text-center sm:text-left">

                                    <h1 className="text-3xl font-bold text-slate-900">
                                        {name}
                                    </h1>

                                    <p className="text-slate-500 text-xl mt-1">
                                        {username}
                                    </p>

                                    <div className="inline-flex items-center gap-2 mt-3 bg-blue-50 text-blue-700 rounded-full px-3 py-1 text-sm font-semibold">

                                        <i className="fa-solid fa-users"></i>
                                        Route Posts member

                                    </div>

                                </div>

                            </div>

                            {/* Followers / Following / Bookmarks */}
                            <div className="grid grid-cols-3 gap-2 md:gap-3 w-full lg:w-1/2">

                                <div className="border border-gray-200 rounded-2xl p-4 text-center">

                                    <p className="text-slate-500 text-xs md:text-sm font-bold">
                                        FOLLOWERS
                                    </p>

                                    <h2 className="text-3xl font-bold text-slate-900 mt-2">
                                        0
                                    </h2>

                                </div>

                                <div className="border border-gray-200 rounded-2xl p-4 text-center">

                                    <p className="text-slate-500 text-xs md:text-sm font-bold">
                                        FOLLOWING
                                    </p>

                                    <h2 className="text-3xl font-bold text-slate-900 mt-2">
                                        2
                                    </h2>

                                </div>

                                <div className="border border-gray-200 rounded-2xl p-4 text-center">

                                    <p className="text-slate-500 text-xs md:text-sm font-bold">
                                        BOOKMARKS
                                    </p>

                                    <h2 className="text-3xl font-bold text-slate-900 mt-2">
                                        0
                                    </h2>

                                </div>

                            </div>

                        </div>

                        {/* About and Statistics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

                            {/* About */}
                            <div className="md:col-span-2 bg-gray-50 border border-gray-200 rounded-2xl p-5">

                                <h3 className="font-bold text-slate-900 mb-4">
                                    About
                                </h3>

                                <div className="text-slate-600 flex items-center gap-3 mb-3">

                                    <i className="fa-regular fa-envelope"></i>

                                    <span>
                                        {email}
                                    </span>

                                </div>

                                <div className="text-slate-600 flex items-center gap-3">

                                    <i className="fa-solid fa-users"></i>

                                    <span>
                                        Active on Route Posts
                                    </span>

                                </div>

                            </div>

                            {/* Statistics */}
                            <div className="flex flex-col gap-3">

                                <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4">

                                    <h3 className="text-blue-800 text-sm font-bold">
                                        MY POSTS
                                    </h3>

                                    <p className="text-2xl font-bold text-slate-900 mt-2">
                                        0
                                    </p>

                                </div>

                                <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4">

                                    <h3 className="text-blue-800 text-sm font-bold">
                                        SAVED POSTS
                                    </h3>

                                    <p className="text-2xl font-bold text-slate-900 mt-2">
                                        0
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="h-6"></div>

                </div>

                {/* Navigation Tabs */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-3 mt-6 flex items-center justify-between">

                    <div className="flex gap-2 bg-slate-100 p-1.5 rounded-xl">

                        <button
                            onClick={() => setActiveTab("posts")}
                            className={`px-4 py-3 rounded-lg font-semibold cursor-pointer ${
                                activeTab === "posts"
                                    ? "bg-white text-blue-600 shadow-sm"
                                    : "text-slate-600"
                            }`}
                        >
                            <i className="fa-regular fa-file-lines mr-2"></i>
                            My Posts
                        </button>

                        <button
                            onClick={() => setActiveTab("saved")}
                            className={`px-4 py-3 rounded-lg font-semibold cursor-pointer ${
                                activeTab === "saved"
                                    ? "bg-white text-blue-600 shadow-sm"
                                    : "text-slate-600"
                            }`}
                        >
                            <i className="fa-regular fa-bookmark mr-2"></i>
                            Saved
                        </button>

                    </div>

                    <span className="bg-blue-50 text-blue-600 rounded-full px-3 py-1 text-sm font-bold">
                        0
                    </span>

                </div>

                {/* My Posts Section */}
                {activeTab === "posts" && (
                    <div className="mt-4 bg-gray-50 border border-gray-200 rounded-2xl p-5 text-slate-500">

                        You have not posted yet.

                    </div>
                )}

                {/* Saved Posts Section */}
                {activeTab === "saved" && (
                    <div className="mt-4 bg-gray-50 border border-gray-200 rounded-2xl p-5 text-slate-500">

                        You have not saved any posts yet.

                    </div>
                )}

            </div>

        </div>
    
    </div>
    
  )
}
