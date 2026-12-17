/**
 * Official Backend API Service for Sri Caterers Chennai
 * Handles:
 * - POST /api/enquiries: Validates customer payload, sanitizes data, saves to Cloud Firestore
 * - GET /api/enquiries: Reads enquiries from Cloud Firestore
 * - GET /api/health: Health check and Firebase connection status
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';

const serverEnv =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};

const firebaseConfig = {
  apiKey: serverEnv.VITE_FIREBASE_API_KEY || "AIzaSyCgXnOMCUgB3ueZ4-2r7wkFiViedT1ggnU",
  authDomain: serverEnv.VITE_FIREBASE_AUTH_DOMAIN || "sricatering-64043.firebaseapp.com",
  projectId: serverEnv.VITE_FIREBASE_PROJECT_ID || "sricatering-64043",
  storageBucket: serverEnv.VITE_FIREBASE_STORAGE_BUCKET || "sricatering-64043.firebasestorage.app",
  messagingSenderId: serverEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || "457075611743",
  appId: serverEnv.VITE_FIREBASE_APP_ID || "1:457075611743:web:faf919e03830b2f352a3ea",
  measurementId: serverEnv.VITE_FIREBASE_MEASUREMENT_ID || "G-78NNKP42D9"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export class HttpError extends Error {
  statusCode: number;
  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

function fromFirestoreValue(val: any): any {
  if (!val || typeof val !== 'object') return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    const values = val.arrayValue?.values;
    return Array.isArray(values) ? values.map(fromFirestoreValue) : [];
  }
  if ('mapValue' in val) {
    const fields = val.mapValue?.fields || {};
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

export function cleanFirestoreData<T extends Record<string, any>>(obj: T): Partial<T> {
  const result: Record<string, any> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value === undefined) continue;
    if (
      value !== null &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      !(value.constructor && value.constructor.name === 'FieldValue')
    ) {
      result[key] = cleanFirestoreData(value);
    } else {
      result[key] = value;
    }
  }
  return result as Partial<T>;
}

export interface BackendEnquiryPayload {
  customerName: string;
  mobileNumber: string;
  email?: string;
  eventType?: string;
  eventDate?: string;
  guestCount?: number;
  eventLocation?: string;
  cateringService?: string;
  mealPreference?: string;
  preferredContactMethod?: string;
  message?: string;
}

export async function handleCreateEnquiry(payload: BackendEnquiryPayload) {
  // 1. Validation
  const name = (payload.customerName || '').trim();
  const phone = (payload.mobileNumber || '').replace(/[^\d+]/g, '').trim();

  if (!name || name.length < 2) {
    throw new Error('Customer name must be at least 2 characters long.');
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10) {
    throw new Error('Please provide a valid 10-digit mobile number.');
  }

  // 2. Generate unique enquiry reference ID
  const timestamp = new Date().toISOString();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const enquiryId = `ENQ-${new Date().getFullYear()}-${randomSuffix}`;

  const rawGuestNum = Number(payload.guestCount);
  const guestNum = !isNaN(rawGuestNum) && rawGuestNum > 0 ? rawGuestNum : 0;

  // 3. Assemble complete Enquiry record
  const record: Record<string, any> = {
    id: enquiryId,
    customerName: name,
    mobileNumber: digitsOnly,
    email: payload.email?.trim() || '',
    eventType: payload.eventType?.trim() || 'General Catering Enquiry',
    eventDate: payload.eventDate?.trim() || '',
    guestCount: guestNum,
    eventLocation: payload.eventLocation?.trim() || '',
    cateringService: payload.cateringService?.trim() || '',
    mealPreference: payload.mealPreference || 'Both',
    preferredContactMethod: payload.preferredContactMethod || 'Phone Call',
    message: payload.message?.trim() || '',
    status: 'New',
    isViewed: false,
    internalNotes: [],
    auditLogs: [
      {
        id: `log-${Date.now()}`,
        timestamp,
        adminUid: 'customer-portal',
        adminName: 'Customer Web Portal',
        action: 'Enquiry Submitted',
        details: `Online enquiry received from ${name} (${digitsOnly})`,
      },
    ],
    createdAt: timestamp,
    updatedAt: timestamp,
    serverCreatedAt: serverTimestamp(),
    serverUpdatedAt: serverTimestamp(),
  };

  const sanitized = cleanFirestoreData(record);

  // 4. Save to Cloud Firestore
  await setDoc(doc(db, 'enquiries', enquiryId), sanitized);

  console.log(`[Backend API] Stored enquiry ${enquiryId} for ${name} in Firebase Firestore`);

  return {
    success: true,
    enquiryId,
    enquiry: {
      ...record,
      serverCreatedAt: timestamp,
      serverUpdatedAt: timestamp,
    },
    message: 'Your catering enquiry has been successfully registered with Sri Caterers!',
  };
}

export async function handleGetEnquiries(authorizationHeader?: string) {
  const tokenMatch = authorizationHeader?.match(/^Bearer\s+(.+)$/i);
  const idToken = tokenMatch?.[1]?.trim();

  if (!idToken) {
    throw new HttpError(401, 'Authentication required to access enquiries.');
  }

  const endpoint = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/enquiries?pageSize=200`;
  const response = await fetch(endpoint, {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (response.status === 401 || response.status === 403) {
    throw new HttpError(response.status, 'Unauthorized to access enquiries.');
  }
  if (!response.ok) {
    throw new HttpError(502, `Firestore REST request failed (${response.status}).`);
  }

  const payload = (await response.json()) as { documents?: Array<{ name: string; fields?: Record<string, any> }> };
  const docs = Array.isArray(payload.documents) ? payload.documents : [];

  const list = docs.map((d) => {
    const docId = d.name.split('/').pop() || '';
    const data = fromFirestoreValue({ mapValue: { fields: d.fields || {} } }) || {};
    return {
      ...data,
      id: data.id || docId,
    };
  });

  list.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

  return {
    success: true,
    count: list.length,
    enquiries: list,
  };
}
