// Parse keys. They come from the environment, so they are not in the code.

const PARSE_BASE_URL = 'https://parseapi.back4app.com/';
const PARSE_APP_ID   = process.env.PARSE_APP_ID;
const PARSE_JS_KEY   = process.env.PARSE_JS_KEY;

const TCP_GATE_HOST = 'gavinjakubik.me';
const TCP_GATE_PORT = 5051

module.exports = { PARSE_BASE_URL, PARSE_APP_ID, PARSE_JS_KEY, TCP_GATE_HOST, TCP_GATE_PORT };