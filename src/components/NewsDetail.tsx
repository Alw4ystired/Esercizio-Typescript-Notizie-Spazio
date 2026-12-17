import { useParams } from 'react-router'

const NewsDetail = () => {
  const { newsId } = useParams<{ newsId: string }>()

  return <h1>Dettaglio della notizia {newsId}</h1>
}

export default NewsDetail