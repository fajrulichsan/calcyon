import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const supabaseUrl = 'https://ztxuemfkctluybbmkrzi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0eHVlbWZrY3RsdXliYm1rcnppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI0Mjg3NTcsImV4cCI6MjA2ODAwNDc1N30.mbcGEjWNxVFqnyffUKvoUAR_NHE7BgQptIXW1eUmx54';

const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('logs')
      .insert([
        {
          source: 'ping-job',
          message: 'Ping Supabase berhasil'
        },
      ]);

    if (error) throw error;

    return NextResponse.json({ message: 'Inserted log successfully', data });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
