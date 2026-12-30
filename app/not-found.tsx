import Link from "next/link";
import { Arrow } from "@/components/Primitives";

export default function NotFound() {
  return (
    <main className="bg-[#F4F2EC] paper-grain min-h-[80vh] flex items-center pt-[130px] pb-24">
      <div className="shell">
        <div className="mono-label text-[#AF8C4A] mb-6 flex items-center gap-3">
          <span className="crosshair" />
          SHEET NOT FOUND / 404
        </div>
        <h1 className="display-xl max-w-[900px]">
          This drawing is <span className="editorial-accent text-[#123528]">not on file</span>.
        </h1>
        <p className="body-copy text-[#141714]/68 max-w-[480px] mt-8">
          The page you requested has been moved or never existed. Return to the index and pick up
          from the beginning.
        </p>
        <div className="flex flex-wrap gap-4 mt-10">
          <Link href="/" className="solid-btn">
            Back to Home <Arrow size={12} />
          </Link>
          <Link href="/projects" className="outline-btn">
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
