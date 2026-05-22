import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { categories, getCategory } from '@/data/categories'
import { getProduct, getProductsByCategory } from '@/data/products'
import ProductHero from '@/components/product/ProductHero'
import ProductInfo from '@/components/product/ProductInfo'
import ProductGallery from '@/components/product/ProductGallery'
import RelatedProducts from '@/components/product/RelatedProducts'

export default function ProductDetail() {
  const { slug = '' } = useParams<{ slug: string }>()
  const product = getProduct(slug)
  const category = product ? getCategory(product.category) : undefined

  const hallIndex = useMemo(
    () => (product ? categories.findIndex(c => c.slug === product.category) : -1),
    [product],
  )

  const related = useMemo(() => {
    if (!product) return []
    return getProductsByCategory(product.category).filter(p => p.slug !== product.slug)
  }, [product])

  if (!product) return <NotFound slug={slug} />

  const galleryImages = product.images.slice(1)

  return (
    <>
      <ProductHero product={product} category={category} hallIndex={hallIndex} />
      <ProductInfo product={product} />
      {galleryImages.length > 0 && (
        <ProductGallery images={galleryImages} alt={product.name} />
      )}
      {category && (
        <RelatedProducts
          products={related}
          hallName={category.name}
          hallSlug={category.slug}
        />
      )}
    </>
  )
}

function NotFound({ slug }: { slug: string }) {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[800px] flex-col justify-center px-8 text-center">
      <p className="font-accent text-[10px] uppercase tracking-[0.34em] text-wood-700">
        Lost piece
      </p>
      <h1 className="mt-6 font-display text-5xl text-wood-900">
        This piece left the workshop years ago.
      </h1>
      <p className="mt-6 font-body text-wood-800">
        We can't find a piece called <em>{slug || '—'}</em>.
      </p>
      <Link
        to="/"
        className="mt-10 self-center font-accent text-[10px] uppercase tracking-[0.32em] text-candle-500 transition-colors duration-300 hover:text-wood-900"
      >
        ← Back to the courtyard
      </Link>
    </section>
  )
}
