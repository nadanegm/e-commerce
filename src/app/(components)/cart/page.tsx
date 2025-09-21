"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import ProtectedRoute from "@/app/_components/protectedRoute/page";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

type CartItem = {
  _id: string;
  count: number;
  price?: number;
  product: {
    _id: string;
    title: string;
    price?: number;
    priceAfterDiscount?: number;
    imageCover: string;
  };
};

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  async function fetchCart() {
    const token = Cookies.get("token");
    try {
      const res = await axios.get("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: { token: token || "" },
      });
      const cartData = res.data.data;
      setCartItems(cartData.products || []);
      setTotalPrice(cartData.totalCartPrice || 0);
    } catch (error: any) {
      console.error("❌ Fetch cart failed:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateQuantity(productId: string, newCount: number) {
    if (newCount < 1) return;
    const token = Cookies.get("token");
    try {
      const res = await axios.put(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { count: newCount },
        { headers: { token: token || "" } }
      );
      const cartData = res.data.data;
      setCartItems(cartData.products || []);
      setTotalPrice(cartData.totalCartPrice || 0);
      toast.success("Quantity updated");
    } catch (error: any) {
      console.error("❌ Update quantity failed:", error.response?.data || error.message);
      toast.error("Failed to update quantity");
    }
  }

  async function deleteItem(productId: string) {
    const token = Cookies.get("token");
    try {
      const res = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { headers: { token: token || "" } }
      );
      const cartData = res.data.data;
      setCartItems(cartData.products || []);
      setTotalPrice(cartData.totalCartPrice || 0);
      toast.success("Item removed");
    } catch (error: any) {
      console.error("❌ Delete item failed:", error.response?.data || error.message);
      toast.error("Failed to remove item");
    }
  }

  return (
    <ProtectedRoute>
      <div className="max-w-3xl mx-auto p-6 bg-gray-50 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">🛒 Your Cart</h1>

        {loading ? (
          <p className="text-gray-600">Loading cart...</p>
        ) : cartItems.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            {cartItems.map((item) => {
              const rawPrice =
                item.price ??
                item.product?.priceAfterDiscount ??
                item.product?.price;
              const price =
                typeof rawPrice === "number" && rawPrice > 0 ? rawPrice : 0;

              return (
                <div
                  key={item._id}
                  className="bg-white rounded-lg shadow-sm p-4 mb-4 flex flex-col gap-4 border border-gray-200"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="w-24 h-32 object-cover rounded-md border"
                    />
                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-gray-800">{item.product.title}</h2>
                      <p className="text-sm text-gray-500">${price.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400 text-sm"
                        onClick={() =>
                          updateQuantity(item.product._id, item.count - 1)
                        }
                      >
                        −
                      </button>
                      <span className="text-sm font-medium">{item.count}</span>
                      <button
                        className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400 text-sm"
                        onClick={() =>
                          updateQuantity(item.product._id, item.count + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <p className="text-sm font-semibold text-gray-700">
                        ${(item.count * price).toFixed(2)}
                      </p>
                      <button
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                        onClick={() => deleteItem(item.product._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="mt-6 text-xl font-bold text-right text-gray-800">
              Total: ${totalPrice.toFixed(2)}
            </div>

            <div className="mt-8 text-right">
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
                onClick={() => router.push("/cart/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
