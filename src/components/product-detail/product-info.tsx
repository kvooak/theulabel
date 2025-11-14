export default function ProductInfo() {
  return (
    <div
      className="hidden lg:flex flex-col w-1/3 px-8 py-12 overflow-y-auto scrollable-container bg-background border-r border-border gap-12">
      {/* Materials Section */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Materials
        </h3>
        <p className="text-base text-foreground font-medium">100% Cotton Poplin.</p>
      </div>

      {/* Description Section */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Description
        </h3>
        <p className="text-sm leading-relaxed text-foreground">
          Machine wash cold with like colors and mild detergent, fastening zipper and hooks before
          washing. Tumble dry low or line dry, and warm iron if needed, avoiding hardware.
        </p>
      </div>
    </div>
  );
}
