import { Fragment } from "react";

// Same markup as the About Us intro (heading left, paragraphs right).
export default function SplitIntro({ heading = "", paragraphs = [] }) {
  const lines = heading.split("\n").filter((l) => l.trim());
  return (
    <div className="app__container flex max-md:flex-col max-md:items-center max-md:gap-4 max-md:pb-8 mt-10">
      <div className="w-2/3 relative max-md:w-full">
        <h2 className="text-4xl max-md:text-3xl font-medium text-[#10797C] leading-12 max-md:hidden">
          {lines.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h2>
        <h2 className="text-4xl max-md:text-3xl text-center font-medium text-[#10797C] leading-10 md:hidden">
          {lines.join(" ")}
        </h2>
      </div>

      <div className="w-full flex flex-col gap-4">
        {(paragraphs || []).map((text, i) => (
          <p key={i} className="grey-variant text-xl w-[85%] max-md:w-full">
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}
