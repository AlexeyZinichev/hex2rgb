import { hexToRgb } from '../utils/hex.js';

export default function Result({ color }) {
    return <span className="result">{hexToRgb(color)}</span>;
}
