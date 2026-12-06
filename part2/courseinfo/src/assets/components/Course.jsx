
const Course = (props) => {
  const Header = (props) => <h1>{props.course}</h1>

  const Content = (props) => (
    <div>
      {props.parts.map((part)=> (
        <Part key={part.id} part={part} />
      ))}
    </div>
  )

  const Part = (props) => (
    <p>
      {props.part.name} {props.part.exercises}
    </p>
  )

  const Total = (props) => <p>Total of exercises {props.total}</p>

  const {name, parts} = props.course //destructuring the object
  const total = parts.reduce((sum,part) => sum + part.exercises, 0)

  console.log(props.name)
  return (
    <div>
      <Header course={name} /> 
      <Content parts = {parts}/>
      <Total total={total}/>
    </div>
  )
}

export default Course