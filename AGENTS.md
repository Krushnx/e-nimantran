<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
# AGENTS.md

## Project Name

Event Website Platform

## Objective

Build an MVP platform that allows users to create a beautiful event website within 5 minutes.

User Flow:

Choose Template → Fill Form → Upload Photos → Create Website → Generate QR Code → Share Link

## Current Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* MongoDB Atlas
* Cloudinary
* Vercel

## Development Philosophy

* Build MVP first
* Avoid overengineering
* Mobile-first design
* Reusable components
* Clean UI
* Fast page load
* Production-ready code

## MVP Scope

Users should be able to:

1. Visit landing page
2. Select template
3. Fill event details
4. Upload cover image
5. Upload gallery images
6. Generate event website
7. Get QR code
8. Share event link

## Not In MVP

* Authentication
* Payments
* Admin dashboard
* Analytics
* Multiple organizers
* Email notifications
* RSVP management
* Guest management

## Templates

Supported templates:

* Traditional
* Modern
* Premium

Templates should be implemented as reusable React components.

## Dynamic Routing

Use:

/event/[slug]

Example:

/event/virat-anushka

## Database

MongoDB Atlas

Use Mongoose models.

## Image Storage

Cloudinary

Store only image URLs in MongoDB.

## Code Standards

* Use TypeScript
* Use async/await
* Use server components where appropriate
* Use route handlers for APIs
* Avoid unnecessary dependencies
* Create reusable UI components
* Keep folder structure clean

## Expected Folder Structure


├── app/
├── components/
├── lib/
├── models/
├── types/
└── utils/

## UI Guidelines

* Elegant and premium look
* Responsive on mobile and desktop
* Consistent spacing
* Good typography
* Modern card-based layouts

Whenever implementing a feature, prioritize simplicity and MVP delivery speed.
