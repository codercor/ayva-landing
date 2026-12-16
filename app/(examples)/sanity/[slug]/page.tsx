import { notFound } from 'next/navigation'
import { Wrapper } from '~/components/layout/wrapper'
import { fetchAllArticles } from '~/integrations/sanity/fetch'
import { sanityFetch } from '~/integrations/sanity/live'
import { articleQuery } from '~/integrations/sanity/queries'
import type { Article } from '~/integrations/sanity/sanity.types'
import { generateSanityMetadata } from '~/utils'
import { SanityArticle } from './_components/article'

// Next.js validates at least one path when Cache Components are enabled.
// An empty or unconfigured CMS has no published article to prerender.
const emptyCatalogSlug = '__empty_sanity_catalog__'

export async function generateStaticParams() {
  const data = await fetchAllArticles()

  const paths = (data ?? []).flatMap((article) => {
    const slug = article.slug?.current
    return slug ? [{ slug }] : []
  })

  return paths.length ? paths : [{ slug: emptyCatalogSlug }]
}

export default async function SanityArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (slug === emptyCatalogSlug) notFound()
  const { data } = await sanityFetch({
    query: articleQuery,
    params: { slug },
  })

  if (!data) return notFound()

  return (
    <Wrapper theme="light" className="font-mono uppercase">
      <div className="max-dt:dr-px-16 flex grow items-center justify-center">
        <SanityArticle data={data as Article} />
      </div>
    </Wrapper>
  )
}

// https://nextjs.org/docs/app/api-reference/functions/generate-metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (slug === emptyCatalogSlug) return
  const { data } = await sanityFetch({
    query: articleQuery,
    params: { slug },
  })

  if (!data) return

  return generateSanityMetadata({
    document: data,
    url: `/sanity/${slug}`,
    type: 'article',
  })
}
