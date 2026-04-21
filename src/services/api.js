// Dynamically resolves the backend URL — works on localhost AND on phone via network IP
const BASE_URL = import.meta.env.VITE_API_BASE_URL || `http://${window.location.hostname}:3000`;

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

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch meals');
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching meals from backend:', error);
      return []; // Return empty array to prevent frontend crash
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
      console.error('Error creating meal:', error);
      return null;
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
      console.error('Error deleting meal:', error);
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

      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch vendors');
      return await response.json();
    } catch (error) {
      console.error('Error fetching vendors:', error);
      return [];
    }
  },

  /**
   * GET /api/meals?vendorId=xyz
   * Fetches all meals belonging to a vendor.
   */
  async getMealsByVendor(vendorId) {
    try {
      const response = await fetch(`${BASE_URL}/meals?vendorId=${vendorId}`);
      if (!response.ok) throw new Error('Failed to fetch vendor meals');
      return await response.json();
    } catch (error) {
      console.error('Error fetching vendor meals:', error);
      return [];
    }
  },

  /**
   * POST /vendors/login
   * Simple MVP vendor authentication.
   */
  async vendorLogin(identifier, accessCode) {
    try {
      const response = await fetch(`${BASE_URL}/vendors/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, accessCode }),
      });
      if (!response.ok) throw new Error('Login request failed');
      return await response.json(); // { success, vendor? , message? }
    } catch (error) {
      console.error('Vendor login error:', error);
      return { success: false, message: 'Network error. Please try again.' };
    }
  },

  /**
   * GET /api/vendors/:id
   * Fetches a specific vendor along with their meals
   */
  async getVendorDetails(id) {
    try {
      const response = await fetch(`${BASE_URL}/vendors/${id}`);
      if (!response.ok) throw new Error('Failed to fetch vendor details');
      return await response.json();
    } catch (error) {
      console.error('Error fetching vendor details:', error);
      return null;
    }
  },

  /**
   * POST /orders
   * Submits a real order to the backend and saves to MongoDB.
   */
  async placeOrder(orderData) {
    const response = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    if (!response.ok) throw new Error('Failed to place order');
    return await response.json();
  },

  /**
   * GET /orders/user/:identifier
   * Fetches all past orders for a user by email or phone.
   */
  async getOrderHistory(identifier) {
    try {
      const response = await fetch(`${BASE_URL}/orders/user/${encodeURIComponent(identifier)}`);
      if (!response.ok) throw new Error('Failed to fetch order history');
      return await response.json();
    } catch (error) {
      console.error('Error fetching order history:', error);
      return [];
    }
  },

  /**
   * GET /orders/vendor/:vendorId
   * Fetches all orders containing meals from this vendor.
   */
  async getVendorOrders(vendorId) {
    try {
      const response = await fetch(`${BASE_URL}/orders/vendor/${vendorId}`);
      if (!response.ok) throw new Error('Failed to fetch vendor orders');
      return await response.json();
    } catch (error) {
      console.error('Error fetching vendor orders:', error);
      return [];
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
      console.error('Error updating order status:', error);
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
      console.error('Error verifying delivery:', error);
      throw error;
    }
  },

  /**
   * GET /locations
   * Fetches all universities, polytechnics, and cities.
   */
  async getLocations() {
    try {
      const response = await fetch(`${BASE_URL}/locations`);
      if (!response.ok) throw new Error('Failed to fetch locations');
      return await response.json();
    } catch (error) {
      console.error('Error fetching locations from backend:', error);
      return { federalUniversities: [], stateUniversities: [], polytechnics: [], cities: [] };
    }
  },

  /**
   * GET /locations/cities
   * Fetches only the cities list.
   */
  async getCities() {
    try {
      const response = await fetch(`${BASE_URL}/locations/cities`);
      if (!response.ok) throw new Error('Failed to fetch cities');
      return await response.json();
    } catch (error) {
      console.error('Error fetching cities from backend:', error);
      return [];
    }
  },
};
