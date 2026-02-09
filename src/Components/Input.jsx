function Input({value , onChange, placeholder}){
    return(
        <input
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="search-input"
        />
    )
}

export default Input;