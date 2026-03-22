import React, { useEffect, useState } from 'react'
import Loader from './Loader';
import Usercard from './Usercard'
import { getUsers } from '../services/api';
const Userlist = () => {
const [users,setUsers]=useState([]);
const[loading,setLoading]=useState(true)


//to get datd from service 
// useEffect(() => {
//   const fetchUsers = async () => {
//     const response = await getUsers()
     
//     setUsers(response);
//     setLoading(false);
//   };
//   fetchUsers();
// }, []);
useEffect(()=>{
  const fetchUsers = async ()=>{
     const response = await fetch("https://jsonplaceholder.typicode.com/users");
     const data =await response.json();
     setUsers(data);
     setLoading(false);
  }
 fetchUsers();
},[]);

if(loading) return <Loader/>;
 
 
 return (
<>
<h1>Userlist fetch using api</h1>
<div className="grid gap-6 p-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    
    {users.map((userdata)=>(
        <Usercard key={userdata.id} user1={userdata}/>
    ))}
    
 </div>

</>
  )
}

export default Userlist

// useEffect(() => {
//   const fetchUsers = async () => {};
// }, []);