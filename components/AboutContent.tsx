import SpotifyWidget from "./SpotifyWidget";
import ProjectList from "./ProjectList";
import { interests } from "@/lib/content";

const narrative =
  "text-pretty font-body text-body-narrative-mobile text-light-on-surface-variant dark:text-dark-on-surface-variant md:text-body-narrative";

const sectionHeading =
  "font-display text-heading-serif-mobile text-light-on-surface dark:text-dark-on-surface md:text-heading-serif";

export default function AboutContent() {
  return (
    <div className="flex max-w-xl flex-col gap-gutter-xl">
      <section
        aria-labelledby="about-heading"
        className="reveal-stagger flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
          <h1
            id="about-heading"
            className="text-balance font-display text-display-mobile text-light-on-surface dark:text-dark-on-surface md:text-display-lg"
          >
            About
          </h1>
          <p className={narrative}>
            A little about me, what I&apos;m interested in, and what I&apos;ve
            worked on.
          </p>
        </div>
        <p className={narrative}>
          I&apos;m a software engineer based in the New York City metro area. I
          like building things that are clear, reliable, and pleasant to use —
          whether that&apos;s a web interface, a machine learning experiment, or
          a small script that saves a few minutes every day.
        </p>
        <p className={narrative}>
          I graduated from Rutgers University with a B.S. in Computer Science,
          and I&apos;m interested in human-computer interaction, deep learning,
          and large language models. Outside of that, I like tinkering with
          hardware and software, from custom mechanical keyboards to automating
          small parts of my day.
        </p>
        <p className={narrative}>
          I&apos;ve worked as a software engineering intern at Rudolph Research
          Analytical, turning Android tablets into companion devices for
          pharmaceutical instruments and writing scripts to clean up years of
          archived documents. I also spent time as website administrator for
          Alpha Phi Omega.
        </p>
      </section>

      <section
        aria-labelledby="about-interests-heading"
        className="flex flex-col gap-gutter-md"
      >
        <h2
          id="about-interests-heading"
          className={`reveal-up ${sectionHeading}`}
        >
          Interests
        </h2>
        <div className="reveal-stagger divide-y divide-light-outline-variant border-t border-light-outline-variant dark:divide-dark-outline-variant dark:border-dark-outline-variant">
          {interests.map((interest) => (
            <article
              key={interest.title}
              className="flex flex-col gap-1 py-gutter-md md:py-gutter-lg"
            >
              <h3 className="font-body text-title-sm text-light-on-surface dark:text-dark-on-surface">
                {interest.title}
              </h3>
              <p className="text-pretty font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {interest.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="about-projects-heading"
        className="flex flex-col gap-gutter-md"
      >
        <div className="reveal-up flex flex-col gap-gutter-xs md:gap-gutter-sm">
          <h2 id="about-projects-heading" className={sectionHeading}>
            Projects
          </h2>
          <p className={narrative}>
            A few things I&apos;ve built or worked on.
          </p>
        </div>
        <ProjectList />
      </section>

      <section
        aria-labelledby="about-listening-heading"
        className="reveal-stagger flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
          <h2 id="about-listening-heading" className={sectionHeading}>
            Listening
          </h2>
          <p className={narrative}>
            What I&apos;ve had on lately, pulled from Spotify.
          </p>
        </div>
        <div className="w-full max-w-sm">
          <SpotifyWidget />
        </div>
      </section>
    </div>
  );
}
