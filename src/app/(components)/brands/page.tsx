"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import ProtectedRoute from "@/app/_components/protectedRoute/page";
import toast from "react-hot-toast";
import Link from "next/link";

export default function BrandsPage() {
  const [brands, setBrands] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [brandRes, productRes] = await Promise.all([
          axios.get("https://ecommerce.routemisr.com/api/v1/brands"),
          axios.get("https://ecommerce.routemisr.com/api/v1/products"),
        ]);
        setBrands(brandRes.data.data || []);
        setProducts(productRes.data.data || []);
      } catch (error: any) {
        console.error("❌ Fetch error:", error.response?.data || error.message);
        toast.error("Failed to load brands");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  async function addToCart(productId: string) {
    const token = Cookies.get("token");
    try {
      await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId },
        { headers: { token: token || "" } }
      );
      toast.success("✅ Added to cart!");
    } catch (error: any) {
      toast.error("❌ Failed to add to cart");
      console.error("❌ Add to cart failed:", error.response?.data || error.message);
    }
  }

  async function addToWishlist(productId: string) {
    const token = Cookies.get("token");
    try {
      await axios.post(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        { productId },
        { headers: { token: token || "" } }
      );
      toast.success("❤️ Added to wishlist!");
    } catch (error: any) {
      toast.error("❌ Failed to add to wishlist");
      console.error("❌ Wishlist error:", error.response?.data || error.message);
    }
  }

  const productsByBrand = brands
    .map((brand: any) => {
      const filtered = products.filter((prod: any) => prod.brand?._id === brand._id);
      return filtered.length > 0 ? { ...brand, products: filtered } : null;
    })
    .filter(Boolean);

  return (
    <ProtectedRoute>
      <div className="min-h-screen px-6 py-10 bg-white text-gray-800">
        <h1 className="text-4xl font-bold mb-10 text-center text-blue-700">🛍️ Shop by Brand</h1>

        {loading ? (
          <p className="text-center mt-10 text-lg text-gray-500">Loading brands...</p>
        ) : (
          productsByBrand.map((brand: any) => (
            <div key={brand._id} className="mb-16">
              <h2 className="text-2xl font-semibold mb-6 border-b border-gray-300 pb-2">{brand.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {brand.products.map((prod: any) => {
                  const price = prod.priceAfterDiscount ?? prod.price ?? 0;

                  return (
                    <div
                      key={prod.id}
                      className="bg-gray-100 p-5 rounded-xl shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                    >
                      <Link href={`/products/${prod.id}`}>
                        <div className="w-full h-64 flex items-center justify-center bg-white rounded-lg overflow-hidden border cursor-pointer">
                          <img
                            src={prod.imageCover}
                            alt={prod.title}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      </Link>
                      <p className="text-center mt-4 text-base font-medium text-gray-700 line-clamp-2">
                        {prod.title}
                      </p>
                      <p className="text-center text-sm font-semibold text-green-600 mt-1">
                        ${price.toFixed(2)}
                      </p>
                      <div className="mt-4 flex flex-col gap-2">
                        <button
                          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                          onClick={() => addToCart(prod.id)}
                        >
                          Add to Cart
                        </button>
                        <button
                          className="bg-pink-500 hover:bg-pink-600 text-white text-sm font-semibold py-2 px-4 rounded transition"
                          onClick={() => addToWishlist(prod.id)}
                        >
                          Add to Wishlist
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </ProtectedRoute>
  );
}

