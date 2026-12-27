import type { Book } from '@/entities/book'
import type { BookDto } from '@/shared/api'

export function toBook(dto: BookDto): Book {
  const hasDiscount = dto.sale_price > 0 && dto.sale_price !== dto.price

  return {
    isbn: dto.isbn,
    title: dto.title,
    authors: dto.authors,
    contents: dto.contents,
    thumbnail: dto.thumbnail,
    url: dto.url,
    price: dto.price,
    salePrice: hasDiscount ? dto.sale_price : null,
  }
}
