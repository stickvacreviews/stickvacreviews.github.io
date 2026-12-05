export const REVIEW_CATEGORIES = [
  { id: 'all', label: 'All 7 Reviews' },
  { id: 'flagship', label: 'Top Picks & Flagship' },
  { id: 'pet-hair', label: 'Pet Hair' },
  { id: 'lightweight', label: 'Lightweight & Senior-Friendly' },
  { id: 'hardwood', label: 'Hardwood & Tile' },
  { id: 'budget', label: 'Value & Budget' },
];

export function filterReviews(reviews, category = 'all') {
  if (!Array.isArray(reviews)) return [];
  const normalized = String(category || 'all').trim().toLowerCase();
  if (!normalized || normalized === 'all') {
    return [...reviews].sort((a, b) => a.rank - b.rank);
  }
  return reviews
    .filter((item) => Array.isArray(item.categories) && item.categories.includes(normalized))
    .sort((a, b) => a.rank - b.rank);
}

export function getFeaturedPicks(reviews) {
  if (!Array.isArray(reviews)) return [];
  return reviews
    .filter((item) => item.featuredPick === true)
    .sort((a, b) => a.rank - b.rank);
}

export function countByCategory(reviews) {
  const counts = { all: Array.isArray(reviews) ? reviews.length : 0 };
  for (const cat of REVIEW_CATEGORIES) {
    if (cat.id === 'all') continue;
    counts[cat.id] = filterReviews(reviews, cat.id).length;
  }
  return counts;
}
