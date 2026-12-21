import Banner2 from "@/components/banners/Banner2";
import { notFound } from "next/navigation";
import { locationPageData } from "../blogPagesData";
import BlogContent from "../components/BlogContent";

interface Params {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return locationPageData.map((data) => ({ slug: data.slug }));
}

export async function generateMetadata(props: Params) {
  const { slug } = await props.params;

  const slugPageData = locationPageData.find((data) => data.slug === slug);
  if (!slugPageData) {
    return {
      title: "Page Not Found | ONEOFF Hotels",
      description: "The requested blog post could not be found.",
      robots: { index: false, follow: false },
    };
  }
  const canonical = `https://oneoffhotels.com/blog/${slug}/`;
  return {
    title: `${slugPageData.metaData?.title || "Blog"} | ONEOFF Hotels`,
    description: slugPageData.metaData?.description,
    alternates: { canonical },
    openGraph: {
      title: `${slugPageData.metaData?.title || "Blog"} | ONEOFF Hotels`,
      description: slugPageData.metaData?.description,
      url: canonical,
      siteName: "ONEOFF Hotels",
      type: "article",
    },
  };
}

export default async function Page({ params }: Params) {
  const resolvedParams = await params;
  const pageData = locationPageData.find(
    (data) => data.slug === resolvedParams.slug
  );
  if (!pageData) {
    notFound();
  }
  return (
    <main>
      {pageData.bannerData && <Banner2 {...pageData.bannerData} />}
      {pageData.blogData && <BlogContent {...pageData.blogData} />}
    </main>
  );
}
