const Input = ({value, onChange, label, name}) => {
    return (
        <div>
            <label htmlFor={name}>{label}</label>
            <input 
                value ={value}
                onChange={onChange}
                name={name}
            />
        </div>
    )
}

export default Input