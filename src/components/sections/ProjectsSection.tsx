import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { projectsData } from '@/data/projects';
import SectionHeading from '@/components/ui/SectionHeading';
import { covers } from '@/components/projects/ProjectCover';

const leads = projectsData.filter((project) => project.featured);
const others = projectsData.filter((project) => !project.featured);

export default function ProjectsSection() {
  return (
    <section id="projects" className="section shell">
      <SectionHeading number="01" label="Selected work" title="Ideas, put to work.">
        <p>
          Projects I built or helped build, strongest first. Many have a live demo you can try in
          your browser.
        </p>
      </SectionHeading>
      {leads.map((project, index) => (
        <article key={project.slug} className="featured-project">
          <div className="featured-project-copy">
            <p className="eyebrow">
              <span className="status-dot" /> Featured project / {project.year}
            </p>
            <h3>
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>
            <p className="project-subtitle">{project.featured!.line}</p>
            <p className="project-description">{project.featured!.description}</p>
            <dl className="project-metrics">
              {project.metrics.slice(0, 3).map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
            <div className="project-bottom">
              <span className="project-stack">{project.tech.slice(0, 4).join(' · ')}</span>
              <div className="project-actions">
                <a
                  className="button button-dark"
                  href={project.live![0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo of ${project.title}`}
                >
                  Live demo <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <Link className="text-link" href={`/projects/${project.slug}`}>
                  Read the case study <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
          <Link className="featured-project-image" href={`/projects/${project.slug}`}>
            <span className="featured-shot">
              <Image
                src={`/shots/${project.slug}.webp`}
                alt={project.shots!.desktop}
                width={1600}
                height={1000}
                sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 1100px) calc(100vw - 64px), 600px"
                loading={index === 0 ? 'eager' : 'lazy'}
                quality={85}
              />
              <Image
                className="featured-shot-phone"
                src={`/shots/${project.slug}-phone.webp`}
                alt=""
                width={780}
                height={1688}
                sizes="150px"
                quality={85}
              />
            </span>
          </Link>
        </article>
      ))}
      <div className="project-list">
        {others.map((project, index) => {
          const Icon = covers[project.slug as keyof typeof covers].Icon;
          const picture = project.shots ? `/shots/${project.slug}.webp` : project.image;
          return (
            <article key={project.slug} className="project-row">
              <span className="project-index eyebrow">
                {String(index + leads.length + 1).padStart(2, '0')}
              </span>
              <Link
                href={`/projects/${project.slug}`}
                className={`project-thumbnail project-thumbnail-${index}`}
                aria-label={`View ${project.title}`}
              >
                {picture ? (
                  <Image
                    src={picture}
                    alt={project.shots?.desktop ?? `${project.title} preview`}
                    fill
                    sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 799px) 220px, (max-width: 1100px) 260px, 320px"
                    className="project-image"
                    quality={85}
                  />
                ) : (
                  <span className="project-thumbnail-icon">
                    <Icon size={52} strokeWidth={1} aria-hidden="true" />
                  </span>
                )}
              </Link>
              <div className="project-row-copy">
                <p className="eyebrow">{project.category}</p>
                <h3>
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p>{project.summary}</p>
                <span className="project-stack">{project.tech.slice(0, 4).join(' · ')}</span>
                {project.live && (
                  <a
                    className="text-link"
                    href={project.live[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo of ${project.title}`}
                  >
                    Live demo <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
              <Link
                className="project-open"
                href={`/projects/${project.slug}`}
                aria-label={`Read ${project.title} case study`}
              >
                <ArrowUpRight size={26} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
      <Link className="text-link notebooks-link" href="/notebooks">
        Notebooks &amp; small programs <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}
