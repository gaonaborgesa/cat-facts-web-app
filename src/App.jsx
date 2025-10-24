import { useState } from 'react'
import './App.css'

const API_KEY = import.meta.env.VITE_APP_API_KEY

function App() {
  const [cat, setCat] = useState(null)
  // const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchCat = async () => {
    // setLoading(true)
    setError(null)
    try {
      const base = 'https://api.thecatapi.com/v1/images/search'
      const url = API_KEY ? `${base}?api_key=${API_KEY}` : base
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = await res.json()
      const data = json && json[0]
      if (!data) throw new Error('No cat data returned')

      const normalized = {
        id: data.id,
        url: data.url,
        width: data.width || 'Unknown',
        height: data.height || 'Unknown',
        // The API may provide breed data in data.breeds (array). Use first or fallback.
        breed: (data.breeds && data.breeds[0] && data.breeds[0].name) || 'Unknown',
      }

      setCat(normalized)
    } catch (err) {
      console.error(err)
      setError(String(err))
      setCat(null)}
    // } finally {
    //   setLoading(false)
    // }
  }

  // Ban list state: store strings like 'breed:Persian' or 'width:800'
  const [banList, setBanList] = useState([])

  const makeKey = (attr, value) => `${attr}:${value}`

  const isBanned = (attr, value) => banList.includes(makeKey(attr, String(value)))

  const addToBan = (attr, value) => {
    const key = makeKey(attr, value)
    setBanList((prev) => {
      if (prev.includes(key)) return prev
      return [...prev, key]
    })
  }

  const removeFromBan = (key) => setBanList((prev) => prev.filter((p) => p !== key))

  return (
    <div className="whole-page">
      <h1>Random Cat</h1>

      <button onClick={fetchCat}>Get Random Cat</button>

      {/* {error && <p className="error">Error: {error}</p>} */}

      {cat && (
        <div className="cat-card">
          {cat.url && <img src={cat.url} alt={`Cat ${cat.id}`} />}
          <ul>
            <li>
              <strong>Width:</strong>{' '}
              <button
                onClick={() => addToBan('width', cat.width)}
                disabled={isBanned('width', cat.width)}
                // style={{ marginLeft: 8 }}
              >
                {cat.width}{isBanned('width', cat.width) ? ' (banned)' : ''}
              </button>
            </li>
            <li>
              <strong>Height:</strong>{' '}
              <button
                onClick={() => addToBan('height', cat.height)}
                disabled={isBanned('height', cat.height)}
                // style={{ marginLeft: 8 }}
              >
                {cat.height}{isBanned('height', cat.height) ? ' (banned)' : ''}
              </button>
            </li>
            <li>
              <strong>Breed:</strong>{' '}
              <button
                onClick={() => addToBan('breed', cat.breed)}
                disabled={isBanned('breed', cat.breed)}
                // style={{ marginLeft: 8 }}
              >
                {cat.breed}{isBanned('breed', cat.breed) ? ' (banned)' : ''}
              </button>
            </li>
          </ul>
        </div>
      )}
      {/* Ban list UI */}
      <div style={{ marginTop: 16 }}>
        <h3>Ban List</h3>
        {banList.length === 0 ? (
          <p>(none)</p>
        ) : (
          <ul>
            {banList.map((key) => {
              const [attr, ...rest] = key.split(':')
              const value = rest.join(':')
              return (
                <li key={key}>
                  <button onClick={() => removeFromBan(key)}>
                    {attr}: {value}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}


export default App
