const supabaseUrl = 'https://hhwybkzajhddigwlejdh.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhod3lia3phamhkZGlnd2xlamRoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5MzA1NjIsImV4cCI6MjA5NTUwNjU2Mn0.XcxeWHp89iyxZNnGcsdy6Kr9AGHX_PYCx8HYdh_76PU'

const supabaseClient = supabase.createClient(
    supabaseUrl,
    supabaseKey
)