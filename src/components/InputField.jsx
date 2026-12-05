export default function InputField({ value, onChange }) {
    return (
        <input
            type="text"
            className="input-field"
            value={value}
            maxLength={7}
            autoComplete="off"
            placeholder="#9921ff"
            onChange={(e) => onChange(e.target.value)}
        />
    );
}
