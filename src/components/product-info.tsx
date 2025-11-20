export default function ProductInfo() {
  return (
    <div
      className="hidden lg:flex flex-col w-full md:w-1/3 pb-12 pl-3.5 overflow-y-auto scrollable-container gap-12">
      {/* Description Section */}
      <div className="font-good-sans flex flex-col gap-4">
        <h3 className="text-[10px] text-foreground uppercase">
          Care
        </h3>
        <p className="text-xs leading-relaxed text-foreground">
          Hand wash only.
        </p>
      </div>
    </div>
  );
}
