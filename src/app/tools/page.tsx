import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Online Developer Tools",
  description: "Free online tools for developers: JSON formatter, code beautifier, and more. No signup required.",
};

const tools = [
  {
    name: "JSON Formatter",
    description: "Format, validate, and beautify JSON data. Minify JSON for production use.",
    href: "/tools/json-formatter",
    icon: "📋",
    status: "live",
  },
  {
    name: "CSS Gradient Generator",
    description: "Create beautiful CSS gradients visually. Copy the CSS code instantly.",
    href: "#",
    icon: "🎨",
    status: "coming",
  },
  {
    name: "Base64 Encoder/Decoder",
    description: "Encode text to Base64 or decode Base64 strings with one click.",
    href: "#",
    icon: "🔄",
    status: "coming",
  },
  {
    name: "URL Encoder/Decoder",
    description: "Encode or decode URL components for safe transmission.",
    href: "#",
    icon: "🔗",
    status: "coming",
  },
  {
    name: "Markdown Preview",
    description: "Write Markdown and see the rendered HTML in real-time.",
    href: "#",
    icon: "📝",
    status: "coming",
  },
  {
    name: "Color Palette Generator",
    description: "Generate beautiful color palettes for your next project.",
    href: "#",
    icon: "🎯",
    status: "coming",
  },
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Free Developer Tools
      </h1>
      <p className="text-gray-600 mb-8">
        A collection of free online tools to boost your development
        productivity. No signup required — everything runs in your browser.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <Link
            key={tool.name}
            href={tool.href}
            className={`group p-6 bg-white border rounded-xl transition-all ${
              tool.status === "live"
                ? "border-gray-200 hover:border-blue-300 hover:shadow-lg"
                : "border-gray-100 opacity-60 cursor-default"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-3xl">{tool.icon}</span>
              {tool.status === "live" && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                  Live
                </span>
              )}
              {tool.status === "coming" && (
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                  Coming Soon
                </span>
              )}
            </div>
            <h2
              className={`text-lg font-semibold mb-2 ${
                tool.status === "live"
                  ? "text-gray-900 group-hover:text-blue-600"
                  : "text-gray-500"
              }`}
            >
              {tool.name}
            </h2>
            <p className="text-sm text-gray-600">{tool.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
