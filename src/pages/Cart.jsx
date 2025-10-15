import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  CreditCard, 
  Lock,
  CheckCircle,
  X
} from 'lucide-react';
import { useStore } from '../store/useStore';

const Cart = () => {
  const { cart, removeFromCart, clearCart, addNotification } = useStore();
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const totalPrice = cart.reduce((sum, course) => sum + (course.meta?.priceTRY || 0), 0);
  const freeCourses = cart.filter(course => course.meta?.priceTRY === 0);
  const paidCourses = cart.filter(course => course.meta?.priceTRY > 0);

  const handleRemoveFromCart = (courseId) => {
    removeFromCart(courseId);
    addNotification({
      type: 'info',
      title: 'Kurs Kaldırıldı',
      message: 'Kurs sepetinizden kaldırıldı.'
    });
  };

  const handleCheckout = () => {
    setShowCheckoutModal(true);
  };

  const handleProcessPayment = () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowCheckoutModal(false);
      clearCart();
      addNotification({
        type: 'success',
        title: 'Ödeme Başarılı!',
        message: 'Kurslarınız hesabınıza eklendi. Öğrenmeye başlayabilirsiniz!'
      });
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Sepetiniz Boş
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
              Henüz sepetinize kurs eklemediniz. Hemen başlamak için kurslarımızı keşfedin!
            </p>
            <Link to="/catalog" className="btn-primary">
              Kursları Keşfet
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Sepetim
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {cart.length} kurs sepetinizde
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {/* Free Courses */}
            {freeCourses.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Ücretsiz Kurslar
                </h2>
                <div className="space-y-4">
                  {freeCourses.map((course) => (
                    <div key={course.id} className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <img
                        src={course.heroImage}
                        alt={course.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                          {course.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                          {course.meta?.hours} saat
                        </p>
                        <span className="inline-block bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 px-2 py-1 rounded-full text-xs font-medium">
                          Ücretsiz
                        </span>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(course.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Paid Courses */}
            {paidCourses.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Ücretli Kurslar
                </h2>
                <div className="space-y-4">
                  {paidCourses.map((course) => (
                    <div key={course.id} className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <img
                        src={course.heroImage}
                        alt={course.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                          {course.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                          {course.meta?.hours} saat
                        </p>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-semibold text-primary-600">
                            ₺{course.meta?.priceTRY.toLocaleString()}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            Tek seferlik ödeme
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(course.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">
                Sipariş Özeti
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Ücretsiz kurslar ({freeCourses.length})
                  </span>
                  <span className="text-green-600 font-medium">₺0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Ücretli kurslar ({paidCourses.length})
                  </span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    ₺{paidCourses.reduce((sum, course) => sum + (course.meta?.priceTRY || 0), 0).toLocaleString()}
                  </span>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-gray-900 dark:text-gray-100">Toplam</span>
                    <span className="text-primary-600">
                      ₺{totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleCheckout}
                  className="w-full btn-primary flex items-center justify-center"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Ödemeye Geç
                </button>
                
                <button
                  onClick={clearCart}
                  className="w-full btn-outline"
                >
                  Sepeti Temizle
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <Lock className="w-4 h-4" />
                  <span>Güvenli ödeme</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Ömür boyu erişim</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>30 gün para iade garantisi</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Mobil ve masaüstü erişim</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Checkout Modal */}
        {showCheckoutModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  Ödeme
                </h3>
                <button
                  onClick={() => setShowCheckoutModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600 dark:text-gray-400">Toplam Tutar</span>
                    <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      ₺{totalPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {cart.length} kurs • Tek seferlik ödeme
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                    <input
                      type="radio"
                      id="credit-card"
                      name="payment"
                      defaultChecked
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <label htmlFor="credit-card" className="flex-1 text-sm text-gray-900 dark:text-gray-100">
                      Kredi/Banka Kartı
                    </label>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                    <input
                      type="radio"
                      id="paypal"
                      name="payment"
                      className="text-primary-600 focus:ring-primary-500"
                    />
                    <label htmlFor="paypal" className="flex-1 text-sm text-gray-900 dark:text-gray-100">
                      PayPal
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowCheckoutModal(false)}
                  className="flex-1 btn-secondary"
                  disabled={isProcessing}
                >
                  İptal
                </button>
                <button
                  onClick={handleProcessPayment}
                  disabled={isProcessing}
                  className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? 'İşleniyor...' : 'Ödemeyi Tamamla'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
