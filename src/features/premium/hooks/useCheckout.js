import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { createCheckoutOrder, loadCheckout, verifyCheckout } from '../services/checkout';
export default function useCheckout() {
  const {
    userData
  } = useSelector(state => state.user);
  const [pendingPlan, setPendingPlan] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const buy = async plan => {
    if (pendingPlan) return;
    if (!userData) {
      navigate('/login', {
        state: {
          from: '/premium'
        }
      });
      return;
    }
    if (!plan.price) {
      navigate('/practice');
      return;
    }
    setPendingPlan(plan.key);
    setError('');
    setMessage('');
    try {
      await loadCheckout();
      const order = await createCheckoutOrder(plan);
      const checkout = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: 'Ranbhoomi',
        description: `${plan.key} · 30 days`,
        prefill: {
          name: userData.name,
          email: userData.email
        },
        theme: {
          color: '#dc3545'
        },
        modal: {
          ondismiss: () => setPendingPlan(null)
        },
        handler: async response => {
          try {
            await verifyCheckout(response);
            setMessage('Payment received. Your plan will activate after provider confirmation. Refresh your profile shortly to check your subscription.');
            toast.success('Payment received. Activation is in progress.');
          } catch (err) {
            setError(err.response?.data?.message || 'Payment verification is pending. Please check your profile before trying another payment.');
          } finally {
            setPendingPlan(null);
          }
        }
      });
      checkout.on('payment.failed', response => {
        setError(response.error?.description || 'Payment couldn’t complete. Please try again.');
        setPendingPlan(null);
      });
      checkout.open();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Checkout is unavailable. Please try again.');
      setPendingPlan(null);
    }
  };
  return {
    userData,
    pendingPlan,
    error,
    message,
    buy
  };
}
