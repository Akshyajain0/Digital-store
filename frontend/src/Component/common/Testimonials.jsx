import React from "react";

const testinominalData = [
  {
    description: "Amazing product! Highly recommend.",
    title: "Ankoia Soswaliya",
  },
  {
    description: "Great service and quick delivery!",
    title: "Kiratea Goswami",
  },
  {
    description: "Excellent quality, very satisfied.",
    title: "Ninthik Jangid",
  },
  {
    description: "Will definitely shop here again!",
    title: "Whanky Shamra",
  },
];

const Testimonials = () => {
  return (
    <section id="testi" className="py-10 bg-light">
      <div className="container">
        <div className="row text-center">
          <h2 className="mb-5">Testimonials</h2>

          {testinominalData.map((val, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <div className="card shadow-sm p-3 h-100">
                <p className="text-muted mt-3">
                  <i className="bi bi-quote"></i> {val.description}{" "}
                  <i className="bi bi-quote"></i>
                </p>
                <div className="card-body">
                  <h5 className="card-title">{val.title}</h5>
                  <div className="text-warning">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
