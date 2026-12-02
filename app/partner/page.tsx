
'use client';

import { useState } from 'react';

export default function PartnerPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    partnershipType: '',
    location: '',
    website: '',
    proposal: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Submission delivery will be connected once the receiving
    // email address or backend endpoint is configured.
    alert('The application form is ready');
  };

  const inputClass =
    'w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-600 focus:border-transparent focus:outline-none transition';

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-[#f0fdfa] py-14 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-emerald-700 font-semibold text-sm mb-3">
            PARTNERSHIP OPPORTUNITIES
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#0f3822] mb-4">
            Become a Partner
          </h1>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Grow with Francisco Gardeners. We welcome businesses, suppliers,
            nurseries, and individuals who share our passion for creating
            greener spaces.
          </p>
        </div>
      </section>

      {/* Application Form */}
      <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#0f3822] mb-2">
              Partnership Application
            </h2>
            <p className="text-gray-500 text-sm">
              Tell us a little about yourself and how you would like to
              collaborate with us. Fields marked with * are required.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Company / Organization
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company name (if applicable)"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 415 555 0123"
                  pattern="[0-9+(). -]{7,20}"
                  title="Enter a valid phone number using 7–20 digits or phone characters."
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Partnership Type */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">
                Partnership Type *
              </label>
              <select
                name="partnershipType"
                value={formData.partnershipType}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="">Select partnership type</option>
                <option value="Plant and Nursery Supplier">
                  Plant and Nursery Supplier
                </option>
                <option value="Landscaping Services">
                  Landscaping Services
                </option>
                <option value="Materials and Equipment Supplier">
                  Materials and Equipment Supplier
                </option>
                <option value="Property Developer or Contractor">
                  Property Developer or Contractor
                </option>
                <option value="Business Collaboration">
                  Business Collaboration
                </option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Location and Website */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, State"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Website / Portfolio
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Proposal */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">
                Partnership Proposal *
              </label>
              <textarea
                name="proposal"
                value={formData.proposal}
                onChange={handleChange}
                placeholder="Tell us about your business, services, and how you would like to work with Francisco Gardeners..."
                rows={6}
                required
                minLength={20}
                className={`${inputClass} resize-y`}
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full md:w-auto px-10 py-3 bg-emerald-800 text-white font-semibold rounded-lg hover:bg-emerald-900 transition-colors cursor-pointer"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
