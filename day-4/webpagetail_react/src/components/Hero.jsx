import React from 'react'

const Hero = () => {
  return (
    <>
      {/* home section */}
      <section className="bg-gray-200 text-center py-16">
        <h2 className="text-4xl font-bold mb-4">
          Welcome to poorvikka company
        </h2>
        <marquee>
          <p className="text-pink-600 mb-6">Get the latest Offers soon</p>
        </marquee>

        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          GetOffer
        </button>
      </section>
    </>
  );
}

export default Hero