import { useState, useEffect } from 'react'
import Filter from './Filter'
// import Input from './Input'
import PersonForm from './PersonForm'
import Person from './Person'
import axios from 'axios'
import personService from './services/persons'
import Notification from './Notification'


const App = () => {

  const [persons, setPersons] = useState([])
  const [notificationMessage, setNotificationMessage] = useState(null)
  const [notificationType, setNotificationType] = useState('')

  const showNotification = (message, type) => {
    setNotificationMessage(message)
    setNotificationType(type)
    setTimeout(() => {
      setNotificationMessage(null)
      setNotificationType('')
    }, 5000)
  }

  const hook = () => {
    console.log('effect')
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        console.log('promise fulfilled')
        setPersons(response.data)
      })
      .catch(() => {
        showNotification('Failed to fetch phonebook data', 'error')
      })
  }
  useEffect(hook, [])

  

  console.log('render', persons.length, 'persons')

  
  /*for the search input*/
  const [newFilter, setNewFilter] = useState('')
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const handleNewFilter = (event) => {
    setNewFilter(event.target.value)
  }
  const handleNewName = (event) => {
    setNewName(event.target.value)
  }
  const handleNewNumber = (event) => {
    setNewNumber(event.target.value)
  }
  const numbersFiltered = persons.filter(
    (person) => (person.name.toLowerCase().includes(newFilter.toLowerCase()))
  )

  const handleDelete = (id) => {
    if (window.confirm(`Are you sure you want to delete ${id} from the Phonebook?`)) {
      return (
        personService.remove(id)
          .then(() => {
            setPersons(persons.filter((person) => person.id !== id))
          }
        )
      )
    }
  }
  

  const addName = (event) => {
    event.preventDefault()

    if (persons.some((x) => x.name === newName)){
      if (window.confirm(`${newName} is already added to phonebook. Want to replace the old number with a new one?`)){
        const person = persons.find((p) => p.name === newName)
        const updatedPerson = {...person, number: newNumber}

        personService.update(person.id, updatedPerson).then((returnedPerson) => {
          setPersons(persons.map((p) => (p.id === person.id ? returnedPerson : p)))
          showNotification(`Updated '${returnedPerson.name}'`, 'success')
          setNewName('')
          setNewNumber('')
        }).catch(() => {
          setPersons(currentPersons => currentPersons.filter(p => p.id !== person.id))
          showNotification(
            `${person.name} has already been removed from the server`,
            'error'
          )
        })
      }
    } 
    else{
      const personObject = {
        name: newName,
        number: newNumber
      }

      personService.create(personObject).then((returnedPerson) => {
        setPersons(persons.concat(returnedPerson))
        showNotification(`Added '${returnedPerson.name}'`, 'success')
        setNewName('')
        setNewNumber('')
      }).catch(() => {
        showNotification(`Failed to add '${personObject.name}'`, 'error')
      })

    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={notificationMessage} type={notificationType}/>
      <Filter value={newFilter} onChange={handleNewFilter} />
      <PersonForm newName={newName} handleNewName={handleNewName} addName={addName} newNumber={newNumber} handleNewNumber={handleNewNumber}/>
      
      <h2>Numbers</h2>
      {numbersFiltered.map((person) => (
        <Person
          key={person.id}
          name={person.name}
          number={person.number}
          handleDelete={() => handleDelete(person.id, person.name)}
        />
      ))}
    </div>
  )
}

export default App