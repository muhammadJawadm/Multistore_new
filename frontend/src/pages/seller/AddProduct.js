import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Package, DollarSign, Image, Tag, FileText } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Checkbox } from '../../components/ui/checkbox';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/use-toast';
import { categories } from '../../data/mock';

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    salePrice: '',
    category: '',
    image: '',
    inStock: true
  });
  const [isLoading, setIsLoading] = useState(false);
  
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Validation
      if (!formData.name.trim()) {
        throw new Error('Product name is required');
      }
      if (!formData.price || isNaN(formData.price) || parseFloat(formData.price) <= 0) {
        throw new Error('Valid price is required');
      }
      if (!formData.category) {
        throw new Error('Category is required');
      }
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication required');
      }
      const storeId = user?.store_id || user?._id || user?.id;
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          sale_price: formData.salePrice ? parseFloat(formData.salePrice) : null,
          category: formData.category,
          image: formData.image || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop&crop=center',
          store_id: storeId,
          in_stock: formData.inStock,
        })
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to create product');
      }
      const data = await res.json();
      toast({
        title: "Success",
        description: "Product created successfully",
        variant: "success"
      });
      navigate('/seller/dashboard');
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Sample image URLs for demo
  const sampleImages = [
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=400&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&crop=center'
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/dashboard">
            <Button variant="ghost" className="mb-4 text-slate-600 hover:text-slate-800">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Add New Product</h1>
          <p className="text-slate-600">
            Add a new product to your store and start selling
          </p>
        </div>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Package className="h-5 w-5 mr-2" />
              Product Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="name">Product Name *</Label>
                    <div className="relative mt-1">
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="pl-10"
                        placeholder="Enter product name"
                      />
                      <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Description *</Label>
                    <div className="relative mt-1">
                      <Textarea
                        id="description"
                        name="description"
                        required
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe your product..."
                        rows={4}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Regular Price ($) *</Label>
                      <div className="relative mt-1">
                        <Input
                          id="price"
                          name="price"
                          type="number"
                          step="0.01"
                          min="0"
                          required
                          value={formData.price}
                          onChange={handleChange}
                          className="pl-10"
                          placeholder="0.00"
                        />
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="salePrice">Sale Price ($)</Label>
                      <div className="relative mt-1">
                        <Input
                          id="salePrice"
                          name="salePrice"
                          type="number"
                          step="0.01"
                          min="0"
                          value={formData.salePrice}
                          onChange={handleChange}
                          className="pl-10"
                          placeholder="0.00 (optional)"
                        />
                        <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Leave empty if not on sale
                      </p>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select onValueChange={(value) => handleSelectChange('category', value)}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="inStock"
                      name="inStock"
                      checked={formData.inStock}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, inStock: checked }))}
                    />
                    <Label htmlFor="inStock">Product is in stock</Label>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="image">Product Image URL</Label>
                    <div className="relative mt-1">
                      <Input
                        id="image"
                        name="image"
                        type="url"
                        value={formData.image}
                        onChange={handleChange}
                        className="pl-10"
                        placeholder="https://example.com/image.jpg"
                      />
                      <Image className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Enter a URL for your product image
                    </p>
                  </div>

                  {/* Sample Images */}
                  <div>
                    <Label>Sample Images (Click to use)</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {sampleImages.map((imageUrl, index) => (
                        <img
                          key={index}
                          src={imageUrl}
                          alt={`Sample ${index + 1}`}
                          className="w-full h-20 object-cover rounded cursor-pointer border-2 border-transparent hover:border-slate-300 transition-colors"
                          onClick={() => setFormData(prev => ({ ...prev, image: imageUrl }))}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Preview */}
                  {formData.image && (
                    <div>
                      <Label>Image Preview</Label>
                      <div className="mt-2">
                        <img
                          src={formData.image}
                          alt="Product preview"
                          className="w-full h-48 object-cover rounded-lg border"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Price Preview */}
                  {formData.price && (
                    <div>
                      <Label>Price Preview</Label>
                      <div className="mt-2 p-4 bg-slate-50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          {formData.salePrice ? (
                            <>
                              <span className="text-xl font-bold text-red-600">
                                ${parseFloat(formData.salePrice).toFixed(2)}
                              </span>
                              <span className="text-sm text-slate-500 line-through">
                                ${parseFloat(formData.price).toFixed(2)}
                              </span>
                              <span className="text-xs bg-red-500 text-white px-2 py-1 rounded">
                                SALE
                              </span>
                            </>
                          ) : (
                            <span className="text-xl font-bold text-slate-900">
                              ${parseFloat(formData.price).toFixed(2)}
                            </span>
                          )}
                        </div>
                        {formData.salePrice && (
                          <p className="text-sm text-green-600 mt-1">
                            Save ${(parseFloat(formData.price) - parseFloat(formData.salePrice)).toFixed(2)}!
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4 pt-6 border-t">
                <Link to="/dashboard">
                  <Button type="button" variant="outline" className="w-full sm:w-auto">
                    Cancel
                  </Button>
                </Link>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full sm:w-auto bg-slate-800 hover:bg-slate-900"
                >
                  {isLoading ? 'Adding Product...' : 'Add Product'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Tips for Better Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Product Name</h4>
                <ul className="space-y-1">
                  <li>• Use clear, descriptive names</li>
                  <li>• Include key features or benefits</li>
                  <li>• Keep it under 60 characters</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Description</h4>
                <ul className="space-y-1">
                  <li>• Highlight unique selling points</li>
                  <li>• Include specifications if relevant</li>
                  <li>• Use bullet points for readability</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Pricing</h4>
                <ul className="space-y-1">
                  <li>• Research competitor prices</li>
                  <li>• Use sale prices strategically</li>
                  <li>• Consider psychological pricing</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Images</h4>
                <ul className="space-y-1">
                  <li>• Use high-quality images</li>
                  <li>• Show multiple angles if possible</li>
                  <li>• Ensure good lighting and clarity</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AddProduct;