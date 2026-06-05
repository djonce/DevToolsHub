import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about DevToolsHub — our mission to provide free developer tools and resources.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About DevToolsHub</h1>

      <div className="prose prose-lg max-w-none text-gray-700">
        <p>
          DevToolsHub is a collection of free online tools and tutorials built
          by developers, for developers. Our mission is to boost your
          productivity by providing simple, fast, and privacy-focused tools.
        </p>

        <h2>Our Story</h2>
        <p>
          As a developer with over 10 years of experience in frontend
          development, I noticed that many online tools were slow, ad-heavy, and
          collected unnecessary data. I built DevToolsHub to change that.
        </p>
        <p>
          Every tool on this site is designed to be fast, simple, and
          privacy-first. Your data never leaves your browser — everything runs
          client-side.
        </p>

        <h2>Our Principles</h2>
        <ul>
          <li>
            <strong>Privacy First:</strong> We don't track your data. All tools
            run entirely in your browser.
          </li>
          <li>
            <strong>Free Forever:</strong> Our core tools will always be free to
            use, with no signup required.
          </li>
          <li>
            <strong>Quality Content:</strong> Every tutorial is written by
            experienced developers and reviewed for accuracy.
          </li>
          <li>
            <strong>Open Source:</strong> We believe in transparency. Many of
            our tools are open source.
          </li>
        </ul>

        <h2>Contact Us</h2>
        <p>
          Have feedback, suggestions, or found a bug? We'd love to hear from
          you! Visit our <a href="/contact">contact page</a> to get in touch.
        </p>
      </div>
    </div>
  );
}
