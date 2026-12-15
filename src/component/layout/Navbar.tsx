
import { Link, useNavigate,NavLink } from "react-router-dom";
import logo from '../../assets/route.png';
import girl from '../../assets/girl.png';

import {
  Avatar,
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

export function NavbarCom() {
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
               <Avatar img={girl} className="rounded-2xl" />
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
         <NavLink to='/profile' className="text-white text-xl"> <i className="fa-regular fa-user me-1"></i>Profile</NavLink>
         <NavLink to='/notification' className="text-white text-xl"> <i className="fa-regular fa-comment me-1"></i>Notification</NavLink>
         </div>
      </NavbarCollapse>
    </Navbar>
  );
}
