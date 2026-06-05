"use client";

import { useState } from "react";
import Link from "next/link";
import type { Metadata } from "next";

export default function JsonFormatterPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const formatJson = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError("");
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Invalid JSON";
      setError(`Invalid JSON: ${message}`);
      setOutput("");
    }
  };

  const minifyJson = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Invalid JSON";
      setError(`Invalid JSON: ${message}`);
      setOutput("");
    }
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    setError("");
  };

  const copyOutput = async () => {
    if (output) {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const loadSample = () => {
    const sample = {
      name: "DevToolsHub",
      version: "1.0.0",
      description: "Free online developer tools",
      features: ["JSON Formatter", "CSS Generator", "Base64 Encoder"],
      author: {
        name: "Developer",
        website: "https://devtoolshub.com",
      },
      settings: {
        theme: "light",
        autoSave: true,
        fontSize: 14,
      },
    };
    setInput(JSON.stringify(sample));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-4">
        <Link href="/tools" className="text-sm text-blue-600 hover:text-blue-800">
          ← Back to Tools
        </Link>
      </nav>

      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        JSON Formatter & Validator
      </h1>
      <p className="text-gray-600 mb-6">
        Format, validate, and beautify your JSON data instantly. Everything runs
        in your browser — your data never leaves your device.
      </p>

      {/* 工具顶部广告位 */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-dashed border-gray-200 text-center">
        <p className="text-xs text-gray-400">Advertisement</p>
      </div>

      {/* 工具主体 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* 输入区域 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">
              Input JSON
            </label>
            <button
              onClick={loadSample}
              className="text-xs text-blue-600 hover:text-blue-800"
            >
              Load Sample
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste your JSON here, e.g. {"name": "John", "age": 30}'
            className="w-full h-80 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            spellCheck={false}
          />
        </div>

        {/* 输出区域 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">
              Formatted Output
            </label>
            {output && (
              <button
                onClick={copyOutput}
                className="text-xs text-blue-600 hover:text-blue-800"
              >
                {copied ? "✓ Copied!" : "Copy Output"}
              </button>
            )}
          </div>
          <textarea
            value={output}
            readOnly
            placeholder="Formatted JSON will appear here..."
            className="w-full h-80 p-4 border border-gray-300 rounded-lg font-mono text-sm bg-gray-50 resize-none"
          />
        </div>
      </div>

      {/* 错误提示 */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* 操作按钮 */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={formatJson}
          className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          🎨 Format / Beautify
        </button>
        <button
          onClick={minifyJson}
          className="px-6 py-2.5 bg-gray-700 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
        >
          📦 Minify
        </button>
        <button
          onClick={clearAll}
          className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          🗑️ Clear All
        </button>
      </div>

      {/* 工具底部广告位 */}
      <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-dashed border-gray-200 text-center">
        <p className="text-xs text-gray-400">Advertisement</p>
      </div>

      {/* SEO 内容区域 */}
      <section className="prose prose-gray max-w-none mt-12">
        <h2>How to Use This JSON Formatter</h2>
        <ol>
          <li>Paste your JSON data in the input box on the left</li>
          <li>Click &quot;Format / Beautify&quot; to pretty-print your JSON</li>
          <li>Click &quot;Minify&quot; to compress JSON into a single line</li>
          <li>Copy the formatted output from the right panel</li>
        </ol>

        <h2>Why Use Our JSON Formatter?</h2>
        <ul>
          <li>
            <strong>Privacy First:</strong> Your data never leaves your browser.
            No server-side processing.
          </li>
          <li>
            <strong>Instant Results:</strong> Format and validate JSON in
            real-time with no delays.
          </li>
          <li>
            <strong>Error Detection:</strong> Get clear error messages when your
            JSON is invalid.
          </li>
          <li>
            <strong>Free Forever:</strong> No signup, no limits, no watermarks.
          </li>
        </ul>

        <h2>Common JSON Errors</h2>
        <ul>
          <li>Trailing commas after the last element</li>
          <li>Using single quotes instead of double quotes</li>
          <li>Unquoted object keys</li>
          <li>Missing closing brackets or braces</li>
        </ul>
      </section>
    </div>
  );
}
