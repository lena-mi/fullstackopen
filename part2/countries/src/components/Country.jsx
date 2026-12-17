export const CountryShort = ({ country, isShown, handleShow }) => (
  <p>
    {country.name.common}
    <button className="show-btn" onClick={handleShow}>
      {isShown ? 'hide' : 'show'}
    </button>
  </p>
)

export const CountryFull = ({country, handleShow}) => {
  return (
    <div className = "country">
      <h1>{country.name.common}</h1>
      <p>{`Capital ${country.capital}`}</p>
      <p>{`Area ${country.area}`}</p>
      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages ?? {}).map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
      <img src = {country.flags.svg} width="100px" height="65px"/>
    </div>
  )
}

// export default CountryShort