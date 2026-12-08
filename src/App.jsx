import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Header() {
  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="BMI Calculator home">
        <span className="brand-mark">BMI</span>
        <span>BMI Calculator</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/bmi">Calculator</Link>
      </nav>
    </header>
  )
}

function Home() {
  return (
    <main className="page home-page">
      <section className="hero">
        <div>
          <p className="eyebrow">Health made simple</p>
          <h1>Understand your <span>body better.</span></h1>
          <p className="hero-copy">
            Calculate your Body Mass Index in seconds and see how it relates
            to general health categories.
          </p>
          <Link className="primary-button" to="/bmi">
            Calculate my BMI
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="hero-card" aria-label="BMI ranges preview">
          <div className="meter-heading">
            <span>BMI Ranges</span>
            <span className="pulse-dot" aria-hidden="true" />
          </div>
          <div className="meter">
            <div className="meter-segment underweight" />
            <div className="meter-segment normal" />
            <div className="meter-segment overweight" />
            <div className="meter-segment obese" />
          </div>
          <div className="meter-labels">
            <span>&lt;18.5</span>
            <span>18.5</span>
            <span>25</span>
            <span>30+</span>
          </div>
          <div className="range-list">
            <p><i className="underweight-dot" />Underweight <strong>&lt;18.5</strong></p>
            <p><i className="normal-dot" />Normal <strong>18.5–24.9</strong></p>
            <p><i className="overweight-dot" />Overweight <strong>25–29.9</strong></p>
            <p><i className="obese-dot" />Obese <strong>30+</strong></p>
          </div>
        </div>
      </section>
    </main>
  )
}

function BmiCalculator() {
  const navigate = useNavigate()
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    const heightNumber = Number(height)
    const weightNumber = Number(weight)

    if (!height || !Number.isFinite(heightNumber) || heightNumber < 50 || heightNumber > 300) {
      nextErrors.height = 'Enter a height from 50 to 300 cm.'
    }
    if (!weight || !Number.isFinite(weightNumber) || weightNumber < 10 || weightNumber > 500) {
      nextErrors.weight = 'Enter a weight from 10 to 500 kg.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      navigate(`/result?height=${encodeURIComponent(height)}&weight=${encodeURIComponent(weight)}`)
    }
  }

  return (
    <main className="page form-page">
      <section className="calculator-card">
        <div className="card-heading">
          <p className="eyebrow">BMI Calculator</p>
          <h1>Enter your details</h1>
          <p>Use your most recent measurements for an accurate result.</p>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="height">Height</label>
          <div className={`input-wrap ${errors.height ? 'has-error' : ''}`}>
            <input
              id="height"
              name="height"
              type="number"
              min="50"
              max="300"
              step="0.1"
              value={height}
              onChange={(event) => setHeight(event.target.value)}
              placeholder="170"
              aria-describedby={errors.height ? 'height-error' : undefined}
            />
            <span>cm</span>
          </div>
          {errors.height && <p className="error" id="height-error">{errors.height}</p>}

          <label htmlFor="weight">Weight</label>
          <div className={`input-wrap ${errors.weight ? 'has-error' : ''}`}>
            <input
              id="weight"
              name="weight"
              type="number"
              min="10"
              max="500"
              step="0.1"
              value={weight}
              onChange={(event) => setWeight(event.target.value)}
              placeholder="65"
              aria-describedby={errors.weight ? 'weight-error' : undefined}
            />
            <span>kg</span>
          </div>
          {errors.weight && <p className="error" id="weight-error">{errors.weight}</p>}

          <button className="primary-button calculate-button" type="submit">
            Calculate BMI <span aria-hidden="true">→</span>
          </button>
        </form>
      </section>
    </main>
  )
}

function getCategory(bmi) {
  if (bmi < 18.5) return { name: 'Underweight', key: 'underweight', advice: 'Consider speaking with a healthcare professional.' }
  if (bmi < 25) return { name: 'Normal', key: 'normal', advice: 'Your BMI is within the general healthy range.' }
  if (bmi < 30) return { name: 'Overweight', key: 'overweight', advice: 'Small lifestyle changes can support better health.' }
  return { name: 'Obese', key: 'obese', advice: 'A healthcare professional can help with personalized guidance.' }
}

function Result() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const height = Number(params.get('height'))
  const weight = Number(params.get('weight'))

  if (!Number.isFinite(height) || !Number.isFinite(weight) || height < 50 || weight < 10) {
    return <Navigate to="/bmi" replace />
  }

  const bmi = weight / ((height / 100) ** 2)
  const category = getCategory(bmi)
  const indicatorPosition = Math.min(96, Math.max(4, ((bmi - 15) / 25) * 100))

  return (
    <main className="page form-page">
      <section className="result-card">
        <p className="eyebrow">Your result</p>
        <div className={`result-badge ${category.key}`}>{category.name}</div>
        <div className="bmi-value">{bmi.toFixed(1)}</div>
        <p className="bmi-label">Body Mass Index</p>

        <div className="result-meter">
          <div className="meter">
            <div className="meter-segment underweight" />
            <div className="meter-segment normal" />
            <div className="meter-segment overweight" />
            <div className="meter-segment obese" />
          </div>
          <span
            className="meter-indicator"
            style={{ left: `${indicatorPosition}%` }}
            aria-label={`BMI ${bmi.toFixed(1)}`}
          />
        </div>

        <p className="advice">{category.advice}</p>
        <div className="measurement-summary">
          <div><span>Height</span><strong>{height} cm</strong></div>
          <div><span>Weight</span><strong>{weight} kg</strong></div>
        </div>
        <Link className="primary-button calculate-button" to="/bmi">
          Calculate again <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BmiCalculator />} />
        <Route path="/result" element={<Result />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
