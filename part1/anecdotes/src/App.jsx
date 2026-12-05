import { useState } from 'react'

function getRandomArbitrary(min, max) {
  return Math.random() * (max - min) + min;
}

const Button = (props) => {
    return (<button onClick = {props.onClick}>{props.name}</button>)
}

const votes = Array(7).fill(0)

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [selected, setSelected] = useState(0)
  const [upvoted, setVote] = useState(0)
  

  const handleNextClick = () => {
    console.log(selected)
    let num = Math.floor(getRandomArbitrary(0, 8))

    while (num == selected){
      num = Math.floor(getRandomArbitrary(0, 8))
    }  
    setSelected(selected => num)
  }

  const handleVoteClick = () => {
    votes[selected] += 1
    const vote = [...votes]
    setVote(upvoted => vote)
    console.log(votes)
    console.log(Math.max(...votes))
  }

  const MostVoted = () => {
    const maxValue = Math.max(...votes)
    return (
      <p>
        {anecdotes[votes.indexOf(maxValue)]} 
      </p>
    )
  }

  return (
    <div>
      <div>
        <h2>Anecdote of the day</h2>
        <p>{anecdotes[selected]}</p>
        <div class="buttons">
          <Button onClick = {handleVoteClick} name = "vote"/>
          <Button onClick = {handleNextClick} name = "next anecdote"/>
        </div>
      </div>
      <div>
        <h2>Anecdote with most votes</h2>
        <MostVoted /> 
      </div>
    </div>
    
  )
}

export default App