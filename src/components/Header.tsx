import Link from 'next/link';

export default function Header() {
  return (
    <header>
      <nav>
        <Link href="/" className="logo">
          RinaLog
        </Link>
        <div className="nav-links">
          <Link href="/about">サイト概要</Link>
          <Link href="/privacy">プライバシーポリシー</Link>
          <div className="category-dropdown">
            <span>ブログカテゴリ</span>
            <ul>
              <li>
                <Link href="/category/knowledge">知る</Link>
              </li>
              <li>
                <Link href="/category/practice">実践する</Link>
              </li>
              <li>
                <Link href="/category/chat">雑談</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
