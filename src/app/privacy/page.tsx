import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for DevToolsHub — learn how we protect your data.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: June 1, 2026</p>

      <div className="prose prose-lg max-w-none text-gray-700">
        <p>
          At DevToolsHub, we take your privacy seriously. This Privacy Policy
          explains how we collect, use, and protect your information.
        </p>

        <h2>Information We Collect</h2>
        <p>
          <strong>Tools:</strong> Our developer tools (JSON Formatter, etc.) run
          entirely in your browser. Your input data is never sent to our
          servers.
        </p>
        <p>
          <strong>Analytics:</strong> We may use privacy-respecting analytics to
          understand how visitors use our site. This data is aggregated and
          anonymized.
        </p>

        <h2>Cookies and Advertising</h2>
        <p>
          We use Google AdSense to display advertisements. Google AdSense may
          use cookies to serve ads based on your prior visits to our website or
          other websites.
        </p>
        <p>
          Google's use of advertising cookies enables it and its partners to
          serve ads based on your visit to our site and/or other sites on the
          Internet.
        </p>
        <p>
          You may opt out of personalized advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Ads Settings
          </a>
          .
        </p>

        <h2>Third-Party Services</h2>
        <p>
          We use Google AdSense for advertising. Third-party vendors, including
          Google, use cookies to serve ads based on a user's prior visits to
          your website or other websites.
        </p>

        <h2>Data Security</h2>
        <p>
          We implement appropriate security measures to protect against
          unauthorized access, alteration, disclosure, or destruction of data.
        </p>

        <h2>Children's Privacy</h2>
        <p>
          Our services are not directed to anyone under the age of 13. We do not
          knowingly collect personal information from children under 13.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We will notify you
          of any changes by posting the new Privacy Policy on this page.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please{" "}
          <a href="/contact">contact us</a>.
        </p>
      </div>
    </div>
  );
}
