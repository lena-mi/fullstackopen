import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 

  {/*this whole thing here is just to store input value*/}
  const [newName, setNewName] = useState('')
  const handleNewName = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const addName = (event) => {
    event.preventDefault()
    const nameObject = {
      name: newName
    }

    {/*setPersons updates array, setNewName('')clears the input*/}
    setPersons(persons.concat(nameObject))
    setNewName('')

  }

  return (
    <div>
      {/*this is temporary here, just for debuggin*/}
      <div>debug: {newName}</div>


      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value ={newName} onChange={handleNewName}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map((i)=> <p key={i.name}>{i.name}</p>)}
    </div>
  )
}

export default App