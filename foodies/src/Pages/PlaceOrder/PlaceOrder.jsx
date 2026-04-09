import React, { useContext, useState } from 'react';
import './PlaceOrder.css';
import { assets } from '../../assets/assets';
import { StoreContext } from "../../Context/StoreContext"
import { calculateCartTotals } from '../../Util/CartUtils';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
    const { foodList, quantities, setQuantities, token } = useContext(StoreContext);
    const navigate = useNavigate();
    const [showMockPayment, setShowMockPayment] = useState(false);
    const [cardNumber, setCardNumber] = useState('');
    const [currentOrder, setCurrentOrder] = useState(null);

    const [data, setData] = useState({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      address: '',
      state: '',
      city: '',
      zip: ''
    });

    const onChangeHandler = (event) => {
      const name = event.target.name;
      const value = event.target.value;
      setData(data => ({...data, [name]: value}));
    }

    const onSubmitHandler = async (event) => {
      event.preventDefault();
      const orderData = {
        userAddress: `${data.firstName}, ${data.lastName}, ${data.address}, ${data.city}, ${data.state}, ${data.zip}`,
        phoneNumber: data.phoneNumber,
        email: data.email,
        orderedItems: cartItems.map(item => ({
          foodId: item.foodId,
          quantities: quantities[item.id],
          price: item.price * quantities[item.id],
          categories: item.category,
          imageUrl: item.imageUrl,
          description: item.description,
          name: item.name
        })),
        amount: total.toFixed(2),
        orderStatus: "preparing"
      };

      try {
        const response = await axios.post('http://localhost:8080/api/orders/create', orderData, {
          headers: {'Authorization': `Bearer ${token}`}
        });
        if (response.status === 201 && response.data.id) {
          setCurrentOrder(response.data);
          setShowMockPayment(true);
        } else {
          toast.error("Unable to place order. Please try again.");
        }
      } catch (error) {
        toast.error("Unable to place order. Please try again.");
      }
    };

    const handleMockPayment = async () => {
      if (cardNumber === '4111111111111111') {
        // Success
        try {
          const paymentData = {
            razorpay_order_id: currentOrder.id,
            razorpay_payment_id: 'mock_pay_' + Date.now(),
            razorpay_signature: 'mock_signature_' + Date.now()
          };
          await axios.post('http://localhost:8080/api/orders/verify', paymentData, {
            headers: {'Authorization': `Bearer ${token}`}
          });
          toast.success('Payment successful!');
          setShowMockPayment(false);
          await clearCart();
          navigate('/myorders');
        } catch (error) {
          toast.error('Payment verification failed.');
        }
      } else {
        toast.error('Invalid card number. Use 4111111111111111 for test payment.');
      }
    };

    const handleCancelPayment = async () => {
      if (currentOrder) {
        try {
          await axios.delete(`http://localhost:8080/api/orders/${currentOrder.id}`, {
            headers: {'Authorization': `Bearer ${token}`}
          });
        } catch (error) {
          console.error('Error deleting order');
        }
      }
      setShowMockPayment(false);
      toast.error('Payment cancelled.');
    };

    const clearCart = async () => {
      try {
        await axios.delete("http://localhost:8080/api/cart/clear", {
          headers: {'Authorization': `Bearer ${token}`}
        });
        setQuantities({});
      } catch (error) {
        toast.error("Error while clearing the cart.");
      }
    }

    const cartItems = foodList.filter(food => quantities[food.id] > 0);

    const {subtotal, Shipping, tax, total} = calculateCartTotals(cartItems, quantities);

  return (
    <div className='container mt-4'>
      <main>

        <div className="py-5 text-center">
          <img className="d-block mx-auto" src={assets.logo} alt="" width="72" height="57" />
        </div>

        {/* MOCK PAYMENT MODAL */}
        {showMockPayment && (
          <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000,
            display: 'flex', justifyContent: 'center', alignItems: 'center'
          }}>
            <div style={{
              backgroundColor: 'white', padding: '30px', borderRadius: '10px',
              width: '400px', boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
            }}>
              <h4 style={{color: '#3399cc', marginBottom: '5px'}}>💳 Food Land</h4>
              <p style={{color: '#666', marginBottom: '20px'}}>Food order payment</p>
              <div style={{backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px'}}>
                <strong>Amount: ₹{total.toFixed(2)}</strong>
              </div>
              <div style={{marginBottom: '15px'}}>
                <label style={{display: 'block', marginBottom: '5px', fontWeight: '500'}}>Card Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter test card: 4111111111111111"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  maxLength={16}
                />
                <small style={{color: '#888'}}>Test card: 4111111111111111</small>
              </div>
              <div style={{display: 'flex', gap: '10px'}}>
                <button
                  className="btn btn-primary w-100"
                  onClick={handleMockPayment}
                >
                  Pay ₹{total.toFixed(2)}
                </button>
                <button
                  className="btn btn-outline-secondary w-100"
                  onClick={handleCancelPayment}
                >
                  Cancel
                </button>
              </div>
              <p style={{textAlign: 'center', marginTop: '15px', color: '#888', fontSize: '12px'}}>
                🔒 Secured by Mock Payment
              </p>
            </div>
          </div>
        )}

        <div className="row g-5">

          {/* CART */}
          <div className="col-md-5 col-lg-4 order-md-last">
            <h4 className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-primary">Your cart</span>
              <span className="badge bg-primary rounded-pill">{cartItems.length}</span>
            </h4>

            <ul className="list-group mb-3">
              {cartItems.map(item => (
                <li key={item.id} className="list-group-item d-flex justify-content-between lh-sm">
                  <div>
                    <h6 className="my-0">{item.name}</h6>
                    <small className="text-body-secondary">Qty: {quantities[item.id]}</small>
                  </div>
                  <span className="text-body-secondary">₹{item.price * quantities[item.id]}</span>
                </li>
              ))}
              <li className="list-group-item d-flex justify-content-between">
                <span>Shipping</span>
                <span>₹{subtotal === 0 ? 0.0 : Shipping.toFixed(2)}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span>Tax (10%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between bg-light">
                <div className="text-success">
                  <h6 className="my-0">Promo code</h6>
                </div>
                <span className="text-success">₹-5</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span>Total (INR)</span>
                <strong>₹{total.toFixed(2)}</strong>
              </li>
            </ul>

            <form className="card p-2">
              <div className="input-group">
                <input type="text" className="form-control" placeholder="Promo code" />
                <button type="submit" className="btn btn-secondary">Redeem</button>
              </div>
            </form>
          </div>

          {/* FORM */}
          <div className="col-md-7 col-lg-8">
            <h4 className="mb-3">Billing address</h4>

            <form className="needs-validation" onSubmit={onSubmitHandler}>
              <div className="row g-3">
                <div className="col-sm-6">
                  <label htmlFor="firstName" className="form-label">First name</label>
                  <input type="text" className="form-control" id="firstName" placeholder="John" required name="firstName" onChange={onChangeHandler} value={data.firstName}/>
                </div>
                <div className="col-sm-6">
                  <label htmlFor="lastName" className="form-label">Last name</label>
                  <input type="text" className="form-control" id="lastName" placeholder="Doe" required name="lastName" onChange={onChangeHandler} value={data.lastName}/>
                </div>
                <div className="col-12">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" className="form-control" id="email" placeholder="example123@gmail.com" name="email" onChange={onChangeHandler} value={data.email}/>
                </div>
                <div className="col-12">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <input type="number" className="form-control" id="phone" placeholder='9856867744' required name="phoneNumber" onChange={onChangeHandler} value={data.phoneNumber}/>
                </div>
                <div className="col-12">
                  <label htmlFor="address" className="form-label">Address</label>
                  <input type="text" className="form-control" id="address" placeholder="1234 Main st" name="address" onChange={onChangeHandler} value={data.address}/>
                </div>
                <div className="col-md-5">
                  <label htmlFor="state" className="form-label">State</label>
                  <select className="form-select" id="state" name="state" onChange={onChangeHandler} value={data.state}>
                    <option value="">Choose...</option>
                    <option>Gujrat</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label htmlFor="city" className="form-label">City</label>
                  <select className="form-select" id="city" name="city" onChange={onChangeHandler} value={data.city}>
                    <option value="">Choose...</option>
                    <option>Ahmedabad</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label htmlFor="zip" className="form-label">Zip</label>
                  <input type="text" className="form-control" id="zip" placeholder="45732" name="zip" onChange={onChangeHandler} value={data.zip}/>
                </div>
              </div>

              <hr className="my-4" />

              <button
                className="w-100 btn btn-primary btn-lg"
                type="submit"
                disabled={cartItems.length === 0}
              >
                Continue to checkout
              </button>
            </form>
          </div>

        </div>
      </main>
    </div>
  );
};

export default PlaceOrder;