import React, { useState, useEffect } from "react";
import Head from "./partials/Head";
import Header from "./partials/Header";
import LeftSidebar from "./partials/LeftSidebar";

// At the top of Reviewform.jsx
const API_DOMAIN = import.meta.env.VITE_API_URL || "http://localhost:5000/api";


const TestimonialForm = ({ onSuccess, onCancel }) => {
  const [testimonial, setTestimonial] = useState({ image: null, name: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setTestimonial({ ...testimonial, [e.target.name]: e.target.value });
  const handleImageChange = (e) => setTestimonial({ ...testimonial, image: e.target.files[0] });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      if (testimonial.image) formData.append("image", testimonial.image);
      formData.append("name", testimonial.name);
      formData.append("message", testimonial.message);

      const response = await fetch(`${API_DOMAIN}/api/admin/testimonials`, {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token") || ""}` },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to add testimonial");

      const newTestimonial = data.testimonial || data || {};
      onSuccess(newTestimonial);
      setTestimonial({ image: null, name: "", message: "" });
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded-lg shadow-md">
      <div className="mb-4">
        <label className="block font-semibold">Upload Image:</label>
        <input type="file" accept="image/*" onChange={handleImageChange} className="w-full p-2 border rounded" />
        {testimonial.image && <img src={URL.createObjectURL(testimonial.image)} alt="Preview" className="w-full h-32 object-cover mt-2 border rounded" />}
      </div>

      <div className="mb-4">
        <label className="block font-semibold mb-2">Name:</label>
        <input type="text" name="name" placeholder="Enter your name" value={testimonial.name} onChange={handleChange} className="w-full p-2 border rounded" />
      </div>

      <div className="mb-4">
        <label className="block font-semibold mb-2">Testimonial:</label>
        <textarea name="message" placeholder="Write your testimonial..." value={testimonial.message} onChange={handleChange} className="w-full p-2 border rounded" />
      </div>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <div className="flex gap-2">
        <button type="submit" className="btn bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

const Reviewform = ({ children }) => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false); // Toggle form visibility

  useEffect(() => {
    const fetchTestimonials = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`${API_DOMAIN}/api/admin/testimonials`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token") || ""}` },
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Failed to fetch testimonials");
        const fetched = Array.isArray(data.testimonials) ? data.testimonials : [];
        setTestimonials(fetched);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const handleNewTestimonial = (newTestimonial) => {
    if (newTestimonial) setTestimonials([newTestimonial, ...testimonials]);
    setShowForm(false); // Hide form after submit
  };

  return (
    <>
      <Head />
      <Header />

      <section id="mid">
        <div className="container">
          <div className="row">
            <LeftSidebar />
            <div className="col-md-9 mt-5">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Testimonials</h2>
                <button onClick={() => setShowForm(!showForm)} className="btn bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                  {showForm ? "Hide Form" : "Add New Testimonial"}
                </button>
              </div>

              {showForm && <TestimonialForm onSuccess={handleNewTestimonial} onCancel={() => setShowForm(false)} />}

              <div className="mt-6">
                {loading && <p className="text-center text-gray-500">Loading testimonials...</p>}
                {error && <p className="text-center text-red-500">{error}</p>}
                {!loading && !error && testimonials.length === 0 && <p className="text-center text-gray-500">No testimonials yet.</p>}
                {!loading &&
                  testimonials.map((t, idx) => (
                    <div key={idx} className="border p-4 rounded mb-4 shadow">
                      {t?.image && (
                        <img
                          src={t.image.startsWith("http") ? t.image : `${API_DOMAIN}/${t.image}`}
                          alt="testimonial"
                          className="h-24 w-24 object-cover rounded mb-2"
                        />
                      )}
                      <h3 className="font-bold">{t?.name || "No Name"}</h3>
                      <p>{t?.message || "No message"}</p>
                    </div>
                  ))}
              </div>

              {children}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Reviewform;
