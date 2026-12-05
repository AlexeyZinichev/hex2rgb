import { useState } from 'react';
import { isValidHex, hexToRgb } from './utils/hex.js';
import InputField from './components/InputField.jsx';
import Result from './components/Result.jsx';
import ErrorBox from './components/ErrorBox.jsx';

export default function App() {
    const [hex, setHex] = useState('');

    // решение принимаем только при всех 7 символах, включая #
    const complete = hex.length === 7;
    const valid = complete && isValidHex(hex);

    return (
        <label className="container">
            <InputField value={hex} onChange={setHex} />
            {valid && <Result color={hex} />}
            {!valid && complete && <ErrorBox />}
        </label>
    );
}
