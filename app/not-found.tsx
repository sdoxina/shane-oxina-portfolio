import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="shell not-found">
      <Image src="/art/mascot.svg" alt="" width={168} height={172} />
      <h1>This page wandered off</h1>
      <Link className="button primary" href="/">
        Back to the portfolio
      </Link>
    </main>
  );
}
