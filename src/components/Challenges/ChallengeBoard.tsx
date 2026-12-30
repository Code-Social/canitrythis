import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Filter, Grid, List, RotateCcw } from 'lucide-react';
import { ChallengeCard, Challenge } from './ChallengeCard';

interface ChallengeBoardProps {
  onChallengeSelect: (challenge: Challenge) => void;
}

const mockChallenges: Challenge[] = [
  {
    id: '1',
    title: 'Design a Mobile App Onboarding Flow',
    description:
      'Create a 3-screen onboarding experience for a fitness tracking app. Focus on user engagement and clear value proposition.',
    domain: 'Design',
    difficulty: 'Medium',
    estimatedTime: '2-4 hours',
    participants: 234,
    rating: 4.7,
    tags: ['UI/UX', 'Mobile', 'Figma', 'Onboarding'],
  },
  {
    id: '2',
    title: 'Build a Real-Time Chat Application',
    description:
      'Develop a chat app using WebSockets. Include user authentication, message history, and typing indicators.',
    domain: 'Development',
    difficulty: 'Hard',
    estimatedTime: '6-8 hours',
    participants: 156,
    rating: 4.8,
    tags: ['React', 'Node.js', 'WebSocket', 'Real-time'],
  },
  {
    id: '3',
    title: 'Write a Technical Blog Post',
    description:
      'Explain a complex programming concept to beginners. Make it engaging with examples and practical applications.',
    domain: 'Writing',
    difficulty: 'Easy',
    estimatedTime: '1-2 hours',
    participants: 89,
    rating: 4.5,
    tags: ['Technical Writing', 'Blog', 'Tutorial'],
  },
  {
    id: '4',
    title: 'Analyze E-commerce Sales Data',
    description:
      'Use Python to analyze a real e-commerce dataset. Create visualizations and provide actionable insights.',
    domain: 'Data',
    difficulty: 'Medium',
    estimatedTime: '3-5 hours',
    participants: 67,
    rating: 4.6,
    tags: ['Python', 'Pandas', 'Visualization', 'Analysis'],
  },
  {
    id: '5',
    title: 'Create a Brand Identity System',
    description:
      'Design a complete brand identity for a sustainable fashion startup, including logo, colors, and guidelines.',
    domain: 'Design',
    difficulty: 'Hard',
    estimatedTime: '8-12 hours',
    participants: 123,
    rating: 4.9,
    tags: ['Branding', 'Logo Design', 'Brand Guidelines'],
  },
  {
    id: '6',
    title: 'Build a REST API with Authentication',
    description:
      'Create a secure REST API for a task management system. Include JWT authentication and proper error handling.',
    domain: 'Development',
    difficulty: 'Medium',
    estimatedTime: '4-6 hours',
    participants: 198,
    rating: 4.4,
    tags: ['API', 'Node.js', 'JWT', 'Authentication'],
  },
];

type SortOption = 'newest' | 'popular' | 'rating';

const VALID_SORT_OPTIONS: readonly SortOption[] = ['newest', 'popular', 'rating'];

function getInitialSort(): SortOption {
  if (typeof window === 'undefined') return 'newest';
  const param = new URLSearchParams(window.location.search).get('sort');
  return VALID_SORT_OPTIONS.includes(param as SortOption) ? (param as SortOption) : 'newest';
}

function getCreatedTimestamp(challenge: Challenge, fallbackIndex: number): number {
  if (challenge.createdAt) {
    const parsed = Date.parse(challenge.createdAt);
    if (!Number.isNaN(parsed)) return parsed;
  }
  const numericId = Number(challenge.id);
  return Number.isFinite(numericId) ? numericId : fallbackIndex;
}

