const chunkText = (text, chunkSize = 500, overlap = 50) => {
  if (chunkSize <= 0 || overlap < 0 || overlap >= chunkSize) {
    throw new Error("Invalid chunk configuration");
  }

  const chunks = [];

  for (let i = 0; i < text.length; i += chunkSize - overlap) {
    const chunk = text.slice(i, i + chunkSize).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (i + chunkSize >= text.length) {
      break;
    }
  }

  return chunks;
};

module.exports = chunkText;
