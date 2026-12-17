import { Link } from 'react-router'

const NotFound = () => (
  <div className="text-center">
    <h1>Pagina non trovata</h1>
    <Link to="/">Torna alle notizie</Link>
  </div>
)

export default NotFound