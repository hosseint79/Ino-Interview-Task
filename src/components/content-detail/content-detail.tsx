import {
  ArrowLeftIcon,
  ImageIcon,
  PackageIcon,
  PlayCircleIcon,
} from '@phosphor-icons/react'
import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { mockExploreApi } from '../../services/mock-explore-api'
import { Like } from '../shared/content-card/like/like'
import { Mark } from '../shared/content-card/mark/mark'
import { ProductCard } from '../shared/product-card/product-card'
import { Skeleton } from '../shared/skeleton/skeleton'

const ContentDetail = () => {
  const { contentId = '' } = useParams()
  const { data: item, isPending, isError, refetch } = useQuery({
    queryKey: ['content', contentId],
    queryFn: ({ signal }) => mockExploreApi.getContent(contentId, signal),
    enabled: Boolean(contentId),
  })

  if (isPending) {
    return <div className="py-4"><Skeleton className="aspect-[4/5] w-full rounded-3xl" /></div>
  }

  if (isError || !item) {
    return (
      <section className="py-10 text-center" role="alert">
        <p className="body-md-m">This content is unavailable.</p>
        <div className="mt-4 flex justify-center gap-4">
          <Link to="/explore" className="body-sm-s text-primary-600 underline">Back to Explore</Link>
          <button type="button" onClick={() => void refetch()} className="body-sm-s text-primary-600 underline">Try again</button>
        </div>
      </section>
    )
  }

  const publishedAt = new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(item.publishedAt))

  return (
    <section className="mx-auto w-full max-w-3xl py-4 pb-10">
      <Link to="/explore" className="body-sm-m inline-flex min-h-11 items-center gap-2 rounded-full text-text-primary focus-visible:outline-2 focus-visible:outline-primary-500">
        <ArrowLeftIcon size={20} aria-hidden="true" /> Back to Explore
      </Link>

      <article className="mt-2 overflow-hidden rounded-3xl border border-border-secondary bg-background-secondary shadow-soft">
        <div className="relative aspect-[4/5] bg-primary-900" style={{ backgroundColor: item.mediaColor }}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" aria-hidden="true" />
          <div className="absolute inset-0 flex items-center justify-center text-white/80" role="img" aria-label="Content media preview">
            {item.mediaType === 'video' ? <PlayCircleIcon size={58} weight="fill" aria-hidden="true" /> : <ImageIcon size={54} weight="light" aria-hidden="true" />}
          </div>
          <div className="absolute right-3 top-3"><Mark contentId={item.id} isSaved={item.isSaved} saveCount={item.saveCount} /></div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="body-sm-s flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">{item.creator.initials}</span>
              <div className="min-w-0"><p className="body-md-s truncate">{item.creator.name}</p><p className="body-xs-r text-text-secondary">{item.creator.handle} · {publishedAt}</p></div>
            </div>
            <div className="rounded-full bg-primary-900 px-1 text-white"><Like contentId={item.id} isLiked={item.isLiked} likeCount={item.likeCount} /></div>
          </div>
          <p className="body-lg-r mt-5 whitespace-pre-wrap text-text-primary">{item.caption}</p>
        </div>
      </article>

      <section className="mt-7" aria-labelledby="related-products-heading">
        <div className="mb-3 flex items-center gap-2"><PackageIcon size={21} className="text-primary-600" aria-hidden="true" /><h1 id="related-products-heading" className="body-lg-s">Featured products</h1></div>
        <div className="grid gap-3 sm:grid-cols-2">{item.products.map(product => <ProductCard key={product.id} product={product} />)}</div>
      </section>
    </section>
  )
}

export { ContentDetail }
