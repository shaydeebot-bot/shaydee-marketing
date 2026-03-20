import { NextRequest, NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const status = searchParams.get('status');
  const project = searchParams.get('project');
  const platform = searchParams.get('platform');
  const dateFrom = searchParams.get('date_from');
  const dateTo = searchParams.get('date_to');

  let query = getSupabase()
    .from('posts')
    .select('*')
    .order('scheduled_date', { ascending: true })
    .order('scheduled_time', { ascending: true });

  if (status) {
    query = query.eq('status', status);
  }
  if (project) {
    query = query.ilike('project', project);
  }
  if (platform) {
    query = query.ilike('platform', platform);
  }
  if (dateFrom) {
    query = query.gte('scheduled_date', dateFrom);
  }
  if (dateTo) {
    query = query.lte('scheduled_date', dateTo);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ posts: data });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { project, platform, content, scheduled_date, scheduled_time, media_description, status } = body;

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
      status: status || 'pending',
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ post: data }, { status: 201 });
}
