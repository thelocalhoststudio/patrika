import type { AuthorConfig } from '@/types/config';

export const defaultAuthorConfig: AuthorConfig = {
  title: 'Patrika',
  description: 'A field notebook, kept in the open',
  author: {
    name: 'Your Name',
  },
  showLogo: false,
  navigation: [
    { title: 'Essays', url: '/posts' },
    { title: 'Notes', url: '/notes' },
    { title: 'Archive', url: '/archive' },
    { title: 'Browse', url: '/browse' },
    { title: 'About', url: '/about' },
  ],
  footerLinks: [
    { title: 'Now', url: '/now' },
    { title: 'Colophon', url: '/colophon' },
    { title: 'RSS', url: '/rss.xml' },
  ],
  social: [],
  heroText: 'A field notebook, kept in the open',
  tagline: 'attention · craft · slowness',
  postsPerPage: 10,
  recentPosts: 5,
  footerCredits: '',
  browse: {
    years: true,
    indexes: [],
  },
  annotations: {
    enabled: true,
    marginFloat: true,
  },
};

