// Главная страница только собирает секции и раздаёт им данные.
// Это Server Component: HTML собирается заранее, в браузер уходит готовая страница.
// JavaScript нужен только маленьким клиентским компонентам
// (Starfield, Reveal, Typewriter, Counter) — у них в начале файла "use client".
import { profile } from "@/data/profile";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StackMarquee from "@/components/StackMarquee";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Learning from "@/components/Learning";
import Hobbies from "@/components/Hobbies";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import Timeline from "@/components/Timeline";

export default function Home() {
  return (
    <>
      <Nav nickname={profile.nickname} />
      <main className="overflow-x-clip">
        <Hero
          name={profile.name}
          roles={profile.roles}
          tagline={profile.tagline}
          location={profile.location}
          status={profile.status}
        />
        <StackMarquee items={profile.stack} />
        {/* Таймлайн слева тянется вдоль всех секций от "Обо мне" до "Контактов" */}
        <Timeline>
          <About paragraphs={profile.about} facts={profile.facts} stats={profile.stats} />
          <Experience items={profile.experience} />
          <Projects projects={profile.projects} />
          <Education items={profile.education} />
          <Learning quest={profile.quest} goals={profile.learning} />
          <Hobbies hobbies={profile.hobbies} />
          <Contacts contacts={profile.contacts} />
        </Timeline>
      </main>
      <Footer name={profile.name} />
    </>
  );
}
