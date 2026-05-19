import Link from 'next/link';

const posts = [
  {
    title: 'Social Media Content Ideas for Small Businesses (That Actually Work)',
    slug: 'social-media-content-ideas',
    excerpt: '20 practical post ideas that boost engagement without burning you out.',
    date: 'May 15, 2026',
    tags: ['content ideas', 'social media'],
  },
  {
    title: 'What Should My Business Post on Facebook? A 30-Day Plan',
    slug: 'what-to-post-on-facebook',
    excerpt: 'A simple month-long posting structure that keeps your brand visible.',
    date: 'May 10, 2026',
    tags: ['facebook', 'calendar'],
  },
  {
    title: 'Marketing Ideas for Boutiques: Stand Out on Main Street',
    slug: 'boutique-marketing-ideas',
    excerpt: 'Boutique-specific content prompts for foot traffic and online sales.',
    date: 'May 5, 2026',
    tags: ['boutique', 'retail'],
  },
  {
    title: 'Salon Marketing Ideas: Fill Your Appointment Book',
    slug: 'salon-marketing-ideas',
    excerpt: 'Content and offer strategies for salons, med spas, and stylists.',
    date: 'April 28, 2026',
    tags: ['salon', 'appointments'],
  },
  {
    title: 'Coffee Shop Social Media Ideas That Warm Hearts',
    slug: 'coffee-shop-social-ideas',
    excerpt: 'Turn daily moments into community-building content.',
    date: 'April 20, 2026',
    tags: ['coffee shop', 'hospitality'],
  },
  {
    title: 'The Monthly Content Calendar Every Small Business Needs',
    slug: 'monthly-content-calendar',
    excerpt: 'A realistic system to plan content month-by-month.',
    date: 'April 15, 2026',
    tags: ['calendar', 'planning'],
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-cream-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="mx-auto max-w-3xl text-center animate-fade-up">
          <h1 className="text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
            Resources for busy Main Street owners
          </h1>
          <p className="mt-4 text-navy-500 sm:text-lg">
            Clear, practical marketing ideas for people who run real businesses and do not have time to overthink every caption.
          </p>
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {posts.map((post, index) => (
            <article
              key={post.slug}
              className="animate-fade-up rounded-2xl border border-amber-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              style={{ animationDelay: `${index * 65}ms` }}
            >
              <div className="mb-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-xl font-bold text-navy-900">{post.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-500">{post.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-navy-400">{post.date}</span>
                <Link href={`/blog/${post.slug}`} className="font-semibold text-amber-600 hover:underline">
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
