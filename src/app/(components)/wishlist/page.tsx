"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import ProtectedRoute from "@/app/_components/protectedRoute/page";
import toast from "react-hot-toast";

type WishlistItem = {
  id: string;
  title: string;
  imageCover: string;
  price?: number;
  priceAfterDiscount?: number;
};

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  async function fetchWishlist() {
    const token = Cookies.get("token");
    try {
      const res = await axios.get("https://ecommerce.routemisr.com/api/v1/wishlist", {
        headers: { token: token || "" },
      });
      setWishlist(res.data.data || []);
    } catch (err: unknown) {
      console.error("❌ Fetch wishlist failed:", axios.isAxiosError(err) ? err.response?.data || err.message : err);
      toast.error("Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  }

  async function removeFromWishlist(productId: string) {
    const token = Cookies.get("token");
    try {
      await axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
        headers: { token: token || "" },
      });
      setWishlist((prev) => prev.filter((item) => item.id !== productId));
      toast.success("Removed from wishlist");
    } catch (err: unknown) {
      console.error("❌ Remove failed:", axios.isAxiosError(err) ? err.response?.data || err.message : err);
      toast.error("Failed to remove item");
    }
  }

  async function addToCart(productId: string) {
    const token = Cookies.get("token");
    try {
      await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId },
        { headers: { token: token || "" } }
      );
      toast.success("✅ Added to cart!");
      await removeFromWishlist(productId);
    } catch (err: unknown) {
      console.error("❌ Add to cart failed:", axios.isAxiosError(err) ? err.response?.data || err.message : err);
      toast.error("Failed to add to cart");
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen px-6 py-10 bg-white text-gray-800">
        <h1 className="text-3xl font-bold mb-8 text-center">💖 Your Wishlist</h1>

        {loading ? (
          <p className="text-center mt-10 text-lg text-gray-600">Loading wishlist...</p>
        ) : wishlist.length === 0 ? (
          <p className="text-center mt-10 text-lg text-gray-600">Your wishlist is empty.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((item) => {
              const price = item.priceAfterDiscount ?? item.price ?? 0;

              return (
                <div
                  key={item.id}
                  className="bg-gray-100 p-5 rounded-xl shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div className="w-full h-64 flex items-center justify-center bg-white rounded-lg overflow-hidden border">
                    <img
                      src={item.imageCover}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <p className="text-center mt-4 text-base font-medium text-gray-700 line-clamp-2">
                    {item.title}
                  </p>
                  <p className="text-center text-sm font-semibold text-green-600 mt-1">
                    ${price.toFixed(2)}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                      onClick={() => addToCart(item.id)}
                    >
                      Add to Cart
                    </button>
                    <button
                      className="bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2 px-4 rounded transition"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
