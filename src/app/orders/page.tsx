"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  getDocs,
  updateDoc,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { generateInvoice } from "@/utils/generateInvoice";

type OrderStatus =
  | "placed"
  | "shipped"
  | "completed";

type OrderItem = {
  ID: number | string;
  Quantity: number;
  Size?: string;
  isCustomized?: boolean;
  customizationText?: string;
  customPrice?: number;
  product?: {
    Description?: string;
    Price?: number;
  };
};

type Order = {
  id: string;
  createdAt: any;
  total: number;
  status: OrderStatus;
  items: OrderItem[];
  trackingId?: string;
  customer?: {
    name: string;
    email: string;
    phone: string;
    address: string;
    pinCode: string;
  };
};

export default function OrdersPage() {
  const { user, loading } = useAuth();
  const { addItem } = useCart();
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [fetching, setFetching] = useState(true);

  /* 🔐 Auth guard */
  useEffect(() => {
    if (!loading && !user) {
      router.replace("/sign-in");
    }
  }, [user, loading, router]);

  /* 🔥 Fetch orders */
  useEffect(() => {
    if (!user?.email) return;

    const q = query(
      collection(db!, "Orders"),
      where("userEmail", "==", user.email),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snap) => {
      const rows: Order[] = snap.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as any),
      }));
      
      // Sort: pending orders first, completed last
      rows.sort((a, b) => {
        const aCompleted = a.status === "completed";
        const bCompleted = b.status === "completed";
        if (aCompleted && !bCompleted) return 1;
        if (!aCompleted && bCompleted) return -1;
        return 0; // maintain chronological order within same status
      });
      
      setOrders(rows);
      setFetching(false);
    });

    return () => unsub();
  }, [user]);

  /* 🛒 Buy again */
  const handleBuyAgain = async (items: OrderItem[]) => {
    if (!user?.email) return;

    const cartRef = collection(db!, "Cart");

    for (const item of items) {
      const baseData = {
        ID: item.ID,
        Quantity: item.Quantity,
        Size: item.Size || "S",
        UserMail: user.email,
        ["Added On"]: serverTimestamp(),
      };

      if (item.isCustomized) {
        await addDoc(cartRef, {
          ...baseData,
          isCustomized: true,
          customizationText: item.customizationText,
          customPrice: item.customPrice || 0,
        });
      } else {
        const q = query(
          cartRef,
          where("UserMail", "==", user.email),
          where("ID", "==", item.ID),
          where("Size", "==", item.Size || "S"),
          where("isCustomized", "==", false)
        );

        const snap = await getDocs(q);

        if (!snap.empty) {
          const ref = snap.docs[0].ref;
          const prevQty = snap.docs[0].data().Quantity || 0;

          await updateDoc(ref, {
            Quantity: prevQty + item.Quantity,
            ["Added On"]: serverTimestamp(),
          });
        } else {
          await addDoc(cartRef, { ...baseData, isCustomized: false });
        }
      }

      for (let i = 0; i < item.Quantity; i++) {
        addItem(String(item.ID));
      }
    }

    router.push("/cart");
  };

  const formatDate = (ts: any) =>
    ts?.toDate
      ? ts.toDate().toLocaleDateString("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "";

  if (loading || fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center text-black font-semibold bg-white">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black px-4 sm:px-8 lg:px-12 py-6 sm:py-10">
      {/* Header */}
      <div className="mb-8 space-y-3">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          
          <h1 className="text-2xl sm:text-3xl font-semibold">
            Your Orders
          </h1>
        </div>

        <button
          onClick={() => router.back()}
          className="font-medium hover:underline text-gray-300 w-fit"
        >
          ← Back
        </button>
      </div>

      {orders.length === 0 ? (
        <p className="text-gray-400">You have no orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            /* ===== DISCOUNT LOGIC (ADDED) ===== */
            const normalTotal = order.items.reduce((sum, item) => {
              const base = item.product?.Price ?? 0;
              const custom = item.isCustomized ? item.customPrice ?? 0 : 0;
              return sum + (base + custom) * item.Quantity;
            }, 0);

            const discountAmount = normalTotal - order.total;
            const discountPercent =
              normalTotal > 0
                ? Math.round((discountAmount / normalTotal) * 100)
                : 0;

            return (
              <div
                key={order.id}
                className="border border-gray-200 bg-white rounded-xl p-4 sm:p-6 space-y-4 shadow-sm"
              >
                {/* Meta */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div className="space-y-1">
                    <p className="font-semibold break-all">
                      Order ID:{" "}
                      <span className="font-mono">{order.id}</span>
                    </p>
                    <p className="text-sm text-gray-400">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    <span className="px-4 py-1 rounded-full bg-gray-100 border border-gray-200 text-gray-800 font-medium capitalize w-fit">
                      {order.status}
                    </span>
                    {(order as any).cod && (order as any).paymentStatus === 'partial' && (
                      <span className="px-4 py-1 rounded-full bg-yellow-100 border border-yellow-200 text-yellow-800 font-medium text-sm w-fit">
                        Remaining Balance Due
                      </span>
                    )}
                    {(order as any).cod && (order as any).paymentStatus === 'completed' && (
                      <span className="px-4 py-1 rounded-full bg-green-100 border border-green-200 text-green-800 font-medium text-sm w-fit">
                        Paid in Full
                      </span>
                    )}
                  </div>
                </div>

                {/* Tracking ID */}
                <div className="border border-gray-100 rounded-lg p-3 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Tracking ID:</span>
                    <span className="text-sm font-medium text-black">
                      {order.trackingId || "Not shipped yet"}
                    </span>
                  </div>
                </div>

                {/* Customer Details */}
                {order.customer && (
                  <div className="border border-gray-100 rounded-lg p-4 bg-gray-50">
                    <h3 className="font-semibold mb-2 text-sm text-black">Delivery Details</h3>
                    <div className="space-y-1 text-sm text-gray-700">
                      <p><span className="text-gray-500">Name:</span> {order.customer.name}</p>
                      <p><span className="text-gray-500">Email:</span> {order.customer.email}</p>
                      <p><span className="text-gray-500">Phone:</span> +91 {order.customer.phone}</p>
                      <p><span className="text-gray-500">Address:</span> {order.customer.address}</p>
                      <p><span className="text-gray-500">PIN Code:</span> {order.customer.pinCode}</p>
                    </div>
                  </div>
                )}

                {/* Items */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => {
                    const base = item.product?.Price ?? 0;
                    const custom = item.isCustomized ? item.customPrice ?? 0 : 0;
                    const total = (base + custom) * item.Quantity;

                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-sm gap-4">
                          <span className="flex-1">
                            {item.product?.Description ?? "Product"} ×{" "}
                            {item.Quantity}
                          </span>
                          <span className="whitespace-nowrap">
                            Rs. {total}
                          </span>
                        </div>

                        {item.isCustomized && (
                          <div className="ml-3 p-2 bg-gray-800 border border-gray-700 rounded">
                            <p className="text-xs text-blue-400">
                              Customized: "{item.customizationText}"
                            </p>
                            {custom > 0 && (
                              <p className="text-xs text-blue-300">
                                +Rs. {custom} customization fee
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* ===== TOTAL + DISCOUNT (ADDED) ===== */}
                <div className="space-y-1">
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-sm text-green-400">
                      <span>Discount ({discountPercent}%)</span>
                      <span>- Rs. {discountAmount}</span>
                    </div>
                  )}

                  {(order as any).cod && (
                    <>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Paid Upfront (20%)</span>
                        <span>Rs. {(order as any).codUpfrontAmount || 0}</span>
                      </div>
                      {(order as any).paymentStatus === 'partial' ? (
                        <div className="flex justify-between text-sm text-orange-400 font-medium">
                          <span>Pay on Delivery</span>
                          <span>Rs. {(order as any).codRemainingAmount || 0}</span>
                        </div>
                      ) : (
                        <div className="flex justify-between text-sm text-green-600 font-medium">
                          <span>Paid on Delivery ✓</span>
                          <span>Rs. {(order as any).codRemainingAmount || 0}</span>
                        </div>
                      )}
                    </>
                  )}

                  <div className="flex justify-between items-center font-semibold text-lg">
                    <span>Total</span>
                    <span>Rs. {order.total}</span>
                  </div>
                </div>

                {/* Actions */}
<div className="flex gap-4 pt-4">
  <button
    onClick={() => handleBuyAgain(order.items)}
    className="flex-1 px-4 py-2 border border-gray-600 bg-gray-800 rounded font-medium hover:bg-gray-700 text-white"
  >
    Buy Again
  </button>

  <button
    onClick={() => generateInvoice(order)}
    className="flex-1 px-4 py-2 border border-gray-600 bg-gray-800 rounded font-medium hover:bg-gray-700 text-white"
  >
    Download Invoice
  </button>
</div>


              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
