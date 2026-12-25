
import { Dropdown, DropdownItem } from "flowbite-react";
import { LuEllipsis, LuPencil, LuTrash2 } from "react-icons/lu";
import { useMutation } from "@tanstack/react-query";
import { deletePost } from "./api/postDelet.api";
import Loading from "../loading/Loading";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";




export default function DropDownCOM({id,body,prop}:{id:string,body:string,prop:(value: boolean) => void }) {
  
  const quary = useQueryClient()
  const navigate = useNavigate();
   const {mutate,isPending} = useMutation({mutationFn:deletePost,
    onSuccess:()=>{
      quary.invalidateQueries ({queryKey:["getFeed"]});
      navigate('/Feed')

    }
   })
 

   function deletPostFun(){
    mutate(id)
   }

   if(isPending){
    return <Loading/>
   }



  return (
    <div>
       <Dropdown
      inline
      arrowIcon={false}
      placement="bottom-end"
      label={
        <LuEllipsis
          className="text-gray-500 hover:bg-gray-100
          rounded-full p-1 cursor-pointer"
          size={30}
        />
      }
    >
      <DropdownItem onClick={()=>prop(true)}  icon={LuPencil}>
        Edit Post
      </DropdownItem>

      <DropdownItem onClick={deletPostFun} icon={LuTrash2} className="text-red-500">
        Delete Post
      </DropdownItem>
    </Dropdown>
    </div>
  )
}
