import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { orderApi } from '../services/orderApi';
import Layout from '../commonComponents/Layout';

/**
 * PaymentStatus Component
 * 
 * This page handles payment verification after user completes payment on PhonePe.
 * It polls the backend every 3 seconds for up to 60 seconds to check payment status.
 * 
 * Flow:
 * 1. User redirected here from PhonePe with merchantTransactionId
 * 2. Component polls backend to check payment status
 * 3. Shows success/failure/pending message
 * 4. Redirects to order confirmation on success
 */
const PaymentStatus = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Get merchantTransactionId from URL or localStorage
  const merchantTransactionId = searchParams.get('merchantTransactionId') || 
    localStorage.getItem('merchantTransactionId');
  
  const [status, setStatus] = useState('CHECKING'); // CHECKING, COMPLETED, FAILED, PENDING, TIMEOUT, ERROR
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('Verifying your payment...');
  const [orderData, setOrderData] = useState(null);
  const [pollCount, setPollCount] = useState(0);

  useEffect(() => {
    console.log('🔍 PaymentStatus page loaded');
    console.log('💳 merchantTransactionId:', merchantTransactionId);

    // Redirect to home if no transaction ID
    if (!merchantTransactionId) {
      console.error('❌ No merchantTransactionId found');
      setStatus('ERROR');
      setMessage('No payment transaction found');
      setLoading(false);
      
      setTimeout(() => {
        navigate('/');
      }, 3000);
      return;
    }

    // Start polling payment status
    const maxPolls = 20; // 20 polls × 3 seconds = 60 seconds max
    let currentPoll = 0;
    let pollingInterval;

    const checkPaymentStatus = async () => {
      try {
        currentPoll++;
        setPollCount(currentPoll);
        
        console.log(`🔄 Poll attempt ${currentPoll}/${maxPolls}`);
        console.log('💳 Checking status for transaction:', merchantTransactionId);

        // Call backend to verify payment
        const response = await orderApi.verifyPayment({
          merchantTransactionId: merchantTransactionId
        });

        console.log('✅ Payment status response:', response);

        // Check if response has payment data
        const paymentStatus = response.paymentStatus;
        const orderStatus = response.orderStatus;

        console.log('💳 Payment status:', paymentStatus);
        console.log('📦 Order status:', orderStatus);

        // Handle payment completion
        if (paymentStatus === 'Paid') {
          console.log('✅ Payment completed successfully!');
          setStatus('COMPLETED');
          setMessage('Payment successful! Redirecting...');
          setOrderData(response);
          setLoading(false);
          
          // Clear stored transaction ID
          localStorage.removeItem('merchantTransactionId');
          
          // Stop polling
          if (pollingInterval) clearInterval(pollingInterval);
          
          // Redirect to order confirmation after 2 seconds
          setTimeout(() => {
            navigate('/order-confirmation', { 
              state: { 
                order: response,
                paymentMethod: 'prepaid'
              } 
            });
          }, 2000);
          return true; // Stop polling
        }

        // Handle payment failure
        if (paymentStatus === 'Failed') {
          console.error('❌ Payment failed');
          setStatus('FAILED');
          setMessage('Payment failed. Please try again.');
          setLoading(false);
          
          // Clear stored transaction ID
          localStorage.removeItem('merchantTransactionId');
          
          // Stop polling
          if (pollingInterval) clearInterval(pollingInterval);
          return true; // Stop polling
        }

        // Payment still pending
        if (paymentStatus === 'Pending') {
          console.log('⏳ Payment still pending...');
          setMessage(`Verifying payment... (${currentPoll}/${maxPolls})`);
          
          // Check if we've reached max polls
          if (currentPoll >= maxPolls) {
            console.warn('⏱️ Polling timeout reached');
            setStatus('TIMEOUT');
            setMessage('Payment verification taking longer than expected. Please check your order history or contact support.');
            setLoading(false);
            
            // Stop polling
            if (pollingInterval) clearInterval(pollingInterval);
            return true; // Stop polling
          }
          
          return false; // Continue polling
        }

        // Unexpected status
        console.warn('⚠️ Unexpected payment status:', paymentStatus);
        return false; // Continue polling

      } catch (error) {
        console.error('❌ Error checking payment status:', error);
        
        // Check if we've reached max polls
        if (currentPoll >= maxPolls) {
          setStatus('ERROR');
          setMessage('Unable to verify payment status. Please check your order history.');
          setLoading(false);
          
          // Stop polling
          if (pollingInterval) clearInterval(pollingInterval);
          return true; // Stop polling
        }
        
        return false; // Continue polling
      }
    };

    // Initial check immediately
    checkPaymentStatus().then((shouldStop) => {
      if (shouldStop) return;
      
      // Then poll every 3 seconds
      pollingInterval = setInterval(async () => {
        const shouldStop = await checkPaymentStatus();
        if (shouldStop) {
          clearInterval(pollingInterval);
        }
      }, 3000); // Poll every 3 seconds
    });

    // Cleanup interval on unmount
    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [merchantTransactionId, navigate]);

  // Render status UI
  const renderStatusContent = () => {
    switch (status) {
      case 'CHECKING':
        return (
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
              <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Verifying Payment
            </h2>
            <p className="text-gray-600 mb-4">{message}</p>
            <div className="text-sm text-gray-500">
              Please don't close this window or press back
            </div>
            {pollCount > 0 && (
              <div className="mt-4 text-xs text-gray-400">
                Attempt {pollCount}/20
              </div>
            )}
          </div>
        );

      case 'COMPLETED':
        return (
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Payment Successful!
            </h2>
            <p className="text-gray-600 mb-4">
              Your order has been placed successfully
            </p>
            <div className="inline-flex items-center gap-2 text-sm text-gray-500">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-400"></div>
              <span>Redirecting to order confirmation...</span>
            </div>
          </div>
        );

      case 'FAILED':
        return (
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
              <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Payment Failed
            </h2>
            <p className="text-gray-600 mb-6">
              Your payment could not be processed
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/cart')}
                className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                Try Again
              </button>
              <button 
                onClick={() => navigate('/')}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Go to Home
              </button>
            </div>
          </div>
        );

      case 'TIMEOUT':
        return (
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-100 rounded-full mb-6">
              <svg className="w-12 h-12 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Payment Verification Pending
            </h2>
            <p className="text-gray-600 mb-6">
              {message}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/orderhistory')}
                className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                Check Order History
              </button>
              <button 
                onClick={() => navigate('/')}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Go to Home
              </button>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-gray-700">
              <p className="font-medium mb-1">What to do next?</p>
              <ul className="text-left space-y-1">
                <li>• Check your email for payment confirmation</li>
                <li>• View your order history to see order status</li>
                <li>• Contact support if payment was deducted</li>
              </ul>
            </div>
          </div>
        );

      case 'ERROR':
        return (
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
              <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Verification Error
            </h2>
            <p className="text-gray-600 mb-6">
              {message}
            </p>
            <button 
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Go to Home
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="pt-24 bg-white min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            {renderStatusContent()}
          </div>
          
          {/* Debug info (only in development) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-4 p-4 bg-gray-100 rounded text-xs text-gray-600">
              <div className="font-mono">
                <div>Transaction ID: {merchantTransactionId}</div>
                <div>Status: {status}</div>
                <div>Polls: {pollCount}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default PaymentStatus;


