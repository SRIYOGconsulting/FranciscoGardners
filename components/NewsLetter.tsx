import Link from "next/link";

const NewsLetter = () => {
  return (
    <section className="bg-teal-900 text-white py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <h2 className="whitespace-nowrap text-[clamp(0.75rem,3vw,2.25rem)] text-white font-semibold italic text-left md:pl-8">
          Join our Professional Gardening Services.
        </h2>

        <Link
          href="/career"
          className="whitespace-nowrap rounded-md bg-white px-6 py-3 font-semibold text-teal-900 transition-colors hover:bg-teal-50"
        >
          We are hiring
        </Link>
      </div>
    </section>
  );
};

export default NewsLetter;
