// For now, return a hardcoded spec. Later replace with AI (OpenAI API).
function generateSpec(prompt) {
  if (prompt.toLowerCase().includes("car")) {
    return {
      resource: "cars",
      fields: ["id", "make", "model", "year"]
    };
  }
  return {
    resource: "items",
    fields: ["id", "name", "description"]
  };
}

module.exports = { generateSpec };
