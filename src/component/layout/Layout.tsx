import { Outlet } from "react-router-dom";
import { NavbarCom } from "./Navbar";
import Footer from "./Footer";


export default function Layout() {
  return (
    <div>
     <NavbarCom></NavbarCom>
     <div className="container">
      <Outlet></Outlet>
      <Footer></Footer>
     </div>
    </div>
  )
}
