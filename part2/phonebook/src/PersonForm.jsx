import Input from './Input'

const PersonForm = ({addName,newName,handleNewName,newNumber,handleNewNumber}) => {
    return(
        <form onSubmit={addName}>
            <Input value={newName} onChange={handleNewName} label="Name" name="name"/>
            <Input value={newNumber} onChange={handleNewNumber} label="Phone Number" name="number"/>
            <div>
                <button type="submit">add</button>
            </div>
      </form>
    )
}

export default PersonForm