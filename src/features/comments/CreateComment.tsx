import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { CreatComment } from "./Createcomment.api";
import { getProfile } from "../../profile/profile.api";
import { useQuery } from "@tanstack/react-query";

export default function CreateComment({id}: { id: string})
 {
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [reviewImag, setReviewImage] = useState("");

  const { data } = useQuery({queryKey: ["profile"],queryFn: getProfile,});

  const {data: commentData,mutate } = useMutation({ mutationFn: CreatComment });
  console.log(commentData)

  function getContent(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
  }

  function getImage(e: React.ChangeEvent<HTMLInputElement>) {
    const imagFile = e.target.files?.[0]; //هنا بجيب مسار الصوره اللي اخترتها بس ده مسار فيييك
    if (!imagFile) return;
    setImage(imagFile); // هنا بقوله خد المسار ده واحفظه هنا عشان ده اللي حبعته ل باك اند
    const imagSrc = URL.createObjectURL(imagFile); // هنا بحول المسار ده لمسار طبيعي جوه حاجه اسمها blob
    setReviewImage(imagSrc);
  }

  function addComent() {
    const formData = new FormData()
    formData.append('content',content)
    if(image)
    formData.append('image',image)
    mutate({id,formData})
  }
  return (
    <div>
      <div className="flex items-start gap-4 w-full">
        <img
          src= {data?.data?.user?.photo}
          alt="profile"
          className="size-12 rounded-full object-cover"
        />

        <div className="flex-1 bg-[#f0f2f4] border border-[#dfe7f3] rounded-3xl p-4">
          <textarea
            onChange={getContent}
            placeholder={`Comment as ${data?.data?.user?.name}...`}
            className="w-full h-16 bg-transparent resize-none outline-none
          placeholder:text-[#617797] text-lg px-2"
          />
          {reviewImag && <img src={reviewImag} className="w-40 rounded-xl" />}
          <input
            onChange={getImage}
            type="file"
            id="fileImag"
            className="hidden"
          />

          <div className="flex items-center justify-between">
            <div className="flex">
              <label htmlFor="fileImag">
                <svg
                  className="mr-4 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                  />
                </svg>
              </label>
              <svg
                className=" cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="flex items-center gap-7 text-[#617797] px-2"></div>

            <button onClick={addComent}
              className="bg-[#9fc6ff] text-white rounded-full
            size-13 flex items-center justify-center shadow-md cursor-pointer hover:bg-blue-500"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3L22 12L3 21L6 12L3 3Z" />
                <path d="M6 12H22" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="text-blue-600 font-semibold text-sm mt-3 cursor-pointer hover:underline">
        View all comments
      </div>
    </div>
  );
}
