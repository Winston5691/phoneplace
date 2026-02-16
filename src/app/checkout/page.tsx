"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../contexts/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart, getTotalPrice, clearCart } = useCart();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<"mpesa" | "paypal" | null>(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const total = getTotalPrice();
  const shipping = total > 50000 ? 0 : 500;
  const grandTotal = total + shipping;

  const handlePayment = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    if (paymentMethod === "mpesa" && !phoneNumber) {
      alert("Please enter your M-Pesa phone number");
      return;
    }

    if (paymentMethod === "paypal" && !email) {
      alert("Please enter your PayPal email");
      return;
    }

    if (!name || !address) {
      alert("Please fill in all required fields");
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      alert(
        paymentMethod === "mpesa"
          ? `M-Pesa payment request sent to ${phoneNumber}. Please complete the payment on your phone.`
          : `Redirecting to PayPal for payment with ${email}...`
      );
      
      // In a real app, you would integrate with M-Pesa API or PayPal SDK here
      // For demo purposes, we'll just clear the cart and redirect
      setTimeout(() => {
        clearCart();
        router.push("/order-success");
      }, 2000);
    }, 1500);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="rounded-lg bg-white p-12 text-center shadow-sm">
            <p className="mb-4 text-lg text-slate-600">Your cart is empty</p>
            <Link
              href="/"
              className="inline-block rounded-md bg-orange-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-orange-600"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="w-full bg-white shadow-sm border-b">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <Link href="/cart" className="text-sm text-orange-600 hover:text-orange-700">
            ← Back to Cart
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-8">

        <h1 className="mb-6 text-2xl font-bold text-slate-900">Checkout</h1>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-slate-900">Customer Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Delivery Address <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
                    rows={3}
                    placeholder="Enter your delivery address"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-slate-900">Payment Method</h2>
              
              <div className="space-y-3">
                {/* M-Pesa Express */}
                <label className="flex cursor-pointer items-start gap-4 rounded-lg border-2 p-4 transition hover:bg-slate-50">
                  <input
                    type="radio"
                    name="payment"
                    value="mpesa"
                    checked={paymentMethod === "mpesa"}
                    onChange={() => setPaymentMethod("mpesa")}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900">M-Pesa Express</span>
                      <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                        Popular
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">
                      Pay instantly with M-Pesa. Enter your phone number below.
                    </p>
                    {paymentMethod === "mpesa" && (
                      <div className="mt-3">
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                          placeholder="0712345678"
                          pattern="[0-9]{10}"
                        />
                        <p className="mt-1 text-xs text-slate-500">
                          Enter your M-Pesa registered phone number
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="text-2xl">📱</div>
                </label>

                {/* PayPal */}
                <label className="flex cursor-pointer items-start gap-4 rounded-lg border-2 p-4 transition hover:bg-slate-50">
                  <input
                    type="radio"
                    name="payment"
                    value="paypal"
                    checked={paymentMethod === "paypal"}
                    onChange={() => setPaymentMethod("paypal")}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900">PayPal</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">
                      Pay securely with PayPal. Enter your PayPal email below.
                    </p>
                    {paymentMethod === "paypal" && (
                      <div className="mt-3">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                          placeholder="your.email@example.com"
                        />
                        <p className="mt-1 text-xs text-slate-500">
                          You will be redirected to PayPal to complete payment
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="text-2xl">💳</div>
                </label>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-slate-900">Order Summary</h2>
              
              <div className="space-y-2 border-b border-slate-200 pb-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-slate-600">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-semibold">
                      KSh {(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-b border-slate-200 pb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-semibold">KSh {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? (
                      <span className="text-emerald-600">FREE</span>
                    ) : (
                      `KSh ${shipping.toLocaleString()}`
                    )}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex justify-between">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-xl font-bold text-emerald-600">
                  KSh {grandTotal.toLocaleString()}
                </span>
              </div>

              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="mt-6 w-full rounded-md bg-orange-500 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50 transition"
              >
                {isProcessing ? "Processing..." : "Complete Payment"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
