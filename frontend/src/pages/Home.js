import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, ShoppingBag, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockProducts, mockStores, getProductsOnSale } from '../data/mock';

const Home = () => {
  const featuredProducts = mockProducts.slice(0, 8);
  const saleProducts = getProductsOnSale().slice(0, 4);
  const featuredStores = mockStores.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-50 to-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
              Discover Amazing Products from
              <span className="text-slate-600 block mt-2">Trusted Sellers</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
              MarketHub connects you with verified sellers offering quality products. 
              Shop with confidence from thousands of items across multiple categories.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link to="/products">
                <Button size="lg" className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-3">
                  Start Shopping
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/seller/signup">
                <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-3">
                  Become a Seller
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose MarketHub?</h2>
            <p className="text-lg text-slate-600">Experience the best of online marketplace shopping</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-slate-700" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Verified Sellers</h3>
              <p className="text-slate-600">All our sellers are verified and trusted by our community</p>
            </div>
            
            <div className="text-center">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="h-8 w-8 text-slate-700" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Wide Selection</h3>
              <p className="text-slate-600">Thousands of products across multiple categories and stores</p>
            </div>
            
            <div className="text-center">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-slate-700" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Fast & Secure</h3>
              <p className="text-slate-600">Quick delivery and secure transactions for peace of mind</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sale Products Section */}
      {saleProducts.length > 0 && (
        <section className="py-16 bg-red-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">🔥 Hot Deals</h2>
              <p className="text-lg text-slate-600">Limited time offers you don't want to miss</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {saleProducts.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className="relative">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
                        SALE
                      </Badge>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-slate-700">
                        {product.name}
                      </h3>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xl font-bold text-red-600">${product.sale_price}</span>
                        <span className="text-sm text-slate-500 line-through">${product.price}</span>
                      </div>
                      <div className="flex items-center mb-3">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-slate-600 ml-1">{product.rating}</span>
                      </div>
                      <Link to={`/products/${product.id}`}>
                        <Button className="w-full bg-slate-800 hover:bg-slate-900">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <Link to="/products?sale=true">
                <Button variant="outline" size="lg" className="border-red-300 text-red-700 hover:bg-red-50">
                  View All Sale Items
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Featured Products</h2>
            <p className="text-lg text-slate-600">Discover our hand-picked selection of quality products</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {product.sale_price && (
                      <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
                        SALE
                      </Badge>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-slate-700">
                      {product.name}
                    </h3>
                    <div className="flex items-center space-x-2 mb-2">
                      {product.sale_price ? (
                        <>
                          <span className="text-xl font-bold text-red-600">${product.sale_price}</span>
                          <span className="text-sm text-slate-500 line-through">${product.price}</span>
                        </>
                      ) : (
                        <span className="text-xl font-bold text-slate-900">${product.price}</span>
                      )}
                    </div>
                    <div className="flex items-center mb-3">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-slate-600 ml-1">{product.rating}</span>
                    </div>
                    <Link to={`/products/${product.id}`}>
                      <Button className="w-full bg-slate-800 hover:bg-slate-900">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/products">
              <Button variant="outline" size="lg" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Stores Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Featured Stores</h2>
            <p className="text-lg text-slate-600">Shop from our trusted verified sellers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredStores.map((store) => (
              <Card key={store.id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6 text-center">
                  <img 
                    src={store.logo} 
                    alt={store.name}
                    className="w-16 h-16 object-cover rounded-full mx-auto mb-4"
                  />
                  <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-slate-700">
                    {store.name}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                    {store.description}
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-sm text-slate-500 mb-4">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                      <span>{store.rating}</span>
                    </div>
                    <span>{store.total_products} products</span>
                  </div>
                  <Link to={`/stores/${store.id}`}>
                    <Button className="w-full bg-slate-800 hover:bg-slate-900">
                      Visit Store
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/stores">
              <Button variant="outline" size="lg" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                View All Stores
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers and sellers on MarketHub today
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/customer/signup">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-3">
                Shop Now
              </Button>
            </Link>
            <Link to="/seller/signup">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3">
                Start Selling
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;