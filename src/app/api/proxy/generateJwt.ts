import CryptoJS from 'crypto-js';

const base64UrlEncode = (obj: object) => {
    const str = JSON.stringify(obj);
    const wordArray = CryptoJS.enc.Utf8.parse(str);
    return CryptoJS.enc.Base64.stringify(wordArray)
        .replace(/=+$/, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
};

const signToken = (header: object, payload: object, secret: string) => {
    const encodedHeader = base64UrlEncode(header);
    const encodedPayload = base64UrlEncode(payload);
    const token = `${encodedHeader}.${encodedPayload}`;
    const signature = CryptoJS.HmacSHA256(token, secret)
        .toString(CryptoJS.enc.Base64)
        .replace(/=+$/, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
    return `${token}.${signature}`;
};

export const generateJWT = (key: string, secret: string) => {
    const now = Math.floor(Date.now() / 1000);
    const header = { alg: 'HS256', typ: 'JWT' };
    const payload = { key, iat: now, exp: now + 40 };
    return signToken(header, payload, secret);
};
