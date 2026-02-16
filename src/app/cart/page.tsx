"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../contexts/CartContext";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();

  const total = getTotalPrice();
  const shipping = total > 50000 ? 0 : 500; // Free shipping over KSh 50,000
  const grandTotal = total + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="mb-6 text-2xl font-bold text-slate-900">Shopping Cart</h1>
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
        <div className="mx-auto max-w-6xl px-4 py-4">
          <Link href="/" className="text-lg font-bold text-slate-900 hover:text-orange-600">
            ← Back to Shop
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Shopping Cart</h1>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="flex flex-col gap-4 rounded-lg bg-white p-4 shadow-sm sm:flex-row"
              >
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-md bg-slate-100 sm:h-24 sm:w-24">
                  {item.product.imageUrl ? (
                    <Image
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      fill
                      className="object-contain"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-orange-400 to-amber-500" />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">{item.product.name}</h3>
                    <p className="text-sm text-slate-500">{item.product.brand}</p>
                    <p className="mt-1 text-lg font-bold text-emerald-600">
                      KSh {item.product.price.toLocaleString()}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded border border-slate-300 hover:bg-slate-50"
                      >
                        −
                      </button>
                      <span className="w-12 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded border border-slate-300 hover:bg-slate-50"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-sm text-rose-600 hover:text-rose-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold text-slate-900">
                    KSh {(item.product.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-slate-900">Order Summary</h2>
              
              <div className="space-y-3 border-b border-slate-200 pb-4">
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
                {total > 50000 && (
                  <p className="text-xs text-emerald-600">
                    ✓ Free shipping on orders over KSh 50,000
                  </p>
                )}
              </div>

              <div className="mt-4 flex justify-between border-t border-slate-200 pt-4">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-xl font-bold text-emerald-600">
                  KSh {grandTotal.toLocaleString()}
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-6 block w-full rounded-md bg-orange-500 px-4 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white hover:bg-orange-600 transition"
              >
                Proceed to Checkout
              </Link>

              <button
                onClick={clearCart}
                className="mt-3 w-full text-sm text-slate-500 hover:text-slate-700"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
