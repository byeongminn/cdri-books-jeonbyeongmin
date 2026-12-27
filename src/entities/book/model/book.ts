export interface Book {
  isbn: string
  title: string
  authors: string[]
  contents: string
  thumbnail: string
  cover: string
  url: string
  price: number
  salePrice: number | null
}

export function getSellingPrice({ price, salePrice }: Book) {
  return salePrice ?? price
}
