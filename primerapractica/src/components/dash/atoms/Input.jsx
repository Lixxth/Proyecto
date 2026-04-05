export default function Input({ value, onChange, placeholder = "", style = {} }) {
    return (
        <input
        className="input"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={style}
        />
    );
}
