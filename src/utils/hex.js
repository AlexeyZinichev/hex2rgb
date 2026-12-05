export const HEX_RE = /^#[0-9a-fA-F]{6}$/;

export function isValidHex(v) {
    return HEX_RE.test(v);
}

export function hexToRgb(v) {
    const r = parseInt(v.slice(1, 3), 16);
    const g = parseInt(v.slice(3, 5), 16);
    const b = parseInt(v.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
}
