import { useState, useEffect } from 'react'

const API_URL = 'https://belac-fun.up.railway.app/api/entries'

export default function CalorieCounter() {
  const [entries, setEntries] = useState([])
  const [food, setFood] = useState('')
  const [calories, setCalories] = useState('')
  const [protein, setProtein] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchEntries()
  }, [])

  async function fetchEntries() {
    try {
      setLoading(true)
      const res = await fetch(API_URL)
      const data = await res.json()
      setEntries(data.entries || [])
    } catch (error) {
      console.error('Error fetching entries:', error)
    } finally {
      setLoading(false)
    }
  }

  async function addEntry(e) {
    e.preventDefault()
    if (!food || !calories || !protein) return

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          food: food.trim(),
          calories: parseFloat(calories),
          protein: parseFloat(protein)
        })
      })
      const data = await res.json()
      if (data.success) {
        setFood('')
        setCalories('')
        setProtein('')
        fetchEntries()
      }
    } catch (error) {
      console.error('Error adding entry:', error)
    }
  }

  async function deleteEntry(id) {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      fetchEntries()
    } catch (error) {
      console.error('Error deleting entry:', error)
    }
  }

  const totalCalories = entries.reduce((sum, e) => sum + parseFloat(e.calories), 0)
  const totalProtein = entries.reduce((sum, e) => sum + parseFloat(e.protein), 0)

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1>📊 Calorie Counter</h1>

      <form onSubmit={addEntry} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="text"
            placeholder="Food name"
            value={food}
            onChange={(e) => setFood(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
          />
          <input
            type="number"
            placeholder="Calories"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
          />
          <input
            type="number"
            placeholder="Protein (g)"
            value={protein}
            onChange={(e) => setProtein(e.target.value)}
            style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>
        <button type="submit" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add Entry
        </button>
      </form>

      <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
        <h3>Today's Summary</h3>
        <p>Total Calories: <strong>{totalCalories.toFixed(0)}</strong> kcal</p>
        <p>Total Protein: <strong>{totalProtein.toFixed(1)}</strong>g</p>
      </div>

      <h3>Entries ({entries.length})</h3>
      {loading ? (
        <p>Loading...</p>
      ) : entries.length === 0 ? (
        <p>No entries yet. Add one above!</p>
      ) : (
        <ul style={{ listStyle: 'none' }}>
          {entries.map((entry) => (
            <li key={entry.id} style={{ padding: '1rem', marginBottom: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{entry.food}</strong> - {entry.calories} cal, {entry.protein}g protein
              </div>
              <button
                onClick={() => deleteEntry(entry.id)}
                style={{ padding: '0.5rem 1rem', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
