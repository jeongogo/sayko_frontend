import { API_CONFIG } from '../config/api';
import { makeAPIRequest, getAuthHeaders } from '../utils/apiUtils';
import { authApi } from './authApi';

class ProgressAPI {
  async getAuthenticatedHeaders() {
    const token = await authApi.getToken();
    if (!token) {
      throw new Error('Authentication required');
    }
    return getAuthHeaders(token);
  }

  async getProgress() {
    try {
      const headers = await this.getAuthenticatedHeaders();
      const result = await makeAPIRequest(API_CONFIG.ENDPOINTS.PROGRESS.GET, {
        method: 'GET',
        headers,
      });

      return {
        userId: result.userId,
        articlesRead: result.articlesRead || [],
        totalScore: result.totalScore || 0,
        currentStreak: result.currentStreak || 0,
        lastActivityDate: result.lastActivityDate || new Date().toISOString(),
      };
    } catch (error) {
      console.error('Get progress error:', error);
      throw error;
    }
  }

  async updateProgress(progressData) {
    try {
      const headers = await this.getAuthenticatedHeaders();
      const result = await makeAPIRequest(API_CONFIG.ENDPOINTS.PROGRESS.UPDATE, {
        method: 'PUT',
        headers,
        body: JSON.stringify(progressData),
      });

      return {
        userId: result.userId,
        articlesRead: result.articlesRead || [],
        totalScore: result.totalScore || 0,
        currentStreak: result.currentStreak || 0,
        lastActivityDate: result.lastActivityDate || new Date().toISOString(),
      };
    } catch (error) {
      console.error('Update progress error:', error);
      throw error;
    }
  }

  async submitQuizResult(quizResult) {
    try {
      const headers = await this.getAuthenticatedHeaders();
      const result = await makeAPIRequest(API_CONFIG.ENDPOINTS.PROGRESS.QUIZ_RESULT, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          articleId: quizResult.articleId,
          score: quizResult.score,
          totalQuestions: quizResult.totalQuestions,
          timeSpent: quizResult.timeSpent,
          completedAt: quizResult.completedAt.toISOString(),
        }),
      });

      return {
        userId: result.userId,
        articlesRead: result.articlesRead || [],
        totalScore: result.totalScore || 0,
        currentStreak: result.currentStreak || 0,
        lastActivityDate: result.lastActivityDate || new Date().toISOString(),
      };
    } catch (error) {
      console.error('Submit quiz result error:', error);
      throw error;
    }
  }

  async markArticleAsRead(articleId) {
    try {
      const currentProgress = await this.getProgress();
      const updatedArticlesRead = currentProgress.articlesRead.includes(articleId)
        ? currentProgress.articlesRead
        : [...currentProgress.articlesRead, articleId];

      return await this.updateProgress({
        articlesRead: updatedArticlesRead,
        lastActivityDate: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Mark article as read error:', error);
      throw error;
    }
  }

  async isArticleRead(articleId) {
    try {
      const progress = await this.getProgress();
      return progress.articlesRead.includes(articleId);
    } catch (error) {
      console.error('Check article read error:', error);
      return false;
    }
  }
}

export const progressApi = new ProgressAPI();