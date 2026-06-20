import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";

const Home =()=> {
    const {user}= useContext(AppContext);
    const [isloading,setisloading]=useState(true);
    useEffect(()=>{
        const timer=setTimeout(() => {
            setisloading(false);
        },3000);
        return()=> clearTimeout(timer);
         },[]);
        if(isloading){
            return(
                <div className="flex items-center justify-center">
                    <p classname="text-xl font-medium">Loading...</p>
                </div>
            );
        }

   
    return (
        <div>
            <h2>home Page</h2>
            <p>Welcome</p>
            {user ? `Welcome, ${user.name}!` : "Welcome, Guest!"}
        </div>
    );

};
export default Home;