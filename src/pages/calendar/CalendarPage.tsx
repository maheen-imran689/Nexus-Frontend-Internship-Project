import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Link } from "react-router-dom";
// import {EventInput} from '@fullcalendar/core';
import React, { useState } from 'react';
import { Dialog } from '@headlessui/react'
// import { Search, Filter, MapPin } from 'lucide-react';
// import { Input } from '../../components/ui/Input';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
// import { Badge } from '../../components/ui/Badge';
// import { InvestorCard } from '../../components/investor/InvestorCard';
// import { investors } from '../../data/users';
import { Avatar } from '../../components/ui/Avatar';

import{
  Calendar,Clock,PersonStanding,Book,CheckIcon,XCircle,Edit2Icon

} from 'lucide-react';
interface Meeting {
    id: string,
    title:string ,
    meetingDate:string,
    startTime:string
   
}

export const CalendarPage = () =>{

    const [open,setOpen] = useState(false);
    const [date,setDate]  = useState('');
    const [meetingtitle,setMeetingTitle] = useState('');
    const [meetingTime,setMeetingTime]  = useState('');
    const [showMeetingDetails,setMeetingDetails] = useState(false);
    const [meetingId,setMeetingId] = useState('');
    const [editdate,setEditDate] = useState(false);
    const [editMeetingTitle,setEditMeetingTitle] = useState(false);
    const [meetingConfirm,setMeetingConfirm] = useState<string[]>([]);

    const [userevents,setuserevents] = useState<Meeting[]>([]);



const saveMeeting = () =>{
if (!meetingtitle || !meetingTime || !date) {
    alert("Please fill all fields");
    return;
  }
    const event : Meeting = {
    id: String(Date.now()),
    title:meetingtitle,
    meetingDate:date,
    startTime:meetingTime

    };
     setuserevents(prev => [...prev,event]);

       setMeetingTitle("");
  setMeetingTime("");
  setOpen(false);
}

const saveUpdatedMeeting = () =>{
const CurrentInfo = userevents.map((info)=>{
  if(info.id == meetingId) {
       
     return {
        ...info,
        title: meetingtitle,
        start: `${selectedDate}T${meetingTime}:00`
      };

  }
  return info;
})
    setuserevents(CurrentInfo);

       setMeetingTitle("");
  setMeetingTime("");
  setOpen(false);
}


const calendarEvents = userevents.map((info)=>(
    {   id:info.id,
        title:info.title,
        start:`${info.meetingDate}T${info.startTime}`
    }
))

const selectedDate = calendarEvents.filter((info)=>
    info.start.startsWith(date)
)

  
  const persons = [
  {
    id: "1",
    type: 'message',
    user: {
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg'
    },
    content: 'sent you a message about your startup',
    time: '5 minutes ago',
    unread: true
  },
  {
    id: "2",
    type: 'connection',
    user: {
      name: 'Michael Rodriguez',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
    },
    content: 'accepted your connection request',
    time: '2 hours ago',
    unread: true
  },
  {
    id: "3",
    type: 'investment',
    user: {
      name: 'Jennifer Lee',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
    },
    content: 'showed interest in investing in your startup',
    time: '1 day ago',
    unread: false
  }
];

// It holds the id of the Clicked card

const acceptMeeting = (id:string) => {
       setMeetingConfirm((prev) => [...prev,id]);
}

// Below function removes the id of a current selected card from the confirm meeting state of array

const removeMeeting = (id:string) => {
      setMeetingConfirm((prev) => prev.filter((meetingId) => meetingId != id ));
}

// const cardClick = meetingConfirm.includes();
return(
    <>
        <div className="grid   grid-cols-1 lg:grid-cols-[2fr_1fr]  gap-6">

    <FullCalendar
        plugins={[dayGridPlugin,timeGridPlugin,interactionPlugin]}
        initialView='dayGridMonth'
        editable={true}
        selectable={true}
        events={calendarEvents}
        eventClick={(info)=> {
          setMeetingId(info.event.id);
            setMeetingDetails(true);
        }}
        dateClick={(info) => { 
            setDate(info.dateStr);
            setOpen(true);
        }
        }     
        
    />            
                {/* Meeting Detail bar */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <h2 className="text-lg font-medium text-gray-900">Meeting Details</h2>
                    </CardHeader>
                    <CardBody className="space-y-6">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900 mb-2">Growth strategy call</h3>
                    <div className='flex items-center gap-2'>        
                       <Calendar className='mt-5 shrink-0' size={18}/>  <p className="mt-5  leading-none">Thursday , 7-May-2026</p> </div>

                       <div className='flex items-center gap-2'>        
                       <Clock className='mt-5 shrink-0' size={18}/>  <p className="mt-5  leading-none">2:00 pm - 3:00 pm (1h) </p> </div>

                       <div className='flex items-center gap-1'>        
                       <PersonStanding className='mt-5 shrink-0' size={22}/>
                       <div className='flex  flex-col gap-1'>
                         <p className="mt-5  leading-none">Vishal Singh </p> 
                       <p className="text-sm">Investor and Growthfund ventures</p></div> </div>

                       <div className='flex items-center gap-2'>        
                       <Book className='mt-5 shrink-0' size={18}/>  <p className="mt-5  leading-none">Lets discuss growth opportunities and next steps </p> </div>

                       <div className='flex gap-10 mt-10'>
                        <button className='flex gap-2 items-center bg-green-100 p-3 rounded-lg'> <CheckIcon size={20} /> Accept</button>
                        <button  className='flex gap-2 items-center bg-red-100 p-3 rounded-lg'> <XCircle size={20} />Decline</button>
                       </div>

                       <button className='flex gap-2 items-center mt-12 bg-gray-200 p-3 rounded-lg'> <Edit2Icon size={18} /> Edit meeting</button>

                      </div> 
                      
                       
                  
                           {
                            
                            persons.map((info)=>{

                              const IsClick = meetingConfirm.includes(info.id);

                             return(
                              <div className="space-y-6" key={info.id}>
                              <Card>
                    <CardHeader>
                      <h2 className="text-lg font-medium text-gray-900">Meeting Requests</h2>
                    </CardHeader>
                    <CardBody className="space-y-6">
                      <div className='flex'>
                      <div >
                        <Avatar src={info.user.avatar} alt={info.user.name}
                size="md"
                className="flex-shrink-0 mr-4"/>
                      </div>
                     
                      <div>
                               <h2 className="text-lg font-medium text-gray-900">{info.type}</h2>
                       <h3>{info.user.name}</h3>        
                      <p>{info.content}</p>
                      <p>{info.time}</p>
                      </div>
                    {IsClick ? (
                      
                      <div className='bg-green-400 h-8 rounded-xl py-1 p-2 w-15'>Confirm</div>
                         
                        ):(
                          <div className='bg-yellow-400 h-8 rounded-xl py-1 p-2 w-15'>Pending</div>
                         
                        )}
                      </div>
                         
                          { (!IsClick)?(
                      <>

                         <div className='flex gap-10 mt-10'>
                        <button className='flex gap-2 items-center bg-green-100 p-3 rounded-lg' onClick={()=>{
                          acceptMeeting(info.id);

                        }}> <CheckIcon size={20} /> Accept</button>
                        <button  className='flex gap-2 items-center bg-red-100 p-3 rounded-lg'> <XCircle size={20} />Decline</button>
                       </div>

                       </>
                       ) :
                       (
                        <><div className='flex p-3 rounded-lg justify-between gap-10 mt-10 bg-gray-200'>
                        <button >Join Meeting</button>
                        <XCircle onClick={()=>{
                         removeMeeting(info.id);
                        }} type='button' size={20} />
                        </div>
                        </>
                       ) 
                      
                      }
                  
                    </CardBody>
                    </Card>
                </div>
                    
                
                            );
})
                           }
                          
                      
                    
                    </CardBody>
                  </Card>
                </div>
                 </div>


                 <Card className='mt-4 border-b border-gray-500 rounded-lg'>
                  <CardHeader>
                    <h2>
                      Upcoming Confirmed meetings
                    </h2>
                  </CardHeader>
                  <CardBody>
                    {persons.map((info)=>(
                     <>
                      <div className='grid grid-cols-4 items-center text-center p-4 border-b'>
                     <h2>{info.type}</h2>
                     <p>{info.time}</p>
                      <div className='flex'>
                     <div>
                      <Avatar src={info.user.avatar} alt={info.user.name} size='md' className='flex-shrink-0 mr-4'/>
                     </div>
                     <div>
                      <p>{info.content}</p>
                     </div>
                     </div>
                     <Link to='/meetingRoom'>
                     <button className='text-blue-500 bg-blue-100 w-25 p-2 rounded-xl border border-blue-600' > Join meeting</button>
                     </Link>
                     </div>
</>
                    ))}
                  </CardBody>
                 </Card>

     {
        showMeetingDetails && (
            <>
             <Dialog
                      open={showMeetingDetails}
                      onClose={() => setMeetingDetails(false)}
                      className="relative z-50">

                <div className="fixed inset-0 bg-black/40" />

                <div className="fixed inset-0 flex items-center justify-center">

                    <Dialog.Panel className="bg-white p-6 rounded-lg w-[400px]">

                    <Dialog.Title className="text-xl font-bold mb-4">
                                  Meeting  Details
                    </Dialog.Title>
                      { (editMeetingTitle) ?  
                      (
                                <>
                                 <input type="text" placeholder="Meeting Title"
                        className="border p-2 w-full mb-4" value={meetingtitle} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setMeetingTitle(e.target.value)}/>

                        <input type="time" placeholder='Enter date'  className="border p-2 w-full mb-4" value={meetingTime} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setMeetingTime(e.target.value)}/>
                           <button
                            onClick={()=> {
                                setEditDate(false);
                                setEditMeetingTitle(false);
                                saveUpdatedMeeting();
                            }}
                            className="bg-green-500 text-white px-4 py-2 rounded"  >
                            Save
                          </button>
                                </>
                            ) 
                                   
                             :
                             (
                                <>
                                  {selectedDate.map((info) => (
                                    <div key={info.id}>
                                      <p>Meeting title: {info.title}</p>

                                      <br />

                                      <p>Meeting is at: {info.start}</p>
                                    </div>
                                  ))}
                                      <br/>
                          <button
                            onClick={()=> {
                                setEditDate(true);
                                setEditMeetingTitle(true);
                            }}
                            className="bg-green-500 text-white px-4 py-2 rounded"  >
                            Edit
                          </button>
                                </>
                              )
                            }
                           

                        </Dialog.Panel>

                      </div>

                 </Dialog>
            
            </>
        )
     }

    {
            open &&  (
                <>
                <Dialog
                      open={open}
                      onClose={() => setOpen(false)}
                      className="relative z-50">

                <div className="fixed inset-0 bg-black/40" />

                <div className="fixed inset-0 flex items-center justify-center">

                    <Dialog.Panel className="bg-white p-6 rounded-lg w-[400px]">

                    <Dialog.Title className="text-xl font-bold mb-4">
                                  Schedule Meeting
                    </Dialog.Title>

                     <input
                        type="text"
                        placeholder="Meeting Title"
                        className="border p-2 w-full mb-4" value={meetingtitle} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setMeetingTitle(e.target.value)}/>

                          <input
                            type="time" value={meetingTime} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setMeetingTime(e.target.value)}
                            className="border p-2 w-full mb-4"/>

                          <button
                            onClick={()=> saveMeeting()}
                            className="bg-green-500 text-white px-4 py-2 rounded"  >
                            Save Meeting
                          </button>

                        </Dialog.Panel>

                      </div>

                 </Dialog>
            
            </>
            )
        }


         
              
    </>
);
};