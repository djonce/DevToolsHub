import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the DevToolsHub team. We'd love to hear your feedback!",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h1>

      <div className="prose prose-lg max-w-none text-gray-700">
        <p>
          Have a question, suggestion, or found a bug? We'd love to hear from
          you!
        </p>

        <h2>Get in Touch</h2>
        <ul>
          <li>
            <strong>Email:</strong>{" "}
            <a href="mailto:hello@devtoolshub.com">hello@devtoolshub.com</a>
          </li>
          <li>
            <strong>Twitter/X:</strong>{" "}
            <a
              href="https://twitter.com/devtoolshub"
              target="_blank"
              rel="noopener noreferrer"
            >
              @devtoolshub
            </a>
          </li>
          <li>
            <strong>GitHub:</strong>{" "}
            <a
              href="https://github.com/devtoolshub"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/devtoolshub
            </a>
          </li>
        </ul>

        <h2>Report a Bug</h2>
        <p>
          If you found a bug in one of our tools, please include:
        </p>
        <ul>
          <li>Which tool you were using</li>
          <li>What browser and version</li>
          <li>Steps to reproduce the issue</li>
          <li>Any error messages you saw</li>
        </ul>

        <h2>Suggest a Feature</h2>
        <p>
          We're always looking to improve! If you have an idea for a new tool
          or feature, let us know. We prioritize suggestions based on community
          demand.
        </p>

        <h2>Response Time</h2>
        <p>
          We typically respond within 24-48 hours. For urgent issues, please
          use email.
        </p>
      </div>
    </div>
  );
}
