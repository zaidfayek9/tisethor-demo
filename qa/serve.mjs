import http from 'http'; import fs from 'fs'; import path from 'path'
const root=path.resolve(process.cwd(),'dist'); const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff'}
http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/^\/tisethor-demo/,'')); if(!fs.existsSync(f)||fs.statSync(f).isDirectory()) f=path.join(root,'index.html'); r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(r)}).listen(4173)
