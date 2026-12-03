# BerufLernPro – KI-Backend

Dieses Backend verarbeitet Lernunterlagen und erstellt daraus Übungsaufgaben. Der OpenAI-API-Schlüssel bleibt ausschließlich als Server-Variable gespeichert.

## Lokal starten
1. Node.js 20 oder neuer installieren.
2. `npm install`
3. Umgebungsvariable `OPENAI_API_KEY` setzen.
4. `npm start`

## Railway-Variablen
- `OPENAI_API_KEY`: persönlicher OpenAI-API-Schlüssel (geheim halten)
- `OPENAI_MODEL`: optional, Standard `gpt-4.1-mini`
- `FRONTEND_ORIGIN`: optional, erlaubte Frontend-URL(s), kommasepariert
- `NODE_ENV`: optional `production`

Start command: `npm start`

Health check: `/health`

## Unterstützte Uploads
PDF (Text-PDF), DOCX, TXT und MD. Maximal 5 Dateien mit jeweils 20 MB. Gescannte PDFs benötigen vorab OCR. Dateien werden im Arbeitsspeicher verarbeitet und nicht dauerhaft gespeichert.

## Datenschutz und Kosten
Die extrahierten Textinhalte werden zur Aufgabenerstellung an die OpenAI-API übermittelt. Informiere Nutzer darüber und lade keine vertraulichen Daten hoch. API-Nutzung kann Kosten verursachen.
