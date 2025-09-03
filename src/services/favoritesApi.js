import { API_CONFIG } from '../config/api';
import { makeAPIRequest, getAuthHeaders } from '../utils/apiUtils';
import { authApi } from './authApi';

class FavoritesAPI {
  async getAuthenticatedHeaders() {
    const token = await authApi.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    return getAuthHeaders(token);
  }

  async getFavorites() {
    try {
      const headers = await this.getAuthenticatedHeaders();
      const result = await makeAPIRequest(API_CONFIG.ENDPOINTS.FAVORITES.GET, {
        method: 'GET',
        headers,
      });

      return result.favorites.map((item) => ({
        id: item._id || item.id,
        type: item.type,
        data: {
          ...item.data,
          id: item.data._id || item.data.id,
          createdAt: item.data.createdAt ? new Date(item.data.createdAt) : undefined,
        },
        createdAt: new Date(item.createdAt),
      }));
    } catch (error) {
      console.error('Get favorites error:', error);
      throw error;
    }
  }

  async addVocabularyToFavorites(vocabulary) {
    try {
      const headers = await this.getAuthenticatedHeaders();
      const result = await makeAPIRequest(API_CONFIG.ENDPOINTS.FAVORITES.ADD_VOCABULARY, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          korean: vocabulary.korean,
          romanization: vocabulary.romanization,
          meaning: vocabulary.meaning,
        }),
      });

      return {
        id: result._id || result.id,
        type: 'vocabulary',
        data: {
          ...result.data,
          id: result.data._id || result.data.id,
        },
        createdAt: new Date(result.createdAt),
      };
    } catch (error) {
      console.error('Add vocabulary to favorites error:', error);
      throw error;
    }
  }

  async addSentenceToFavorites(sentence) {
    try {
      const headers = await this.getAuthenticatedHeaders();
      const result = await makeAPIRequest(API_CONFIG.ENDPOINTS.FAVORITES.ADD_SENTENCE, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          korean: sentence.korean,
          translation: sentence.translation,
        }),
      });

      return {
        id: result._id || result.id,
        type: 'sentence',
        data: {
          ...result.data,
          id: result.data._id || result.data.id,
        },
        createdAt: new Date(result.createdAt),
      };
    } catch (error) {
      console.error('Add sentence to favorites error:', error);
      throw error;
    }
  }

  async removeFavorite(favoriteId) {
    try {
      const headers = await this.getAuthenticatedHeaders();
      await makeAPIRequest(`${API_CONFIG.ENDPOINTS.FAVORITES.REMOVE}/${favoriteId}`, {
        method: 'DELETE',
        headers,
      });
    } catch (error) {
      console.error('Remove favorite error:', error);
      throw error;
    }
  }

  async isFavorite(type, korean) {
    try {
      const favorites = await this.getFavorites();
      return favorites.some(
        fav => fav.type === type && fav.data.korean === korean
      );
    } catch (error) {
      console.error('Check favorite error:', error);
      return false;
    }
  }
}

export const favoritesApi = new FavoritesAPI();