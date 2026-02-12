import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { usePackageStore } from '../store/packageStore';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { Star, MapPin, Clock, Check, ShoppingCart, Heart, Share2, ChevronLeft, Calendar, Users, Minus, Plus } from 'lucide-react';

export function PackageDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const pkg = usePackageStore(state => state.getPackageById(id || ''));
  const addToCart = useCartStore(state => state.addItem);
  const user = useAuthStore(state => state.user);
  
  const [quantity, setQuantity] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Package not found</h2>
          <Link to="/packages" className="text-cyan-600 hover:text-cyan-700">
            ← Back to packages
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedDate) {
      alert('Please select a date');
      return;
    }
    addToCart(pkg, selectedDate, quantity);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleBookNow = () => {
    if (!user) {
      navigate('/login?redirect=/cart');
      return;
    }
    handleAddToCart();
    navigate('/cart');
  };

  const categoryColors = {
    hotel: 'bg-blue-100 text-blue-700',
    restaurant: 'bg-orange-100 text-orange-700',
    transfer: 'bg-purple-100 text-purple-700',
    excursion: 'bg-green-100 text-green-700',
    'sea-activity': 'bg-cyan-100 text-cyan-700'
  };

  const categoryLabels = {
    hotel: 'Hotel',
    restaurant: 'Restaurant',
    transfer: 'Transfer',
    excursion: 'Excursion',
    'sea-activity': 'Sea Activity'
  };

  // Get tomorrow's date as minimum date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-24 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse">
          ✓ Added to cart successfully!
        </div>
      )}

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-cyan-600">Home</Link>
            <span className="text-gray-400">/</span>
            <Link to="/packages" className="text-gray-500 hover:text-cyan-600">Packages</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-800 font-medium">{pkg.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-cyan-600 mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={pkg.image}
                alt={pkg.name}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-4 py-2 rounded-full font-semibold ${categoryColors[pkg.category]}`}>
                  {categoryLabels[pkg.category]}
                </span>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <button className="p-2 bg-white rounded-full hover:bg-gray-100 transition">
                  <Heart className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 bg-white rounded-full hover:bg-gray-100 transition">
                  <Share2 className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Title & Info */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{pkg.name}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-gray-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-5 h-5 text-cyan-600" />
                      {pkg.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-5 h-5 text-cyan-600" />
                      {pkg.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                      {pkg.rating} (128 reviews)
                    </span>
                  </div>
                </div>
              </div>

              <hr className="my-6" />

              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">Description</h2>
                <p className="text-gray-600 leading-relaxed">{pkg.description}</p>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-4">What's Included</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pkg.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Customer Reviews</h2>
              <div className="space-y-4">
                {[
                  { name: 'John D.', date: '2 weeks ago', rating: 5, text: 'Amazing experience! Highly recommended for anyone visiting Mauritius.' },
                  { name: 'Sarah M.', date: '1 month ago', rating: 5, text: 'Professional service and unforgettable memories. Will book again!' },
                  { name: 'Michael L.', date: '1 month ago', rating: 4, text: 'Great value for money. The staff were very friendly and helpful.' },
                ].map((review, index) => (
                  <div key={index} className="border-b last:border-0 pb-4 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                          {review.name[0]}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">{review.name}</div>
                          <div className="text-sm text-gray-500">{review.date}</div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-lg sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-3xl font-bold text-gray-800">${pkg.price}</span>
                  <span className="text-gray-500">/{pkg.duration}</span>
                </div>
                <div className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  <Check className="w-4 h-4" />
                  Available
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {/* Date Picker */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Select Date
                  </label>
                  <input
                    type="date"
                    min={minDate}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="w-4 h-4 inline mr-2" />
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Subtotal */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex justify-between text-gray-600 mb-2">
                  <span>${pkg.price} x {quantity}</span>
                  <span>${pkg.price * quantity}</span>
                </div>
                <div className="flex justify-between text-gray-600 mb-2">
                  <span>Service Fee</span>
                  <span>$0</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between text-lg font-bold text-gray-800">
                  <span>Total</span>
                  <span>${pkg.price * quantity}</span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleBookNow}
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-teal-600 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-teal-700 transition"
                >
                  Book Now
                </button>
                <button
                  onClick={handleAddToCart}
                  className="w-full py-3 border-2 border-cyan-500 text-cyan-600 rounded-lg font-semibold hover:bg-cyan-50 transition flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>

              <div className="mt-6 text-center text-sm text-gray-500">
                <p>✓ Free cancellation up to 24 hours</p>
                <p>✓ Instant confirmation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
