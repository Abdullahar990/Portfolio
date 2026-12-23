import Link from 'next/link';

/** The one mark for every bar and the 404 page. The dot is drawn, so it is not text on glass. */
export default function Wordmark({ href = '/' }: { href?: string }) {
  return (
    <Link className="wordmark" href={href} aria-label="ma. — Muhammad Abdullah, home">
      <span>
        ma
        <i aria-hidden="true" />
      </span>
    </Link>
  );
}
