import { ChamundaLoaderCrest } from "@/components/ChamundaLoaderCrest";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-[65vh] bg-ivory-50 flex flex-col items-center justify-center px-6 py-24 space-y-6"
    >
      <ChamundaLoaderCrest variant="light" tagline="Preparing Showroom Selection" />
      <div className="w-40 h-[1.5px] bg-ivory-200 rounded-full overflow-hidden">
        <div className="h-full w-full bg-gold-gradient animate-loader-fill" />
      </div>
    </div>
  );
}
