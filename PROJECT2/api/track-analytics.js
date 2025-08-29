// api/track-analytics.js

export default async function handler(req, res) {
  // Permettiamo solo POST
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Metodo non consentito, usa POST' });
  }

  // CORS headers per permettere chiamate dal frontend
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  try {
    const {
      page,           // Pagina visitata (es. "/index.html")
      event,          // Tipo evento: "pageview" o "pageclose"
      timestamp,      // Quando è successo
      timeOnPage,     // Tempo permanenza (solo per pageclose)
      userAgent,      // Browser dell'utente
      referrer,       // Da dove arriva
      screenSize,     // Dimensioni schermo
      language        // Lingua browser
    } = req.body || {};

    // Controlli di validità
    if (!page || !event || !timestamp) {
      return res.status(400).json({ error: 'Dati mancanti: page, event, timestamp richiesti' });
    }

    // Log completo per ora (in futuro salverai su database)
    const logData = {
      page,
      event,
      timestamp,
      timeOnPage: timeOnPage || null,
      userAgent: userAgent || 'unknown',
      referrer: referrer || 'direct',
      screenSize: screenSize || 'unknown',
      language: language || 'unknown',
      ip: req.headers['x-forwarded-for'] || req.connection.remoteAddress
    };

    console.log('📊 ANALYTICS:', JSON.stringify(logData, null, 2));

    // TODO: Qui in futuro salverai su database (Firebase, MongoDB, Google Sheets, ecc.)
    // Esempio: await saveToDatabase(logData);

    return res.status(200).json({ 
      success: true, 
      message: 'Evento tracciato con successo',
      data: { page, event }
    });

  } catch (error) {
    console.error('❌ Errore analytics:', error);
    return res.status(500).json({ error: 'Errore interno del server' });
  }
}
