import React from 'react'
import { useState } from 'react'
 

const Studentlist = () => {
 const [students,setStudents] =useState(["aruna","mena","grio","ggoa","fisco"]);



  return (
    <>
    <div className="mt-4 bg-gray-300">
        <ul className="list-disc pl-5">
           {students.map((s1,index)=>(
            <li key={index}>{s1}</li>
           ))}
                  
        </ul>
    </div> 
    
    </>
  )
}

export default Studentlist