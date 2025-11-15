async function sendStandardQuery(requestBody) {
  try {
    const response = await fetch(`https://yearly-flexible-canvasback.cloudpub.ru/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': 'secret-key-for-systema-hackathon'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`HTTP error! Status: ${response.status}, Detail: ${errorData.detail}`);
    }

    const data = await response.json();
    console.log("Полученный ответ:", data);
    return data;

  } catch (error) {
    console.error("Ошибка при выполнении стандартного запроса:", error);
    throw error;
  }
}

module.exports = { sendStandardQuery };