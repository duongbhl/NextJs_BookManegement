import Link from "next/dist/client/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="m-9">
      <Link href="/books">Your Books</Link>
    </div>
    
  );
}
