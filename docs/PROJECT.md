# Event Website Platform - Product Requirements Document

## Vision

Create a platform where anyone can generate a personalized event website within 5 minutes.

The generated website becomes a modern alternative to traditional invitation cards and PDF invites.

---

# Supported Event Types

* Wedding
* Engagement
* Birthday
* Housewarming
* Baby Shower
* Reunion
* Trek Events
* Corporate Events

---

# User Journey

## Step 1

User visits landing page.

Sections:

* Hero
* Template Showcase
* How It Works
* Pricing
* Demo Websites
* Contact

---

## Step 2

User selects a template.

Available templates:

### Traditional

Indian-inspired design.

### Modern

Clean and minimal.

### Premium

Luxury and elegant design.

---

## Step 3

User fills event details.

Fields:

### Basic Information

* Event Name
* Host Name(s)
* Event Date
* Event Time
* Venue
* Description

### Media

* Cover Image
* Gallery Images

### Contact Information

* Contact Number
* Email

### Optional Social Links

* Instagram
* Facebook

---

## Step 4

System creates event.

Generates:

* Unique slug
* Event website page

Example:

/event/virat-anushka

---

## Step 5

Generate QR Code

User receives:

* Event website URL
* Downloadable QR code
* WhatsApp share option

---

# Event Data Model

Event

* title
* slug
* template
* hostNames
* date
* time
* venue
* description
* coverImage
* galleryImages
* contactNumber
* email
* instagram
* facebook
* createdAt

---

# Cloudinary

Store:

* Cover Images
* Gallery Images

Store only URLs inside MongoDB.

---

# Template Architecture

Each template should be a reusable React component.

Examples:

* TraditionalTemplate.tsx
* ModernTemplate.tsx
* PremiumTemplate.tsx

Template rendered dynamically based on event.template value.

---

# Dynamic Event Rendering

Route:

/event/[slug]

Flow:

1. Read slug
2. Fetch event from MongoDB
3. Determine template
4. Render selected template

---

# SEO and Social Sharing

Every event page should support:

Open Graph Tags:

* og:title
* og:description
* og:image

This ensures WhatsApp, Facebook, and social platforms show attractive previews.

---

# QR Code

Generate QR code automatically after event creation.

QR should point directly to:

https://domain.com/event/[slug]

---

# MVP Success Criteria

A user should be able to:

1. Open website
2. Choose template
3. Fill details
4. Upload images
5. Create event
6. Receive website link
7. Receive QR code

All within 5 minutes.

---

# Future Features (Post MVP)

* Authentication
* Dashboard
* RSVP
* Guest Lists
* Payment Integration
* Custom Domains
* Event Analytics
* Event Editing
* Event Expiry
* Multiple Organizers
* Premium Themes

These features should not influence MVP architecture decisions.
