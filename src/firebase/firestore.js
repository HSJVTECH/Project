/**
 * Acticos — Firestore Database Services
 * CRUD operations for contacts, products, and enquiries.
 */

import {
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  serverTimestamp,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

// ─────────────────────────────────────────────
//  COLLECTION NAMES
// ─────────────────────────────────────────────
export const COLLECTIONS = {
  CONTACTS: 'contacts',
  PRODUCTS: 'products',
  ENQUIRIES: 'enquiries',
  NEWSLETTER: 'newsletter',
  USERS: 'users',
  SETTINGS: 'settings',
};

// ─────────────────────────────────────────────
//  CONTACTS
// ─────────────────────────────────────────────
/**
 * Submit a contact form entry.
 * @param {object} data - Contact form data
 * @returns {Promise<{ id: string, error: string|null }>}
 */
export async function submitContactForm(data) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.CONTACTS), {
      ...data,
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, error: null };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return { id: null, error: error.message };
  }
}

/**
 * Get all contact form submissions.
 * @param {number} [limitCount=50]
 * @returns {Promise<{ contacts: object[], error: string|null }>}
 */
export async function getContacts(limitCount = 50) {
  try {
    const q = query(
      collection(db, COLLECTIONS.CONTACTS),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    const contacts = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return { contacts, error: null };
  } catch (error) {
    return { contacts: [], error: error.message };
  }
}

/**
 * Update contact status.
 * @param {string} contactId
 * @param {string} status - 'new' | 'read' | 'replied' | 'archived'
 * @returns {Promise<{ error: string|null }>}
 */
export async function updateContactStatus(contactId, status) {
  try {
    await updateDoc(doc(db, COLLECTIONS.CONTACTS, contactId), {
      status,
      updatedAt: serverTimestamp(),
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

/**
 * Delete a contact.
 * @param {string} contactId
 * @returns {Promise<{ error: string|null }>}
 */
export async function deleteContact(contactId) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.CONTACTS, contactId));
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

// ─────────────────────────────────────────────
//  NEWSLETTER
// ─────────────────────────────────────────────
/**
 * Subscribe to newsletter.
 * @param {string} email
 * @returns {Promise<{ error: string|null }>}
 */
export async function subscribeNewsletter(email) {
  try {
    await setDoc(doc(db, COLLECTIONS.NEWSLETTER, email), {
      email,
      subscribedAt: serverTimestamp(),
      active: true,
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

/**
 * Unsubscribe from newsletter.
 * @param {string} email
 * @returns {Promise<{ error: string|null }>}
 */
export async function unsubscribeNewsletter(email) {
  try {
    await updateDoc(doc(db, COLLECTIONS.NEWSLETTER, email), {
      active: false,
      unsubscribedAt: serverTimestamp(),
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

// ─────────────────────────────────────────────
//  PRODUCTS
// ─────────────────────────────────────────────
/**
 * Add a new product.
 * @param {object} productData
 * @returns {Promise<{ id: string, error: string|null }>}
 */
export async function addProduct(productData) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.PRODUCTS), {
      ...productData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      active: true,
    });
    return { id: docRef.id, error: null };
  } catch (error) {
    return { id: null, error: error.message };
  }
}

/**
 * Get all products (optionally filtered by category).
 * @param {string} [category]
 * @returns {Promise<{ products: object[], error: string|null }>}
 */
export async function getProducts(category = null) {
  try {
    let q;
    if (category) {
      q = query(
        collection(db, COLLECTIONS.PRODUCTS),
        where('category', '==', category),
        where('active', '==', true),
        orderBy('createdAt', 'desc')
      );
    } else {
      q = query(
        collection(db, COLLECTIONS.PRODUCTS),
        where('active', '==', true),
        orderBy('createdAt', 'desc')
      );
    }
    const snapshot = await getDocs(q);
    const products = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return { products, error: null };
  } catch (error) {
    return { products: [], error: error.message };
  }
}

/**
 * Update a product.
 * @param {string} productId
 * @param {object} data
 * @returns {Promise<{ error: string|null }>}
 */
export async function updateProduct(productId, data) {
  try {
    await updateDoc(doc(db, COLLECTIONS.PRODUCTS, productId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

/**
 * Delete (deactivate) a product.
 * @param {string} productId
 * @returns {Promise<{ error: string|null }>}
 */
export async function deleteProduct(productId) {
  try {
    await updateDoc(doc(db, COLLECTIONS.PRODUCTS, productId), {
      active: false,
      updatedAt: serverTimestamp(),
    });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

// ─────────────────────────────────────────────
//  ENQUIRIES
// ─────────────────────────────────────────────
/**
 * Submit a product enquiry.
 * @param {object} enquiryData
 * @returns {Promise<{ id: string, error: string|null }>}
 */
export async function submitEnquiry(enquiryData) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.ENQUIRIES), {
      ...enquiryData,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, error: null };
  } catch (error) {
    return { id: null, error: error.message };
  }
}

/**
 * Get all enquiries.
 * @param {number} [limitCount=50]
 * @returns {Promise<{ enquiries: object[], error: string|null }>}
 */
export async function getEnquiries(limitCount = 50) {
  try {
    const q = query(
      collection(db, COLLECTIONS.ENQUIRIES),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    const enquiries = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return { enquiries, error: null };
  } catch (error) {
    return { enquiries: [], error: error.message };
  }
}

// ─────────────────────────────────────────────
//  REAL-TIME LISTENER
// ─────────────────────────────────────────────
/**
 * Listen to contacts collection in real time.
 * @param {Function} callback - Called with contacts array
 * @returns {Function} Unsubscribe
 */
export function listenToContacts(callback) {
  const q = query(
    collection(db, COLLECTIONS.CONTACTS),
    orderBy('createdAt', 'desc'),
    limit(100)
  );
  return onSnapshot(q, (snapshot) => {
    const contacts = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(contacts);
  });
}

// ─────────────────────────────────────────────
//  SETTINGS
// ─────────────────────────────────────────────
/**
 * Get site settings.
 * @returns {Promise<{ settings: object, error: string|null }>}
 */
export async function getSettings() {
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.SETTINGS, 'global'));
    if (snap.exists()) {
      return { settings: snap.data(), error: null };
    }
    return { settings: {}, error: null };
  } catch (error) {
    return { settings: {}, error: error.message };
  }
}

/**
 * Update site settings.
 * @param {object} data
 * @returns {Promise<{ error: string|null }>}
 */
export async function updateSettings(data) {
  try {
    await setDoc(doc(db, COLLECTIONS.SETTINGS, 'global'), {
      ...data,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}
