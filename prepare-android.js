const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'www');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
for(const name of ['index.html','i18n.js','app.js','voice.js','wealth-agent.js','command-center.js','enterprise-os.js','business-intelligence.js','opportunity-engine.js','enterprise-creation.js','sales-growth.js','finance-management.js','company-builder-academy.js','company-intelligence-hub.js','company-execution-engine.js','company-execution-intelligence.js','portfolio-intelligence-265.js','opportunity-enterprise-266.js','super-app-280.js','styles.css','manifest.json','dimensions.json','questions.json','vehicles.json']){const from=path.join(root,name);if(!fs.existsSync(from))throw new Error('Required web asset missing: '+name);fs.copyFileSync(from,path.join(out,name));}
const resourceSource=path.join(root,'resources');if(fs.existsSync(resourceSource))fs.cpSync(resourceSource,path.join(out,'resources'),{recursive:true});
console.log('Prepared Capacitor web assets and app icon in www/.');
