// client/api/api.ts
const BASE_URL = 'http://localhost:5000'; // Replace with your server URL if different

// --- Menu API ---
export const fetchMenu = async () => {
  const res = await fetch(`${BASE_URL}/menu`);
  if (!res.ok) throw new Error('Failed to fetch menu');
  return res.json();
};

// --- Tables API ---
export const fetchTables = async () => {
  const res = await fetch(`${BASE_URL}/tables`);
  if (!res.ok) throw new Error('Failed to fetch tables');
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
