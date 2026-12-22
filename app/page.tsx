// Главная страница только собирает секции и раздаёт им данные.
// Это Server Component: HTML собирается заранее, в браузер уходит готовая страница.
// JavaScript нужен только маленьким клиентским компонентам
// (Starfield, Reveal, Typewriter, Counter) — у них в начале файла "use client".
import { profiles } from "@/data/profile";
import { getLang } from "@/lib/lang";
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

export default async function Home() {
  // Язык читается из cookie на сервере (см. lib/lang.ts), по умолчанию — английский
  const lang = await getLang();
  const profile = profiles[lang];
  const { ui } = profile;

  return (
    <>
      <Nav nickname={profile.nickname} ui={ui} lang={lang} />
      <main className="overflow-x-clip">
        <Hero
          name={profile.name}
          roles={profile.roles}
          tagline={profile.tagline}
          location={profile.location}
          status={profile.status}
          projectsLabel={ui.heroProjects}
          contactLabel={ui.heroContact}
          scrollLabel={ui.heroScrollLabel}
        />
        <StackMarquee items={profile.stack} />
        {/* Таймлайн слева тянется вдоль всех секций от "Обо мне" до "Контактов" */}
        <Timeline>
          <About title={ui.sections.about} paragraphs={profile.about} facts={profile.facts} stats={profile.stats} />
          <Experience title={ui.sections.experience} items={profile.experience} />
          <Projects
            title={ui.sections.projects}
            codeLabel={ui.codeOnGithub}
            projects={profile.projects}
          />
          <Education title={ui.sections.education} items={profile.education} />
          <Learning title={ui.sections.learning} quest={profile.quest} goals={profile.learning} />
          <Hobbies title={ui.sections.hobbies} hobbies={profile.hobbies} />
          <Contacts
            title={ui.sections.contacts}
            heading={ui.contactsHeading}
            text={ui.contactsText}
            contacts={profile.contacts}
          />
        </Timeline>
      </main>
      <Footer name={profile.name} made={ui.footerMade} city={ui.footerCity} />
    </>
  );
}
