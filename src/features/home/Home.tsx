
import { useState } from "react";
import { Register } from "../auth/register/Register";
import Login from "../auth/login/Login";
import styles from "./Home.module.css";


export default function Home() {
  const[active,setactive] = useState('login')
  return (
    <div>
      <div className="container min-h-screen flex items-center justify-content-between ">
        <div className="md:w-[65%] w-full mx-auto flex items-center justify-between ">
          <div>
            <h1 className="text-6xl font-bold text-blue-900">Route Posts</h1>
            <p className="text-2xl mt-4">
              Connect with friends and the world around you on Route Posts.
            </p>
            <div className={` border-2 ${styles.border} mt-6 rounded-lg p-4 bg-white shadow-sm md:w-[80%]`}>
              <h4 className="text-xl font-bold text-blue-900">About Route Academy</h4>
              <h3 className="font-bold mt-3 text-xl">Egypt's Leading IT Training Center Since 2012</h3>
              <p className={`mt-3 ${styles.p}`}>
                Route Academy is the premier IT training center in Egypt, established in 2012. We specialize in delivering high-quality training courses in programming, web development, and application development. We've identified the unique challenges people may face when learning new technology and made efforts to provide strategies to overcome them.
              </p>
              <div className = "flex mt-6 flex-wrap gap-3">
                <div className={styles.div}>
                  <h4 className="text-xl font-bold text-blue-900 ms-3 mt-3">2012</h4>
                  <h5 className={`mb-2 font-semibold ms-3 ${styles.p}`}>Founded</h5>
                </div>
                <div className={styles.div}>
                  <h4 className="text-xl font-bold text-blue-900 ms-3 mt-3">40K+</h4>
                  <h5 className={`mb-2 font-semibold ms-3 ${styles.p}`}>Graduates</h5>
                </div>
                <div className={styles.div}>
                  <h4 className="text-xl font-bold text-blue-900 ms-3 mt-3">50+</h4>
                  <h5 className={`mb-2 font-semibold ms-3 ${styles.p}`}>Partner Companies</h5>
                </div>
                <div className={styles.div}>
                  <h4 className="text-xl font-bold text-blue-900 ms-3 mt-3">5</h4>
                  <h5 className={`mb-2 font-semibold ms-3 ${styles.p}`}>Branches</h5>
                </div>
                <div className={styles.div}>
                  <h4 className="text-xl font-bold text-blue-900 ms-3 mt-3">20</h4>
                  <h5 className={`mb-2 font-semibold ms-3 ${styles.p}`}>Diplomas Available</h5>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:w-[35%] w-full bg-buffer rounded-2xl ">
          
            <div className="flex bg-[#EFF3F7] rounded-2xl p-1 mb-7 w-2/3 mt-4 ms-19">
              <button onClick={()=>setactive("login")} className= {`w-1/2 py-3 rounded-xl font-bold cursor-pointer ${active === "login"? "bg-white text-blue-900 shadow-sm" : "text-slate-600"}`} >
              Login</button>
            
              <button onClick={()=>setactive("register")} className= {`w-1/2 py-3 rounded-xl font-bold cursor-pointer ${active === "register"? "bg-white text-blue-900 shadow-sm" : "text-slate-600"}`}>Register</button>
            </div>
          
           {active === "login" ? <Login /> : <Register />}
        </div>
      </div>
    </div>
  );
}
