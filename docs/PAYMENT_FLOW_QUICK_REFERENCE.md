# Payment Flow - Quick Reference
## Maahi Lifestyle - Nanokart Payment API

**Quick guide for developers**

---

## 🚀 Quick Start

### **1. Backend Setup**
```bash
cd backend-application
# Add to .env:
# NANOKART_PAYMENT_API_URL=https://gcls9olct6.execute-api.eu-north-1.amazonaws.com
npm run dev
```

### **2. Frontend Setup**
```bash
cd maahi-lifestyle-web-app
npm run dev
```

---

## 📱 User Flow

### **COD Order:**
```
Cart → Payment → Select COD → PAY NOW → ✅ Order Confirmation
```

### **Online Payment:**
```
Cart → Payment → Select Prepaid → PAY NOW 
  ↓
PhonePe Payment (external)
  ↓
Payment Status Page (polling...)
  ↓
✅ Order Confirmation
```

---

## 💻 Code Reference

### **Create Order:**
```javascript
// Payment.jsx - Line 186
const response = await orderApi.createOrder({
  orderDetails: [...],
  paymentMethod: 'Online', // or 'COD'
  totalAmount: 1500
});

// Store transaction ID
localStorage.setItem('merchantTransactionId', 
  response.nanokartMerchantTransactionId);

// Redirect to payment
window.location.href = response.checkoutPageUrl;
```

---

### **Verify Payment:**
```javascript
// PaymentStatus.jsx - Line 60
const response = await orderApi.verifyPayment({
  merchantTransactionId: merchantTransactionId
});

if (response.paymentStatus === 'Paid') {
  // Success! Redirect to confirmation
  navigate('/order-confirmation');
}
```

---

### **Poll Payment Status:**
```javascript
// PaymentStatus.jsx - Line 90-140
useEffect(() => {
  const checkStatus = async () => {
    const response = await orderApi.verifyPayment({
      merchantTransactionId
    });
    
    // Handle response...
  };

  // Initial check
  checkStatus();
  
  // Poll every 3 seconds
  const interval = setInterval(checkStatus, 3000);
  
  return () => clearInterval(interval);
}, []);
```

---

## 📊 Response Examples

### **Create Order Response:**
```json
{
  "orderId": "ORD-1234567890",
  "nanokartMerchantTransactionId": "MT_1730023456789",
  "checkoutPageUrl": "https://api.phonepe.com/pg/checkout/...",
  "paymentStatus": "Pending",
  "isOrderPlaced": false
}
```

### **Verify Payment Response (Success):**
```json
{
  "orderId": "ORD-1234567890",
  "paymentStatus": "Paid",
  "orderStatus": "Order Placed",
  "isOrderPlaced": true
}
```

### **Verify Payment Response (Pending):**
```json
{
  "success": false,
  "message": "Payment is still pending",
  "data": {
    "status": "PENDING"
  }
}
```

---

## 🧪 Quick Test

### **Test Online Payment:**
```bash
# 1. Start both servers
# Backend: npm run dev (port 4000)
# Frontend: npm run dev (port 5173)

# 2. Open browser
http://localhost:5173

# 3. Login with test user

# 4. Add items to cart

# 5. Go to payment page
http://localhost:5173/payment

# 6. Select "Prepaid"

# 7. Click "PAY NOW"

# 8. Complete payment on PhonePe

# 9. Observe payment status polling

# 10. See success message & redirect
```

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| "No payment transaction found" | Check if order was created, check localStorage |
| Payment polling doesn't stop | Check backend response format |
| Cart not cleared | Happens in Payment.jsx before redirect |
| Redirect not working | Check checkoutPageUrl in response |

---

## 📞 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/user/order/create` | Create order + initiate payment |
| POST | `/api/user/order/verify-payment` | Verify payment status |
| GET | `/api/payment/status/:id` | Check payment status |

---

## 🔐 Security

- ✅ All routes protected (ProtectedRoute)
- ✅ JWT token required
- ✅ User can only access own orders
- ✅ Transaction ID validated

---

## 📝 Key Files

### **Frontend:**
- `src/user/pages/Payment.jsx` - Order creation
- `src/user/pages/PaymentStatus.jsx` - Payment verification
- `src/user/services/orderApi.js` - API calls
- `src/App.jsx` - Routing

### **Backend:**
- `utils/nanokartPaymentService.js` - Nanokart API wrapper
- `controllers/userOrderController/userOrdersControllerSir.js` - Order logic
- `models/User/UserOrder.js` - Order schema

---

## ✅ Checklist

### **Before Testing:**
- [ ] Backend running on port 4000
- [ ] Frontend running on port 5173
- [ ] User logged in
- [ ] Items in cart
- [ ] Valid address saved

### **After Testing:**
- [ ] COD order works
- [ ] Online payment works
- [ ] Polling works correctly
- [ ] Success state shows
- [ ] Failure state shows
- [ ] Timeout state shows
- [ ] Cart clears after order
- [ ] Console logs are clean

---

**Status:** ✅ Ready for Testing  
**Last Updated:** $(date)



