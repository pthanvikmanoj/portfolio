import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Contact } from "@/components/portfolio/Contact";
import { Showcase } from "@/components/portfolio/Showcase";
import { Header, Hero } from "@/components/portfolio/Hero";
import { Loader } from "@/components/portfolio/Loader";
import { useClock } from "@/components/portfolio/Reveal";
import { Reviews } from "@/components/portfolio/Reviews";
import { Story } from "@/components/portfolio/Story";

const title = "P.Thanvik Manoj — Java Backend Developer";
const description =
  "Java, Spring Boot & MySQL backend developer. Open to internships and entry-level roles.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [roomId, setRoomId] = useState<string | null>(null);
  useClock();
  return (
    <>
      <Loader />
      <Header />
      <main>
        <Hero onOpenSkills={() => setRoomId("skills")} />
        <Showcase roomId={roomId} setRoomId={setRoomId} />
        <Story />
        <Reviews />
      </main>
      <Contact onOpenDoor={setRoomId} />
    </>
  );
}
