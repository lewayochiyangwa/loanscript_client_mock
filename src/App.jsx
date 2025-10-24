import { useState } from 'react';
import { CreditCard, Phone, DollarSign, Lock, Check } from 'lucide-react';
import NavBar, { useTheme } from './components/NavBar';

export default function App() {
  useTheme();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    try {
      // Format phone number - remove any non-digit characters
      const formattedPhone = phoneNumber.replace(/\D/g, '');
      
      const response = await fetch('http://localhost:8300/v1/api/paynowMobile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientId: 1,
          amount: parseFloat(amount),
          phone: formattedPhone
        }),
      });

      if (!response.ok) {
        throw new Error('Payment failed. Please try again.');
      }

      const result = await response.json();
      
      setIsSuccess(true);
      
      // Reset after showing success
      setTimeout(() => {
        setIsSuccess(false);
        setPhoneNumber('');
        setAmount('');
      }, 3000);
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed: ' + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const formatPhoneNumber = (value) => {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
    if (match) {
      return [match[1], match[2], match[3]].filter(Boolean).join('-');
    }
    return value;
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center p-4 pt-24 transition-colors duration-500">
      <NavBar />

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="bg-white dark:bg-white/10 dark:backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200 dark:border-white/20 overflow-hidden">
          {/* Header */}
          <div className="bg-gray-100 dark:bg-gradient-to-r dark:from-purple-600 dark:to-pink-600 p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-200 dark:bg-white/20 rounded-full mb-4">
              <CreditCard className="w-8 h-8 text-gray-600 dark:text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Secure Payment</h1>
            <p className="text-gray-500 dark:text-purple-100">Fast, safe, and encrypted</p>
          </div>

          {/* Form */}
          <div className="p-8">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Phone Number Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-white/90">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="w-5 h-5 text-gray-400 dark:text-purple-300" />
                    </div>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={handlePhoneChange}
                      placeholder="123-456-7890"
                      required
                      maxLength="12"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-white/10 border border-gray-300 dark:border-white/20 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Amount Input */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-white/90">
                    Amount
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <DollarSign className="w-5 h-5 text-gray-400 dark:text-purple-300" />
                    </div>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      required
                      min="0.01"
                      step="0.01"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-white/10 border border-gray-300 dark:border-white/20 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Quick Amount Buttons */}
                <div className="grid grid-cols-4 gap-2">
                  {[10, 25, 50, 100].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val.toString())}
                      className="py-2 px-3 bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10 border border-gray-300 dark:border-white/20 rounded-lg text-gray-700 dark:text-white text-sm font-medium transition-all hover:scale-105"
                    >
                      ${val}
                    </button>
                  ))}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 bg-purple-600 hover:bg-purple-700 dark:bg-gradient-to-r dark:from-purple-600 dark:to-pink-600 dark:hover:from-purple-700 dark:hover:to-pink-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    'Pay Now'
                  )}
                </button>

                {/* Security Badge */}
                <div className="flex items-center justify-center gap-2 text-gray-500 dark:text-white/60 text-sm">
                  <Lock className="w-4 h-4" />
                  <span>256-bit SSL encrypted payment</span>
                </div>
              </form>
            ) : (
              <div className="py-12 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full mb-6 animate-bounce">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Payment Successful!</h2>
                <p className="text-gray-600 dark:text-purple-200">Your transaction has been completed</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-8 pb-8">
            <div className="bg-gray-100 dark:bg-white/5 rounded-xl p-4 border border-gray-200 dark:border-white/10">
              <p className="text-xs text-gray-500 dark:text-white/60 text-center">
                By proceeding, you agree to our Terms of Service and Privacy Policy. Your payment information is securely processed.
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-6 flex items-center justify-center gap-6 text-gray-500 dark:text-white/40 text-xs">
          <span>🔒 Secure</span>
          <span>⚡ Instant</span>
          <span>✓ Verified</span>
        </div>
      </div>
    </div>
  );
}