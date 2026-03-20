import { NextRequest, NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { action, ids, reason } = body;

  if (!action || !ids || !Array.isArray(ids) || ids.length === 0) {
    return NextResponse.json(
      { error: 'Missing required fields: action, ids (non-empty array)' },
      { status: 400 }
    );
  }

  if (!['approve', 'reject'].includes(action)) {
    return NextResponse.json(
      { error: 'Invalid action. Must be "approve" or "reject"' },
      { status: 400 }
    );
  }

  const updates: Record<string, unknown> = {
    status: action === 'approve' ? 'approved' : 'rejected',
    updated_at: new Date().toISOString(),
  };

  if (action === 'reject' && reason) {
    updates.rejection_reason = reason;
  }

  const { data, error } = await getSupabase()
    .from('posts')
    .update(updates)
    .in('id', ids)
    .select();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    updated: data?.length || 0,
    posts: data,
  });
}
