-- RivenFi Landing Page Database Schema
-- Run this SQL in your Supabase SQL Editor to create the necessary tables

-- Create consumers waitlist table
CREATE TABLE IF NOT EXISTS consumers_waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  program TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create merchants waitlist table
CREATE TABLE IF NOT EXISTS merchants_waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  volume TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_consumers_email ON consumers_waitlist(email);
CREATE INDEX IF NOT EXISTS idx_merchants_email ON merchants_waitlist(email);
CREATE INDEX IF NOT EXISTS idx_consumers_created_at ON consumers_waitlist(created_at);
CREATE INDEX IF NOT EXISTS idx_merchants_created_at ON merchants_waitlist(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE consumers_waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE merchants_waitlist ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public inserts (for the waitlist forms)
-- But only allow reads with service role (or authenticated users if needed)
CREATE POLICY "Allow public inserts on consumers_waitlist"
  ON consumers_waitlist FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public inserts on merchants_waitlist"
  ON merchants_waitlist FOR INSERT
  TO anon
  WITH CHECK (true);

-- Optional: Add comments to tables
COMMENT ON TABLE consumers_waitlist IS 'Stores consumer waitlist signups from the landing page';
COMMENT ON TABLE merchants_waitlist IS 'Stores merchant partnership inquiries from the landing page';

