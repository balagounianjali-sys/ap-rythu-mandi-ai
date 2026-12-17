exports.handler = async function () {
  const apiKey = process.env.DATA_GOV_API_KEY;
  const host = "https://" + "api.data.gov.in";
  const path = "/resource/9ef84268-d588-465a-a308-a864a43d0070";
  const url = host + path + "?api-key=" + apiKey + "&format=json&limit=50&filters[state]=Andhra%20Pradesh";

  try {
    const res = await fetch(url);
    const data = await res.json();
    return { statusCode: 200, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ records: [] }) };
  }
};
