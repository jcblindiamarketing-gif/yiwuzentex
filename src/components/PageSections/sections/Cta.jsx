import Link from "next/link";

export default function Cta({ heading, text, buttonLabel, buttonLink }) {
  return (
    <section className="app__container my-16">
      <div className="bg-secondary rounded-2xl py-12 px-6 text-center">
        {heading && (
          <h2 className="accent-sec text-4xl max-md:text-3xl font-medium">{heading}</h2>
        )}
        {text && <p className="grey-variant text-lg mt-4 max-w-3xl mx-auto whitespace-pre-line">{text}</p>}
        {buttonLabel && buttonLink && (
          <Link
            href={buttonLink}
            className="inline-block mt-8 bg-[#10797C] hover:bg-[#0d6163] text-white font-medium px-6 py-3 rounded-lg transition duration-300"
          >
            {buttonLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
