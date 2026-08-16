/**
 * Acticos — Firebase Authentication Services
 * Ready-to-use auth functions for admin panel authentication.
 */

import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updatePassword,
  updateEmail,
  reauthenticateWithCredential,
  EmailAuthProvider,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from './firebase';

// ─────────────────────────────────────────────
//  SIGN IN
// ─────────────────────────────────────────────
/**
 * Sign in with email and password.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<UserCredential>}
 */
export async function signIn(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user, error: null };
  } catch (error) {
    return { user: null, error: getAuthErrorMessage(error.code) };
  }
}

// ─────────────────────────────────────────────
//  SIGN UP (Admin creation)
// ─────────────────────────────────────────────
/**
 * Create a new admin user.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{ user, error }>}
 */
export async function signUp(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user, error: null };
  } catch (error) {
    return { user: null, error: getAuthErrorMessage(error.code) };
  }
}

// ─────────────────────────────────────────────
//  SIGN OUT
// ─────────────────────────────────────────────
/**
 * Sign out the current user.
 * @returns {Promise<{ error }>}
 */
export async function logOut() {
  try {
    await signOut(auth);
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

// ─────────────────────────────────────────────
//  AUTH STATE LISTENER
// ─────────────────────────────────────────────
/**
 * Listen to authentication state changes.
 * @param {Function} callback - Called with user object or null
 * @returns {Function} Unsubscribe function
 */
export function listenToAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}

// ─────────────────────────────────────────────
//  CURRENT USER
// ─────────────────────────────────────────────
/**
 * Get the currently signed-in user.
 * @returns {User|null}
 */
export function getCurrentUser() {
  return auth.currentUser;
}

// ─────────────────────────────────────────────
//  PASSWORD RESET
// ─────────────────────────────────────────────
/**
 * Send a password reset email.
 * @param {string} email
 * @returns {Promise<{ error }>}
 */
export async function resetPassword(email) {
  try {
    await sendPasswordResetEmail(auth, email);
    return { error: null };
  } catch (error) {
    return { error: getAuthErrorMessage(error.code) };
  }
}

// ─────────────────────────────────────────────
//  UPDATE PASSWORD
// ─────────────────────────────────────────────
/**
 * Update current user's password (requires recent login).
 * @param {string} newPassword
 * @returns {Promise<{ error }>}
 */
export async function changePassword(newPassword) {
  try {
    const user = auth.currentUser;
    if (!user) throw new Error('No user logged in');
    await updatePassword(user, newPassword);
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

// ─────────────────────────────────────────────
//  REAUTHENTICATE
// ─────────────────────────────────────────────
/**
 * Re-authenticate user before sensitive operations.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{ error }>}
 */
export async function reauthenticate(email, password) {
  try {
    const user = auth.currentUser;
    if (!user) throw new Error('No user logged in');
    const credential = EmailAuthProvider.credential(email, password);
    await reauthenticateWithCredential(user, credential);
    return { error: null };
  } catch (error) {
    return { error: getAuthErrorMessage(error.code) };
  }
}

// ─────────────────────────────────────────────
//  UPDATE EMAIL
// ─────────────────────────────────────────────
/**
 * Update current user's email (requires recent login).
 * @param {string} newEmail
 * @returns {Promise<{ error }>}
 */
export async function changeEmail(newEmail) {
  try {
    const user = auth.currentUser;
    if (!user) throw new Error('No user logged in');
    await updateEmail(user, newEmail);
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

// ─────────────────────────────────────────────
//  ERROR MESSAGE MAPPER
// ─────────────────────────────────────────────
function getAuthErrorMessage(code) {
  const messages = {
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/invalid-email': 'Invalid email address format.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/email-already-in-use': 'An account with this email already exists.',
    'auth/weak-password': 'Password should be at least 6 characters.',
    'auth/network-request-failed': 'Network error. Please check your connection.',
    'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
    'auth/requires-recent-login': 'Please log in again before making this change.',
  };
  return messages[code] || 'An error occurred. Please try again.';
}
