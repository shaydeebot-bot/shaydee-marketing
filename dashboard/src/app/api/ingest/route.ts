import { NextRequest, NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { project, platform, content, scheduled_date, scheduled_time, media_description } = body;

  if (!project || !platform || !content || !scheduled_date) {
    return NextResponse.json(
      { error: 'Missing required fields: project, platform, content, scheduled_date' },
      { status: 400 }
    );
  }

  const { data, error } = await getSupabase()
    .from('posts')
    .insert({
      project,
      platform,
      content,
      scheduled_date,
      scheduled_time: scheduled_time || null,
      media_description: media_description || null,
      status: 'pending',
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    {
      success: true,
      message: 'Post ingested and queued for approval',
      post: data,
    },
    { status: 201 }
  );
}
