import React from 'react'

const Usercard = ({user1}) => {
  return (
    <>
      <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
        <h2 className="text-xl font-bold text-blue-600">{user1.name}</h2>
        <p className="text-pink-600">{user1.email}</p>
        <p className="text-yellow-500 text-sm">{user1.company.name}</p>
        <p className="text-green-400 text-sm">{user1.address.city}</p>
      </div>
    </>
  );
}

export default Usercard