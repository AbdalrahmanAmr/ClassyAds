/*
  # Classified Ads Platform Schema

  ## Overview
  Creates the complete database structure for a classified ads platform with categories,
  ads, user profiles, and favorites functionality.

  ## New Tables
  
  ### `categories`
  Stores ad categories (Cars, Real Estate, Electronics, Jobs, Services, Pets)
  - `id` (uuid, primary key)
  - `name` (text, unique) - Category name
  - `slug` (text, unique) - URL-friendly identifier
  - `icon` (text) - Icon name for UI
  - `created_at` (timestamptz)

  ### `ads`
  Main table for classified advertisements
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key) - References auth.users
  - `category_id` (uuid, foreign key) - References categories
  - `title` (text) - Ad title
  - `description` (text) - Detailed description
  - `price` (decimal) - Listed price
  - `location` (text) - Geographic location
  - `images` (text[]) - Array of image URLs
  - `is_featured` (boolean) - Premium/featured status
  - `status` (text) - active, sold, expired
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `profiles`
  Extended user profile information
  - `id` (uuid, primary key) - References auth.users
  - `full_name` (text)
  - `phone` (text)
  - `avatar_url` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `favorites`
  User's saved/favorited ads
  - `id` (uuid, primary key)
  - `user_id` (uuid, foreign key) - References auth.users
  - `ad_id` (uuid, foreign key) - References ads
  - `created_at` (timestamptz)

  ## Security
  
  ### Row Level Security (RLS)
  All tables have RLS enabled with appropriate policies:
  
  #### Categories Table
  - Public read access (anyone can view categories)
  
  #### Ads Table
  - Public read access for active ads
  - Authenticated users can create ads
  - Users can update/delete their own ads
  
  #### Profiles Table
  - Users can read all profiles (for seller info)
  - Users can update only their own profile
  
  #### Favorites Table
  - Users can view only their own favorites
  - Users can add/remove their own favorites

  ## Indexes
  - Indexes on foreign keys for performance
  - Index on ad status and featured flag for filtering
  - Index on category slug for fast lookups
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  icon text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create ads table
CREATE TABLE IF NOT EXISTS ads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  category_id uuid REFERENCES categories(id) ON DELETE RESTRICT NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  price decimal(10,2) NOT NULL,
  location text NOT NULL,
  images text[] DEFAULT '{}',
  is_featured boolean DEFAULT false,
  status text DEFAULT 'active' CHECK (status IN ('active', 'sold', 'expired')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  ad_id uuid REFERENCES ads(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, ad_id)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_ads_user_id ON ads(user_id);
CREATE INDEX IF NOT EXISTS idx_ads_category_id ON ads(category_id);
CREATE INDEX IF NOT EXISTS idx_ads_status ON ads(status);
CREATE INDEX IF NOT EXISTS idx_ads_is_featured ON ads(is_featured);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_ad_id ON favorites(ad_id);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE ads ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Categories policies (public read)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  USING (true);

-- Ads policies
CREATE POLICY "Anyone can view active ads"
  ON ads FOR SELECT
  USING (status = 'active');

CREATE POLICY "Authenticated users can create ads"
  ON ads FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own ads"
  ON ads FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own ads"
  ON ads FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Profiles policies
CREATE POLICY "Anyone can view profiles"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Favorites policies
CREATE POLICY "Users can view their own favorites"
  ON favorites FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can add favorites"
  ON favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove their favorites"
  ON favorites FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Insert default categories
INSERT INTO categories (name, slug, icon) VALUES
  ('Cars', 'cars', 'Car'),
  ('Real Estate', 'real-estate', 'Home'),
  ('Electronics', 'electronics', 'Smartphone'),
  ('Jobs', 'jobs', 'Briefcase'),
  ('Services', 'services', 'Wrench'),
  ('Pets', 'pets', 'PawPrint')
ON CONFLICT (slug) DO NOTHING;