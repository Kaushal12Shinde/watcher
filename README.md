# Watcher

A responsive movie and series library built using Next.js, TypeScript, Tailwind CSS, and powered by the OMDb API. Features include real-time search with debounce, filtering, pagination, and detailed views—all optimized for smooth user experience across devices.

---

## Features
 
### Search & Display

- **Real-Time Search**: Users can search movies or series by name.
- **Debounced API Calls**: Search input is debounced to minimize unnecessary API requests.
- **Paginated Results**: Each page displays 10 results, custom pagination logic implemented to fetch additional results seamlessly.
- **Result Cards**: Each item displays - Poster image, Title, Type (Movie or Series), Release Year.
- **Tab-based View**: Switch between Ongoing, Done, and Overdue tasks.

### Filters

- **Type Filter**: Users can filter search results by Movie, Series

### Movie Details (Bonus Feature)

- On clicking a result card, a modal appears with:
    - Full Title
    - Poster
    - Genre
    - Year
    - PLot

### UI/UX Highlights
- Smooth Transitions: 
    - Hover effects for interactive feedback.
    - Pagination animations for seamless navigation.

- Responsive Design:
    - Fully responsive across mobile, tablet, and desktop views.

- Skeleton Loaders:
    - Placeholder UI while data is being fetched from the API.

