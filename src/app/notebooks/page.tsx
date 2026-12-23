import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { notebookGroups } from '@/data/notebooks';
import Footer from '@/components/ui/Footer';
import JsonLd from '@/components/ui/JsonLd';
import { pageMetadata, projectStructuredData, site } from '@/lib/site';

const title = 'Notebooks & small programs';
const description =
  'Notebooks and small programs by Muhammad Abdullah: object detection, neural networks, classical computer vision and a few Python and web exercises.';

export const metadata = pageMetadata({
  title: `${title} | ${site.name}`,
  description,
  path: '/notebooks',
  imageSlug: 'notebooks',
});

export default function NotebooksPage() {
  return (
    <>
      <main id="home" className="case-page case-editorial notebooks-page">
        <JsonLd
          data={projectStructuredData(
            {
              slug: 'notebooks',
              title,
              summary: description,
              category: 'Notebooks',
              tech: ['Python', 'OpenCV', 'NumPy'],
            },
            '/notebooks',
          )}
        />
        <a className="skip-link" href="#notebook-list">
          Skip to the list
        </a>
        <div className="shell">
          <nav className="case-topbar" aria-label="Page navigation">
            <Link href="/#projects">
              <ArrowLeft size={15} aria-hidden="true" /> Selected work
            </Link>
            <Link className="case-wordmark" href="/" aria-label="ma. — Muhammad Abdullah home">
              ma<span>.</span>
            </Link>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
          <header className="case-intro">
            <div className="case-intro-copy">
              <p className="eyebrow">Smaller work</p>
              <h1>
                {title}
                <span>.</span>
              </h1>
              <p className="case-intro-summary">
                Exercises and experiments that do not need a full case study. Each one links to its
                code.
              </p>
            </div>
          </header>
          <div id="notebook-list">
            {notebookGroups.map((group, index) => (
              <section
                key={group.title}
                className="case-implementation"
                aria-labelledby={`group-${index}`}
              >
                <div className="case-section-heading">
                  <p className="eyebrow">{String(index + 1).padStart(2, '0')}</p>
                  <h2 id={`group-${index}`}>{group.title}</h2>
                </div>
                <div className="case-decisions">
                  {group.entries.map((entry) => (
                    <article key={entry.name}>
                      {'image' in entry && entry.image && (
                        <div className="notebook-figure">
                          <Image
                            {...entry.image}
                            alt={entry.image.alt}
                            sizes="(max-width: 799px) 100vw, 380px"
                          />
                        </div>
                      )}
                      <h3>
                        {entry.name.split('_').map((part, index) => (
                          <Fragment key={index}>
                            {index > 0 && (
                              <>
                                _<wbr />
                              </>
                            )}
                            {part}
                          </Fragment>
                        ))}
                      </h3>
                      <p>{entry.description}</p>
                      <p className="project-stack">{entry.tools}</p>
                      {'live' in entry && entry.live && (
                        <div>
                          <a
                            className="text-link"
                            href={entry.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live demo of ${entry.name}`}
                          >
                            Live demo <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        </div>
                      )}
                      <a
                        className="text-link"
                        href={`https://github.com/Abdullahar990/${entry.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View repository for ${entry.name}`}
                      >
                        View repository <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
