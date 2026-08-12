const fs = require('fs');
const template = fs.readFileSync('src/engine/template.ts', 'utf8');
const scriptMatch = template.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  let script = scriptMatch[1];
  // Replace template variables like \${def.title} with something valid
  script = script.replace(/\$\{.*?\}/g, '"{}"');
  fs.writeFileSync('temp.js', script);
  console.log("temp.js written");
}
