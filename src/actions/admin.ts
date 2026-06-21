'use server';

import { productService } from '@/services/productService';
import { loginAdmin, logoutAdmin, isAdminAuthenticated } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

// --- AUTH ACTIONS ---

export async function loginAdminAction(password: string): Promise<{ success: boolean; error?: string }> {
  const success = await loginAdmin(password);
  if (success) {
    revalidatePath('/', 'layout');
    return { success: true };
  }
  return { success: false, error: 'Invalid password. Please try again.' };
}

export async function logoutAdminAction(): Promise<{ success: boolean }> {
  await logoutAdmin();
  revalidatePath('/', 'layout');
  return { success: true };
}

export async function checkAuthAction(): Promise<boolean> {
  return await isAdminAuthenticated();
}

// --- PRODUCT ACTIONS ---

export async function saveProductAction(productData: any) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    throw new Error('Unauthorized administrative action');
  }

  // Calculate discount if old price and current price are provided
  if (productData.oldPrice && productData.currentPrice) {
    const current = Number(productData.currentPrice);
    const old = Number(productData.oldPrice);
    if (old > current) {
      productData.discount = Math.round(((old - current) / old) * 100);
    } else {
      productData.discount = 0;
    }
  }

  // Ensure arrays are formatted correctly
  if (typeof productData.images === 'string') {
    productData.images = productData.images.split(',').map((img: string) => img.trim()).filter(Boolean);
  }
  if (typeof productData.tags === 'string') {
    productData.tags = productData.tags.split(',').map((tag: string) => tag.trim().toLowerCase()).filter(Boolean);
  }
  if (typeof productData.highlights === 'string') {
    productData.highlights = productData.highlights.split('\n').map((h: string) => h.trim()).filter(Boolean);
  }
  if (typeof productData.pros === 'string') {
    productData.pros = productData.pros.split('\n').map((p: string) => p.trim()).filter(Boolean);
  }
  if (typeof productData.cons === 'string') {
    productData.cons = productData.cons.split('\n').map((c: string) => c.trim()).filter(Boolean);
  }

  // Create slug if empty
  if (!productData.slug) {
    productData.slug = productData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }

  const result = await productService.createProduct(productData);
  revalidatePath('/');
  revalidatePath(`/product/${productData.slug}`);
  revalidatePath(`/category`);
  return JSON.parse(JSON.stringify(result));
}

export async function updateProductAction(id: string, productData: any) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    throw new Error('Unauthorized administrative action');
  }

  // Calculate discount if old price and current price are provided
  if (productData.oldPrice && productData.currentPrice) {
    const current = Number(productData.currentPrice);
    const old = Number(productData.oldPrice);
    if (old > current) {
      productData.discount = Math.round(((old - current) / old) * 100);
    } else {
      productData.discount = 0;
    }
  }

  // Ensure arrays are formatted
  if (typeof productData.images === 'string') {
    productData.images = productData.images.split(',').map((img: string) => img.trim()).filter(Boolean);
  }
  if (typeof productData.tags === 'string') {
    productData.tags = productData.tags.split(',').map((tag: string) => tag.trim().toLowerCase()).filter(Boolean);
  }
  if (typeof productData.highlights === 'string') {
    productData.highlights = productData.highlights.split('\n').map((h: string) => h.trim()).filter(Boolean);
  }
  if (typeof productData.pros === 'string') {
    productData.pros = productData.pros.split('\n').map((p: string) => p.trim()).filter(Boolean);
  }
  if (typeof productData.cons === 'string') {
    productData.cons = productData.cons.split('\n').map((c: string) => c.trim()).filter(Boolean);
  }

  const result = await productService.updateProduct(id, productData);
  revalidatePath('/');
  revalidatePath(`/product/${productData.slug}`);
  revalidatePath(`/category`);
  return JSON.parse(JSON.stringify(result));
}

export async function deleteProductAction(id: string, slug: string) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    throw new Error('Unauthorized administrative action');
  }

  const success = await productService.deleteProduct(id);
  revalidatePath('/');
  revalidatePath(`/product/${slug}`);
  revalidatePath(`/category`);
  return success;
}

// --- CATEGORY ACTIONS ---

export async function saveCategoryAction(categoryData: any) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    throw new Error('Unauthorized administrative action');
  }

  if (!categoryData.slug) {
    categoryData.slug = categoryData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }

  const result = await productService.createCategory(categoryData);
  revalidatePath('/');
  revalidatePath(`/category/${categoryData.slug}`);
  return JSON.parse(JSON.stringify(result));
}

export async function deleteCategoryAction(id: string) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    throw new Error('Unauthorized administrative action');
  }

  const success = await productService.deleteCategory(id);
  revalidatePath('/');
  revalidatePath('/category');
  return success;
}

// --- COLLECTION ACTIONS ---

export async function saveCollectionAction(collectionData: any) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    throw new Error('Unauthorized administrative action');
  }

  if (!collectionData.slug) {
    collectionData.slug = collectionData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }

  const result = await productService.createCollection(collectionData);
  revalidatePath('/');
  revalidatePath(`/collections/${collectionData.slug}`);
  return JSON.parse(JSON.stringify(result));
}

export async function deleteCollectionAction(id: string) {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    throw new Error('Unauthorized administrative action');
  }

  const success = await productService.deleteCollection(id);
  revalidatePath('/');
  revalidatePath('/collections');
  return success;
}

// --- NEWSLETTER ACTION ---

export async function subscribeNewsletterAction(email: string): Promise<{ success: boolean; message: string }> {
  try {
    if (!email || !email.includes('@')) {
      return { success: false, message: 'Please provide a valid email address.' };
    }
    await productService.subscribeNewsletter(email);
    return { success: true, message: 'Thank you for subscribing to our premium updates.' };
  } catch (err: any) {
    return { success: false, message: err.message || 'Subscription failed.' };
  }
}
