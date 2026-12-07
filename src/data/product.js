import image1 from '@/assets/images/image-product-1.jpg'
import image2 from '@/assets/images/image-product-2.jpg'
import image3 from '@/assets/images/image-product-3.jpg'
import image4 from '@/assets/images/image-product-4.jpg'

import thumbnail1 from '@/assets/images/image-product-1-thumbnail.jpg'
import thumbnail2 from '@/assets/images/image-product-2-thumbnail.jpg'
import thumbnail3 from '@/assets/images/image-product-3-thumbnail.jpg'
import thumbnail4 from '@/assets/images/image-product-4-thumbnail.jpg'

export const productImages = [
  { id: 1, full: image1, thumbnail: thumbnail1 },
  { id: 2, full: image2, thumbnail: thumbnail2 },
  { id: 3, full: image3, thumbnail: thumbnail3 },
  { id: 4, full: image4, thumbnail: thumbnail4 },
]

export const product = {
  id: 'fall-limited-edition-sneakers',
  company: 'Sneaker Company',
  name: 'Fall Limited Edition Sneakers',
  description:
    'These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.',
  price: 125,
  originalPrice: 250,
  discountPercent: 50,
}
