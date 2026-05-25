import React from "react";
import {Upload} from 'lucide-react';
import { Card,CardHeader,CardBody} from "@/components/ui/Card";
import SignatureCanvas from 'react-signature-canvas'
export const DocChamber =  () => {
const docDetails = [
    {   id:1,
        fileName:"Business File.pdf",
        status:"Draft",
        draftClr:"orange",
        date:" 10 May",
        action:"View",
        clr:"blue"
    },
     {
        id:2,
        fileName:"Investment File.word",
        status:"Signed",
        signedClr:"green",
        date:" 15 May",
        action:"Download",
         clr:"red"
    },
     {  
        id:3,
        fileName:"Project Deal .pdf",
        status:"Draft",
        draftClr:"orange",
        date:" 20 May",
        action:"View",
        clr:"blue"
    }
    ,
     {
        id:4,
        fileName:"ForeignProject .pdf",
        status:"Signed",
         signedClr:"green",
        date:" 10 April",
        action:"View"
        ,clr:"blue"
    },
     {
        id:5,
        fileName:"Contruction Project.pdf",
        status:"Draft",
        draftClr:"orange",
        date:" 01 June",
        action:"Download",
         clr:"red"
    },
     {   id:6,
        fileName:"Entrepreneur Project.pdf",
        status:"Draft",
        draftClr:"orange",
        date:" 12 January",
        action:"Download",
        clr:"red"
    }
]
return(
<>
<h1 className="font-bold text-4xl">Documents</h1>
<div className="flex  relative ms-[400px]">
<div className="flex flex-col gap-4  border border-gray-300 p-[50px] w-[500px] mt-12 items-center">
    <Upload size={20}/>
       
    <label>Drag and drop your documents here</label>
    <input type="file" className="ms-[150px]"/>
</div>
</div>
<h3 className="text-xl mt-12">Recent Documents</h3>
<div>
<Card className="mt-4">
    <CardHeader>
        <div className="grid grid-cols-4 font-semibold text-center">
          <p> Files</p>
          <p>Status</p>
          <p>Date</p>
          <p>Action</p>

        </div>
       
    </CardHeader>
    <CardBody>
        {
            docDetails.map((info) =>{
                return(
                   <>
                   <div key={info.id}  className=" grid grid-cols-4 items-center text-center p-4 border-b">
                    <h2>{info.fileName}</h2>
                    <p className={ info.signedClr == "green" ? "text-green-500":info.draftClr=="orange"?"text-orange-400":"text-dark-200"}>{info.status}</p>
                    <p>
                        {info.date}
                    </p>
                    <p className={info.clr =="red"?
                       " text-red-600":info.clr=="blue"?"text-blue-600":"text.green-300"}>{info.action}</p>
                   </div>
                   </>
                );
            })
        }
    </CardBody>
</Card>
</div>
 <h2 className="font-bold mt-6 mb-6">
    E-Signature
 </h2>
<div className="border border-gray-400 w-[400px]">
  <SignatureCanvas   penColor='green'
    canvasProps={{width: 500, height: 100, className: 'sigCanvas'}} />,
    <p className="ms-5">Sign here</p>
  </div>
</>
    
);

}