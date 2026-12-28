require('dotenv').config()
const mongoose = require('mongoose')

if (process.argv.length !== 3 && process.argv.length !== 5) {
  console.log('usage: node mongo.js <password> [<name> <number>]')
  process.exit(1)
}

if (!process.env.MONGODB_URI) {
  console.log('MONGODB_URI is missing from .env')
  process.exit(1)
}

const [, , password, name, number] = process.argv

// use the address from .env with the password given on the command line
const url = new URL(process.env.MONGODB_URI)
url.password = encodeURIComponent(password)

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

const listPersons = () =>
  Person.find({}).then((persons) => {
    console.log('phonebook:')
    persons.forEach((person) => console.log(`${person.name} ${person.number}`))
  })

const addPerson = () =>
  new Person({ name, number }).save().then(() => {
    console.log(`added ${name} number ${number} to phonebook`)
  })

mongoose
  .connect(url.toString(), { family: 4 })
  .then(() => (name ? addPerson() : listPersons()))
  .catch((error) => {
    console.log('error:', error.message)
    process.exitCode = 1
  })
  .finally(() => mongoose.connection.close())
