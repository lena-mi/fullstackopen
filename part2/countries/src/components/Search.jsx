const Search = ({value, onChange}) => {
    return (
        <input 
            type="search"
            value={value}
            onChange={onChange}
            placeholder="search..."
        />
    )
}

export default Search