import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://ffmohxintyidjhvvxecp.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmbW9oeGludHlpZGpodnZ4ZWNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2Nzg5MzUsImV4cCI6MjA3MDI1NDkzNX0.hwiEZSAVqkiyaQBOWj03Zl4_P61gnuUx_c8hLOiY1H0";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
