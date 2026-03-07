# Google OAuth Setup Guide

This guide explains how to set up Google OAuth authentication for the FindMyPhotos application.

## Prerequisites

- A Google Cloud Platform account
- Access to the Google Cloud Console

## Setup Steps

### 1. Create Google OAuth Credentials

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"
4. Click "Create Credentials" > "OAuth client ID"
5. If prompted, configure the OAuth consent screen:
   - Choose "External" user type
   - Fill in the required fields (App name, User support email, Developer contact)
   - Add scopes: `email`, `profile`
   - Add test users if needed
6. Select "Web application" as the application type
7. Add authorized redirect URIs:
   - For local development: `http://localhost:3000/api/auth/callback/google`
   - For production: `https://your-domain.com/api/auth/callback/google`
8. Click "Create" and copy the Client ID and Client Secret

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Backend API URL
API_ORIGIN=http://localhost:8000

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here

# Google OAuth Credentials
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

To generate a secure `NEXTAUTH_SECRET`, run:
```bash
openssl rand -base64 32
```

### 3. Backend Integration

The OAuth flow integrates with the backend API through the `/api/auth/oauth` endpoint. Your backend should implement an endpoint at `/api/auth/oauth` that accepts:

```json
{
  "email": "user@example.com",
  "name": "User Name",
  "provider": "google",
  "provider_id": "google-user-id"
}
```

The backend should:
1. Create a new user if they don't exist
2. Return user data and set a session cookie
3. Return the same response format as the regular login endpoint

### 4. Testing

1. Start the development server: `npm run dev`
2. Navigate to the sign-in page
3. Click "Continue with Google"
4. Complete the Google authentication flow
5. You should be redirected to the dashboard

## Architecture

### Frontend Flow

1. User clicks "Continue with Google" button
2. NextAuth redirects to Google OAuth consent screen
3. User authorizes the application
4. Google redirects back to `/api/auth/callback/google`
5. NextAuth processes the callback and calls the `signIn` callback
6. The callback sends user data to `/api/oauth` endpoint
7. The endpoint forwards the request to the backend
8. Backend creates/authenticates user and returns session cookie
9. User is redirected to the dashboard

### Components

- **Frontend OAuth Button**: `src/app/signin/page.tsx` and `src/app/signup/page.tsx`
- **NextAuth Configuration**: `src/auth.ts`
- **API Route Handler**: `src/app/api/auth/[...nextauth]/route.ts`
- **Backend Integration**: `src/app/api/oauth/route.ts`

## Security Considerations

- Never commit your `.env.local` file
- Keep your Google Client Secret secure
- Use HTTPS in production
- Set up proper CORS policies on your backend
- Validate OAuth tokens on the backend
- Set HttpOnly cookies for session management

## Troubleshooting

### "OAuth authentication failed"
- Check that your Google Client ID and Secret are correct
- Verify the redirect URI is properly configured in Google Cloud Console
- Ensure your backend `/api/auth/oauth` endpoint is accessible

### "Backend OAuth integration failed"
- Check that your backend is running and accessible
- Verify the `API_ORIGIN` environment variable is correct
- Check backend logs for errors

### Redirect loop
- Ensure `NEXTAUTH_URL` matches your actual application URL
- Clear browser cookies and try again
- Check that `NEXTAUTH_SECRET` is set

## Production Deployment

For production deployment:

1. Update the authorized redirect URIs in Google Cloud Console
2. Set production environment variables
3. Ensure `NEXTAUTH_URL` points to your production domain
4. Use a strong `NEXTAUTH_SECRET`
5. Enable HTTPS
6. Set up proper error logging and monitoring
