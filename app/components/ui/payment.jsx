'use client';
import { useState } from 'react';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';

export default function MomoPayment() {
  const [amount, setAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);

  const initializePayment = async () => {
    setLoading(true);
    setMessage(null);

    try {
      // Step 1: Create API User (do this once and store the result)
      const userResponse = await fetch('/api/momo/create-api-user', {
        method: 'POST'
      });
      const userData = await userResponse.json();
      
      if (!userData.success) {
        const errorMsg = typeof userData.details === 'string' 
          ? userData.details 
          : userData.details?.message || userData.error || 'Failed to create API user';
        throw new Error(errorMsg);
      }
      const apiUserId = userData.apiUserId;

      // Step 2: Create API Key
      const keyResponse = await fetch('/api/momo/create-api-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiUserId })
      });
      const keyData = await keyResponse.json();
      
      if (!keyData.success) {
        const errorMsg = typeof keyData.details === 'string' 
          ? keyData.details 
          : keyData.details?.message || keyData.error || 'Failed to create API key';
        throw new Error(errorMsg);
      }
      const apiKey = keyData.apiKey;

      // Step 3: Get Access Token
      const tokenResponse = await fetch('/api/momo/get-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiUserId, apiKey })
      });
      const tokenData = await tokenResponse.json();
      
      if (!tokenData.success) {
        const errorMsg = typeof tokenData.details === 'string' 
          ? tokenData.details 
          : tokenData.details?.message || tokenData.error || 'Failed to get token';
        throw new Error(errorMsg);
      }
      const accessToken = tokenData.accessToken;

      // Step 4: Request Payment
      const paymentResponse = await fetch('/api/momo/request-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          amount, 
          phoneNumber, 
          accessToken 
        })
      });
      const paymentData = await paymentResponse.json();
      
      if (!paymentData.success) {
        const errorMsg = typeof paymentData.details === 'string' 
          ? paymentData.details 
          : paymentData.details?.message || paymentData.error || 'Payment request failed';
        throw new Error(errorMsg);
      }

      setMessage({ 
        type: 'success', 
        text: 'Payment request sent! Please check your phone and approve the payment request.' 
      });

      // Step 5: Check payment status (poll every 5 seconds)
      const referenceId = paymentData.referenceId;
      checkPaymentStatus(referenceId, accessToken);

    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.message 
      });
    } finally {
      setLoading(false);
    }
  };

  const checkPaymentStatus = async (referenceId, accessToken) => {
    let attempts = 0;
    const maxAttempts = 12; // Check for 1 minute (5s * 12)

    const interval = setInterval(async () => {
      attempts++;

      try {
        const response = await fetch('/api/momo/check-payment-status', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ referenceId, accessToken })
        });
        const data = await response.json();

        if (data.success) {
          const status = data.status;
          
          if (status === 'SUCCESSFUL') {
            setPaymentStatus('success');
            setMessage({ 
              type: 'success', 
              text: 'Payment completed successfully!' 
            });
            clearInterval(interval);
          } else if (status === 'FAILED') {
            setPaymentStatus('failed');
            setMessage({ 
              type: 'error', 
              text: 'Payment failed. Please try again.' 
            });
            clearInterval(interval);
          } else if (status === 'PENDING') {
            // Keep polling, payment is still pending
            setMessage({ 
              type: 'success', 
              text: `Waiting for payment approval... (Attempt ${attempts}/${maxAttempts})` 
            });
          } else {
            // Unknown status
            console.log('Payment status:', status, data.paymentData);
            setMessage({ 
              type: 'success', 
              text: `Payment status: ${status}. Waiting...` 
            });
          }
        } else {
          // If status check fails, log but don't stop polling immediately
          console.error('Status check error:', data.error || data.details);
        }

        if (attempts >= maxAttempts) {
          clearInterval(interval);
          setMessage({ 
            type: 'error', 
            text: 'Payment status check timed out. Please verify manually.' 
          });
        }

      } catch (error) {
        clearInterval(interval);
        setMessage({ 
          type: 'error', 
          text: 'Failed to check payment status' 
        });
      }
    }, 5000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!amount || !phoneNumber) {
      setMessage({ 
        type: 'error', 
        text: 'Please fill in all fields' 
      });
      return;
    }

    if (parseFloat(amount) <= 0) {
      setMessage({ 
        type: 'error', 
        text: 'Amount must be greater than 0' 
      });
      return;
    }

    initializePayment();
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">MTN MoMo Payment</h2>

      {message && (
        <div className={`flex items-center p-3 mb-4 rounded-lg ${
          message.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}>
          {message.type === 'error' ? 
            <XCircle className="w-5 h-5 mr-2" /> : 
            <CheckCircle className="w-5 h-5 mr-2" />
          }
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount (RWF)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="250XXXXXXXXX"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            disabled={loading}
          />
          <p className="mt-1 text-xs text-gray-500">
            Enter your MTN MoMo phone number (e.g., 250788123456)
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center items-center py-3 px-4 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            'Pay with MTN MoMo'
          )}
        </button>
      </form>

      {paymentStatus === 'success' && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
          <p className="text-green-700 font-medium">Payment Successful!</p>
        </div>
      )}
    </div>
  );
}