# Credential Harvesting Lab

A localhost-only educational project demonstrating:
- A static St. Joseph's College login-screen mockup that redirects to the official login page.


## Requirements
- Python 3.10+
- Fedora Linux (or another OS with Python)

## Setup on Fedora

```bash
cd xss-awareness-lab
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn backend.app:app --host 127.0.0.1 --port 8765 --reload
```

Open http://127.0.0.1:8765

## Login-screen mockup
The page recreates the supplied login-screen design for local awareness training. Pressing
"Login" redirects to https://sjcetpalai.etlab.in/user/login. Values entered into the
mockup are not submitted; enter credentials only on the official login page.

## Reflected-XSS route
The `/vulnerable` endpoint reflects its `message` query parameter into an HTML response
without escaping. This is intentionally vulnerable and must remain local-only.

For a harmless text test, open:
`http://127.0.0.1:8765/vulnerable?message=Training%20message`

## Safety
- Bind only to `127.0.0.1`; do not expose this lab to a network.
- Do not deploy the intentionally vulnerable endpoint.
- Do not enter real credentials, reset tokens, or personal information into the mockup.

## Production mitigation
- Prefer `textContent` over `innerHTML` for untrusted text.
- If HTML is genuinely required, sanitize it with a maintained sanitizer such as DOMPurify.
- Apply context-aware output encoding and a restrictive Content Security Policy.
- Validate inputs, but do not treat input validation as a substitute for output encoding.
