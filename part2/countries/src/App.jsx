import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'
import Notification from './components/Notification.jsx'
import {CountryShort, CountryFull} from './components/Country.jsx'
import Search from './components/Search.jsx'

function App() {
  
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')

  const [notificationMessage, setNotificationMessage] = useState(null)
  const [notificationType, setNotificationType] = useState('')

  const handleNewSearch = (event) => {
    setSearch(event.target.value)
  }

  const showNotification = (message, type) => {
    setNotificationMessage(message)
    setNotificationType(type)
    setTimeout(() => {
      setNotificationMessage(null)
      setNotificationType('')
    }, 5000)
  }

  const countriesFiltered = countries.filter(
    (country) => (country.name.official.toLowerCase().includes(search.toLowerCase()))
  )

  const hook = () => {
    console.log('effect')
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(response => {
        console.log('promise fulfilled')
        setCountries(response.data)
      })
      .catch(() => {
        showNotification('Failed to fetch countries data', 'error')
      })
  }
  useEffect(hook, [])

  console.log('render', countries.length, 'countries')

  return (
    <>
      <h1>Countries App</h1>
      <Notification message={notificationMessage} type={notificationType}/>
      <p>find countries</p>
      <Search
        value={search}
        onChange={handleNewSearch}
      />
      {countriesFiltered.map((country) => (
        countriesFiltered.length === 1
        ? <CountryFull 
            key={country.name.common}
            country={country}
          />
        : <CountryShort 
            key={country.name.common}
            country={country}
          />
      ))}
    </>
  )
}




export default App