export const ChallengeBoard: React.FC<ChallengeBoardProps> = ({ onChallengeSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>(getInitialSort);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [bookmarkedChallenges, setBookmarkedChallenges] = useState<Set<string>>(new Set());

  // Load bookmarks safely
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bookmarkedChallenges');
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setBookmarkedChallenges(new Set(parsed as string[]));
        }
      }
    } catch (err) {
      // corrupted localStorage; ignore and reset
      console.warn('Failed to parse bookmarkedChallenges from localStorage:', err);
      localStorage.removeItem('bookmarkedChallenges');
      setBookmarkedChallenges(new Set());
    }
  }, []);

  // Persist bookmarks
  useEffect(() => {
    try {
      localStorage.setItem('bookmarkedChallenges', JSON.stringify(Array.from(bookmarkedChallenges)));
    } catch (err) {
      console.warn('Failed to save bookmarkedChallenges to localStorage:', err);
    }
  }, [bookmarkedChallenges]);

  // Sync sort parameter to URL without reloading or clobbering other query params
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('sort', sortBy);
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }, [sortBy]);

  useEffect(() => {
    const handlePopState = () => {
      setSortBy(getInitialSort());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const domains = ['All', 'Design', 'Development', 'Writing', 'Data', 'Creative'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  // Filter and sort (memoized, non-mutating, stable)
  const filteredChallenges = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const filtered = mockChallenges
      .map((challenge, index) => ({ challenge, index }))
      .filter(({ challenge }) => {
        const matchesSearch =
          !q ||
          challenge.title.toLowerCase().includes(q) ||
          challenge.description.toLowerCase().includes(q) ||
          challenge.tags.some((tag) => tag.toLowerCase().includes(q));

        const matchesDomain = selectedDomain === 'All' || challenge.domain === selectedDomain;
        const matchesDifficulty = selectedDifficulty === 'All' || challenge.difficulty === selectedDifficulty;

        return matchesSearch && matchesDomain && matchesDifficulty;
      });

    return filtered
      .sort((a, b) => {
        if (sortBy === 'popular') {
          const popA = typeof a.challenge.participants === 'number' ? a.challenge.participants : -Infinity;
          const popB = typeof b.challenge.participants === 'number' ? b.challenge.participants : -Infinity;
          if (popB !== popA) return popB - popA;
        } else if (sortBy === 'rating') {
          const ratA = typeof a.challenge.rating === 'number' ? a.challenge.rating : -Infinity;
          const ratB = typeof b.challenge.rating === 'number' ? b.challenge.rating : -Infinity;
          if (ratB !== ratA) return ratB - ratA;
        } else {
          const dateA = getCreatedTimestamp(a.challenge, a.index);
          const dateB = getCreatedTimestamp(b.challenge, b.index);
          if (dateB !== dateA) return dateB - dateA;
        }
        return a.index - b.index;
      })
      .map(({ challenge }) => challenge);
  }, [searchTerm, selectedDomain, selectedDifficulty, sortBy]);

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedDomain('All');
    setSelectedDifficulty('All');
  }, []);

  const hasActiveFilters =
    searchTerm.trim() !== '' || selectedDomain !== 'All' || selectedDifficulty !== 'All';

  // Bookmark handler (stable identity)
  const handleBookmark = useCallback((challengeId: string) => {
    setBookmarkedChallenges((prev) => {
      const next = new Set(prev);
      if (next.has(challengeId)) next.delete(challengeId);
      else next.add(challengeId);
      return next;
    });
  }, []);

  const challengesWithBookmarks = useMemo(
    () =>
      filteredChallenges.map((challenge) => ({
        ...challenge,
        isBookmarked: bookmarkedChallenges.has(challenge.id),
      })),
    [filteredChallenges, bookmarkedChallenges]
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">Challenge Board</h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Explore real-world challenges and level up your skills</p>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 mb-8 transition-colors duration-300">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="relative w-full lg:flex-1 lg:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" aria-hidden="true" />
              <input
                type="text"
                aria-label="Search challenges"
                placeholder="Search challenges..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-shadow duration-200"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <select
                aria-label="Filter by domain"
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="flex-1 sm:flex-initial min-w-[140px] px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-200"
              >
                {domains.map((domain) => (
                  <option key={domain} value={domain}>
                    {domain} Domain
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by difficulty"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="flex-1 sm:flex-initial min-w-[120px] px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-200"
              >
                {difficulties.map((difficulty) => (
                  <option key={difficulty} value={difficulty}>
                    {difficulty === 'All' ? 'All Levels' : difficulty}
                  </option>
                ))}
              </select>

              <select
                aria-label="Sort challenges"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="flex-1 sm:flex-initial min-w-[130px] px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors duration-200"
              >
                <option value="newest">Newest</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Top Rated</option>
              </select>

              <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden ml-auto sm:ml-0" role="group" aria-label="View mode">
                <button
                  type="button"
                  aria-pressed={viewMode === 'grid'}
                  aria-label="Grid view"
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors duration-200 ${viewMode === 'grid' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                  title="Grid view"
                >
                  <Grid className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'list'}
                  aria-label="List view"
                  onClick={() => setViewMode('list')}
                  className={`p-2 transition-colors duration-200 ${viewMode === 'list' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                  title="List view"
                >
                  <List className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Showing {challengesWithBookmarks.length} of {mockChallenges.length} challenges
            </p>
          </div>
        </div>

        {/* Challenge Grid */}
        <div className={`grid gap-6 items-stretch ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {challengesWithBookmarks.length > 0 ? (
            challengesWithBookmarks.map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} onSelect={onChallengeSelect} onBookmark={handleBookmark} />
            ))
          ) : (
            <div
              role="status"
              aria-live="polite"
              className="col-span-full bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm text-center py-12 px-6 sm:py-16"
            >
              <div className="w-14 h-14 rounded-full bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center mx-auto mb-4">
                <Filter className="h-7 w-7 text-purple-600 dark:text-purple-400" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                No challenges found
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-6">
                No challenges match your current search or filter criteria. Try adjusting your keywords or resetting your filters.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                >
                  <RotateCcw className="h-4 w-4 mr-2" aria-hidden="true" />
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
