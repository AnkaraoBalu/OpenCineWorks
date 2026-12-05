import Link from "next/link";
import { Container } from "@/components/ui/container";

export function WindowsGuide() {
  return (
    <section aria-labelledby="windows-guide-title" className="py-16">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="windows-guide-title" className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            Looking for the best video editing software for Windows 10?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">
            It depends on your PC and the videos you make. OpenCineWorks is a free option for
            Windows 10 and 11, with a timeline editor, captions, music, screen recording and
            optional AI editing.
          </p>
          <p className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 font-semibold text-ink-900">
            <Link href="/blog/best-free-video-editing-software-for-windows/" className="underline">
              Compare free video editing software
            </Link>
            <Link href="/video-editor-for-windows/" className="underline">
              Video editor for Windows 10 and 11
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
