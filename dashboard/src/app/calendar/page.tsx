'use client';

import { useState, useEffect } from 'react';
import type { Post } from '@/lib/supabase';
import CalendarGrid from '@/components/CalendarGrid';

export default function CalendarPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch('/api/posts');
        const data = await res.json();
        setPosts(data.posts || []);
      } catch {
        console.error('Failed to fetch posts');
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Calendar</h1>
        <p className="text-sm text-slate-400 mt-1">View scheduled posts across the week</p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 mb-6 p-3 bg-slate-800/50 rounded-xl">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Projects:</span>
        {[
          { name: 'MentionPulse', color: '#6366f1' },
          { name: 'LearnFlow', color: '#f59e0b' },
          { name: 'BrandNamer', color: '#10b981' },
          { name: 'LinkDrop', color: '#ec4899' },
        ].map((project) => (
          <div key={project.name} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: project.color }}
              aria-hidden="true"
            />
            <span className="text-xs text-slate-400">{project.name}</span>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="flex items-center gap-3 text-slate-400">
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Loading calendar...
          </div>
        </div>
      ) : (
        <CalendarGrid posts={posts} />
      )}
    </div>
  );
}
