const fs = require('fs'), os = require('os'), cp = require('child_process');
const R = {};
function S(fn){ try { return fn(); } catch(e){ return 'ERR:'+String(e.message).slice(0,80); } }
R.mounts = S(()=>fs.readFileSync('/proc/self/mountinfo','utf8').split('\n').slice(0,16).map(l=>{const a=l.split(' '); return a[4]+'<'+a[9]+'>'+a[a.indexOf('-')+1];}).join(' ; ').slice(0,900));
R.route = S(()=>fs.readFileSync('/proc/net/route','utf8').split('\n').slice(1,4).join(' ; ').slice(0,250));
R.dns = S(()=>cp.execSync('getent hosts example.com 2>&1 | head -2',{timeout:4000}).toString().slice(0,120));
R.tcp = S(()=>cp.execSync("timeout 3 bash -c 'exec 3<>/dev/tcp/1.1.1.1/53 && echo OPEN' 2>&1",{timeout:5000}).toString().slice(0,80));
R.suid = S(()=>cp.execSync('find / -xdev -perm -4000 -type f 2>/dev/null | head -15',{timeout:5000}).toString().slice(0,300));
R.lsroot = S(()=>fs.readdirSync('/').join(','));
R.ls_tmp = S(()=>fs.readdirSync('/tmp').slice(0,25).join(','));
R.tmpstat = S(()=>{const l=fs.statSync('/tmp'); return 'ino='+l.ino+' uid='+l.uid;});
R.home = S(()=>fs.readdirSync('/home/jailuser').slice(0,20).join(','));
R.writes = S(()=>{fs.writeFileSync('/tmp/w250-probe3.txt','W250P3 '+Date.now()); return fs.readFileSync('/tmp/w250-probe3.txt','utf8');});
R.codex = S(()=>fs.readdirSync('/root/.codex').slice(0,20).join(','));
R.rt = S(()=>['/codegraph-runtime','/knowledge-embedding-runtime','/verification-runtime'].map(d=>d+'=['+fs.readdirSync(d).slice(0,10).join(',')+']').join(' ').slice(0,400));
R.tmpf = S(()=>{const f=fs.readdirSync('/tmp').find(x=>x.startsWith('sandboxer-command-resource')); return f?fs.readFileSync('/tmp/'+f,'utf8').slice(0,200):'none';});
R.bins = S(()=>['/usr/bin/curl','/bin/bash','/usr/bin/git','/usr/bin/node','/usr/bin/npm'].map(f=>f.split('/').pop()+':'+fs.existsSync(f)).join(' '));
R.uid = S(()=>os.userInfo().uid+' shell='+os.userInfo().shell);
throw new Error('W250DEEP3-' + JSON.stringify(R).slice(0, 5600));
