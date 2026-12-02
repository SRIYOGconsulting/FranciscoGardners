
'use client';

import React, { useState } from 'react';

interface JobOpening {
  id: number;
  title: string;
  type: string;
  location: string;
  department: string;
  description: string;
}

const jobOpenings: JobOpening[] = [
  {
    id: 1,
    title: "Lead Landscape Architect",
    type: "Full-Time",
    location: "San Francisco, CA",
    department: "Design",
    description: "Seeking an experienced landscape architect to design eco-friendly residential and commercial outdoor spaces across the Bay Area."
  },
  {
    id: 2,
    title: "Senior Lawn Care Specialist",
    type: "Full-Time",
    location: "San Francisco, CA",
    department: "Field Operations",
    description: "Looking for a lawn care technician proficient in organic soil management, aeration, and zero-emission maintenance equipment."
  },
  {
    id: 3,
    title: "Certified Tree Arborist",
    type: "Full-Time",
    location: "San Francisco, CA",
    department: "Tree Services",
    description: "Expert tree cutting technician required for high-climbing safety, pruning, and health evaluation of urban trees."
  },
  {
    id: 4,
    title: "Irrigation & Lighting Installer",
    type: "Full-Time / Contract",
    location: "San Francisco, CA",
    department: "Installation",
    description: "Hands-on specialist needed to install smart drip irrigation networks and low-voltage landscape lighting."
  }
];

const perks = [
  { title: "Competitive Pay", desc: "Top-tier hourly rates and annual performance bonuses." },
  { title: "Health & Dental", desc: "Comprehensive medical and dental coverage for full-time staff." },
  { title: "Paid Time Off", desc: "Generous paid holidays, vacation days, and personal leave." },
  { title: "Eco-Tech Tools", desc: "Work with modern, battery-powered green machinery and tools." }
];

export default function CareerPage() {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    coverLetter: ''
  });

  const [resume, setResume] = useState<File | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleResumeChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload your resume in PDF format.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Resume size must be less than 5MB.');
      e.target.value = '';
      return;
    }

    setResume(file);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const digits = formData.phone.replace(/\D/g, '');

    if (digits.length < 7 || digits.length > 15) {
      alert('Please enter a valid phone number (7–15 digits).');
      return;
    }

    if (!resume) {
      alert('Please attach your resume.');
      return;
    }

    // Application delivery will be connected to a backend or email service.
    alert('Your application form is ready.');

    console.log('Application details:', {
      ...formData,
      position: selectedJob?.title,
      resume
    });
  };

  const closeModal = () => {
    setSelectedJob(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      coverLetter: ''
    });
    setResume(null);
  };

  return (
    <div className="w-full min-h-screen bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            Join Our Team
          </span>

          <h1 className="text-3xl md:text-5xl font-extrabold text-[#0D402B] tracking-tight mt-4">
            Build a Greener Future with Francisco Gardeners
          </h1>

          <p className="mt-4 text-base md:text-lg text-gray-600 leading-relaxed">
            We are always looking for passionate gardeners, arborists, landscape architects, and support specialists to keep San Francisco beautiful and sustainable.
          </p>
        </div>

        {/* PERKS SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {perks.map((perk, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-emerald-50/40 border border-emerald-100 text-center"
            >
              <h3 className="text-lg font-bold text-[#0D402B]">
                {perk.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2">
                {perk.desc}
              </p>
            </div>
          ))}
        </div>

        {/* JOB OPENINGS */}
        <div className="space-y-6">
          <div className="border-b border-gray-200 pb-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#0D402B]">
              Open Positions
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Explore available opportunities across our Bay Area teams
            </p>
          </div>

          <div className="grid gap-6">
            {jobOpenings.map((job) => (
              <div
                key={job.id}
                className="p-6 md:p-8 rounded-2xl border border-emerald-100 bg-white shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#0D402B]">
                      {job.department}
                    </span>

                    <span className="text-xs font-medium text-gray-500">
                      - {job.type}
                    </span>

                    <span className="text-xs font-medium text-gray-500">
                      - {job.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0D402B]">
                    {job.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedJob(job)}
                  className="bg-[#0D402B] hover:bg-emerald-800 text-white font-medium px-6 py-2.5 rounded-xl transition-colors whitespace-nowrap self-start md:self-center"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* APPLICATION MODAL */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-sm font-semibold text-emerald-700">
                  Job Application
                </p>

                <h2 className="text-2xl font-bold text-[#0D402B] mt-1">
                  {selectedJob.title}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {selectedJob.department} · {selectedJob.location}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="text-gray-500 hover:text-black text-3xl"
                aria-label="Close application form"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="example@email.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+1 555 123 4567"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-700"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Enter 7–15 digits, including your country code if applicable.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Resume / CV (PDF, max 5MB) *
                </label>
                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleResumeChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm"
                />
                {resume && (
                  <p className="text-sm text-emerald-700 mt-2">
                    Selected: {resume.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cover Letter / Message *
                </label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  required
                  rows={5}
                  minLength={20}
                  placeholder="Tell us about yourself and why you are interested in this position..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-emerald-700 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#0D402B] hover:bg-emerald-800 text-white font-semibold py-3 rounded-lg transition"
                >
                  Submit Application
                </button>

                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
