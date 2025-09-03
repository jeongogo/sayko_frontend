import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '../config/api';
import { makeAPIRequest, getAuthHeaders } from '../utils/apiUtils';

const TOKEN_KEY = 'sayko_auth_token';

class AuthAPI {
  async signUp(data) {
    try {
      const result = await makeAPIRequest(API_CONFIG.ENDPOINTS.AUTH.SIGNUP, {
        method: 'POST',
        body: JSON.stringify(data),
      });

      return {
        user: {
          id: result.user._id || result.user.id,
          email: result.user.email,
          username: result.user.username,
          learningLevel: result.user.learningLevel,
          createdAt: new Date(result.user.createdAt),
        },
        token: result.token,
      };
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    }
  }

  async signIn(data) {
    try {
      const result = await makeAPIRequest(API_CONFIG.ENDPOINTS.AUTH.SIGNIN, {
        method: 'POST',
        body: JSON.stringify(data),
      });

      return {
        user: {
          id: result.user._id || result.user.id,
          email: result.user.email,
          username: result.user.username,
          learningLevel: result.user.learningLevel,
          createdAt: new Date(result.user.createdAt),
        },
        token: result.token,
      };
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  }

  async signOut() {
    try {
      const token = await this.getToken();
      if (token) {
        await makeAPIRequest(API_CONFIG.ENDPOINTS.AUTH.SIGNOUT, {
          method: 'POST',
          headers: getAuthHeaders(token),
        });
      }
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      await this.removeToken();
    }
  }

  async getToken() {
    try {
      return await AsyncStorage.getItem(TOKEN_KEY);
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  }

  async storeToken(token) {
    try {
      await AsyncStorage.setItem(TOKEN_KEY, token);
    } catch (error) {
      console.error('Error storing token:', error);
      throw new Error('Failed to store authentication token');
    }
  }

  async removeToken() {
    try {
      await AsyncStorage.removeItem(TOKEN_KEY);
    } catch (error) {
      console.error('Error removing token:', error);
    }
  }

  async getCurrentUser() {
    try {
      const token = await this.getToken();
      if (!token) return null;

      const result = await makeAPIRequest(API_CONFIG.ENDPOINTS.AUTH.ME, {
        headers: getAuthHeaders(token),
      });

      return {
        id: result._id || result.id,
        email: result.email,
        username: result.username,
        learningLevel: result.learningLevel,
        createdAt: new Date(result.createdAt),
      };
    } catch (error) {
      console.error('Get current user error:', error);
      
      // Token is invalid, remove it
      if (error.status === 401) {
        await this.removeToken();
      }
      
      return null;
    }
  }
}

export const authApi = new AuthAPI();