import { createClient } from "@supabase/supabase-js";


export const supabase = createClient(
    'https://rhekuxutayqosuxpygmn.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJoZWt1eHV0YXlxb3N1eHB5Z21uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyNzEyOTQsImV4cCI6MjA4NTg0NzI5NH0.A9PueL_wnU6YkDpwavsgqIu8gD3ay9c-i-UQsIk7eYk'
)