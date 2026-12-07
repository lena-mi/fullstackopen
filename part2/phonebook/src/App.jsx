import { useState } from 'react'
import Filter from './Filter'
import Input from './Input'
import PersonForm from './PersonForm'
import Person from './Person'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramenko', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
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
  

  const addName = (event) => {
    event.preventDefault()

    if (persons.some((x) => x.name === newName)){
      alert(`${newName} is already added to phonebook`)
    } 
    else{
      const nameObject = {
        name: newName,
        number: newNumber
      }
      /*setPersons updates array, setNewName('')clears the input*/
      setPersons(persons.concat(nameObject))
      setNewName('')
      setNewNumber('')

    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter value={newFilter} onChange={handleNewFilter} />
      <PersonForm newName={newName} handleNewName={handleNewName} addName={addName} newNumber={newNumber} handleNewNumber={handleNewNumber}/>
      
      <h2>Numbers</h2>
      {numbersFiltered.map((i)=> <Person key={i.name} name={i.name} number={i.number}/>)}
    </div>
  )
}

export default App