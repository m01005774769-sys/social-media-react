import { useQuery } from "@tanstack/react-query";
import { CreatComment } from "../comments/Comments.api";
import Loading from "../../loading/Loading";
import type { Comment } from "./Comments.interface";
import { useState } from "react";
import { TimeAgo } from "../../feed/Time";

export default function CommentItem({ id }: { id: string }) {
  const [allComment, setallComment] = useState<boolean>(false);
  const { data, isLoading } = useQuery({
    queryKey: ["comment", id],
    queryFn: () => CreatComment({ id }),
    select(data): Comment[] {
      return data.data.comments;
    },
  });
  
  if (isLoading) return <Loading />;

  function toogleComment() {
    setallComment(!allComment);
  }

  return (
    <>
      {(allComment ? data : data?.slice(0, 2))?.map(
        (
          comment, // بقوله لو الكومنتات ب صح هات الداتا كلها لو غلط اظهر لي منهم 2 بس
        ) => ( 
          <div>
            <div className="flex items-start gap-3 my-3 ">
              <img
                src={comment.commentCreator.photo}
                alt="User avatar"
                className="size-11 rounded-full object-cover"
              />

              <div className="w-fit max-w-100 rounded-3xl bg-[#f0f1f3] px-5 py-3 overfllow-hidden">
                <h3 className="font-bold text-[#192238]">
                  {comment.commentCreator.name}
                </h3>
                <p className="text-xs">
                  @{comment.commentCreator.username} .{" "}
                  {TimeAgo(comment.createdAt)}
                </p>
                <p className="mt-2 text-xl text-[#253047]  break-words">
                  {comment.content}
                </p>

                {comment.image && (
                  <div className="mb-3 w-full mt-3 rounded-lg overflow-hidden ">
                    <img
                      src={comment.image}
                      alt="Post media content"
                      className="w-100 object-cover h-50 object-center rounded-xl  "
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ),
      )}
      {data && data.length > 2 && (
        <div
          onClick={toogleComment}
          className="text-blue-600 font-semibold text-sm my-3 mx-3 cursor-pointer hover:underline"
        >
          View all comments
        </div>
      )}
    </>
  );
}
