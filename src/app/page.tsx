import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default async function HomePage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="text-center py-16 mb-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Free Developer Tools & Tutorials
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Boost your productivity with our collection of free online tools,
          in-depth tutorials, and developer resources.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/tools"
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Explore Tools
          </Link>
          <Link
            href="/blog"
            className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
          >
            Read Blog
          </Link>
        </div>
      </section>

      {/* Tools Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Popular Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/tools/json-formatter"
            className="group p-6 bg-white border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-lg transition-all"
          >
            <div className="text-3xl mb-3">📋</div>
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 mb-2">
              JSON Formatter
            </h3>
            <p className="text-sm text-gray-600">
              Format, validate, and beautify JSON data instantly. Free and
              private — runs in your browser.
            </p>
          </Link>

          <div className="p-6 bg-white border border-gray-200 rounded-xl opacity-60">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              CSS Generator
            </h3>
            <p className="text-sm text-gray-600">
              Coming soon — Generate CSS gradients, shadows, and animations
              visually.
            </p>
          </div>

          <div className="p-6 bg-white border border-gray-200 rounded-xl opacity-60">
            <div className="text-3xl mb-3">🔄</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Base64 Encoder
            </h3>
            <p className="text-sm text-gray-600">
              Coming soon — Encode and decode Base64 strings with one click.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Latest Articles</h2>
          <Link
            href="/blog"
            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            View all →
          </Link>
        </div>
        <div className="grid gap-6">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group block p-6 bg-white border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <time className="text-sm text-gray-500" dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                {post.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 mb-2">
                {post.title}
              </h3>
              <p className="text-gray-600">{post.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
