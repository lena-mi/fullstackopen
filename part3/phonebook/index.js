const express = require('express')
const app = express()
const path = require('path')

const morgan = require ('morgan')
const cors = require('cors')
const PORT = process.env.PORT || 3001

let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

app.use(express.json())
app.use(cors())

morgan.token('data', (request) => JSON.stringify(request.body))
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :data'))


app.get('/api/persons/', (request,response) => {
    response.json(persons)
})

app.get('/info', (request, response) => {
    const peopleCount = persons.length
    const currentTime = new Date()

    response.send(
        `Phonebook has info for ${peopleCount} people<br>${currentTime}`
    )
})

app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(person => person.id === id)
  
  if (person) {
    response.json(person)
  } else {
    response.status(404).end()
  }
})

app.put('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(person => person.id === id)

  if (!person) {
    return response.status(404).end()
  }

  const updatedPerson = { ...person, ...request.body, id }
  persons = persons.map(person => person.id === id ? updatedPerson : person)
  response.json(updatedPerson)
})

app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const person = persons.find(person => person.id === id)

    if (person){
        persons = persons.filter(p => p.id !== id)
        response.status(204).end()
    } else {response.status(404).end()
  }
})

const generateId = () => {
  const maxId = persons.length > 0
    ? Math.max(...persons.map(n => Number(n.id)))
    : 0
  return String(maxId + 1)
}

app.post('/api/persons', (request, response) => {
  const body = request.body

  if (!body.name) {
    return response.status(400).json({ 
      error: 'name missing' 
    })
  }
  if (persons.some(person => person.name === body.name)) {
    return response.status(400).json({ 
      error: 'such person already exists' 
    })
  }

  if (!body.number) {
    return response.status(400).json({ 
      error: 'number missing' 
    })
  }

  const person = {
    name: body.name,
    number: body.number,
    id: generateId(),
  }

  persons = persons.concat(person)

  response.json(person)
})

app.use(express.static(path.join(__dirname, 'dist')))

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})