import React, { useState } from "react";
import "./App.css";

const App = () => {
  const[student,setStudent]=useState({
    name:"",
    age:"",
    course:""
  })
  return (
    <div className="min-h-screen flex justify-center items-centre bg-gray-100">
      <div className="w-90 h-120 bg-white shadow-2xl rounded-xl p-6 flex flex-col gap-6">
        
        <h1 className="text-2xl font-bold text-center" >
          Student Profile
        </h1>

        {/* Input Section */}
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter your Name"
            className="border-2 border-blue-300 rounded-lg p-2 w-full" value={student.name} onChange={(e)=>{setStudent({...student ,name  : e.target.value})}}
          />
          <input
            type="text"
            placeholder="Enter your Age"
            className="border-2 border-blue-300 rounded-lg p-2 w-full" value={student.age} onChange={(e)=>{setStudent({...student ,age : e.target.value})}}
          />
          <input
            type="text"
            placeholder="Enter your Course"
            className="border-2 border-blue-300 rounded-lg p-2 w-full" value={student.course} onChange={(e)=>{setStudent({...student ,course : e.target.value})}}
          />
        </div>

        <hr className="border-blue-300" />

        
        <div className="flex flex-col gap-3">
          <h2>
            <span className="font-semibold">Name :-{student.name}</span>
          </h2>
          <h2>
            <span className="font-semibold">Age :-{student.age}</span>
          </h2>
          <h2>
            <span className="font-semibold">Course :-{student.course}</span>
          </h2>
        </div>

      </div>
    </div>
  );
};

export default App;