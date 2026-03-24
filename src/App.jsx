import { useState } from 'react'
import './App.css'

function App() {
  const [somme, setSomme] = useState('')
  const [devise, setDevise] = useState('EUR')

  function convertir(montant, versDevise) {
    if (montant === '') return null
    const taux = { EUR: 0.92, GBP: 0.79, JPY: 149.50, CAD: 1.36, AUD: 1.53 }
    return (montant * taux[versDevise]).toFixed(2)
  }

  const resultat = convertir(somme, devise)

  return (
    <div className="App">
      <h1>Convertisseur de Monnaie</h1>
      <p className="subtitle">Taux de change en temps réel</p>

      <div className="card1">

        <div>
          <label>Montant en USD</label>
          <div className="row">
            <input
              type="number"
              placeholder="0.00"
              value={somme}
              onChange={(e) => setSomme(e.target.value)}
            />
          </div>
        </div>

        <div className="arrow">↓</div>

        <div>
          <label>Convertir en</label>
          <select onChange={(e) => setDevise(e.target.value)} value={devise}>
            <option value="EUR">🇪🇺 EUR — Euro</option>
            <option value="GBP">🇬🇧 GBP — Livre sterling</option>
            <option value="JPY">🇯🇵 JPY — Yen japonais</option>
            <option value="CAD">🇨🇦 CAD — Dollar canadien</option>
            <option value="AUD">🇦🇺 AUD — Dollar australien</option>
          </select>
        </div>

        <div className="result-block">
          <span className="result-amount">
            {resultat ?? '—'}
          </span>
          <span className="result-currency">{devise}</span>
        </div>

        <p className="card-footer">Taux basés sur USD · Mis à jour manuellement</p>

      </div>
    </div>
  )
}

export default App