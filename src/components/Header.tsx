import Link from "next/link";
import Image from "next/image";
import ThemeSwitcher from "./ThemeSwitcher";
function header() {
  return (
    <header className="header">
      <nav>
        <div className="logo">
          <Link href="/">
            {" "}
            <Image
              src="https://logowik.com/content/uploads/images/logotype2472.logowik.com.webp"
              width={30}
              height={30}
              alt="Logo"
            ></Image>
          </Link>
        </div>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/posts">Posts</Link>
          <Link href="/about">About</Link>
        </div>
        <ThemeSwitcher />
      </nav>
    </header>
  );
}

export default header;
