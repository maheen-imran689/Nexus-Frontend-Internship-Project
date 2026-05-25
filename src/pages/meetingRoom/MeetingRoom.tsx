import React, { useState } from "react";
import {Video,VideoOff,Mic , MicOff,PhoneOff , MonitorUp,Settings,Users} from 'lucide-react';
import { Link } from "react-router-dom";

export const VdeoCallFunc = () =>{

 
   const [micOn,setMic] = useState(false);
   const [VideoOn,setVideo] = useState(false);
   const [meetingOn,setMeeting] = useState(true);

return (
<>

  { (meetingOn)?
        (
          <>
        <div className="min-h-screen relative flex items-center justify-center bg-gray-100 p-6">
            <div className="bg-gray-200 absolute top-0 left-0 flex items-center justify-center gap-4 h-[50px] w-full">
      Meeting Room
</div>
                <h3 className="relative left-[440px] bottom-[300px]">Ali Ahmad (Host)</h3>
            <div  className="grid grid-cols-1 lg:grid-cols-3  gap-6 max-w-6xl w-full">
                {/* BIg main image */}
                <div  className="lg:col-span-2 border-4 border-green-300 rounded-xl">
                  
                <img  className="h-[500px] w-full object-cover rounded-2xl "  src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?cs=srgb&dl=pexels-justin-shaifer-501272-1222271.jpg&fm=jpg" alt="imgd" />
            </div>
            <div>
              {/* Participant section */}
               <div className="grid grid-cols-2  gap-3">

                {/* Participant 1 */}
                <div>
                    <img  className="h-[200px] rounded-lg w-[200px]"  src="https://img.freepik.com/free-photo/close-up-portrait-handsome-charismatic-guy-with-brown-eyes-bristle-pierced-earrings-waiting-girlfriend-outdoors-with-smile-people-lifestyle-urban-fashion-concept_343059-2792.jpg" alt="imgd" />
                    <h4 className="ml-6 mt-3">Akram Sheikh</h4>
                </div>
                    {/* Participant 2 */}
                 <div>
                    <img  className="h-[200px] rounded-lg w-[200px]"  src="https://res.cloudinary.com/scarinci-hollenbeck/images/f_auto,q_auto/v1761555097/wp.scarincihollenbeck/Jesse-M.-Dimitro-Profile-Image/Jesse-M.-Dimitro-Profile-Image.webp?_i=AA" alt="imgd" />
                    <h4 className="ml-6 mt-3">Adnan Saleem</h4>
                </div>
                {/* Participant 3 */}
                 <div>
                    <img  className="h-[200px] rounded-lg w-[200px]"  src="https://www.mayerbrown.com/cdn-cgi/image/width=3840,quality=90,format=auto/-/jssmedia/images/people/new-photos/d/de-rajesh/rde2.jpg?h=1360&iar=0&w=1288&rev=00ad3d079a634f6e900cfb0787093b7a&hash=1D0CBC972C92F39720125CD78AA8E322" alt="imgd" />
                    <h4 className="ml-6 mt-3">Ibrahim Akhtar(Invester)</h4>
                </div>
                 {/* Participant 4*/}
                 <div>
                    <img  className="h-[200px] rounded-lg w-[200px]"  src="https://www.foreignminister.gov.au/sites/default/files/2022-05/fm-penny-wong_1.jpg" alt="imgd" />
                    <h4 className="ml-6 mt-3">Sonia Shahid(Entrepreneur)</h4>
                </div>
            </div>
            </div>
        </div>
    </div>
    <div className="bg-gray-200 absolute bottom-6 left-[274px] top-[800px] flex items-center justify-between h-[80px] w-[1276px] rounded-2xl px-6">
    
    <div className="flex gap-4 absolute left-1/2 -translate-x-1/2">
          
          { (micOn) ?
           (<button  type="button" onClick={()=>{setMic(false);}}>
            <Mic className="text-white bg-gray-700  rounded-xl p-2" size={35}/>
           </button>
           )
           :
           (
            <button type="button" onClick={()=>{setMic(true);}}>
            <MicOff className="text-white bg-gray-700 rounded-xl p-2" size={35}/>
           </button>
           )
           
          }
          { (VideoOn) ?
           (<button type="button" onClick={()=>{setVideo(false);}}>
            <Video className="text-white bg-gray-700 rounded-xl p-2" size={35}/>
           </button>
           )
           :
           (
            <button type="button" onClick={()=>{setVideo(true);}}>
            <VideoOff className="text-white bg-gray-700 rounded-xl p-2" size={35}/>
           </button>
           )
           
          }

          <button type="button" >
            <MonitorUp className="text-white bg-gray-700 rounded-xl p-2" size={35}/>
           </button>

           <button type="button" onClick={()=>{ setMeeting(false)}}>
            <PhoneOff className="text-white bg-red-700 rounded-xl p-2" size={35}/>
           </button>
             {/* Settings and participants icon */}
           <div className="flex gap-2 ml-[150px]">
            <button type="button" >
            <Settings className="text-white bg-gray-700 rounded-xl p-2" size={35}/>
           </button>
           <button type="button" >
            <Users className="text-white bg-gray-700 rounded-xl p-2" size={35}/>
           </button>
           </div>
           </div>
    </div>
    </>
        ):
        (
        <>
        <div className="flex flex-col mt-[400px]">
        <div className="justify-center flex">
          Meeting End  !!
        </div>
        <div>
        <button type="button" className="bg-green-300 ml-[560px] mt-4 w-[150px]" onClick={()=>{setMeeting(true)}}>
          Click here to go back
        </button>
        <Link to='/calendar'>
         <button type="button" className="bg-red-300 ml-[560px] mt-4 w-[150px]" onClick={()=>{setMeeting(true)}}>
         Go back to the Meeting Calendar
        </button>
        </Link> 
        </div>
        </div>
        </>
        )
}
    </>

);
}