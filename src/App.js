import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import PostModal from './components/PostModal';
import PostsSection from './components/PostsSection';
import './App.css';

const DATA_URL = 'https://cloud.codesupply.co/endpoint/react/data.json';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activePost, setActivePost] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState({});
  const [menuHidden, setMenuHidden] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);

  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchBoxRef = useRef(null);
  const lastScrollRef = useRef(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(DATA_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Failed to load posts.');
        }

        const data = await response.json();
        setPosts(Array.isArray(data) ? data : []);
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setError('Unable to load posts right now. Please try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPosts();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!searchOpen) {
      return undefined;
    }

    searchInputRef.current?.focus();

    function handlePointerDown(event) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);

    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [searchOpen]);

  useEffect(() => {
    const overflowValue = mobileMenuOpen || activePost ? 'hidden' : '';
    document.body.style.overflow = overflowValue;

    return () => {
      document.body.style.overflow = '';
    };
  }, [activePost, mobileMenuOpen]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key !== 'Escape') {
        return;
      }

      setActivePost(null);
      setMobileMenuOpen(false);
      setSearchOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    function updateHeaderHeight() {
      if (!headerRef.current) {
        return;
      }

      const nextHeight = Math.round(headerRef.current.getBoundingClientRect().height);
      setHeaderHeight(nextHeight);
    }

    updateHeaderHeight();

    if (!headerRef.current) {
      return undefined;
    }

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateHeaderHeight);

      return () => window.removeEventListener('resize', updateHeaderHeight);
    }

    const resizeObserver = new ResizeObserver(updateHeaderHeight);
    resizeObserver.observe(headerRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    function handleScroll() {
      const currentScroll = window.scrollY;
      const scrollDelta = currentScroll - lastScrollRef.current;
      const hideThreshold = headerHeight + 200;

      if (currentScroll <= 0) {
        setMenuHidden(false);
        lastScrollRef.current = currentScroll;
        return;
      }

      if (currentScroll <= hideThreshold) {
        setMenuHidden(false);
        lastScrollRef.current = currentScroll;
        return;
      }

      if (Math.abs(scrollDelta) < 4) {
        lastScrollRef.current = currentScroll;
        return;
      }

      if (scrollDelta > 0) {
        setMenuHidden(true);
      } else {
        setMenuHidden(false);
      }

      lastScrollRef.current = currentScroll;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [headerHeight]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = posts.filter((post) => {
    if (!normalizedQuery) {
      return true;
    }

    return `${post.title} ${post.text}`.toLowerCase().includes(normalizedQuery);
  });

  function handleSearchClose() {
    setSearchOpen(false);
    setQuery('');
  }

  function handleMobileToggle(itemKey) {
    setExpandedItems((current) => ({
      ...current,
      [itemKey]: !current[itemKey],
    }));
  }

  function handleMenuItemClick(event, href) {
    event.preventDefault();

    const baseUrl = `${window.location.origin}${window.location.pathname}${window.location.search}`;
    const nextUrl = href.startsWith('#') ? `${baseUrl}${href}` : href;

    window.location.assign(nextUrl);
    window.location.reload();
  }

  function handleCloseMobileMenu() {
    setMobileMenuOpen(false);
    setExpandedItems({});
  }

  return (
    <div className="page-shell">
      <Header
        expandedItems={expandedItems}
        headerRef={headerRef}
        menuHidden={menuHidden}
        mobileMenuOpen={mobileMenuOpen}
        onCloseMobileMenu={handleCloseMobileMenu}
        onMenuItemClick={handleMenuItemClick}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onSearchChange={setQuery}
        onSearchClose={handleSearchClose}
        onSearchOpen={() => setSearchOpen(true)}
        onToggleMobileItem={handleMobileToggle}
        query={query}
        searchBoxRef={searchBoxRef}
        searchInputRef={searchInputRef}
        searchOpen={searchOpen}
      />

      <main className="page-width page-content">
        <PostsSection
          error={error}
          loading={loading}
          onSelectPost={setActivePost}
          posts={filteredPosts}
        />
      </main>

      <PostModal activePost={activePost} onClose={() => setActivePost(null)} />
    </div>
  );
}

export default App;
