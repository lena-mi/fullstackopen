const Filter = ({value, onChange}) => {

    return( 
    <div>
        filter shown with
        <input 
            value={value}
            onChange={onChange}  
            name="filter"
            type="search"
            placeholder="search..."
        />
    </div>
    )
}

export default Filter;