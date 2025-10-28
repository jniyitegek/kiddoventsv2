class ApiManager {
  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
  }

  // Generic request handler
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      return { success: true, data };
    } catch (error) {
      console.error(`API Error [${endpoint}]:`, error);
      return { success: false, error: error.message };
    }
  }

  // Events API
  async getEvents(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/events${queryParams ? `?${queryParams}` : ''}`);
  }

  async getEventById(id) {
    return this.request(`/events/${id}`);
  }

  async createEvent(eventData) {
    return this.request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  }

  async updateEvent(id, eventData) {
    return this.request(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(eventData),
    });
  }

  async deleteEvent(id) {
    return this.request(`/events/${id}`, {
      method: 'DELETE',
    });
  }

  async bookEvent(bookingData) {
    return this.request('/book-event', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  }

  // Products API
  async getProducts(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/products${queryParams ? `?${queryParams}` : ''}`);
  }

  async getProductById(id) {
    return this.request(`/products/${id}`);
  }

  // Cart API (when backend is ready)
  async addToCart(productId, quantity = 1) {
    return this.request('/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
  }

  async getCart() {
    return this.request('/cart');
  }

  async removeFromCart(itemId) {
    return this.request(`/cart/${itemId}`, {
      method: 'DELETE',
    });
  }

  async checkout(cartData) {
    return this.request('/checkout', {
      method: 'POST',
      body: JSON.stringify(cartData),
    });
  }

  // Memories API
  async getMemories(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/memories${queryParams ? `?${queryParams}` : ''}`);
  }

  async createMemory(memoryData) {
    return this.request('/memories', {
      method: 'POST',
      body: JSON.stringify(memoryData),
    });
  }

  async deleteMemory(id) {
    return this.request(`/memories/${id}`, {
      method: 'DELETE',
    });
  }

  // Reviews API
  async getReviews(eventId = null) {
    const endpoint = eventId ? `/reviews?eventId=${eventId}` : '/reviews';
    return this.request(endpoint);
  }

  async createReview(reviewData) {
    return this.request('/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  }

  // User/Points API
  async getUserPoints() {
    return this.request('/user/points');
  }

  async addPoints(points) {
    return this.request('/user/points', {
      method: 'POST',
      body: JSON.stringify({ points }),
    });
  }

  async getBadges() {
    return this.request('/user/badges');
  }
}

// Export singleton instance
const apiManager = new ApiManager();
export default apiManager;
