import API from '../../../api/axios';
import { validateCheckoutOrder } from './checkoutContract';
let scriptPromise;
export function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    const timer = setTimeout(() => {
      script.remove();
      reject(new Error('Checkout took too long to load. Please try again.'));
    }, 15000);
    script.onload = () => {
      clearTimeout(timer);
      if (window.Razorpay) resolve();else reject(new Error('Checkout is unavailable.'));
    };
    script.onerror = () => {
      clearTimeout(timer);
      script.remove();
      reject(new Error('Checkout couldn’t load. Check your connection and try again.'));
    };
    document.head.appendChild(script);
  }).catch(error => {
    scriptPromise = undefined;
    throw error;
  });
  return scriptPromise;
}
export async function createCheckoutOrder(plan) {
  const {
    data
  } = await API.post('/payment/create-order', {
    planType: plan.key
  }, {
    timeout: 15000
  });
  return validateCheckoutOrder(data, plan.price);
}
export async function verifyCheckout(response) {
  return API.post('/payment/verify-payment', {
    razorpay_order_id: response.razorpay_order_id,
    razorpay_payment_id: response.razorpay_payment_id,
    razorpay_signature: response.razorpay_signature
  }, {
    timeout: 15000
  });
}
