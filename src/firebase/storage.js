/**
 * Acticos — Firebase Storage Services
 * File upload and management for product images, documents, etc.
 */

import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  listAll,
  getMetadata,
} from 'firebase/storage';
import { storage } from './firebase';

// ─────────────────────────────────────────────
//  STORAGE PATHS
// ─────────────────────────────────────────────
export const STORAGE_PATHS = {
  PRODUCTS: 'products',
  DOCUMENTS: 'documents',
  ASSETS: 'assets',
  AVATARS: 'avatars',
};

// ─────────────────────────────────────────────
//  UPLOAD FILE WITH PROGRESS
// ─────────────────────────────────────────────
/**
 * Upload a file to Firebase Storage with progress tracking.
 * @param {File} file - File to upload
 * @param {string} path - Storage path (e.g., 'products/image.jpg')
 * @param {Function} onProgress - Progress callback (0–100)
 * @returns {Promise<{ url: string, error: string|null }>}
 */
export function uploadFile(file, path, onProgress = null) {
  return new Promise((resolve) => {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: file.type,
    });

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );
        if (onProgress) onProgress(progress);
      },
      (error) => {
        console.error('Upload error:', error);
        resolve({ url: null, error: error.message });
      },
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          resolve({ url, error: null });
        } catch (error) {
          resolve({ url: null, error: error.message });
        }
      }
    );
  });
}

// ─────────────────────────────────────────────
//  UPLOAD PRODUCT IMAGE
// ─────────────────────────────────────────────
/**
 * Upload a product image.
 * @param {File} file
 * @param {string} productId
 * @param {Function} onProgress
 * @returns {Promise<{ url: string, error: string|null }>}
 */
export async function uploadProductImage(file, productId, onProgress) {
  const ext = file.name.split('.').pop();
  const path = `${STORAGE_PATHS.PRODUCTS}/${productId}/${Date.now()}.${ext}`;
  return uploadFile(file, path, onProgress);
}

// ─────────────────────────────────────────────
//  UPLOAD DOCUMENT (CoA, MSDS, etc.)
// ─────────────────────────────────────────────
/**
 * Upload a product document (CoA, MSDS, spec sheet).
 * @param {File} file
 * @param {string} productId
 * @param {string} docType - 'coa' | 'msds' | 'spec'
 * @param {Function} onProgress
 * @returns {Promise<{ url: string, error: string|null }>}
 */
export async function uploadDocument(file, productId, docType, onProgress) {
  const path = `${STORAGE_PATHS.DOCUMENTS}/${productId}/${docType}_${Date.now()}.pdf`;
  return uploadFile(file, path, onProgress);
}

// ─────────────────────────────────────────────
//  GET DOWNLOAD URL
// ─────────────────────────────────────────────
/**
 * Get the download URL for a file.
 * @param {string} path - Storage path
 * @returns {Promise<{ url: string, error: string|null }>}
 */
export async function getFileURL(path) {
  try {
    const storageRef = ref(storage, path);
    const url = await getDownloadURL(storageRef);
    return { url, error: null };
  } catch (error) {
    return { url: null, error: error.message };
  }
}

// ─────────────────────────────────────────────
//  DELETE FILE
// ─────────────────────────────────────────────
/**
 * Delete a file from storage.
 * @param {string} path - Storage path or full URL
 * @returns {Promise<{ error: string|null }>}
 */
export async function deleteFile(path) {
  try {
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}

// ─────────────────────────────────────────────
//  LIST FILES IN A DIRECTORY
// ─────────────────────────────────────────────
/**
 * List all files in a storage directory.
 * @param {string} directoryPath
 * @returns {Promise<{ files: object[], error: string|null }>}
 */
export async function listFiles(directoryPath) {
  try {
    const dirRef = ref(storage, directoryPath);
    const result = await listAll(dirRef);
    const files = await Promise.all(
      result.items.map(async (itemRef) => {
        const url = await getDownloadURL(itemRef);
        const metadata = await getMetadata(itemRef);
        return {
          name: itemRef.name,
          fullPath: itemRef.fullPath,
          url,
          size: metadata.size,
          contentType: metadata.contentType,
          timeCreated: metadata.timeCreated,
        };
      })
    );
    return { files, error: null };
  } catch (error) {
    return { files: [], error: error.message };
  }
}

// ─────────────────────────────────────────────
//  VALIDATE FILE
// ─────────────────────────────────────────────
/**
 * Validate a file before upload.
 * @param {File} file
 * @param {object} options
 * @param {number} [options.maxSizeMB=10] - Max file size in MB
 * @param {string[]} [options.allowedTypes] - Allowed MIME types
 * @returns {{ valid: boolean, error: string|null }}
 */
export function validateFile(file, { maxSizeMB = 10, allowedTypes = [] } = {}) {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      error: `File size exceeds ${maxSizeMB}MB limit.`,
    };
  }

  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: `File type ${file.type} is not allowed.`,
    };
  }

  return { valid: true, error: null };
}
