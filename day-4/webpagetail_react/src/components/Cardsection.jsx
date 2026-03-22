import React from 'react'
import Card from './Card'
const Cardsection = () => {
  return (
    <>
      <section className="py-12 px-6 bg-gray-50 ">
        <h2 className="text-2xl font-bold text-center mb-8">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card phone="iphone"title="Fast Development"description="Build modern ui and super moving in the yaer" />
          <Card phone="ultrasamsung"title="Move Development"description="Build modern ui and super moving in the yaer" />
          <Card phone="galaxy"title="Ui Development"  description="Build modern ui and super moving in the yaer" />
        </div> 
      </section>
    </>
  );
}

export default Cardsection