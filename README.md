# User-Agent Client Hints (UA-CH) Demo

Applicazione web semplice per catturare e visualizzare i User-Agent Client Hints.

## Installazione

```bash
npm install
```

## Avvio

```bash
npm start
```

Oppure:

```bash
node server.js
```

## Utilizzo

1. Apri il browser su: http://localhost:3000/index.html
2. Vedrai le informazioni UA-CH lato client (JavaScript)
3. Clicca il pulsante per richiedere le informazioni dal server

## Cosa sono i UA-CH?

I User-Agent Client Hints sono un nuovo standard per sostituire la stringa User-Agent tradizionale con informazioni più strutturate e controllate sulla privacy.

### Headers UA-CH:
- **sec-ch-ua**: Brand e versione del browser
- **sec-ch-ua-mobile**: Se è un dispositivo mobile
- **sec-ch-ua-platform**: Sistema operativo
- **sec-ch-ua-arch**: Architettura CPU (high entropy)
- **sec-ch-ua-bitness**: 32 o 64 bit (high entropy)
- **sec-ch-ua-platform-version**: Versione OS (high entropy)
- E altri...

## Note

I Client Hints funzionano solo su browser Chromium (Chrome, Edge, Opera). Firefox e Safari non li supportano ancora completamente.
