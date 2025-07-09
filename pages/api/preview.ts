import { NextApiRequest, NextApiResponse } from 'next'
import { getPreviewPostBySlug } from '@/lib/api'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { secret, slug } = req.query

  // Check the secret and next parameters
  if (secret !== process.env.CONTENTFUL_PREVIEW_SECRET || !slug) {
    return res.status(401).json({ message: 'Invalid token' })
  }

  // Fetch the post to check if it exists
  const post = await getPreviewPostBySlug(slug as string)

  // If the post doesn't exist prevent preview mode from being enabled
  if (!post) {
    return res.status(401).json({ message: 'Invalid slug' })
  }

  // Enable Preview Mode by setting the cookies
  res.setPreviewData({})

  // Redirect to the path from the fetched post
  const url = `/posts/${post.slug}`
  res.writeHead(307, { Location: url })
  res.end()
}
