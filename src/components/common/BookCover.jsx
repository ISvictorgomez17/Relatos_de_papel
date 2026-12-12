import { BookOpen } from 'lucide-react'
export default function BookCover({ book, large = false }) {
  return <div className={`book-cover cover-${book.color} ${large ? 'book-cover-large' : ''}`}>
    <span className="cover-kicker">RELATOS DE PAPEL</span><BookOpen size={large ? 52 : 38} strokeWidth={1.2}/>
    <strong>{book.title}</strong><small>{book.author}</small>
  </div>
}
