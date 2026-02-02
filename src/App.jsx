import { Link } from 'react-router-dom'

export default function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Belac.fun</h1>
      <p>Welcome to your personal app hub</p>
      <nav>
        <ul>
          <li><Link to="/calories">📊 Calorie Counter</Link></li>
        </ul>
      </nav>
    </div>
  )
}
