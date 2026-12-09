import CmsImage from "../CmsImage";

// Same markup as the About Us "Our Vision" block.
export default function ImageStatement({ image, heading, statement }) {
  return (
    <div className="bg-[#F4F3F3] mt-20">
      <div className="app__container gap-20 flex max-md:flex-col max-md:items-center max-md:gap-4 pt-14 pb-10 max-md:pb-8">
        {image?.asset?.url && (
          <div className="relative max-md:w-full ">
            <CmsImage image={image} alt={heading || ""} className="" />
          </div>
        )}

        <div className="flex w-full justify-center items-center gap-4">
          {heading && (
            <h2 className="text-5xl max-md:text-4xl mt-2 font-medium text-[#10797C] leading-12 max-md:text-center ">
              {heading}
            </h2>
          )}
          <div className="h-[50%]  w-[2px] bg-[#10797C]" />
          {statement && (
            <p className="grey-variant text-xl  max-md:text-center mt-4 capitalize max-md:w-full w-[45%]">
              {statement}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
