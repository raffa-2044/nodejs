const fs = require('fs').promises;

async function main() {
  const files = await fs.readdir('.');
  console.log(files);
  
  const content = await fs.readFile('package.json', 'utf-8');
  console.log(JSON.parse(content).name);
}

main().catch(err => console.error(err));

