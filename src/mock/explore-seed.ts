export const creators: Creator[] = [
  {
    id: 'creator-01',
    name: 'Sahar Kh.',
    handle: '@saharstudio',
    initials: 'SK',
  },
  { id: 'creator-02', name: 'Mina Ro.', handle: '@minaro', initials: 'MR' },
  { id: 'creator-03', name: 'Nika F.', handle: '@nikaf', initials: 'NF' },
  { id: 'creator-04', name: 'Darya V.', handle: '@daryav', initials: 'DV' },
  { id: 'creator-05', name: 'Elina K.', handle: '@elinak', initials: 'EK' },
  { id: 'creator-06', name: 'Ava N.', handle: '@avan', initials: 'AN' },
  { id: 'creator-07', name: 'Roya J.', handle: '@royaj', initials: 'RJ' },
  { id: 'creator-08', name: 'Tina M.', handle: '@tinamood', initials: 'TM' },
]

const productTemplates = [
  ['Walnut monk strap', 'Mara Menswear', 'Style', 189, '#b88e66'],
  ['Mono court sneaker', 'Avenue 06', 'Style', 124, '#d6d5d0'],
  ['Cloud espresso set', 'Casa Nika', 'Home', 68, '#f6e8d1'],
  ['Muse ankle boot', 'Darya Objects', 'Style', 210, '#d9d4c8'],
  ['Arc table lamp', 'Lumen Lab', 'Home', 146, '#d7e4dc'],
  ['Nova bomber', 'Avenue 06', 'Style', 275, '#f0c1ba'],
  ['Marea vase', 'Roya Form', 'Home', 94, '#b9dbed'],
  ['Lemon mini bag', 'Tina Goods', 'Style', 159, '#f7eba4'],
  ['Soft focus blush', 'Nika Beauty', 'Beauty', 36, '#f3c1c7'],
  ['Orbit headphones', 'Ava Audio', 'Tech', 220, '#c6c2d8'],
  ['Sienna leather tote', 'Mara Studio', 'Style', 198, '#d6b49b'],
  ['Noir mini crossbody', 'Tina Goods', 'Style', 174, '#c2b9b2'],
  ['Amber eau de parfum', 'Nika Beauty', 'Beauty', 92, '#e9c79e'],
  ['Santal perfume oil', 'Casa Nika', 'Beauty', 74, '#d5b88d'],
] as const

export const productImages = [
  '/products-images/mens-shoe-brown.jpg',
  '/products-images/mens-sneakers.jpg',
  '/products-images/handbag-brown.jpg',
  '/products-images/handbag-white.jpg',
  '/products-images/perfume-amber.jpg',
  '/products-images/perfume-grey.jpg',
] as const

export const products: Product[] = Array.from({ length: 230 }, (_, index) => {
  const template = productTemplates[index % productTemplates.length]
  const [title, brand, category, price, color] = template
  const stockStatus: Product['stockStatus'] =
    index % 9 === 0
      ? 'out-of-stock'
      : index % 4 === 0
        ? 'low-stock'
        : 'in-stock'

  return {
    id: `product-${String(index + 1).padStart(2, '0')}`,
    title:
      index < productTemplates.length
        ? title
        : `${title} ${Math.floor(index / productTemplates.length) + 1}`,
    brand,
    imageUrl: productImages[(index * 17 + 3) % productImages.length],
    category,
    price: price + (index % 3) * 7,
    currency: 'USD',
    stockStatus,
    color,
  }
})

const captions = [
  'An evening uniform, softened by candlelight.',
  'Colour therapy for a slow Sunday.',
  'A perfect little pause between plans.',
  'Found the shoes that make every walk cinematic.',
  'Small rituals that make the desk feel like mine.',
  'Just in: the jacket I cannot stop reaching for.',
  'The kind of blue that starts conversations.',
  'One bright thing for the grey-day edit.',
  'A little glow for the everyday routine.',
  'The headphones that made my commute feel private.',
  'A texture worth building a room around.',
  'Three details that make this look feel finished.',
  'Keeping it simple, keeping it interesting.',
  'A warm layer for the first cool morning.',
  'The object I reach for before coffee.',
  'Quiet colour, strong silhouette.',
  'Weekend plans, packed in one small bag.',
  'Proof that practical can still feel personal.',
  'A small upgrade with a very big mood.',
  'This is your sign to wear the bright thing.',
]

const captionAdditions = [
  'Saved for the next slow morning.',
  'A detail worth keeping close.',
  'The edit I keep returning to.',
  'Made for an ordinary day done beautifully.',
  'A little inspiration for the week ahead.',
]

export const contentImages = [
  '/content-images/fashion-01.jpg',
  '/content-images/men-03.jpg',
  '/content-images/kids-02.jpg',
  '/content-images/fashion-10.jpg',
  '/content-images/kids-05.jpg',
  '/content-images/men-01.jpg',
  '/content-images/fashion-04.jpg',
  '/content-images/men-06.jpg',
  '/content-images/kids-01.jpg',
  '/content-images/fashion-06.jpg',
  '/content-images/men-04.jpg',
  '/content-images/kids-04.jpg',
  '/content-images/fashion-03.jpg',
  '/content-images/men-02.jpg',
  '/content-images/kids-06.jpg',
  '/content-images/fashion-11.jpg',
  '/content-images/men-05.jpg',
  '/content-images/kids-03.jpg',
  '/content-images/fashion-05.jpg',
  '/content-images/fashion-18.jpg',
  '/content-images/fashion-07.jpg',
  '/content-images/fashion-20.jpg',
] as const

export const contentVideos = [
  '/content-videos/fashion-video-01.mp4',
  '/content-videos/fashion-video-03.mp4',
] as const

const videoContentIndexes = new Set([0, 7, 18, 31, 46, 63, 79, 94])

export const content: Content[] = Array.from({ length: 100 }, (_, index) => {
  const isVideo = videoContentIndexes.has(index)

  return {
    id: `content-${String(index + 1).padStart(2, '0')}`,
    creatorId: creators[index % creators.length].id,
    caption: `${captions[index % captions.length]} ${captionAdditions[Math.floor(index / captions.length)]}`,
    mediaType: isVideo ? 'video' : 'image',
    mediaUrl: isVideo
      ? contentVideos[index % contentVideos.length]
      : contentImages[index % contentImages.length],
    mediaColor: products[index % products.length].color,
    publishedAt: new Date(Date.UTC(2026, 11, 5 - index)).toISOString(),
    likeCount: 620 + index * 137,
    saveCount: 80 + index * 29,
    isLiked: index % 6 === 0,
    isSaved: false,
    productIds: [
      products[index % products.length].id,
      products[(index + 10) % products.length].id,
    ],
  }
})
