import ProfilePictureUploader from '../../components/ProfilePictureUploader';
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Package, DollarSign, Star, TrendingUp, Eye } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '../../components/ui/avatar';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/use-toast';
import { getProductsByStore, getStoreById, mockProducts } from '../../data/mock';

const Dashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [sortBy, setSortBy] = useState('name');
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  React.useEffect(() => {
    async function fetchStoreAndProducts() {
      if (!user) return;
      // Use user.store_id if available, else fallback to user._id
      const storeId = user.store_id || user._id || user.id;
      if (!storeId) return;
      try {
        const res = await fetch(`http://localhost:5000/api/stores/${storeId}`);
        const data = await res.json();
        setStore(data);
        setProducts(data.products || []);
      } catch (err) {
        setStore(null);
        setProducts([]);
      }
    }
    fetchStoreAndProducts();
  }, [user]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...products];
    sorted.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return (b.sale_price || b.price) - (a.sale_price || a.price);
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
    return sorted;
  }, [products, sortBy]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalRevenue = products.reduce((sum, product) => 
      sum + (product.sale_price || product.price) * 10, 0); // Mock sales
    const averageRating = products.length > 0 
      ? (products.reduce((sum, product) => sum + product.rating, 0) / products.length).toFixed(1)
      : '0.0';
    const productsOnSale = products.filter(product => product.sale_price).length;

    return {
      totalProducts,
      totalRevenue,
      averageRating,
      productsOnSale
    };
  }, [products]);

  const handleDeleteProduct = (productId, productName) => {
    // Simulate product deletion
    toast({
      title: "Product Deleted",
      description: `${productName} has been removed from your store.`,
    });
  };

  if (!store) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-4">No Store Found</h1>
          <p className="text-slate-600 mb-6">
            You don't have a store yet. Create one to start adding products!
          </p>
          <Link to="/dashboard/create-store">
            <Button className="bg-slate-800 hover:bg-slate-900">
              <Plus className="h-4 w-4 mr-2" />
              Add Store
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <ProfilePictureUploader />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
                <p className="text-slate-600">
                  Welcome back, {user?.name}! Manage your store "{store.name}"
                </p>
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <Link to={`/dashboard/store/${store._id}`}>
                <Button className="bg-slate-800 hover:bg-slate-900">
                  View Store
                </Button>
              </Link>
              <Link to="/dashboard/add">
                <Button className="bg-slate-800 hover:bg-slate-900 ml-2">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Products</p>
                  <p className="text-3xl font-bold text-slate-900">{stats.totalProducts}</p>
                </div>
                <div className="bg-slate-100 p-3 rounded-full">
                  <Package className="h-6 w-6 text-slate-600" />
                </div>
              </div>
              <p className="text-sm text-slate-500 mt-2">
                {stats.productsOnSale} on sale
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Revenue (Mock)</p>
                  <p className="text-3xl font-bold text-slate-900">${stats.totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <p className="text-sm text-green-600 mt-2">
                <TrendingUp className="h-3 w-3 inline mr-1" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Average Rating</p>
                  <p className="text-3xl font-bold text-slate-900">{stats.averageRating}</p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-full">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
              <p className="text-sm text-slate-500 mt-2">
                Based on {stats.totalProducts} products
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Store Views</p>
                  <p className="text-3xl font-bold text-slate-900">2,845</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <Eye className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <p className="text-sm text-blue-600 mt-2">
                <TrendingUp className="h-3 w-3 inline mr-1" />
                +8% this week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Products Section */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <CardTitle>Your Products ({products.length})</CardTitle>
              <div className="mt-4 md:mt-0 flex items-center space-x-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Sort by Name</SelectItem>
                    <SelectItem value="price">Sort by Price</SelectItem>
                    <SelectItem value="rating">Sort by Rating</SelectItem>
                  </SelectContent>
                </Select>
                <Link to="/dashboard/add">
                  <Button size="sm" className="bg-slate-800 hover:bg-slate-900">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                </Link>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {sortedProducts.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">No products yet</h3>
                <p className="text-slate-600 mb-6">
                  Start by adding your first product to your store.
                </p>
                <Link to="/dashboard/add">
                  <Button className="bg-slate-800 hover:bg-slate-900">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Product
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map(product => (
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
                        <div className="absolute top-2 right-2 flex space-x-1">
                          <Link to={`/dashboard/edit/${product.id}`}>
                            <Button size="sm" variant="secondary" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            size="sm"
                            variant="destructive"
                            className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => handleDeleteProduct(product.id, product.name)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                          {product.description}
                        </p>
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
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-slate-600 ml-1">{product.rating}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {product.category}
                          </Badge>
                        </div>
                        <div className="flex space-x-2">
                          <Link to={`/products/${product.id}`} className="flex-1">
                            <Button variant="outline" size="sm" className="w-full">
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </Button>
                          </Link>
                          <Link to={`/dashboard/edit/${product.id}`} className="flex-1">
                            <Button size="sm" className="w-full bg-slate-800 hover:bg-slate-900">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="h-6 w-6 text-slate-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Add New Product</h3>
              <p className="text-slate-600 mb-4">List a new product in your store</p>
              <Link to="/dashboard/add">
                <Button className="bg-slate-800 hover:bg-slate-900">
                  Get Started
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-6 w-6 text-slate-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">View Your Store</h3>
              <p className="text-slate-600 mb-4">See how customers view your store</p>
              <Link to={`/stores/${store._id}`}>
                <Button variant="outline">
                  Visit Store
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-6 w-6 text-slate-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Analytics</h3>
              <p className="text-slate-600 mb-4">View detailed store analytics</p>
              <Button variant="outline" disabled>
                Coming Soon
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;