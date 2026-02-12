import { Link } from 'react-router-dom';
import { PackageCard } from '../components/UI/PackageCard';
import { usePackageStore } from '../store/packageStore';
import { Star, Shield, Clock, Award, ChevronRight, Palmtree, Waves, Utensils, Car, Compass } from 'lucide-react';

export function Home() {
  const packages = usePackageStore(state => state.packages);
  const featuredPackages = packages.filter(p => p.available).slice(0, 6);

  const categories = [
    { icon: Palmtree, title: 'Hotels', desc: 'Luxury stays', link: '/packages/hotels', color: 'from-blue-500 to-blue-600' },
    { icon: Utensils, title: 'Restaurants', desc: 'Fine dining', link: '/packages/restaurants', color: 'from-orange-500 to-orange-600' },
    { icon: Car, title: 'Transfers', desc: 'Airport pickups', link: '/packages/transfers', color: 'from-purple-500 to-purple-600' },
    { icon: Compass, title: 'Excursions', desc: 'Island tours', link: '/packages/excursions', color: 'from-green-500 to-green-600' },
    { icon: Waves, title: 'Sea Activities', desc: 'Ocean fun', link: '/packages/sea-activities', color: 'from-cyan-500 to-cyan-600' },
  ];

  const stats = [
    { value: '15K+', label: 'Happy Customers' },
    { value: '200+', label: 'Tour Packages' },
    { value: '50+', label: 'Destinations' },
    { value: '24/7', label: 'Customer Support' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1600&q=80"
            alt="Mauritius Beach"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white">
            <span className="inline-block px-4 py-2 bg-cyan-500/20 border border-cyan-400/30 rounded-full text-cyan-300 text-sm mb-6">
              🌴 #1 Tour Operator in Mauritius
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Discover the Magic of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">Mauritius</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              From pristine beaches to lush mountains, experience unforgettable adventures with West Coast Tours. Your dream vacation awaits!
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/packages"
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-600 rounded-lg font-semibold hover:from-cyan-600 hover:to-teal-700 transition flex items-center gap-2"
              >
                Explore Packages <ChevronRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 border border-white/30 rounded-lg font-semibold hover:bg-white/20 transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center text-white">
                  <div className="text-3xl md:text-4xl font-bold text-cyan-400">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Explore Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From luxurious accommodations to thrilling adventures, we offer everything you need for a perfect Mauritius experience.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat, index) => (
              <Link
                key={index}
                to={cat.link}
                className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <cat.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{cat.title}</h3>
                <p className="text-sm text-gray-500">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Featured Packages</h2>
              <p className="text-gray-600">Handpicked experiences for your perfect vacation</p>
            </div>
            <Link
              to="/packages"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-semibold"
            >
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPackages.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-to-br from-cyan-600 to-teal-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose West Coast Tours?</h2>
            <p className="text-cyan-100 max-w-2xl mx-auto">
              We're committed to making your Mauritius experience unforgettable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Star, title: 'Best Price Guarantee', desc: 'We match any competitor price and offer exclusive deals' },
              { icon: Shield, title: 'Secure Booking', desc: 'Your payments and personal data are always protected' },
              { icon: Clock, title: '24/7 Support', desc: 'Our team is available around the clock to assist you' },
              { icon: Award, title: 'Award Winning', desc: 'Recognized as Mauritius\'s top tour operator' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-cyan-100">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
            <p className="text-gray-600">Real experiences from real travelers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', location: 'United Kingdom', text: 'Absolutely amazing experience! The hotel was stunning and the dolphin watching tour was the highlight of our trip. Highly recommend!', rating: 5 },
              { name: 'Michael Chen', location: 'Singapore', text: 'Professional service from start to finish. The airport transfer was seamless and the excursions were well organized. Will book again!', rating: 5 },
              { name: 'Emma Williams', location: 'Australia', text: 'West Coast Tours made our honeymoon perfect. Every detail was taken care of. The sunset catamaran cruise was magical!', rating: 5 },
            ].map((review, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">{review.name}</div>
                    <div className="text-sm text-gray-500">{review.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Adventure?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Book now and get exclusive discounts on your first booking. Limited time offer!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-4 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition"
            >
              Create Free Account
            </Link>
            <Link
              to="/packages"
              className="px-8 py-4 bg-transparent border-2 border-white rounded-lg font-semibold hover:bg-white/10 transition"
            >
              Browse Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
