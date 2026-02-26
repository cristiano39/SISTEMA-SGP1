const fs = require("fs");
const path = require("path");

const projectPath = "./"; // raiz do backend
const report = [];

function scanDir(dir) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);

    if (fs.statSync(fullPath).isDirectory()) {
      scanDir(fullPath);
    } else {
      analyzeFile(fullPath);
    }
  });
}

function analyzeFile(filePath) {
  if (!filePath.endsWith(".js")) return;

  let content = fs.readFileSync(filePath, "utf-8");

  // Corrigir require mal formatado
  content = content.replace(/require\(([^'"])\)/g, "require('$1')");

  // Corrigir export errado
  if (content.includes("module.exportss")) {
    content = content.replace("module.export", "module.exports");
    report.push(`✔ Corrigido export em ${filePath}`);
  }

  // Garantir try/catch em rotas
  if (content.includes("router.") && !content.includes("try")) {
    content = content.replace(
      /router\.(get|post|put|delete)\((.*?)=>{/g,
      "router.$1($2 => { try {"
    );
    content += "\n} catch(err){ res.status(500).json({erro: err.message}) }}";
    report.push(`✔ Adicionado try/catch em ${filePath}`);
  }

  fs.writeFileSync(filePath, content);
}

// Verifica package.json
function checkPackage() {
  const pkg = "package.json";
  if (!fs.existsSync(pkg)) {
    fs.writeFileSync(pkg, JSON.stringify({
      name: "api-backend",
      version: "1.0.0",
      main: "index.js",
      scripts: { start: "node index.js" }
    }, null, 2));
    report.push("✔ package.json criado");
  }
}

// Cria index.js se não existir
function checkIndex() {
  if (!fs.existsSync("index.js")) {
    fs.writeFileSync("index.js", `
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req,res)=> res.send("API rodando"));

app.listen(3000, ()=> console.log("Servidor ok"));
`);
    report.push("✔ index.js criado");
  }
}

// Executar agente
console.log("🔍 Analisando backend...");
checkPackage();
checkIndex();
scanDir(projectPath);

fs.writeFileSync("agent-report.txt", report.join("\n"));
console.log("✅ Correção finalizada. Veja agent-report.txt");
