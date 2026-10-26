// Dynamically resolves the backend URL — works on localhost AND on phone via network IP
import { FALLBACK_MEALS, FALLBACK_VENDORS, scoreMealsByLocation, scoreVendorsByLocation } from './mockData';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || `http://${window.location.hostname}:3000`;

const STORAGE_KEY_ORDERS = 'chopnaija_orders';

function getLocalOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ORDERS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveLocalOrders(orders) {
  try {
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(orders));
  } catch (e) {
    console.error('Failed to save order to localStorage', e);
  }
}

export const api = {
  /**
   * GET /api/meals
   * Fetches all meals and sorts them based on the provided userLocation.
   */
  async getMeals(location = null) {
    try {
      let url = `${BASE_URL}/meals`;
      
      if (location) {
        const params = new URLSearchParams();
        if (location.city) params.append('city', location.city);
        if (location.area) params.append('area', location.area);
        if (location.street) params.append('street', location.street);
        
        const queryString = params.toString();
        if (queryString) {
          url += `?${queryString}`;
        }
      }

      // Add 2.5s timeout for fast fallback if server is offline/sleeping
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Failed to fetch meals');
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
      return scoreMealsByLocation(FALLBACK_MEALS, location);
    } catch (error) {
      console.warn('Backend unavailable, using built-in proximity meals dataset:', error.message);
      return scoreMealsByLocation(FALLBACK_MEALS, location);
    }
  },

  /**
   * POST /meals
   * Vendor creates a new meal.
   */
  async createMeal(mealData) {
    try {
      const response = await fetch(`${BASE_URL}/meals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mealData),
      });
      if (!response.ok) throw new Error('Failed to create meal');
      return await response.json();
    } catch (error) {
      console.warn('Backend unavailable, saving meal locally:', error.message);
      const newMeal = {
        _id: `meal-${Date.now()}`,
        ...mealData,
        score: 0,
      };
      FALLBACK_MEALS.push(newMeal);
      return newMeal;
    }
  },

  /**
   * DELETE /meals/:id
   * Vendor deletes a meal.
   */
  async deleteMeal(id) {
    try {
      const response = await fetch(`${BASE_URL}/meals/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete meal');
      return await response.json();
    } catch (error) {
      console.warn('Backend unavailable, deleting meal locally:', error.message);
      const idx = FALLBACK_MEALS.findIndex(m => m._id === id || m.id === id);
      if (idx !== -1) {
        FALLBACK_MEALS.splice(idx, 1);
        return { deleted: true };
      }
      return { deleted: false };
    }
  },

  /**
   * GET /api/vendors
   * Fetches all visible vendors sorted by user location dynamically.
   */
  async getVendors(location = null) {
    try {
      let url = `${BASE_URL}/vendors`;
      
      if (location) {
        const params = new URLSearchParams();
        if (location.city) params.append('city', location.city);
        if (location.area) params.append('area', location.area);
        if (location.street) params.append('street', location.street);
        
        const queryString = params.toString();
        if (queryString) {
          url += `?${queryString}`;
        }
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Failed to fetch vendors');
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
      return scoreVendorsByLocation(FALLBACK_VENDORS, location);
    } catch (error) {
      console.warn('Backend unavailable, using built-in vendor list:', error.message);
      return scoreVendorsByLocation(FALLBACK_VENDORS, location);
    }
  },

  /**
   * GET /api/meals?vendorId=xyz
   * Fetches all meals belonging to a vendor.
   */
  async getMealsByVendor(vendorId) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(`${BASE_URL}/meals?vendorId=${vendorId}`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Failed to fetch vendor meals');
      return await response.json();
    } catch (error) {
      console.warn('Backend unavailable, filtering fallback meals by vendorId');
      return FALLBACK_MEALS.filter(m => m.vendorId === vendorId);
    }
  },

  /**
   * POST /vendors/login
   * Simple MVP vendor authentication.
   */
  async vendorLogin(identifier, accessCode) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(`${BASE_URL}/vendors/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, accessCode }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Login request failed');
      return await response.json();
    } catch (error) {
      console.warn('Backend unavailable, testing fallback vendor login credentials');
      const cleanIdent = (identifier || '').trim().toLowerCase();
      const cleanCode = (accessCode || '').trim();

      const matched = FALLBACK_VENDORS.find(v => 
        (v.email.toLowerCase() === cleanIdent || v.phone === cleanIdent) && 
        v.accessCode === cleanCode
      );

      if (matched) {
        return { success: true, vendor: matched };
      }
      return { success: false, message: 'Invalid vendor credentials or access code.' };
    }
  },

  /**
   * GET /api/vendors/:id
   * Fetches a specific vendor along with their meals
   */
  async getVendorDetails(id) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(`${BASE_URL}/vendors/${id}`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Failed to fetch vendor details');
      return await response.json();
    } catch (error) {
      console.warn('Backend unavailable, using fallback vendor detail');
      const vendor = FALLBACK_VENDORS.find(v => v._id === id);
      const meals = FALLBACK_MEALS.filter(m => m.vendorId === id);
      return vendor ? { vendor, meals } : null;
    }
  },

  /**
   * POST /orders
   * Submits a real order to the backend and saves to MongoDB.
   */
  async placeOrder(orderData) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Failed to place order');
      return await response.json();
    } catch (error) {
      console.warn('Backend unavailable, creating local order with simulation code:', error.message);
      // Generate a realistic 4-digit verification code
      const deliveryCode = Math.floor(1000 + Math.random() * 9000).toString();
      const newOrder = {
        _id: `ord-${Date.now()}`,
        ...orderData,
        status: 'pending',
        deliveryCode,
        createdAt: new Date().toISOString(),
      };

      const orders = getLocalOrders();
      orders.unshift(newOrder);
      saveLocalOrders(orders);

      return newOrder;
    }
  },

  /**
   * GET /orders/user/:identifier
   * Fetches all past orders for a user by email or phone.
   */
  async getOrderHistory(identifier) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(`${BASE_URL}/orders/user/${encodeURIComponent(identifier)}`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Failed to fetch order history');
      return await response.json();
    } catch (error) {
      const orders = getLocalOrders();
      const cleanIdent = (identifier || '').trim().toLowerCase();
      return orders.filter(o => (o.user || '').toLowerCase() === cleanIdent);
    }
  },

  /**
   * GET /orders/vendor/:vendorId
   * Fetches all orders containing meals from this vendor.
   */
  async getVendorOrders(vendorId) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(`${BASE_URL}/orders/vendor/${vendorId}`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Failed to fetch vendor orders');
      return await response.json();
    } catch (error) {
      const orders = getLocalOrders();
      return orders.filter(o => o.items && o.items.some(i => i.vendorId === vendorId));
    }
  },

  /**
   * PATCH /orders/:id/status
   * Updates the status of an order (vendor action).
   */
  async updateOrderStatus(orderId, status) {
    try {
      const response = await fetch(`${BASE_URL}/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error('Failed to update order status');
      return await response.json();
    } catch (error) {
      const orders = getLocalOrders();
      const order = orders.find(o => o._id === orderId);
      if (order) {
        order.status = status;
        saveLocalOrders(orders);
        return order;
      }
      return null;
    }
  },

  /**
   * PATCH /orders/:id/verify
   * Verify delivery code to complete order.
   */
  async verifyDelivery(orderId, code) {
    try {
      const response = await fetch(`${BASE_URL}/orders/${orderId}/verify`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Verification failed');
      }
      return await response.json();
    } catch (error) {
      const orders = getLocalOrders();
      const order = orders.find(o => o._id === orderId);
      if (order) {
        if (order.deliveryCode === code) {
          order.status = 'delivered';
          saveLocalOrders(orders);
          return { success: true, order };
        } else {
          throw new Error('Invalid verification code');
        }
      }
      throw error;
    }
  },

  /**
   * GET /locations
   * Fetches all universities, polytechnics, and cities.
   */
  async getLocations() {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(`${BASE_URL}/locations`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Failed to fetch locations');
      return await response.json();
    } catch (error) {
      return { federalUniversities: [], stateUniversities: [], polytechnics: [], cities: [] };
    }
  },

  /**
   * GET /locations/cities
   * Fetches only the cities list.
   */
  async getCities() {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const response = await fetch(`${BASE_URL}/locations/cities`, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Failed to fetch cities');
      return await response.json();
    } catch (error) {
      return [];
    }
  },
};
