"use client";

import Link from "next/link";

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-lg bg-white p-8 shadow-sm text-center">
        <div className="mb-4 text-6xl">✅</div>
        <h1 className="mb-2 text-2xl font-bold text-slate-900">Order Placed Successfully!</h1>
        <p className="mb-6 text-slate-600">
          Thank you for your purchase. Your order has been received and will be processed shortly.
        </p>
        <div className="space-y-3">
          <Link
            href="/"
            className="block w-full rounded-md bg-orange-500 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:bg-orange-600 transition"
          >
            Continue Shopping
          </Link>
          <Link
            href="/cart"
            className="block w-full rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-slate-700 hover:bg-slate-50 transition"
          >
            View Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
