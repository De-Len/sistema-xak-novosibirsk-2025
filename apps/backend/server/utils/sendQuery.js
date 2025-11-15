async function sendStreamingQuery(requestBody, onChunkReceived, onError, onComplete) {
  try {
    const response = await fetch(
      `https://yearly-flexible-canvasback.cloudpub.ru/query-streaming`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': 'secret-key-for-systema-hackathon'
        },
        body: JSON.stringify(requestBody)
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error: ${response.status} / ${errorText}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let partial = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      partial += decoder.decode(value, { stream: true });

      // Разделяем все события
      const parts = partial.split('\n\n');
      partial = parts.pop(); // Последняя часть — неполная

      for (const event of parts) {
        if (!event.startsWith('data: ')) continue;

        try {
          const json = JSON.parse(event.slice(6));

          if (json.error) {
            onError(json.content);
            reader.cancel();
            return;
          }

          onChunkReceived(json);

          if (json.is_final_chunk) {
            onComplete();
            return;
          }
        } catch (e) {
          console.error("Ошибка парсинга", e, event);
          onError("Ошибка чтения данных");
          reader.cancel();
          return;
        }
      }
    }

    onComplete();

  } catch (error) {
    console.error("Ошибка потокового запроса:", error);
    onError(error.message);
  }
}


module.exports = { sendStreamingQuery };