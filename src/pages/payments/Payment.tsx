import React, { useState } from "react";
import {Wallet} from 'lucide-react';
import {Card,CardHeader,CardBody} from "@/components/ui/Card";
export const Payment = () => {
    const [OpenforDeposit,setOpenforDeposit] = useState(true);
    const [MoneyDeposit,setMoneyDeposit] = useState(true);
    const [OpenforWithdraw,setOpenforWithdraw] = useState(true);
    const [MoneyWithdraw,setMoneyWithdraw] = useState(true);
    const [OpenforTransfer,setOpenforTransfer] = useState(true);
    const [MoneyTransfor,setMoneyTransfor] = useState(true);

const PaymentDetails = [
    {   id:1,
        Sender:'Ayesha',
        Reciever:'Ahmad',
        Amount:'$124',
        Status:'Completed',
        StatusClr:'green'
    },
     {   id:2,
        Sender:'Aiman',
        Reciever:'Akram',
        Amount:'$104',
        Status:'Completed',
        StatusClr:'green'
    },
     {   id:3,
        Sender:'Sohaib',
        Reciever:'Sheikh',
        Amount:'$1124',
        Status:'Pending',
        StatusClr:'yellow'
    },
     {  id:4,
        Sender:'Saniya',
        Reciever:'Daniel',
        Amount:'$224',
        Status:'Completed',
        StatusClr:'green'
    },
     {  id:5,
        Sender:'John',
        Reciever:'Marry',
        Amount:'$145',
        Status:'Pending',
        StatusClr:'yellow'
    },
     {  id:6,
        Sender:'Bron',
        Reciever:'Jakie',
        Amount:'$156',
        Status:'Completed',
        StatusClr:'green'
    },
     {  id:7,
        Sender:'Sobia',
        Reciever:'Sadiq',
        Amount:'$43',
        Status:'Pending',
        StatusClr:'yellow'
    },
]


    return (
       <>

       {OpenforDeposit  ?
       (   <>
            <div className= {(!OpenforWithdraw || !OpenforTransfer)? 'hidden': "flex  relative ms-[400px]"}>
<div className="flex flex-col  gap-4  border border-gray-300 p-[50px] w-[500px] mt-12 items-center">
    <div>
    <Wallet size={25}/>     
    <label>Your current balance is : 23000PKR</label>
    </div>

    <div className="flex gap-5 mt-5">
        <button className="bg-red-500 p-3 border border-red-500  w-[120px] rounded-lg" onClick={() =>{
            setOpenforDeposit(false);
        }}>Deposit</button>
        <button className="bg-green-500 p-3 w-[120px]  border border-green-500 rounded-lg" onClick={() =>{
            setOpenforWithdraw(false);
        }}>Withdraw</button>
        <button className="bg-blue-500 p-3 w-[120px]  border border-blue-500 rounded-lg" onClick={() =>{
            setOpenforTransfer(false);
        }}>Transfer</button>
     </div>
</div>
</div>
</>
       ):(
           <div  className="flex  relative ms-[400px]">
<div className="flex flex-col  gap-4  border border-gray-300 p-[50px] w-[500px] mt-12 items-center">
    {MoneyDeposit ? (
         <>
    <div className="flex flex-col gap-4">
            <label className='relative right-[100px]'>Enter amount to deposit :</label>
    <input type="number"  className='p-3 border border-gray-400'/>   
    
    </div>
     <div className="flex gap-5 mt-5">
       
            <button className="bg-red-500 p-3 border border-red-500  w-[120px] rounded-lg" onClick={()=>{
            setMoneyDeposit(false);
        }}>Deposit</button>        
        <button className="bg-gray-500 p-3 w-[120px]  border border-green-500 rounded-lg" onClick={() =>{
            setOpenforDeposit(true);
        }}>Exit</button>
     </div>
    </>
           
    ):(
            <>      
             <h2>
                Money deposited Successfully !
            </h2>
            <button className="bg-blue-500 p-3 w-[120px]  border border-green-500 rounded-lg" onClick={() =>{
            setOpenforDeposit(true);
            setMoneyDeposit(true);}}>Go back</button>
            
            </>   
    )
    }
     
    
</div>
</div>
       )
       }
       {/* For Withdraw */}
         { !OpenforWithdraw &&
             (
              <>
               <div className="flex  relative ms-[400px]">
<div className="flex flex-col  gap-4  border border-gray-300 p-[50px] w-[500px] mt-12 items-center">
             
             {
                 (MoneyWithdraw==false)?(
                    <>
                     <h2>
                Money withdrawn Successfully !
            </h2>
            <button className="bg-blue-500 p-3 w-[120px]  border border-green-500 rounded-lg" onClick={() =>{
            setOpenforWithdraw(true);
            setMoneyWithdraw(true);}}>Go back</button>
                    
                    </>
 
                 ):(
                    <>
                         <div className="flex flex-col gap-4">
            <label className='relative right-[100px]'>Enter amount to withdraw :</label>
    <input type="number"  className='p-3 border border-gray-400'/>   
    
    </div>
     <div className="flex gap-5 mt-5">
       
            <button className="bg-green-500 p-3 border border-green-500  w-[120px] rounded-lg" onClick={()=>{
            setMoneyWithdraw(false);
        }}>Withdraw</button>        
        <button className="bg-gray-500 p-3 w-[120px]  border border-gray-500 rounded-lg" onClick={() =>{
            setOpenforWithdraw(true);
        }}>Exit</button>
     </div>
                    </>

                 )
             }
</div>
</div>
   </>     
    )
    }

     {/* For Transfor money */}
         { !OpenforTransfer &&
             (
              <>
               <div className="flex  relative ms-[400px]">
<div className="flex flex-col  gap-4  border border-gray-300 p-[50px] w-[500px] mt-12 items-center">
             
             {
                 (MoneyTransfor==false)?(
                    <>
                     <h2>
                Transaction Successfull !
            </h2>
            <button className="bg-blue-500 p-3 w-[120px]  border border-green-500 rounded-lg" onClick={() =>{
            setOpenforTransfer(true);
            setMoneyTransfor(true);}}>Go back</button>
                    
                    </>
 
                 ):(
                    <>   
                     <div className="flex flex-col gap-4">
            <label className='relative right-[100px]'>Enter recipient name :</label>
    <input type="text"  className='p-3 border border-gray-400'/>   
    
    </div>
                         <div className="flex flex-col gap-4">
            <label className='relative right-[100px]'>Enter account number:</label>
    <input type="number"  className='p-3 border border-gray-400'/>   
    
    </div>
     <div className="flex flex-col gap-4">
            <label className='relative right-[100px]'>Enter amount to withdraw :</label>
    <input type="number"  className='p-3 border border-gray-400'/>   
    
    </div>
     <div className="flex flex-col gap-4">
    <textarea placeholder="add note"  cols={35} rows={5} className='p-3 mt-4 border border-gray-400'/>   
    
    </div>
     <div className="flex gap-5 mt-5">
       
            <button className="bg-blue-500 p-3 border border-blue-500  w-[120px] rounded-lg" onClick={()=>{
            setMoneyTransfor(false);
        }}>Transfer</button>        
        <button className="bg-gray-500 p-3 w-[120px]  border border-gray-500 rounded-lg" onClick={() =>{
            setOpenforTransfer(true);
        }}>Exit</button>
     </div>
                    </>

                 )
             }
</div>
</div>
   </>     
    )
    }


<h2 className="text-xl mt-[60px]">Transaction history table</h2>

         <Card className="mt-[50px]">
            <CardHeader  className="grid grid-cols-4 font-semibold text-center">
                <p>Sender</p>
                <p>Reciever</p>
                <p>Amount</p>
                <p>Status</p>
            </CardHeader>
            <CardBody>
                {
                   PaymentDetails.map((info) => {
                         return(
                            <>
                                <div key={info.id} className="grid grid-cols-4 items-center text-center p-4 border-b">
                                        <p>{info.Sender}</p>
                                        <p>{info.Reciever}</p>
                                        <p>{info.Amount}</p>
                                        <p className={info.StatusClr=='green'?
                                            'text-green-900 bg-green-400 rounded-xl border border-green-400 w-[100px] text-center ms-[110px]':info.StatusClr=='yellow'?'text-yellow-900 bg-yellow-400 rounded-xl border border-yellow-400 w-[100px] text-center ms-[110px]'
                                            :'text-blue-400'
                                        }  >{info.Status}</p>
                                </div>
                            </>
                         );
                    })
                }
            </CardBody>
         </Card>
       </>

    );
}