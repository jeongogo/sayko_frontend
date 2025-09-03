# SayKo Authentication Setup

## MongoDB Backend Integration

The SayKo frontend app is now configured to work with a MongoDB backend for user authentication.

### API Configuration

The API base URL is configured in `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: __DEV__ ? 'http://localhost:5000/api' : 'https://your-production-api.com/api',
  ENDPOINTS: {
    AUTH: {
      SIGNUP: '/auth/signup',
      SIGNIN: '/auth/signin', 
      SIGNOUT: '/auth/signout',
      ME: '/auth/me',
    }
  }
}
```

### Expected Backend API Endpoints

Your MongoDB backend should implement these endpoints:

#### POST /api/auth/signup
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "username": "username",
  "learningLevel": "beginner|intermediate|advanced"
}
```

**Response (201):**
```json
{
  "user": {
    "_id": "user_id",
    "email": "user@example.com",
    "username": "username",
    "learningLevel": "beginner",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt_token_here"
}
```

#### POST /api/auth/signin
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "user": {
    "_id": "user_id",
    "email": "user@example.com",
    "username": "username",
    "learningLevel": "intermediate",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt_token_here"
}
```

#### GET /api/auth/me
**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Response (200):**
```json
{
  "_id": "user_id",
  "email": "user@example.com",
  "username": "username",
  "learningLevel": "advanced",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### POST /api/auth/signout
**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Response (200):**
```json
{
  "message": "Successfully signed out"
}
```

### Error Handling

The app handles various error scenarios:

- **400**: Bad request (validation errors)
- **401**: Unauthorized (invalid credentials)
- **409**: Conflict (email already exists)
- **429**: Too many requests
- **500**: Server error
- **Network errors**: Connection issues

### Token Storage

User authentication tokens are securely stored using AsyncStorage:

- **Key**: `sayko_auth_token`
- **Automatic cleanup**: Invalid tokens are removed automatically
- **Security**: Tokens are stored locally and sent in Authorization headers

### Development Setup

1. **Update API URL**: Change `BASE_URL` in `src/config/api.ts` to match your backend server
2. **Test Authentication**: Use the sign up and sign in screens to test the integration
3. **Check Logs**: Monitor console logs for API request/response details
4. **Error Testing**: Test various error scenarios (invalid credentials, network issues, etc.)

### Production Deployment

Before deploying to production:

1. **Update BASE_URL**: Set the production API URL in `src/config/api.ts`
2. **Security**: Ensure HTTPS is used for all API communications
3. **Error Handling**: Verify all error scenarios are handled gracefully
4. **Token Management**: Test token refresh and expiration handling

### Features Implemented

- ✅ User Registration (Sign Up)
- ✅ User Authentication (Sign In)  
- ✅ Secure Token Storage
- ✅ Automatic Token Cleanup
- ✅ User Session Management
- ✅ Error Handling & User Feedback
- ✅ Network Error Detection
- ✅ Authentication State Management
- ✅ Protected Feature Access (Favorites)
- ✅ Sign Out Functionality

### Authentication Flow

1. **App Launch**: Check for existing valid token
2. **Sign Up**: Create new account → Store token → Navigate to app
3. **Sign In**: Authenticate user → Store token → Navigate back
4. **Protected Actions**: Check auth status → Prompt login if needed
5. **Sign Out**: Clear token → Update UI state
6. **Token Expiry**: Auto-cleanup invalid tokens