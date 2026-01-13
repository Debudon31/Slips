"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import { useAdmin } from "@/hooks/useAdmin";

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
    Product?: string;
    Price?: number;
    ImageUrl1?: string;
  };
};

type Order = {
  id: string;
  createdAt: any;
  userEmail: string;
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

const ORDER_STATUSES: OrderStatus[] = [
  "placed",
  "shipped",
  "completed",
];

const STATUS_COLORS: Record<OrderStatus, string> = {
  placed: "bg-gray-100 text-gray-800",
  shipped: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

export default function OrderManagementPage() {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: adminLoading } = useAdmin(user);
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  const [editingTrackingId, setEditingTrackingId] = useState<string | null>(null);
  const [trackingIdValues, setTrackingIdValues] = useState<Record<string, string>>({});

  // Auth and admin guards
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/sign-in");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!authLoading && !adminLoading && user && !isAdmin) {
      router.replace("/");
    }
  }, [user, authLoading, adminLoading, isAdmin, router]);

  // Fetch all orders from Firestore
  useEffect(() => {
    if (!isAdmin || !db) return;

    const q = query(collection(db!, "Orders"), orderBy("createdAt", "desc"));

    const unsub = onSnapshot(
      q,
      (snap) => {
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
        setError(null);
      },
      (err) => {
        setError("Failed to fetch orders: " + err.message);
        setFetching(false);
      }
    );

    return () => unsub();
  }, [isAdmin]);

  const handleStatusUpdate = async (orderId: string, newStatus: OrderStatus) => {
    setUpdatingOrderId(orderId);
    try {
      const orderRef = doc(db!, "Orders", orderId);
      await updateDoc(orderRef, { status: newStatus });
      setError(null);
    } catch (err: any) {
      setError("Failed to update order status: " + err.message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleTrackingIdUpdate = async (orderId: string, trackingId: string) => {
    setUpdatingOrderId(orderId);
    try {
      const orderRef = doc(db!, "Orders", orderId);
      await updateDoc(orderRef, { trackingId });
      setEditingTrackingId(null);
      setError(null);
    } catch (err: any) {
      setError("Failed to update tracking ID: " + err.message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const formatDate = (ts: any) => {
    if (!ts?.toDate) return "";
    return ts.toDate().toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  if (authLoading || adminLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold">
        Loading...
      </div>
    );
  }

  if (!user || !isAdmin) {
    return null; // Will be redirected
  }

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-10 bg-black text-white">
      <main className="mx-auto w-full max-w-7xl">
        <header className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white">Order Management</h1>
              <p className="text-sm text-gray-400 mt-1">
                Manage all customer orders and update their status.
              </p>
            </div>
            <button
              onClick={() => router.back()}
              className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              ← Back
            </button>
          </div>

          {error && (
            <div className="p-4 mb-4 bg-red-900 border border-red-700 rounded-lg">
              <p className="text-red-200 text-sm font-medium">{error}</p>
            </div>
          )}
        </header>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg font-medium text-gray-400">No orders found.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-sm text-white"
              >
                {/* Order Header */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 flex-wrap">
                      <p className="font-bold text-lg text-white">
                        Order #{order.id.slice(-8).toUpperCase()}
                      </p>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                          STATUS_COLORS[order.status]
                        }`}
                      >
                        {order.status}
                      </span>
                      {(order as any).cod && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-900 text-orange-200 border border-orange-700">
                          COD
                        </span>
                      )}
                      {(order as any).cod && (order as any).paymentStatus === 'partial' && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-900 text-yellow-200 border border-yellow-700">
                          Remaining Balance
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-400">
                      Customer: {order.userEmail}
                    </p>
                    <p className="text-sm text-gray-400">
                      Ordered: {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-col items-start lg:items-end gap-2">
                    <div className="text-right">
                      {(order as any).cod && (
                        <>
                          <p className="text-xs text-gray-400">Upfront (20%): {formatCurrency((order as any).codUpfrontAmount || 0)}</p>
                          <p className="text-xs text-orange-400">On Delivery: {formatCurrency((order as any).codRemainingAmount || 0)}</p>
                        </>
                      )}
                      <p className="text-xl font-bold text-white">
                        {formatCurrency(order.total)}
                      </p>
                    </div>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusUpdate(order.id, e.target.value as OrderStatus)
                      }
                      disabled={updatingOrderId === order.id}
                      className="px-3 py-1 border border-gray-600 rounded-md text-sm font-medium bg-gray-800 text-white hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </select>
                    
                    {(order as any).cod && (
                      <div className="flex items-center gap-2">
                        <label className="text-xs text-gray-400">Payment:</label>
                        <select
                          value={(order as any).paymentStatus || 'partial'}
                          onChange={async (e) => {
                            setUpdatingOrderId(order.id);
                            try {
                              const orderRef = doc(db!, "Orders", order.id);
                              await updateDoc(orderRef, { paymentStatus: e.target.value });
                            } catch (err) {
                              console.error('Failed to update payment status');
                            } finally {
                              setUpdatingOrderId(null);
                            }
                          }}
                          disabled={updatingOrderId === order.id}
                          className="px-2 py-1 border border-gray-600 rounded text-xs bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50"
                        >
                          <option value="partial">Partial (20% Paid)</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>
                    )}
                    
                    {/* Tracking ID */}
                    <div className="flex flex-col items-end gap-1 w-full">
                      <label className="text-xs text-gray-400 font-medium">Tracking ID:</label>
                      {editingTrackingId === order.id ? (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={trackingIdValues[order.id] ?? order.trackingId ?? ""}
                            onChange={(e) => setTrackingIdValues(prev => ({ ...prev, [order.id]: e.target.value }))}
                            className="px-2 py-1 border border-gray-600 rounded text-sm bg-gray-800 text-white pl-2"
                            placeholder="Enter tracking ID"
                          />
                          <button
                            onClick={() => handleTrackingIdUpdate(order.id, trackingIdValues[order.id] ?? "")}
                            disabled={updatingOrderId === order.id}
                            className="px-2 py-1 bg-white text-black rounded text-xs hover:bg-gray-200 disabled:opacity-50"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingTrackingId(null)}
                            className="px-2 py-1 bg-gray-700 text-white rounded text-xs hover:bg-gray-600"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-white">{order.trackingId || "Not set"}</span>
                          <button
                            onClick={() => {
                              setEditingTrackingId(order.id);
                              setTrackingIdValues(prev => ({ ...prev, [order.id]: order.trackingId ?? "" }));
                            }}
                            className="text-xs text-blue-400 hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Customer Details */}
                {order.customer && (
                  <div className="border-t border-gray-700 pt-4 mb-4">
                    <h4 className="font-semibold mb-3 text-white">Customer Details:</h4>
                    <div className="bg-gray-800 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-400 font-medium">Name:</span>
                        <p className="text-white">{order.customer.name}</p>
                      </div>
                      <div>
                        <span className="text-gray-400 font-medium">Email:</span>
                        <p className="text-white">{order.customer.email}</p>
                      </div>
                      <div>
                        <span className="text-gray-400 font-medium">Phone:</span>
                        <p className="text-white">+91 {order.customer.phone}</p>
                      </div>
                      <div>
                        <span className="text-gray-400 font-medium">PIN Code:</span>
                        <p className="text-white">{order.customer.pinCode}</p>
                      </div>
                      <div className="md:col-span-2">
                        <span className="text-gray-400 font-medium">Address:</span>
                        <p className="text-white">{order.customer.address}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Order Items */}
                <div className="border-t border-gray-700 pt-4">
                  <h4 className="font-semibold mb-3 text-white">Items Ordered:</h4>
                  <div className="grid gap-3 md:gap-2">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col md:flex-row md:justify-between md:items-center p-3 bg-gray-800 rounded-lg gap-2"
                      >
                        <div className="flex items-center gap-3">
                          {item.product?.ImageUrl1 && (
                            <img
                              src={item.product.ImageUrl1}
                              alt={item.product?.Description || "Product"}
                              className="w-12 h-12 object-cover rounded"
                            />
                          )}
                          <div>
                            <p className="font-medium text-white">
                              {item.product?.Description || "Product"}
                            </p>
                            <p className="text-sm text-gray-400">
                              Size: {item.Size || "N/A"} | Quantity: {item.Quantity}
                            </p>
                            {item.isCustomized && (
                              <div className="mt-2 p-2 bg-gray-900 rounded border border-gray-700">
                                <p className="text-sm font-medium text-blue-400">
                                  Customized: "{item.customizationText}"
                                </p>
                                {item.customPrice && (
                                  <p className="text-xs text-blue-300">
                                    +{formatCurrency(item.customPrice)} customization fee
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="font-semibold text-white">
                          {(() => {
                            const basePrice = (item.product?.Price || 0);
                            const customPrice = item.isCustomized && item.customPrice ? item.customPrice : 0;
                            const totalPrice = basePrice + customPrice;
                            const itemTotal = totalPrice * item.Quantity;
                            return formatCurrency(itemTotal);
                          })()} 
                          {item.isCustomized && item.customPrice && (
                            <span className="text-sm font-normal text-gray-400">
                              (Base: {formatCurrency((item.product?.Price || 0) * item.Quantity)} + Custom: {formatCurrency((item.customPrice || 0) * item.Quantity)})
                            </span>
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {updatingOrderId === order.id && (
                  <div className="mt-4 p-2 bg-gray-800 border border-gray-600 rounded text-sm text-blue-400">
                    Updating order status...
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}