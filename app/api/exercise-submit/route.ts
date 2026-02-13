import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = 'https://ztxuemfkctluybbmkrzi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0eHVlbWZrY3RsdXliYm1rcnppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI0Mjg3NTcsImV4cCI6MjA2ODAwNDc1N30.mbcGEjWNxVFqnyffUKvoUAR_NHE7BgQptIXW1eUmx54';

const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(req: NextRequest) {
    try {
      const { userId, materiName, no, userAnswer, point } = await req.json();

      console.log('Exercise submit request:', {
        userId,
        materiName,
        no,
        point,
        hasImages: userAnswer?.image?.length || 0
      });

      if (!userId) {
        console.error('Missing userId');
        return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
      }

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
        return NextResponse.json({ error: 'Check failed', details: checkError.message }, { status: 500 });
      }

      if (existingData) {
        // UPDATE
        console.log('Updating existing exercise:', existingData.id);
        const { error: updateError } = await supabase
          .from('exercise')
          .update({ user_answer: userAnswer, point })
          .eq('id', existingData.id);

        if (updateError) {
          console.error('Update error:', updateError);
          return NextResponse.json({ error: 'Update failed', details: updateError.message }, { status: 500 });
        }

        console.log('Exercise updated successfully');
        return NextResponse.json({ success: 'updated' });
      } else {
        // INSERT
        console.log('Inserting new exercise');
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
          console.error('Insert error:', insertError);
          return NextResponse.json({ error: 'Insert failed', details: insertError.message }, { status: 500 });
        }

        console.log('Exercise inserted successfully');
        return NextResponse.json({ success: 'inserted' });
      }
    } catch (err: any) {
      console.error('Unexpected error:', {
        message: err?.message,
        stack: err?.stack
      });
      return NextResponse.json({ error: 'Internal Server Error', details: err?.message }, { status: 500 });
    }
  }
  
