export default async function handler(req, res) {

    res.setHeader('Access-Control-Allow-Origin', '*'); 
    res.setHeader('Access-Control-Allow-Methods', 'GET');
    
  const AIRTABLE_TOKEN = process.env.AIRTABLE_TOKEN;
  const BASE_ID = 'appJcFsLtV1fF1WA0';

  const { tabela } = req.query;

  if (!tabela) {
    return res.status(400).json({ error: "Tabela não informada" });
  }

  // Removi o "?maxRecords=6" para carregar todos os seus projetos e pacotes
  const url = `https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(tabela)}`;

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${AIRTABLE_TOKEN}`,
      },
    });

    if (!response.ok) {
        throw new Error(`Erro Airtable: ${response.status}`);
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar dados" });
  }
}