import type { Metadata } from "next";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = {
  title: "Privacy policy – Android app",
  description: `How the ${site.name} Android app handles your data: your videos, photos and recordings stay on your phone.`,
  alternates: { canonical: "/privacy/mobile/" },
  openGraph: { url: "/privacy/mobile/" },
};

const SECTIONS = [
  {
    title: "Summary",
    body: [
      `${site.name} for Android is a video editor that works entirely on your phone. It does not have accounts, does not show ads, and does not collect, sell or share your personal data. Editing, previews and exports all happen on your device.`,
    ],
  },
  {
    title: "What stays on your phone",
    body: [
      "Videos and photos you add are copied into the app's private storage so your project keeps working if the originals move. Your projects, edits, voiceover recordings and exported videos are stored on your phone. We do not receive any of them.",
      "Exported videos are saved to your phone's gallery only when you tap Save to gallery. They leave your phone only when you choose Share and pick another app; that app's own privacy policy then applies.",
    ],
  },
  {
    title: "Permissions",
    body: [
      "Photos and videos: to add the media you select to your project, show thumbnails, and save finished videos to your gallery. On recent Android versions you can allow access to only the items you pick.",
      "Music and audio: to add audio files you choose to your project.",
      "Microphone: only to record a voiceover while you tap Record in the Voice tool. Recordings are saved inside the project on your phone.",
      "Internet: the app does not upload your media or project data. The permission is part of the app framework; the app does not use analytics or advertising services.",
    ],
  },
  {
    title: "Data we collect",
    body: [
      "None. The app has no sign-in, no analytics, no crash reporting service and no advertising. Google Play may collect information about installs and crashes under Google's own privacy policy.",
    ],
  },
  {
    title: "Children",
    body: [
      "The app is not directed at children under 13 and does not knowingly collect information from anyone.",
    ],
  },
  {
    title: "Deleting your data",
    body: [
      "Delete a project from the project list to remove it from the app. Uninstalling the app, or clearing its storage in Android settings, deletes everything it stored. Videos you saved to your gallery stay there until you delete them.",
    ],
  },
  {
    title: "Changes and contact",
    body: [
      "If this policy changes, we will update this page and the date above.",
      `Questions about privacy: email nakkaankarao8@gmail.com, or call or message ${site.contact.phoneDisplay}.`,
    ],
  },
];

export default function MobilePrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Privacy policy for the Android app">
        <p>What {site.name} for Android does with your data. Last updated 10 December 2026.</p>
      </PageHeader>
      <Container className="py-16">
        <div className="mx-auto max-w-3xl space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-bold tracking-tight text-ink-900">{section.title}</h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate-700">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
