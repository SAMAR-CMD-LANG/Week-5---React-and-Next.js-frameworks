import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>This is home page</h1>
      <nav>
        <ul>
          <li>
            <Link className="text-blue-600" href='/post'>Posts</Link>
          </li>
          <li>
            <Link className="text-blue-600" href='/profile'>Profile</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
