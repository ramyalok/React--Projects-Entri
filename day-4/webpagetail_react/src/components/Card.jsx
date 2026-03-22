import React from 'react'

const card = ({ phone, title, description }) => {
  return (
    <>
      <div className="bg-teal-500 shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
        <h1 className="text-xl  font-semibold mb-2">{phone}</h1>
        <h3 className="text-xl font-semibold mb-2">{title} </h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </>
  );
};

export default card