# AI Innovation Website - Setup Instructions

This website includes a public-facing site and an admin panel for managing products and team members.

## Database Setup

The database migration file is located at `supabase/migrations/001_initial_schema.sql`.

To apply the migration:

1. Go to your Supabase project dashboard: https://supabase.com/dashboard
2. Navigate to the SQL Editor
3. Copy the entire contents of `supabase/migrations/001_initial_schema.sql`
4. Paste it into the SQL Editor
5. Click "Run" to execute the migration

This will create:
- `products` table with sample data
- `team_members` table with sample data
- Row Level Security (RLS) policies for both tables

## Admin Panel Access

### Creating an Admin User

1. Go to your Supabase project dashboard
2. Navigate to Authentication → Users
3. Click "Add User"
4. Enter email and password for your admin account
5. Click "Create User"

### Accessing the Admin Panel

1. Navigate to `/adminpanel` on your website
2. Login with the credentials you created
3. You'll be redirected to `/adminpanel/dashboard`

## Admin Panel Features

### Products Management
- Create, edit, and delete products
- Toggle product visibility (active/inactive)
- Set display order
- Organize by category (Tax AI or Data Augmentation Suite)
- Upload product images via URL

### Team Members Management
- Create, edit, and delete team members
- Toggle member visibility (active/inactive)
- Set display order
- Add social media links (LinkedIn, Twitter, Website)
- Upload profile photos via URL

## Website Structure

### Public Pages
- **Home (`/`)**: Main landing page with all sections
- **Hero**: Science-Driven AI Innovation banner
- **Project-O**: Information about the AI engine
- **Products**: Dynamic product showcase from database
- **Data Augmentation Suite**: Additional product features
- **Team**: Dynamic team member showcase from database

### Admin Routes
- **`/adminpanel`**: Admin login page
- **`/adminpanel/dashboard`**: Protected admin dashboard (requires authentication)

## Technology Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Icons**: Lucide React

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Notes

- The admin panel uses Supabase Authentication
- All data is stored in Supabase PostgreSQL database
- RLS policies ensure secure data access
- Images are loaded via external URLs (use Pexels or similar stock photo services)
