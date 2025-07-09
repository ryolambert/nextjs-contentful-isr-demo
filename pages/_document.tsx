import { Html, Head, Main, NextScript } from 'next/document'
import { CMS_NAME } from '@/lib/constants'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <title>{`Next.js and ${CMS_NAME} Example`}</title>
        <meta
          name="description"
          content={`This is a blog built with Next.js and ${CMS_NAME}.`}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
