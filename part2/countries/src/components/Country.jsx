import { useState, useEffect } from 'react'
import axios from 'axios'

export const CountryShort = ({ country, isShown, handleShow }) => (
  <p>
    {country.name.common}
    <button className="show-btn" onClick={handleShow}>
      {isShown ? 'hide' : 'show'}
    </button>
  </p>
)

export const CountryFull = ({country, handleShow}) => {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    const apiKey = import.meta.env.VITE_WEATHER_KEY
    const capital = country.capital?.[0]

    if (!capital) return
    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(capital)}&appid=${apiKey}&units=metric`)
      .then((response) => {
        setWeather(response.data)
      })
      .catch((error) => {
        console.error('Failed to fetch weather:', error)
      })
  }, [country])

  return (
    <div className="country">
      <h1>{country.name.common}</h1>
      <p>{`Capital ${country.capital?.[0] || 'N/A'}`}</p>
      <p>{`Area ${country.area}`}</p>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages ?? {}).map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
      <img src={country.flags.svg} width="100px" height="65px" alt={`Flag of ${country.name.common}`} />

      {weather && (
        <div>
          <h2>Weather in {country.capital[0]}</h2>
          <p>Temperature {weather.main.temp} Celsius</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
          <p>Wind {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  )
}

// export default CountryShort