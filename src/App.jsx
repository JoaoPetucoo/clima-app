import React, { useState } from 'react'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [weather, setWeather] = useState({})
  const [loading, setLoading] = useState(false)

  const api = {
    key: "3ee32176fbc4070662893138e0e9dea6",
    base: "https://api.openweathermap.org/data/2.5/"
  }

  const search = async (evt) => {
    if (evt.key === "Enter" || evt.type === "click") {
      if (!query.trim()) return
      
      setLoading(true)
      try {
        const response = await fetch(
          `${api.base}weather?q=${query}&lang=pt_br&units=metric&APPID=${api.key}`
        )
        const result = await response.json()
        
        if (result.cod === 200) {
          setWeather(result)
          setQuery('')
        } else {
          alert("Cidade não encontrada! Tente novamente.")
        }
      } catch (error) {
        console.error("Erro:", error)
        alert("Erro ao buscar dados do clima")
      } finally {
        setLoading(false)
      }
    }
  }

  // Lógica para trocar o background com IMAGENS baseado na temperatura
  const getBackgroundClass = () => {
    if (weather.main) {
      return weather.main.temp > 15 ? "app warm" : "app cold";
    }
    return "app default";
  }

  const dateBuilder = (d) => {
    const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", 
                   "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]
    const days = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"]

    const day = days[d.getDay()]
    const date = d.getDate()
    const month = months[d.getMonth()]
    const year = d.getFullYear()

    return `${day}, ${date} de ${month} de ${year}`
  }

  return (
    <div className={getBackgroundClass()}>
      <main>
        <div className="search-box">
          <input 
            type="text"
            className="search-bar"
            placeholder="Digite o nome da cidade..."
            onChange={(e) => setQuery(e.target.value)}
            value={query}
            onKeyPress={search}
          />
          <button className="search-btn" onClick={search} disabled={loading}>
            {loading ? "..." : "🔍"}
          </button>
        </div>

        {weather.main ? (
          <div className="weather-container">
            <div className="location-box">
              <div className="location">
                {weather.name}, {weather.sys.country}
              </div>
              <div className="date">{dateBuilder(new Date())}</div>
            </div>

            <div className="weather-box">
              <div className="temp">
                {Math.round(weather.main.temp)}°C
              </div>
              <div className="weather">
                <img 
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                  className="weather-icon"
                />
                <span className="weather-description">
                  {weather.weather[0].description}
                </span>
              </div>
              
              <div className="weather-details">
                <div className="detail-item">
                  <span className="label">Sensação</span>
                  <span className="value">{Math.round(weather.main.feels_like)}°C</span>
                </div>
                <div className="detail-item">
                  <span className="label">Umidade</span>
                  <span className="value">{weather.main.humidity}%</span>
                </div>
                <div className="detail-item">
                  <span className="label">Vento</span>
                  <span className="value">{weather.wind.speed} m/s</span>
                </div>
                <div className="detail-item">
                  <span className="label">Pressão</span>
                  <span className="value">{weather.main.pressure} hPa</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="welcome-message">
            <h2>Clima Tempo</h2>
            <p>Digite o nome de uma cidade para ver a previsão do tempo</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App