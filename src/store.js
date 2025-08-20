const { v4: uuidv4 } = require("uuid");

let projects = {};
let data = {};

function saveProject(spec) {
  const id = uuidv4();
  projects[id] = spec;
  return id;
}

module.exports = { projects, data, saveProject };
