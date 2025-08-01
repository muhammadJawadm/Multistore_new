import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, DollarSign, Image, Tag, Save } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Checkbox } from '../../components/ui/checkbox';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../hooks/use-toast';
import { getProductById, categories } from '../../data/mock';

const EditProduct = () => {
  const { id } = useParams();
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
  const [product, setProduct] = useState(null);
  
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    // Load product data
    const productData = getProductById(parseInt(id));
    if (productData && productData.store_id === user?.store_id) {
      setProduct(productData);
      setFormData({
        name: productData.name,
        description: productData.description,
        price: productData.price.toString(),
        salePrice: productData.sale_price ? productData.sale_price.toString() : '',
        category: productData.category,
        image: productData.image,
        inStock: productData.in_stock
      });
    }
  }, [id, user]);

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
    
    // Validation
    if (!formData.name.trim()) {
      toast({
        title: "Product name required",
        description: "Please enter a product name.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      toast({
        title: "Invalid price",
        description: "Please enter a valid price.",
        variant: "destructive",
      });
      return;
    }

    if (formData.salePrice && parseFloat(formData.salePrice) >= parseFloat(formData.price)) {
      toast({
        title: "Invalid sale price",
        description: "Sale price must be less than regular price.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.category) {
      toast({
        title: "Category required",
        description: "Please select a category.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulate product update
      const updatedProduct = {
        ...product,
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        sale_price: formData.salePrice ? parseFloat(formData.salePrice) : null,
        category: formData.category,
        image: formData.image,
        in_stock: formData.inStock
      };

      toast({
        title: "Product Updated!",
        description: `${formData.name} has been updated successfully.`,
      });
      
      navigate('/dashboard');
    } catch (error) {
      toast({
        title: "Failed to update product",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Check if product exists and belongs to current user
  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Product Not Found</h1>
          <p className="text-slate-600 mb-6">
            The product you're looking for doesn't exist or you don't have permission to edit it.
          </p>
          <Link to="/dashboard">
            <Button className="bg-slate-800 hover:bg-slate-900">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (product.store_id !== user?.store_id) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Access Denied</h1>
          <p className="text-slate-600 mb-6">
            You don't have permission to edit this product.
          </p>
          <Link to="/dashboard">
            <Button className="bg-slate-800 hover:bg-slate-900">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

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
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Edit Product</h1>
          <p className="text-slate-600">
            Update your product information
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
                    <Select value={formData.category} onValueChange={(value) => handleSelectChange('category', value)}>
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
                <Link to={`/products/${product.id}`}>
                  <Button type="button" variant="secondary" className="w-full sm:w-auto">
                    Preview Product
                  </Button>
                </Link>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full sm:w-auto bg-slate-800 hover:bg-slate-900"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isLoading ? 'Saving Changes...' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Product History */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Product History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-slate-600">
              <p><strong>Created:</strong> {new Date(product.id).toLocaleDateString()}</p>
              <p><strong>Last Updated:</strong> {new Date().toLocaleDateString()}</p>
              <p><strong>Product ID:</strong> {product.id}</p>
              <p><strong>Current Rating:</strong> {product.rating} stars</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EditProduct;