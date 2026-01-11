
type Props = {
  params: {
    slug: string;
  };
};

export default function PostPage({ params }: Props) {
  return (
    <main>
      <h1>Post: {params.slug}</h1>
    </main>
  );
}
