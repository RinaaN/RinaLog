import Link from 'next/link';
import styles from './home.module.css';

const mockPosts = [
  {
    slug: 'first-post',
    title: '栄養バランスの整った食事',
    excerpt: '健康的な生活を送るための第一歩は、栄養バランスの取れた食事から。',
    category: '知る',
    date: '2026-01-10',
  },
  {
    slug: 'second-post',
    title: '毎日のストレッチ習慣',
    excerpt: '体の柔軟性を高め、心身をリフレッシュさせる簡単なストレッチを紹介します。',
    category: '実践する',
    date: '2026-01-09',
  },
    {
    slug: 'third-post',
    title: 'オーガニック食品の魅力',
    excerpt: 'なぜオーガニック食品が注目されるのか？その魅力と選び方について。',
    category: '知る',
    date: '2026-01-08',
  },
    {
    slug: 'fourth-post',
    title: '週末のデジタルデトックス',
    excerpt: '心と体を休ませるための、週末デジタルデトックスのススメ。',
    category: '雑談',
    date: '2026-01-07',
  },
];

export default function Home() {
  return (
    <main>
      <div className={styles.hero}>
        <h1>RinaLog</h1>
        <p>カラダを満たして、整える</p>
      </div>
      <div className={styles.postGrid}>
        {mockPosts.map((post) => (
          <div key={post.slug} className={styles.postCard}>
            <div className={styles.cardContent}>
                <span className={styles.cardCategory}>{post.category}</span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <Link href={`/posts/${post.slug}`} className={styles.readMore}>
                続きを読む
                </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
