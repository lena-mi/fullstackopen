import { useState } from 'react'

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
      {/*this is temporary here, just for debuggin*/}
      <div>debug: {newFilter}</div>

      <div>
        filter shown with <input value={newFilter} onChange={handleNewFilter} name="filter" type="search" placeholder="search..."/>
      </div>


      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value ={newName} onChange={handleNewName}/>
          phone number: <input value ={newNumber} onChange={handleNewNumber}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {numbersFiltered.map((i)=> <p key={i.name}>{i.name} {i.number}</p>)}
    </div>
  )
}

export default App