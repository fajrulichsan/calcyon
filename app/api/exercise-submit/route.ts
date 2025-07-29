import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = 'https://ztxuemfkctluybbmkrzi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0eHVlbWZrY3RsdXliYm1rcnppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI0Mjg3NTcsImV4cCI6MjA2ODAwNDc1N30.mbcGEjWNxVFqnyffUKvoUAR_NHE7BgQptIXW1eUmx54';

const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(req: NextRequest) {
    try {
      const { userId, materiName, no, userAnswer, point } = await req.json();
  
      const { data: existingData, error: checkError } = await supabase
        .from('exercise')
        .select('id')
        .eq('user_id', userId)
        .eq('materi_name', materiName)
        .eq('no', no)
        .eq('is_delete', false)
        .limit(1)
        .maybeSingle();
  
      if (checkError) {
        console.error('Error checking existing:', checkError);
        return NextResponse.json({ error: 'Check failed' }, { status: 500 });
      }
  
      if (existingData) {
        // UPDATE
        const { error: updateError } = await supabase
          .from('exercise')
          .update({ user_answer: userAnswer, point })
          .eq('id', existingData.id);
  
        if (updateError) {
          return NextResponse.json({ error: 'Update failed' }, { status: 500 });
        }
  
        return NextResponse.json({ success: 'updated' });
      } else {
        // INSERT
        const { error: insertError } = await supabase
          .from('exercise')
          .insert([
            {
              user_id: userId,
              materi_name: materiName,
              no,
              user_answer: userAnswer,
              point,
              is_delete: false,
            },
          ]);
  
        if (insertError) {
          return NextResponse.json({ error: 'Insert failed' }, { status: 500 });
        }
  
        return NextResponse.json({ success: 'inserted' });
      }
    } catch (err) {
      console.error('Unexpected error:', err);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }
  
