import { Alert, Col, Row, Spinner } from 'react-bootstrap'
import { API_URL } from '../api'
import useFetch from '../hooks/useFetch'
import type { ArticlesResponse } from '../types/news'
import NewsCard from './NewsCard'

const Home = () => {
  const { data, isLoading, error } = useFetch<ArticlesResponse>(`${API_URL}?limit=12`)

  return (
    <>
      <header className="text-center mb-4">
        <h1>Benvenuti su Spaceflight News</h1>
        <p className="lead text-secondary mb-0">Le ultime notizie sui voli spaziali</p>
        {data && <p className="text-secondary">{data.count} articoli disponibili</p>}
      </header>

      {isLoading && (
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Caricamento...</span>
          </Spinner>
        </div>
      )}

      {error && <Alert variant="danger">Errore nel caricamento: {error}</Alert>}

      <Row xs={1} md={2} lg={3} className="g-4">
        {data?.results.map((news) => (
          <Col key={news.id}>
            <NewsCard news={news} />
          </Col>
        ))}
      </Row>
    </>
  )
}

export default Home