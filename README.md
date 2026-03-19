# Brewsday ☕

A coffee shop review social network built with Next.js, Clerk, Supabase and Radix UI.

## Requirements achieved
- User sign-up and login with Clerk
- Error and not-found pages
- Radix UI Avatar and Dialog components
- User profile with biography
- Reviews associated with Clerk userId
- Delete own reviews
- Public user profiles at /user/[userId]
- Not-found page for missing profiles

## Goals not achieved
- Full production deployment due to Clerk requiring DNS configuration for .vercel.app domains

## Reflection
The most challenging part was version compatibility between Next.js 16, Clerk v7 and Turbopack. The Supabase integration was straightforward once the await on auth() was correctly applied.
