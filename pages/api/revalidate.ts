import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const secret = req.headers['x-vercel-reval-key']

  if (secret !== process.env.CONTENTFUL_REVALIDATE_SECRET) {
    return res.status(401).json({ message: 'Invalid secret' })
  }

  try {
    // Revalidate the home page and all posts
    await res.revalidate('/')
    await res.revalidate('/posts/[slug]')

    return res.json({ revalidated: true, now: Date.now() })
  } catch (err) {
    return res.status(500).json({ message: 'Error revalidating' })
  }
}
