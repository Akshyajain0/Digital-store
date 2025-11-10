import React, { useState } from "react";
import Left from "./Left";

function  Prdoucts() {
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");
  const [moreDescription, setMoreDescription] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ image, description, moreDescription });
    alert("Form submitted successfully!");
  };

  return (
    <section id="dashboard">
      <div className="container">
        <div className="row">
          <Left />
          <div className="col-md-9">
            <div className="container mt-5">
              <div className="card p-4 shadow-lg">
                <h2 className="text-center">Add Product</h2>
                <form onSubmit={handleSubmit}>
                  {/* Image Upload */}
                  <div className="mb-3">
                    <label className="form-label">Upload Image</label>
                    <input type="file" className="form-control" onChange={handleImageChange} required />
                  </div>

                  {/* Description */}
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <input
                      type="text"
                      className="form-control"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                  </div>

                  {/* More Description */}
                  <div className="mb-3">
                    <label className="form-label">More Description</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      value={moreDescription}
                      onChange={(e) => setMoreDescription(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  {/* Shop Now Button */}
                  <button type="submit" className="btn btn-primary w-100">Shop Now</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Prdoucts;
