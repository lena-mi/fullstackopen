export const CountryShort = ({country}) => {
  return (
    <p>
      {country.name.common}
    </p>
  )
}

export const CountryFull = ({country}) => {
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