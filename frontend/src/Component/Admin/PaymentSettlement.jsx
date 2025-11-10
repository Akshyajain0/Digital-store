import React, { useEffect, useState } from "react";
import Head from "./partials/Head";
import Header from "./partials/Header";
import LeftSidebar from "./partials/LeftSidebar";

const API_DOMAIN = import.meta.env.VITE_API_DOMAIN || "http://localhost:5000";



const PaymentSettlement = ({ children }) => {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayouts = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`${API_DOMAIN}/api/admin/payouts`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          },
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Failed to fetch payouts");
        setPayouts(Array.isArray(data.payouts) ? data.payouts : []);
      } catch (err) {
        console.error("Error fetching payouts:", err);
        setError(err.message || "Error fetching payouts");
      } finally {
        setLoading(false);
      }
    };

    fetchPayouts();
  }, []);

  return (
    <>
      <Head />
      <Header />

      <section id="mid">
        <div className="container-fluid">
          <div className="row">
            <LeftSidebar />

            <div className="col-md-9">
              <h2 className="text-center mb-4">PAYMENT SETTLEMENT</h2>

              {loading && <p>Loading payouts...</p>}
              {error && <div className="alert alert-danger">{error}</div>}
              {!loading && !error && payouts.length === 0 && <p>No payouts found.</p>}

              {!loading && !error && payouts.map((p) => (
                <div key={p.id} className="border p-3 rounded mb-2 shadow">
                  <p><strong>Amount:</strong> ${p.amount}</p>
                  <p><strong>Status:</strong> {p.status}</p>
                  <p><strong>Date:</strong> {p.date}</p>
                </div>
              ))}

              {children}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PaymentSettlement;
