export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: string;
  publishedAt: string;
  readTime: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '10 Ways to Boost Your Team Productivity in 2024',
    excerpt:
      'Discover proven strategies to enhance team collaboration and efficiency in the modern workplace.',
    content: 'Full blog post content here...',
    author: {
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      role: 'Product Lead',
    },
    category: 'Productivity',
    publishedAt: '2024-01-15',
    readTime: '8 min read',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '2',
    title: 'The Future of Remote Work: Trends and Predictions',
    excerpt:
      'Explore the evolving landscape of remote work and what it means for businesses and employees.',
    content: 'Full blog post content here...',
    author: {
      name: 'Michael Chen',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
      role: 'Tech Analyst',
    },
    category: 'Trends',
    publishedAt: '2024-01-10',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '3',
    title: 'Building a Culture of Innovation in Your Organization',
    excerpt:
      'Learn how to foster creativity and innovation within your team to stay ahead of the competition.',
    content: 'Full blog post content here...',
    author: {
      name: 'Emily Rodriguez',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
      role: 'Culture Consultant',
    },
    category: 'Culture',
    publishedAt: '2024-01-05',
    readTime: '10 min read',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '4',
    title: 'Security Best Practices for Modern SaaS Applications',
    excerpt:
      'Essential security measures every SaaS company should implement to protect user data.',
    content: 'Full blog post content here...',
    author: {
      name: 'David Martinez',
      avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200',
      role: 'Security Expert',
    },
    category: 'Security',
    publishedAt: '2023-12-28',
    readTime: '12 min read',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '5',
    title: 'Scaling Your Startup: Lessons from the Trenches',
    excerpt:
      'Real-world insights on scaling a startup from zero to millions of users.',
    content: 'Full blog post content here...',
    author: {
      name: 'Jessica Thompson',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      role: 'Startup Founder',
    },
    category: 'Startup',
    publishedAt: '2023-12-20',
    readTime: '15 min read',
    image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '6',
    title: 'API Design Best Practices for Developer Experience',
    excerpt:
      'Create APIs that developers love with these proven design principles and patterns.',
    content: 'Full blog post content here...',
    author: {
      name: 'Alex Kim',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200',
      role: 'API Architect',
    },
    category: 'Development',
    publishedAt: '2023-12-15',
    readTime: '9 min read',
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];
