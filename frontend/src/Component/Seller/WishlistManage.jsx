import React, { useEffect, useState } from "react";
import axios from "axios";
import LeftSideBar from "./Partials/LeftSideBar";
import SellerHeader from "./Partials/SellerHeader";
import SellerHead from "./Partials/SellerHead";

const WishlistManage = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Wishlist & Cart Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const wishlistRes = await axios.get("https://your-api-url.com/wishlist");
        const cartRes = await axios.get("https://your-api-url.com/cart");
        setWishlist(wishlistRes.data);
        setCart(cartRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const moveToCart = (item) => {
    // Logic to move item from wishlist to cart (demo only)
    setCart([...cart, item]);
    setWishlist(wishlist.filter((i) => i.id !== item.id));
  };

  const removeFromCart = (itemId) => {
    // Logic to remove item from cart
    setCart(cart.filter((i) => i.id !== itemId));
  };

  return (
    <>
      <SellerHead />
      <SellerHeader />

      <section id="mid">
        <div className="container-fluid">
          <div className="row">
            <LeftSideBar />
            <div className="col-md-9">
              <h2 className="text-center">CART & WISHLIST</h2>

              {/* Overview Section */}
              <div className="row text-center my-4">
                <div className="col-md-6">
                  <div className="card shadow p-3">
                    <h5>Total Wishlist Items</h5>
                    <h3 className="text-success">{wishlist.length}</h3>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card shadow p-3">
                    <h5>Total Cart Items</h5>
                    <h3 className="text-warning">{cart.length}</h3>
                  </div>
                </div>
              </div>

              {/* Wishlist Table */}
              <div className="card shadow p-3">
                <h5 className="mb-3">Wishlist Items</h5>
                {loading ? (
                  <p>Loading wishlist...</p>
                ) : wishlist.length === 0 ? (
                  <p>No wishlist items.</p>
                ) : (
                  <table className="table table-bordered table-striped">
                    <thead className="thead-dark">
                      <tr>
                        <th>#</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {wishlist.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.name}</td>
                          <td>${item.price}</td>
                          <td>
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => moveToCart(item)}
                            >
                              Move to Cart
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Cart Table */}
              <div className="card shadow p-3 mt-4">
                <h5 className="mb-3">Cart Items</h5>
                {loading ? (
                  <p>Loading cart...</p>
                ) : cart.length === 0 ? (
                  <p>No cart items.</p>
                ) : (
                  <table className="table table-bordered table-striped">
                    <thead className="thead-dark">
                      <tr>
                        <th>#</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.name}</td>
                          <td>${item.price}</td>
                          <td>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => removeFromCart(item.id)}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {children}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WishlistManage;
