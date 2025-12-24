# Authentication System Guide

## Overview

The Personal Finance & Budgeting Agent now includes a complete authentication system with user management capabilities. This guide explains how the authentication system works and how to use it.

## Features

### 1. User Authentication
- **Username + Password Login**: Secure authentication using username and password
- **User Registration**: New users can create accounts with username, password, email, and full name
- **Session Management**: Persistent login sessions across page refreshes
- **Protected Routes**: Automatic redirection to login for unauthenticated users

### 2. User Profiles
- **Profile Management**: Users can view and edit their profile information
- **Profile Fields**:
  - Username (unique, cannot be changed)
  - Full Name (optional)
  - Email (optional)
  - Role (user or admin)
  - Account creation date

### 3. Role-Based Access Control
- **User Role**: Standard access to all financial features
- **Admin Role**: Full access plus user management capabilities
- **First User**: The first registered user automatically becomes an admin

### 4. Admin Panel
- **User Management**: View all registered users
- **Role Assignment**: Admins can promote users to admin or demote to regular user
- **User Statistics**: View total users, admin count, and regular user count
- **User Details**: See username, full name, email, role, and join date for all users

## How to Use

### For New Users

1. **Sign Up**:
   - Click "Sign up" link on the login page
   - Enter a username (letters, numbers, and underscores only)
   - Optionally enter your full name and email
   - Create a password (minimum 6 characters)
   - Confirm your password
   - Click "Create Account"

2. **First User Becomes Admin**:
   - The first user to register automatically gets admin privileges
   - Subsequent users get standard user role by default

### For Existing Users

1. **Sign In**:
   - Enter your username
   - Enter your password
   - Click "Sign In"

2. **Access Your Profile**:
   - Click on your avatar in the top-right corner
   - Select "Profile" from the dropdown menu
   - View or edit your profile information

3. **Sign Out**:
   - Click on your avatar in the top-right corner
   - Select "Sign Out" from the dropdown menu

### For Administrators

1. **Access Admin Panel**:
   - Click on your avatar in the top-right corner
   - Select "Admin Panel" from the dropdown menu

2. **Manage Users**:
   - View all registered users in the table
   - Change user roles using the dropdown in the "Actions" column
   - Monitor user statistics in the dashboard cards

## Technical Implementation

### Database Schema

**profiles table**:
- `id` (uuid): Primary key, references auth.users
- `username` (text): Unique username
- `email` (text): Optional email address
- `full_name` (text): Optional full name
- `avatar_url` (text): Optional avatar URL
- `role` (user_role enum): Either 'user' or 'admin'
- `created_at` (timestamptz): Account creation timestamp
- `updated_at` (timestamptz): Last update timestamp

### Security Features

1. **Row Level Security (RLS)**:
   - Enabled on profiles table
   - Users can view and edit their own profile
   - Admins can view and edit all profiles
   - Role changes are restricted

2. **Auto-sync Trigger**:
   - Automatically creates profile when user confirms account
   - First user gets admin role
   - Subsequent users get user role

3. **Password Requirements**:
   - Minimum 6 characters
   - Stored securely using Supabase Auth

4. **Username Validation**:
   - Only letters, numbers, and underscores allowed
   - Must be unique across all users

### Protected Routes

The following routes require authentication:
- `/` (Dashboard)
- `/expenses`
- `/budgets`
- `/goals`
- `/settings`
- `/profile`
- `/admin` (admin only)

Public routes (no authentication required):
- `/login`
- `/signup`

### Components

1. **AuthContext** (`src/contexts/AuthContext.tsx`):
   - Manages authentication state
   - Provides auth methods (signUp, signIn, signOut, updateProfile)
   - Handles user and profile data

2. **RouteGuard** (`src/components/common/RouteGuard.tsx`):
   - Protects routes from unauthorized access
   - Redirects unauthenticated users to login
   - Redirects authenticated users away from login/signup

3. **Header** (`src/components/common/Header.tsx`):
   - Shows user avatar and dropdown menu
   - Displays login status
   - Provides quick access to profile and admin panel

### Pages

1. **Login** (`src/pages/Login.tsx`):
   - Username and password input
   - Link to signup page
   - Error handling with toast notifications

2. **Signup** (`src/pages/Signup.tsx`):
   - Registration form with validation
   - Username, password, email, and full name fields
   - Auto-login after successful registration

3. **Profile** (`src/pages/Profile.tsx`):
   - View profile information
   - Edit full name and email
   - Account statistics

4. **Admin** (`src/pages/Admin.tsx`):
   - User management table
   - Role assignment
   - User statistics dashboard

## Important Notes

1. **First User**: Make sure to register the first user carefully, as they will have admin privileges.

2. **Username Format**: Usernames can only contain letters, numbers, and underscores. Choose carefully as usernames cannot be changed.

3. **Email Verification**: Email verification is disabled for this system. Users are automatically logged in after registration.

4. **Password Security**: Passwords are securely stored and managed by Supabase Auth. Never share your password.

5. **Admin Responsibilities**: Admins should carefully manage user roles and only promote trusted users to admin status.

## Troubleshooting

### Cannot Login
- Verify your username and password are correct
- Usernames are case-sensitive
- Make sure you're using your username, not your email

### Cannot Access Admin Panel
- Only users with admin role can access the admin panel
- The first registered user automatically becomes admin
- Contact an existing admin to promote your account

### Profile Not Loading
- Check your internet connection
- Try refreshing the page
- Sign out and sign back in

### Cannot Update Profile
- Make sure you're not trying to change your username (not allowed)
- Check that email format is valid
- Try again or contact support

## API Reference

### AuthContext Methods

```typescript
// Sign up a new user
await signUp(username, password, email?, fullName?)

// Sign in existing user
await signIn(username, password)

// Sign out current user
await signOut()

// Update profile information
await updateProfile({ full_name, email })

// Refresh profile data
await refreshProfile()
```

### Profile API

```typescript
// Get user profile
const profile = await profileApi.getProfile(userId)

// Update profile
const updated = await profileApi.updateProfile(userId, updates)

// Get all profiles (admin only)
const profiles = await profileApi.getAllProfiles()

// Update user role (admin only)
await profileApi.updateUserRole(userId, role)
```

## Future Enhancements

Possible future improvements:
- Password reset functionality
- Email verification option
- Two-factor authentication
- Profile picture upload
- User activity logs
- Account deletion
- Bulk user management
- Export user data
