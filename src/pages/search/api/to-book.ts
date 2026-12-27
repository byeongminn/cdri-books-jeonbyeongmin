import type { Book } from '@/entities/book'
import type { BookDto } from '@/shared/api'

// 썸네일(120x174) 주소의 fname 파라미터에 원본 표지 주소가 들어 있다.
function getCover(thumbnail: string) {
  const original = URL.parse(thumbnail)?.searchParams.get('fname')

  return original?.replace(/^http:/, 'https:') ?? thumbnail
}

export function toBook(dto: BookDto): Book {
  const hasDiscount = dto.sale_price > 0 && dto.sale_price !== dto.price

  return {
    isbn: dto.isbn,
    title: dto.title,
    authors: dto.authors,
    contents: dto.contents,
    thumbnail: dto.thumbnail,
    cover: getCover(dto.thumbnail),
    url: dto.url,
    price: dto.price,
    salePrice: hasDiscount ? dto.sale_price : null,
  }
}
