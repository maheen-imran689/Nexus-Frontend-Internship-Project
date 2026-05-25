import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
export const OTPverification = () =>{
    const navigate = useNavigate();
    const moveToTheDashboard = () =>{
       const role = sessionStorage.getItem('role');
       if(role=='Investor'){
        navigate('/dashboard/investor');
       }
       else{
        navigate('/dashboard/entrepreneur' );
       }
    }
    const [resend,setResend] = useState(false);

     return (
     <>
     <div className="flex justify-center">
     <div className="flex flex-col border border-gray-300 w-[500px] p-8 gap-8 justify-center relative top-[300px] items-center">
       <h1 className="text-xl font-bold">
        Enter Verification Code
       </h1>
       <input className="border border-blue-200 p-3" type="text" placeholder="xxx-xxx-xx" />
    <div className="flex gap-4">
       <button  className="bg-yellow-400 p-3 border-yellow-400 rounded-xl" onClick={()=> moveToTheDashboard()}>Verify</button>
       <button className="bg-purple-400 p-3 border-purple-400 rounded-xl" onClick={() => {
        setResend(true);
       }}>Resend</button>
       </div>
       {
        resend && 
            <>
            <div className="bg-gray-200 flex justify-center flex-col gap-4 p-4">
              <div>
                Ok we will send you in 10Sec
              </div>
              <button className="bg-gray-300  p-3 border-purple-400 rounded-xl" onClick={() =>{
                setResend(false);
              }}>OK</button>
              </div>
            </>
        
       }
       </div>
       </div>
     </>
    );
}