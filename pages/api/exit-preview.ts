import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Clear the preview mode cookies
  res.clearPreviewData()

  // Redirect to the home page
  res.writeHead(307, { Location: '/' })
  res.end()
}
