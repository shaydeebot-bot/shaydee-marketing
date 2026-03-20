'use client';

import React, { useState } from 'react';
import type { Post } from '@/lib/supabase';
import StatusBadge from './StatusBadge';

const projectColors: Record<string, string> = {
  mentionpulse: '#6366f1',
  learnflow: '#f59e0b',
  brandnamer: '#10b981',
  linkdrop: '#ec4899',
};

const platformIcons: Record<string, React.ReactNode> = {
  twitter: (
    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  reddit: (
    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getWeekDates(baseDate: Date): Date[] {
  const day = baseDate.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(baseDate);
  monday.setDate(baseDate.getDate() + mondayOffset);

  const dates: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates[i] = d;
  }
  return dates;
}

function formatDate(d: Date): string {
  return d.toISOString().split('T')[0];
}

function formatDisplayDate(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

interface CalendarGridProps {
  posts: Post[];
  onPostClick?: (post: Post) => void;
}

export default function CalendarGrid({ posts, onPostClick }: CalendarGridProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [expandedPost, setExpandedPost] = useState<string | null>(null);

  const weekDates = getWeekDates(currentDate);

  const postsByDay: Record<string, Post[]> = {};
  for (const date of weekDates) {
    postsByDay[formatDate(date)] = [];
  }
  for (const post of posts) {
    const key = post.scheduled_date;
    if (postsByDay[key]) {
      postsByDay[key].push(post);
    }
  }

  const goToPrevWeek = () => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() - 7);
    setCurrentDate(d);
  };

  const goToNextWeek = () => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() + 7);
    setCurrentDate(d);
  };

  const goToThisWeek = () => {
    setCurrentDate(new Date());
  };

  const today = formatDate(new Date());

  return (
    <div>
      {/* Week navigation */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={goToPrevWeek}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            aria-label="Previous week"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 className="text-sm font-semibold text-slate-200">
            {formatDisplayDate(weekDates[0])} &mdash; {formatDisplayDate(weekDates[6])}
          </h2>
          <button
            onClick={goToNextWeek}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            aria-label="Next week"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <button
          onClick={goToThisWeek}
          className="px-3 py-1.5 text-xs font-medium bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600/30 rounded-lg transition-colors"
        >
          This Week
        </button>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Day headers */}
        {weekDates.map((date, i) => {
          const isToday = formatDate(date) === today;
          return (
            <div
              key={i}
              className={`text-center py-2 rounded-t-lg text-xs font-semibold ${
                isToday
                  ? 'bg-indigo-600/20 text-indigo-300'
                  : 'bg-slate-800/50 text-slate-400'
              }`}
            >
              <div>{DAY_NAMES[i]}</div>
              <div className={`text-lg font-bold mt-0.5 ${isToday ? 'text-indigo-300' : 'text-slate-300'}`}>
                {date.getDate()}
              </div>
            </div>
          );
        })}

        {/* Day columns with posts */}
        {weekDates.map((date, i) => {
          const dayPosts = postsByDay[formatDate(date)] || [];
          const isToday = formatDate(date) === today;
          return (
            <div
              key={`col-${i}`}
              className={`min-h-[200px] rounded-b-lg p-1.5 space-y-1.5 ${
                isToday
                  ? 'bg-indigo-950/20 border border-indigo-800/30'
                  : 'bg-slate-800/30 border border-slate-700/30'
              }`}
            >
              {dayPosts.map((post) => {
                const color = projectColors[post.project.toLowerCase()] || '#6366f1';
                const icon = platformIcons[post.platform.toLowerCase()];
                const isExpanded = expandedPost === post.id;
                return (
                  <div
                    key={post.id}
                    onClick={() => {
                      setExpandedPost(isExpanded ? null : post.id);
                      onPostClick?.(post);
                    }}
                    className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/50 hover:border-slate-600 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: color }}
                        aria-hidden="true"
                      />
                      <span className="text-[10px] text-slate-500 truncate">{post.project}</span>
                      {icon && <span className="text-slate-500 ml-auto">{icon}</span>}
                    </div>
                    <p className={`text-[11px] text-slate-300 ${isExpanded ? '' : 'line-clamp-2'}`}>
                      {post.content.slice(0, isExpanded ? undefined : 50)}
                      {!isExpanded && post.content.length > 50 ? '...' : ''}
                    </p>
                    {post.scheduled_time && (
                      <div className="text-[10px] text-slate-500 mt-1">{post.scheduled_time}</div>
                    )}
                    {isExpanded && (
                      <div className="mt-2">
                        <StatusBadge status={post.status} />
                      </div>
                    )}
                  </div>
                );
              })}
              {dayPosts.length === 0 && (
                <div className="flex items-center justify-center h-full text-slate-600 text-[10px]">
                  No posts
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
