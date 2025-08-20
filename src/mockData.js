const { faker } = require("@faker-js/faker");

function generateMockData(spec) {
  const data = [];
  for (let i = 0; i < 5; i++) {
    let obj = { id: faker.string.uuid() };
    spec.fields.forEach(field => {
      if (field !== "id") {
        obj[field] = faker.word.noun();
      }
    });
    data.push(obj);
  }
  return data;
}

module.exports = { generateMockData };
