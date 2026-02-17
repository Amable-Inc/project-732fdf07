import Image from "next/image";
import { Book, ShoppingCart, Star, TrendingUp, Heart, Search } from "lucide-react";

export default function Home() {
  const featuredBooks = [
    {
      id: 1,
      title: "The Midnight Library",
      author: "Matt Haig",
      price: 24.99,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
      category: "Fiction"
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      price: 27.99,
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
      category: "Self-Help"
    },
    {
      id: 3,
      title: "Project Hail Mary",
      author: "Andy Weir",
      price: 22.99,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
      category: "Sci-Fi"
    },
    {
      id: 4,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      price: 19.99,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
      category: "Thriller"
    }
  ];

  const categories = [
    { name: "Fiction", icon: Book, count: "2,450+" },
    { name: "Mystery", icon: Search, count: "1,230+" },
    { name: "Romance", icon: Heart, count: "1,890+" },
    { name: "Bestsellers", icon: TrendingUp, count: "340+" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-100 dark:bg-zinc-900/80 dark:border-zinc-800">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Book className="w-8 h-8 text-amber-600 dark:text-amber-500" />
              <span className="text-2xl font-bold text-zinc-900 dark:text-white">BookHaven</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#books" className="text-zinc-700 hover:text-amber-600 dark:text-zinc-300 dark:hover:text-amber-500 transition-colors">
                Books
              </a>
              <a href="#categories" className="text-zinc-700 hover:text-amber-600 dark:text-zinc-300 dark:hover:text-amber-500 transition-colors">
                Categories
              </a>
              <a href="#bestsellers" className="text-zinc-700 hover:text-amber-600 dark:text-zinc-300 dark:hover:text-amber-500 transition-colors">
                Bestsellers
              </a>
              <a href="#about" className="text-zinc-700 hover:text-amber-600 dark:text-zinc-300 dark:hover:text-amber-500 transition-colors">
                About
              </a>
            </div>
            <button 
              className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full transition-colors"
              aria-label="View shopping cart"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:inline">Cart</span>
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h1 className="text-5xl md:text-6xl font-bold text-zinc-900 dark:text-white leading-tight">
                  Discover Your Next Great Read
                </h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Explore thousands of books across all genres. From timeless classics to modern bestsellers, find the perfect book for every moment.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg hover:shadow-xl">
                    Browse Books
                  </button>
                  <button className="bg-white hover:bg-zinc-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white border-2 border-zinc-200 dark:border-zinc-700 px-8 py-4 rounded-full text-lg font-semibold transition-colors">
                    View Collections
                  </button>
                </div>
                <div className="flex items-center gap-8 pt-4">
                  <div>
                    <div className="text-3xl font-bold text-amber-600 dark:text-amber-500">10K+</div>
                    <div className="text-zinc-600 dark:text-zinc-400">Books Available</div>
                  </div>
                  <div className="w-px h-12 bg-zinc-200 dark:bg-zinc-700"></div>
                  <div>
                    <div className="text-3xl font-bold text-amber-600 dark:text-amber-500">50K+</div>
                    <div className="text-zinc-600 dark:text-zinc-400">Happy Readers</div>
                  </div>
                </div>
              </div>
              <div className="relative h-[500px] hidden lg:block">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-600/20 rounded-3xl rotate-6"></div>
                <div className="absolute inset-0 bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl p-8 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-32 h-44 bg-gradient-to-br from-amber-200 to-orange-300 dark:from-amber-800 dark:to-orange-900 rounded-lg shadow-md"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section id="categories" className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white text-center mb-12">
              Browse by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category) => (
                <article 
                  key={category.name}
                  className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-zinc-800 dark:to-zinc-850 p-6 rounded-2xl hover:shadow-lg transition-all cursor-pointer group border border-amber-100 dark:border-zinc-700"
                >
                  <category.icon className="w-10 h-10 text-amber-600 dark:text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
                    {category.name}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">{category.count} books</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Books Section */}
        <section id="books" className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">
                Featured Books
              </h2>
              <a href="#all-books" className="text-amber-600 hover:text-amber-700 dark:text-amber-500 font-semibold flex items-center gap-2 group">
                View All
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredBooks.map((book) => (
                <article 
                  key={book.id}
                  className="group cursor-pointer"
                  itemScope 
                  itemType="https://schema.org/Book"
                >
                  <div className="relative aspect-[2/3] mb-4 overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-800 shadow-md group-hover:shadow-xl transition-shadow">
                    <img
                      src={book.image}
                      alt={`${book.title} by ${book.author} - ${book.category} book cover`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      itemProp="image"
                    />
                    <div className="absolute top-3 right-3 bg-white dark:bg-zinc-800 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1" itemProp="name">
                    {book.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-2" itemProp="author">
                    {book.author}
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center" itemProp="aggregateRating" itemScope itemType="https://schema.org/AggregateRating">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="ml-1 text-sm font-medium text-zinc-900 dark:text-white" itemProp="ratingValue">
                        {book.rating}
                      </span>
                      <meta itemProp="bestRating" content="5" />
                    </div>
                    <span className="text-zinc-400 dark:text-zinc-600">•</span>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">{book.category}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-amber-600 dark:text-amber-500" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                      <meta itemProp="price" content={book.price.toString()} />
                      <meta itemProp="priceCurrency" content="USD" />
                      ${book.price}
                    </span>
                    <button 
                      className="bg-amber-600 hover:bg-amber-700 text-white p-2 rounded-full transition-colors"
                      aria-label={`Add ${book.title} to cart`}
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-700 dark:to-orange-700">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Join Our Reading Community
            </h2>
            <p className="text-xl text-amber-50 mb-8">
              Sign up for our newsletter and get 20% off your first order plus exclusive book recommendations.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-zinc-900 dark:text-white bg-white dark:bg-zinc-800 border-0 focus:ring-2 focus:ring-white focus:outline-none"
                aria-label="Email address"
                required
              />
              <button 
                type="submit"
                className="bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-100 text-white dark:text-zinc-900 px-8 py-4 rounded-full font-semibold transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 dark:bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Book className="w-6 h-6 text-amber-500" />
                <span className="text-xl font-bold">BookHaven</span>
              </div>
              <p className="text-zinc-400">
                Your destination for discovering amazing books across all genres.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Shop</h3>
              <ul className="space-y-2 text-zinc-400">
                <li><a href="#fiction" className="hover:text-amber-500 transition-colors">Fiction</a></li>
                <li><a href="#non-fiction" className="hover:text-amber-500 transition-colors">Non-Fiction</a></li>
                <li><a href="#bestsellers" className="hover:text-amber-500 transition-colors">Bestsellers</a></li>
                <li><a href="#new-releases" className="hover:text-amber-500 transition-colors">New Releases</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-zinc-400">
                <li><a href="#contact" className="hover:text-amber-500 transition-colors">Contact Us</a></li>
                <li><a href="#shipping" className="hover:text-amber-500 transition-colors">Shipping Info</a></li>
                <li><a href="#returns" className="hover:text-amber-500 transition-colors">Returns</a></li>
                <li><a href="#faq" className="hover:text-amber-500 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-zinc-400">
                <li><a href="#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
                <li><a href="#careers" className="hover:text-amber-500 transition-colors">Careers</a></li>
                <li><a href="#blog" className="hover:text-amber-500 transition-colors">Blog</a></li>
                <li><a href="#privacy" className="hover:text-amber-500 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-800 pt-8 text-center text-zinc-400">
            <p>&copy; 2024 BookHaven. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Structured Data - JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BookStore",
            "name": "BookHaven",
            "description": "Online bookstore offering thousands of books across all genres",
            "url": "https://bookhaven.com",
            "logo": "https://bookhaven.com/logo.png",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "5240"
            }
          })
        }}
      />
    </div>
  );
}
