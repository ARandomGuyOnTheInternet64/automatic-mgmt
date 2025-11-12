// client/api/api.ts
const BASE_URL = 'http://192.168.1.7:5001'; // Replace with your server URL if different

// --- Menu API ---
export const fetchMenu = async () => {
  try {
    const res = await fetch(`${BASE_URL}/menu`);
    if (!res.ok) throw new Error(`HTTP ${res.status} - ${res.statusText}`);
    return await res.json();
  } catch (err) {
    console.error('fetchMenu error:', err);
    throw err;
  }
};

// --- Tables API ---
export const fetchTables = async () => {
  const res = await fetch(`${BASE_URL}/tables`);
  if (!res.ok) throw new Error('Failed to fetch tables');
  return res.json();
};

export const updateTableStatus = async (tableId: string, status: 'available' | 'occupied') => {
  const res = await fetch(`${BASE_URL}/tables/${tableId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Failed to update table status');
  }

  return res.json();
};


// --- Billing API ---

export interface BillingData {
  tableId: string;
  items: { menuItemId: string; quantity: number }[];
}

export const createBill = async (data: BillingData) => {
  const res = await fetch(`${BASE_URL}/billing`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create bill');
  return res.json();
};

export const fetchBills = async () => {
  const res = await fetch(`${BASE_URL}/billing`);
  if (!res.ok) throw new Error('Failed to fetch bills');
  return res.json();
};

// ➕ Add an item to a bill
export const addBillItem = async (billId: string, item: { menuItemId: string; quantity: number }) => {
  const res = await fetch(`${BASE_URL}/billing/${billId}/items`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error('Failed to add bill item');
  return res.json();
};

// ✅ Checkout a bill and mark the table available again
export const checkoutBill = async (billId: string) => {
  const res = await fetch(`${BASE_URL}/billing/${billId}/checkout`, {
    method: 'PUT',
  });
  if (!res.ok) throw new Error('Failed to checkout bill');
  return res.json();
};

// --- OTP Authentication API ---
export const sendOTP = async (email: string) => {
  const res = await fetch(`${BASE_URL}/auth/send-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error('Failed to send OTP');
  return res.json();
};

export const verifyOTP = async (email: string, otp: string) => {
  const res = await fetch(`${BASE_URL}/auth/verify-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp }),
  });
  if (!res.ok) throw new Error('Failed to verify OTP');
  return res.json();
};
