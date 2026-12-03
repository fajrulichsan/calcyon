import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ztxuemfkctluybbmkrzi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0eHVlbWZrY3RsdXliYm1rcnppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI0Mjg3NTcsImV4cCI6MjA2ODAwNDc1N30.mbcGEjWNxVFqnyffUKvoUAR_NHE7BgQptIXW1eUmx54';

const supabase = createClient(supabaseUrl, supabaseKey);

export const GET = async () => {
    const { data, error } = await supabase
        .from('exercise')
        .select(`
            id,
            user_id,
            no,
            materi_name,
            point,
            user_answer,
            users (
            full_name
            )
        `)
        .eq('is_delete', false)
        .order('user_id', { ascending: true })
        .order('no', { ascending: true });
  
    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
    }

  
    const formatted = data.map((row) => ({
      id: row.id,
      user_id: row.user_id,
      user_name: (row.users as { full_name?: string })?.full_name || 'Unknown',
      materi_name: row.materi_name,
      no: row.no,
      point: row.point,
      user_answer: row.user_answer,
    }));
  
    return NextResponse.json(formatted);
  };


// Soft delete: tandai semua jawaban user untuk satu materi sebagai is_delete = true
export const PATCH = async (req: NextRequest) => {
  try {
    const { user_id, materi_name } = await req.json();

    if (!user_id || !materi_name) {
      return NextResponse.json({ error: 'user_id dan materi_name wajib diisi' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('exercise')
      .update({ is_delete: true, updated_at: new Date().toISOString() })
      .eq('user_id', user_id)
      .eq('materi_name', materi_name)
      .eq('is_delete', false)
      .select('id');

    if (error) {
      console.error('Supabase soft delete error:', error);
      return NextResponse.json({ error: 'Gagal menghapus data' }, { status: 500 });
    }

    return NextResponse.json({ deleted: data?.length || 0 });
  } catch (err) {
    console.error('Soft delete error:', err);
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
};
