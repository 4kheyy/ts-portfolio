"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to send message");

      setSuccess("Your message has been sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-2 dark:border-gray-700">
  <h1 className="text-3xl font-bold text-center mb-6 dark:text-white text-gray-900">
    Contact Us
  </h1>

  <form onSubmit={handleSubmit} className="space-y-4">
    {/* Name */}
    <div>
      <label className="block mb-1 text-gray-700 dark:text-gray-200">
        Name
      </label>
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
        className="w-full p-3 border border-gray-300 dark:border-2 dark:border-gray-500 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500 focus:outline-none"
      />
    </div>

    {/* Email */}
    <div>
      <label className="block mb-1 text-gray-700 dark:text-gray-200">
        Email
      </label>
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        required
        className="w-full p-3 border border-gray-300 dark:border-2 dark:border-gray-500 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500 focus:outline-none"
      />
    </div>

    {/* Message */}
    <div>
      <label className="block mb-1 text-gray-700 dark:text-gray-200">
        Message
      </label>
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        required
        rows={4}
        className="w-full p-3 border border-gray-300 dark:border-2 dark:border-gray-500 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-500 focus:outline-none"
      ></textarea>
    </div>

    {/* Submit Button */}
    <button
      type="submit"
      disabled={loading}
      className="w-full bg-gray-300 text-gray-900 py-2 rounded-lg hover:bg-gray-400 transition dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 border border-gray-400 dark:border-2 dark:border-gray-500"
    >
      {loading ? "Sending..." : "Send Message"}
    </button>
  </form>

  {/* Status Messages */}
  {success && (
    <p className="text-green-600 mt-4 text-center font-medium">{success}</p>
  )}
  {error && (
    <p className="text-red-600 mt-4 text-center font-medium">{error}</p>
  )}
</div>


  );
};

export default ContactForm;
