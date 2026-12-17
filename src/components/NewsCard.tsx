import { Card } from 'react-bootstrap'
import { Link } from 'react-router'
import type { News } from '../types/news'

const formatDate = (isoDate: string) =>
    new Date(isoDate).toLocaleString('it-IT', {
        dateStyle: 'medium',
        timeStyle: 'short',
    })


interface NewsCardProps {
    news: News
}

const NewsCard = ({ news }: NewsCardProps) => (
    <Card className="h-100">
        <Card.Img variant="top" src={news.image_url} alt="" className="news-card-img" />
        <Card.Body className="d-flex flex-column">
            <Card.Title>{news.title}</Card.Title>
            <Card.Subtitle className="mb-2 small text-secondary">
                {news.news_site} · {formatDate(news.published_at)}
            </Card.Subtitle>
            <Card.Text>{news.summary}</Card.Text>
            <div className="mt-auto d-flex gap-2">
                <Link className="btn btn-primary" to={`/news/${news.id}`}>
                    Leggi
                </Link>
            </div>
        </Card.Body>
    </Card>
)

export default NewsCard