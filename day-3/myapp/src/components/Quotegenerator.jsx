import React from 'react'

const Quotegenerator = () => {
      let dummyquote =
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Perferendis?";

  return (
    <>
      {/* quote generataor */}
      <div>Quote genertor</div>
      <section className="container">
        <div className="row">
          <div className="col">
            <div className="card border-0 custom-bg">
              <div className="card-body">
                <span>
                  <i className="bi bi-quote display-2 icon-fill"></i>
                </span>
                <h4 className="card-title">
                  <span className="custom-text">{dummyquote}</span>
                </h4>
                <p className="card-text">winson chill</p>
                <a href="" className="btn btn-lg fw-bold custom-btn p-3">
                  Get quotes
                </a>
                <p className="text-body-secondary mt-3">
                  Lorem ipsum dolor sit amet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Quotegenerator