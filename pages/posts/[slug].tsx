import Link from 'next/link'
import { GetStaticProps, GetStaticPaths } from 'next'
import { useRouter } from 'next/router'
import ErrorPage from 'next/error'

import MoreStories from '@/components/more-stories'
import Avatar from '@/components/avatar'
import Date from '@/components/date'
import CoverImage from '@/components/cover-image'

import { Markdown } from '@/lib/markdown'
import { getAllPosts, getPostAndMorePosts } from '@/lib/api'

interface Post {
  title: string
  coverImage: any
  date: string
  excerpt: string
  author: any
  slug: string
  content: any
}

interface PostProps {
  post: Post
  morePosts: Post[]
  preview: boolean
}

export default function Post({ post, morePosts, preview }: PostProps) {
  const router = useRouter()

  if (!router.isFallback && !post?.slug) {
    return <ErrorPage statusCode={404} />
  }

  return (
    <div className="container mx-auto px-5">
      <h2 className="mb-20 mt-8 text-2xl font-bold leading-tight tracking-tight md:text-4xl md:tracking-tighter">
        <Link href="/" className="hover:underline">
          Blog
        </Link>
        .
      </h2>
      {router.isFallback ? (
        <div>Loading...</div>
      ) : (
        <>
          <article>
            <h1 className="mb-12 text-center text-6xl font-bold leading-tight tracking-tighter md:text-left md:text-7xl md:leading-none lg:text-8xl">
              {post.title}
            </h1>
            <div className="hidden md:mb-12 md:block">
              {post.author && (
                <Avatar name={post.author.name} picture={post.author.picture} />
              )}
            </div>
            <div className="mb-8 sm:mx-0 md:mb-16">
              <CoverImage title={post.title} url={post.coverImage.url} />
            </div>
            <div className="mx-auto max-w-2xl">
              <div className="mb-6 block md:hidden">
                {post.author && (
                  <Avatar
                    name={post.author.name}
                    picture={post.author.picture}
                  />
                )}
              </div>
              <div className="mb-6 text-lg">
                <Date dateString={post.date} />
              </div>
            </div>

            <div className="mx-auto max-w-2xl">
              <div className="prose">
                <Markdown content={post.content} />
              </div>
            </div>
          </article>
          <hr className="border-accent-2 mt-28 mb-24" />
          <MoreStories morePosts={morePosts} />
        </>
      )}
    </div>
  )
}

export const getStaticProps: GetStaticProps = async ({
  params,
  preview = false,
}) => {
  const { post, morePosts } = await getPostAndMorePosts(
    params?.slug as string,
    preview
  )

  return {
    props: {
      post: post || null,
      morePosts: morePosts || [],
      preview,
    },
    // ISR: Revalidate every 60 seconds
    revalidate: 60,
  }
}

export const getStaticPaths: GetStaticPaths = async () => {
  const allPosts = await getAllPosts(false)

  return {
    paths: allPosts?.map((post) => `/posts/${post.slug}`) ?? [],
    fallback: 'blocking',
  }
}
