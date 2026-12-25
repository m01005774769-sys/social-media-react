
import {useNavigate,NavLink } from "react-router-dom";
import logo from '../../assets/route.png';
import { Decoded } from "../../profile/decodeFun";

import {
  Dropdown,
  DropdownDivider,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
} from "flowbite-react";
import { useContext } from "react";
import { authcontext } from "../../context/AuthContext";
import { LuMenu } from "react-icons/lu";
import {getMyProfile} from '../../profile/myProfile.api'
import {useQuery } from "@tanstack/react-query";
import {UnreadCount} from '../../notification/apis/UnreadCount.api'

export function NavbarCom() {
   const {data}= useQuery({queryKey:['profile'],queryFn:getMyProfile})
   const {data:unreadCountData}= useQuery({queryKey:['unreadCount'],queryFn:UnreadCount})
   
  
  const contex = useContext(authcontext)
  if(!contex)
    throw new Error('AuthContext is not provided')
  const {user,setToken,setUser} = contex
  const navigate = useNavigate()

  function logout(){
    localStorage.removeItem('userToken')
    localStorage.removeItem('userData')
    setToken(null)
    setUser(null)
    navigate('/')
  }
  return (
    <Navbar  rounded>
      <NavbarBrand href="https://flowbite-react.com">
        <img src={logo} className="mr-3 h-7 sm:h-9 rounded-xl " alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Rout Posts</span>
      </NavbarBrand>
      <div className="flex md:order-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <div className="flex border-2 border-white rounded-4xl p-1.5">
               <img
          src= {data?.data?.user?.photo}
          alt="profile"
          className="size-10 rounded-full object-cover"
        />
               <h5 className="text-white m-1.5">{user?.name}</h5>
               <LuMenu className="fa-solid fa-grip-lines text-white mt-2" />
            </div>
          }
        >
          <DropdownItem><i className="fa-regular fa-user me-1"></i>{user?.username}</DropdownItem>
          <DropdownItem><i className="fa-regular fa-envelope me-1"></i>{user?.email}</DropdownItem>
          <DropdownItem><i className="fa-regular fa-user me-1"></i>Profile</DropdownItem>
          <DropdownItem><i className="fa-solid fa-gear me-1"></i> Setting</DropdownItem>
          <DropdownDivider />
          <DropdownItem onClick={logout}>Log out</DropdownItem>
        </Dropdown>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
         <div className = ' flex gap-6 p-3'>
          <NavLink to='/feed' className="text-white text-xl "><i className="fa-regular fa-house me-1"></i> Feed</NavLink>
         <NavLink to={`/profile/${Decoded()}`} className="text-white text-xl"> <i className="fa-regular fa-user me-1"></i>Profile</NavLink>
         <NavLink to='/notification' className="text-white text-xl relative"> <i className="fa-regular fa-comment me-1"></i>Notification
         <div className=" rounded-full bg-danger text-white absolute top-[-8px] left-3 w-5 h-5 flex items-center justify-center text-xs font-bold ">{unreadCountData?.data?.unreadCount}</div></NavLink>
         </div>
      </NavbarCollapse>
    </Navbar>
  );
}
