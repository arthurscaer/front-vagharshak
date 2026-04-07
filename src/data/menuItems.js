const MENU_ITEMS = [
  {
    label: 'Demos',
    href: '#demos',
    children: [
      { label: 'Lifestyle', href: '#lifestyle' },
      {
        label: 'Travel',
        href: '#travel',
        children: [
          { label: 'City Guides', href: '#city-guides' },
          { label: 'Weekend Trips', href: '#weekend-trips' },
        ],
      },
      { label: 'Music', href: '#music' },
    ],
  },
  {
    label: 'Post',
    href: '#post',
    children: [
      { label: 'Latest Stories', href: '#latest-stories' },
      { label: "Editor's Picks", href: '#editors-picks' },
    ],
  },
  {
    label: 'Features',
    href: '#features',
    children: [
      { label: 'Sticky Header', href: '#sticky-header' },
      { label: 'Search Posts', href: '#search-posts' },
      {
        label: 'Nested Menus',
        href: '#nested-menus',
        children: [
          { label: 'Desktop Hover', href: '#desktop-hover' },
          { label: 'Mobile Toggle', href: '#mobile-toggle' },
        ],
      },
    ],
  },
  { label: 'Categories', href: '#categories' },
  { label: 'Shop', href: '#shop' },
  { label: 'Buy Now', href: '#buy-now' },
];

export default MENU_ITEMS;
