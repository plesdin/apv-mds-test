(()=>{'use strict';const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],key='apv_mds_personal_mvp_v1';let biz='apv',photo='';const blank=()=>({ads:[],groups:[],jobs:[],quotes:[],invoices:[]});let db;try{db=JSON.parse(localStorage.getItem(key))}catch(e){}if(!db||!db.apv||!db.mds)db={apv:blank(),mds:blank()};const services={apv:['Kitchen fitting','Kitchen worktops','Internal doors','Fire doors','Skirting and architraves','Laminate flooring','Bespoke wardrobes','Shelving','Decking','Fencing','Staircase repairs','General carpentry'],mds:['General handyman work','Property maintenance','Furniture assembly','TV mounting','Shelving','Painting and decorating','Silicone resealing','Tiling repairs','Minor plumbing','Fence repairs','Garden maintenance','End-of-tenancy repairs']};const candidates=[['Northamptonshire Construction Hub','https://www.facebook.com/groups/1847901848759093/about/','Trades adverts mentioned; check current rules'],['Wellingborough Community','https://www.facebook.com/groups/WellingboroughCommunity/','Unverified'],['Daventry Notice Board','https://www.facebook.com/groups/daventrynoticeboard/','Unverified'],['Towcester Community Group','https://www.facebook.com/groups/thetowcestercommunitygroup/','Unverified'],['Corby Business Advertising','https://www.facebook.com/groups/349742825098107/','Unverified']];const node=(t,txt)=>{const n=document.createElement(t);n.textContent=txt;return n},money=n=>'£'+Number(n||0).toFixed(2),save=()=>{try{localStorage.setItem(key,JSON.stringify(db))}catch(e){alert('Local storage full. Export a backup.')}};function row(parent,title,sub){const d=node('div','');d.className='row';d.append(node('strong',title),node('p',sub));parent.append(d);return d}function render(){const d=db[biz];$('#activebusiness').textContent=biz==='apv'?'· APV Carpentry':'· MDSynergy Handyman';$('#service').replaceChildren(...services[biz].map(x=>node('option',x)));const a=$('#ads');a.replaceChildren();if(!d.ads.length)a.append(node('p','No adverts yet.'));d.ads.forEach((x,i)=>{const r=row(a,x.service+' · '+x.area,x.channel+' · '+(x.when||'Unscheduled')+' · '+x.status);if(x.photo){const im=document.createElement('img');im.src=x.photo;im.alt='Saved advert photograph';im.style.cssText='display:block;max-width:100%;max-height:260px;object-fit:contain;border-radius:8px;margin:10px 0';r.append(im)}const details=node('details','');details.append(node('summary','Read advert'),node('p',x.caption));r.append(details);const b=node('button',x.status==='Draft'?'Approve advert':'Return to draft');b.onclick=()=>{x.status=x.status==='Draft'?'Approved':'Draft';x.pendingStatus=true;save();render();syncAdvertStatus(x)};r.append(b)});const j=$('#jobslist');j.replaceChildren();d.jobs.forEach(x=>row(j,x.name,'Value '+money(x.value)+' · Costs '+money(x.cost)+' · Difference '+money(x.value-x.cost)));const q=$('#quoteslist');q.replaceChildren();d.quotes.forEach(x=>row(q,x.id+' · '+x.customer,money(x.total)+' · '+x.work));const inv=$('#invoiceslist');inv.replaceChildren();d.invoices.forEach(x=>row(inv,x.id+' · '+x.customer,money(x.total)+' · Received '+money(x.paid)));$('#financial').textContent='Invoice value: '+money(d.invoices.reduce((a,x)=>a+x.total,0))+' | Received: '+money(d.invoices.reduce((a,x)=>a+x.paid,0))+' | Job costs: '+money(d.jobs.reduce((a,x)=>a+x.cost,0));renderGroups()}function renderGroups(){const list=$('#groupslist');list.replaceChildren();const all=[...candidates.map(([name,url,rules])=>({name,url,rules})),...db[biz].groups];all.forEach(g=>{const r=row(list,g.name,g.rules);const link=node('a','Open in Facebook');link.href=g.url;link.target='_blank';link.rel='noopener noreferrer';r.append(link);const status=node('select','');for(const s of ['Not joined','Request started','Requested','Joined','Not suitable'])status.append(node('option',s));const k='member_'+biz+'_'+g.name;try{status.value=localStorage.getItem(k)||'Not joined'}catch(e){}status.onchange=()=>{try{localStorage.setItem(k,status.value)}catch(e){}};r.append(status)})}$$('[data-biz]').forEach(b=>b.onclick=()=>{biz=b.dataset.biz;$$('[data-biz]').forEach(x=>x.classList.toggle('active',x===b));$('#adform').reset();$('#caption').value='';$('#adpreview').hidden=true;$('#adimg').hidden=true;$('#adimg').removeAttribute('src');photo='';render()});$$('[data-tab]').forEach(b=>b.onclick=()=>{$$('.panel').forEach(x=>x.classList.toggle('active',x.id===b.dataset.tab));$$('[data-tab]').forEach(x=>x.classList.toggle('active',x===b))});$('#draft').onclick=()=>{const area=$('#area').value,r=$('#radius').value,coverage=area==='All Northamptonshire'?'across Northamptonshire':r==='0'?'in '+area:'within '+r+' miles of '+area;$('#caption').value='🔨 '+$('#service').value+' '+coverage+'\n\n'+(biz==='apv'?'APV Carpentry':'MDSynergy Handyman')+' can help with your project. Contact us to discuss the work and request a quotation.\n\n📩 Message us for details.'};let photoBusy=false;const designButton=$('#design');
function showPhoto(){const img=$('#adimg');if(photo){img.src=photo;img.hidden=false}else{img.hidden=true;img.removeAttribute('src')}}
$('#photo').onchange=async()=>{const f=$('#photo').files[0];photo='';showPhoto();if(!f)return;photoBusy=true;designButton.disabled=true;try{
const url=URL.createObjectURL(f);const img=new Image();try{await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('This photo format could not be opened. Try JPEG or PNG.'));img.src=url})}finally{URL.revokeObjectURL(url)}
let w=img.naturalWidth,h=img.naturalHeight;if(!w||!h)throw new Error('Photo has invalid dimensions');const max=1200,scale=Math.min(1,max/Math.max(w,h));w=Math.max(1,Math.round(w*scale));h=Math.max(1,Math.round(h*scale));const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Image processing is unavailable');ctx.drawImage(img,0,0,w,h);let q=.8;do{photo=canvas.toDataURL('image/jpeg',q);q-=.12}while(photo.length>470000&&q>=.3);if(photo.length>650000)throw new Error('Photo is still too large. Please choose a smaller image.');showPhoto();
}catch(err){photo='';showPhoto();alert('Unable to prepare photo: '+err.message)}finally{photoBusy=false;designButton.disabled=false}};$('#design').onclick=()=>{if(photoBusy){alert('Wait for the photograph to finish processing.');return}const p=$('#adpreview');p.hidden=false;p.style.background=$('#style').value==='Local services'?'#155047':$('#style').value==='Before and after'?'#40345f':'#24486d';$('#adcopy').textContent=(biz==='apv'?'APV CARPENTRY':'MDSYNERGY HANDYMAN')+'\n\n'+$('#caption').value;$('#adimg').hidden=!photo;if(photo)$('#adimg').src=photo};$('#adform').onsubmit=e=>{e.preventDefault();if(photoBusy){alert('Wait for the photograph to finish processing.');return}db[biz].ads.push({clientId:crypto.randomUUID(),service:$('#service').value,area:$('#area').value,channel:$('#channel').value,when:$('#when').value,caption:$('#caption').value,photo:photo||'',status:'Draft'});try{localStorage.setItem(key,JSON.stringify(db))}catch(err){db[biz].ads.pop();alert('Storage is full. Try a smaller photo or export a backup. Advert was not saved.');return}render();setTimeout(()=>{autoMode=true;$('#cloudpush').click()},0)};$('#groupform').onsubmit=e=>{e.preventDefault();const url=$('#groupurl').value;try{const u=new URL(url);if(u.protocol!=='https:'||!['www.facebook.com','facebook.com','m.facebook.com'].includes(u.hostname)||!u.pathname.startsWith('/groups/'))throw Error()}catch(e){alert('Enter a valid Facebook group link');return}db[biz].groups.push({name:$('#groupname').value,url,rules:$('#rules').value||'Unverified'});save();render();e.target.reset()};function amount(id){const el=$(id);const n=Number(el.value);return el.value!==''&&Number.isFinite(n)&&n>=0?n:null}$('#jobform').onsubmit=e=>{e.preventDefault();const value=amount('#jobvalue'),cost=amount('#jobcost');if(value===null||cost===null)return;const job={cloudId:crypto.randomUUID(),name:$('#jobname').value,value,cost,notes:$('#jobnotes').value,cloudPending:true};const business=biz;db[business].jobs.push(job);save();render();e.target.reset();syncJob(business,job)};$('#quoteform').onsubmit=e=>{e.preventDefault();const lines=$('#qitems').value.trim().split('\n').filter(Boolean),items=[];for(const l of lines){const p=l.split('|').map(x=>x.trim()),qty=Number(p[1]),price=Number(p[2]);if(p.length!==3||!p[0]||!Number.isFinite(qty)||qty<=0||!Number.isFinite(price)||price<0){alert('Use: description | quantity | unit price');return}items.push({label:p[0],qty,price})}const arr=db[biz].quotes;arr.push({id:(biz==='apv'?'APV':'MDS')+'-Q-'+String(arr.length+1).padStart(4,'0'),customer:$('#qcustomer').value,work:$('#qwork').value,items,terms:$('#qterms').value,total:items.reduce((a,x)=>a+x.qty*x.price,0)});save();render();e.target.reset()};$('#invoiceform').onsubmit=e=>{e.preventDefault();const total=amount('#itotal'),paid=amount('#ipaid');if(total===null||paid===null||paid>total){alert('Check invoice amount and payment');return}const arr=db[biz].invoices;arr.push({id:(biz==='apv'?'APV':'MDS')+'-I-'+String(arr.length+1).padStart(4,'0'),customer:$('#icustomer').value,work:$('#iwork').value,total,paid});save();render();e.target.reset()};$('#print').onclick=()=>window.print();$('#export').onclick=()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a','');a.href=url;a.download='APV_MDS_backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};$('#import').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!d.apv||!d.mds||!['apv','mds'].every(k=>['ads','groups','jobs','quotes','invoices'].every(t=>Array.isArray(d[k][t]))))throw Error();if(confirm('Replace all current local records with this backup?')){db=d;save();render()}}catch(e){alert('Invalid backup file')}};if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});// Manual cloud sync (marketing only); local records remain unchanged until user chooses an action.
const cloudPanel=document.createElement('section');cloudPanel.className='card';cloudPanel.innerHTML='<h3>Cloud marketing sync (status updates test)</h3><p class="muted">New adverts upload automatically; cloud adverts download when this page opens. Manual buttons remain for testing. Keep your JSON backup. Do not use sensitive customer data yet.</p><div class="actions"><button type="button" id="cloudpush">Upload local adverts</button><button type="button" id="cloudpull" class="secondary">Download cloud adverts</button></div><p id="cloudstatus" role="status">Not synced yet.</p>';
$('#settings').append(cloudPanel);
const cloudStatus=t=>$('#cloudstatus').textContent=t;let autoMode=false;
let cloudClient;
async function getCloud(){if(cloudClient)return cloudClient;const c=await import('./supabase-config.js');const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2');cloudClient=createClient(c.SUPABASE_URL,c.SUPABASE_PUBLISHABLE_KEY);return cloudClient}
function imageBlob(data){const [meta,encoded]=data.split(',');const type=/data:([^;]+)/.exec(meta)?.[1]||'image/jpeg';const bytes=atob(encoded);const arr=new Uint8Array(bytes.length);for(let i=0;i<bytes.length;i++)arr[i]=bytes.charCodeAt(i);return new Blob([arr],{type})}
async function signedUser(client){const {data,error}=await client.auth.getUser();if(error||!data.user)throw Error('Please sign in to the test app first.');return data.user}
  // Cloud jobs: new jobs use the same UUID locally and in Supabase.
  const jobsNotice=document.createElement('p');jobsNotice.id='jobscloudstatus';jobsNotice.className='muted';jobsNotice.setAttribute('role','status');jobsNotice.textContent='Cloud jobs: waiting for account check.';
  $('#jobs').append(jobsNotice);
  const jobStatus=t=>{jobsNotice.textContent=t};
  let jobsPulling=false;
  async function syncJob(business,job){
    if(!job.cloudId){jobStatus('Older local job kept locally; no cloud ID.');return}
    try{
      jobStatus('Saving job to cloud…');const client=await getCloud(),user=await signedUser(client);
      const record={id:job.cloudId,owner_id:user.id,business,job_reference:job.name,description:job.notes||'',agreed_value:job.value,total_cost:job.cost,status:'planned'};
      const {error}=await client.from('jobs').upsert(record,{onConflict:'id'});
      if(error)throw error;
      job.cloudPending=false;save();jobStatus('Job saved to cloud.');
    }catch(err){job.cloudPending=true;save();jobStatus('Job saved locally; cloud upload pending: '+err.message)}
  }
  async function pullJobs(){
    if(jobsPulling)return;jobsPulling=true;
    try{
      jobStatus('Checking cloud jobs…');const client=await getCloud(),user=await signedUser(client);
      const {data,error}=await client.from('jobs').select('id,owner_id,business,job_reference,description,agreed_value,total_cost,status').eq('owner_id',user.id);
      if(error)throw error;
      let added=0;
      for(const item of data||[]){
        if(!['apv','mds'].includes(item.business))continue;
        const list=db[item.business].jobs;
        const found=list.find(j=>j.cloudId===item.id);
        if(found){if(!found.cloudPending){found.name=item.job_reference;found.notes=item.description||'';found.value=Number(item.agreed_value);found.cost=Number(item.total_cost)}continue}
        list.push({cloudId:item.id,name:item.job_reference,notes:item.description||'',value:Number(item.agreed_value),cost:Number(item.total_cost),cloudPending:false});added++;
      }
      save();render();jobStatus(`Cloud jobs checked: ${added} new job(s) downloaded.`);
      for(const business of ['apv','mds'])for(const job of db[business].jobs)if(job.cloudPending&&job.cloudId)await syncJob(business,job);
    }catch(err){jobStatus('Cloud jobs unavailable: '+err.message)}finally{jobsPulling=false}
  }

async function syncAdvertStatus(ad){
 if(!ad.cloudId){cloudStatus('Status saved locally; waiting for cloud record.');return}
 try{const client=await getCloud(),user=await signedUser(client);
  const desired=ad.status==='Approved'?'approved':'draft';
  const {data,error}=await client.from('marketing_campaigns').update({status:desired,updated_at:new Date().toISOString()}).eq('id',ad.cloudId).eq('owner_id',user.id).select('id');
  if(error)throw error;if(!data||!data.length)throw Error('Cloud advert not found');
  if((ad.status==='Approved'?'approved':'draft')===desired){ad.pendingStatus=false;save()}
  cloudStatus('Advert approval status saved to cloud.');
 }catch(e){cloudStatus('Status update pending: '+e.message+' Retry after reconnecting.')}}

// Stable identifiers are stored locally; legacy cloud rows are linked by their content.
const advertKey=(business,a)=>JSON.stringify([business,a.service||'',a.area||a.target_area||'',a.caption??a.advert_text??'',a.channel??a.destination??'',a.when??a.scheduled_at??''].map(v=>String(v)));
const remoteKey=r=>advertKey(r.business,{...r,when:r.scheduled_at||''});
async function cloudRows(client){const {data,error}=await client.from('marketing_campaigns').select('*').order('created_at',{ascending:true});if(error)throw error;return data||[]}
$('#cloudpush').onclick=async()=>{
 const automatic=autoMode;autoMode=false;if(!automatic&&!confirm('Upload new adverts only? Existing cloud adverts will be skipped.'))return;
 $('#cloudpush').disabled=true;
 try{
  cloudStatus('Checking cloud adverts…');const client=await getCloud(),user=await signedUser(client);
  const remote=await cloudRows(client);let uploaded=0,skipped=0;
  for(const business of ['apv','mds'])for(const ad of db[business].ads){
   const existing=remote.find(r=>r.owner_id===user.id && (ad.cloudId===r.id || (ad.clientId && r.client_id===ad.clientId) || (!ad.cloudId && remoteKey(r)===advertKey(business,ad))));
   if(existing){ad.cloudId=existing.id;ad.clientId=existing.client_id||ad.clientId||crypto.randomUUID();
    if(!existing.client_id){const {error}=await client.from('marketing_campaigns').update({client_id:ad.clientId}).eq('id',existing.id).eq('owner_id',user.id);if(error)throw error;existing.client_id=ad.clientId}
    save();skipped++;continue;
   }
   ad.clientId ||= crypto.randomUUID();save();
   let path=null;
   if(ad.photo){const blob=imageBlob(ad.photo);path=`${user.id}/${business}/${ad.clientId}.jpg`;
    const {error}=await client.storage.from('advert-photos').upload(path,blob,{contentType:'image/jpeg',upsert:false});
    if(error && !String(error.message).toLowerCase().includes('already exists'))throw error;
   }
   const row={client_id:ad.clientId,owner_id:user.id,business,service:ad.service,target_area:ad.area,radius_miles:30,advert_text:ad.caption,design_style:'Premium',destination:ad.channel,photo_path:path,status:ad.status==='Approved'?'approved':'draft',scheduled_at:ad.when?new Date(ad.when).toISOString():null};
   const {data,error}=await client.from('marketing_campaigns').insert(row).select('id').single();
   if(error){if(error.code==='23505'){const match=(await cloudRows(client)).find(r=>r.client_id===ad.clientId && r.owner_id===user.id);if(match){ad.cloudId=match.id;save();skipped++;continue}}throw error}
   ad.cloudId=data.id;save();remote.push({...row,id:data.id});uploaded++;
  }
  cloudStatus(`Uploaded ${uploaded} new adverts; skipped ${skipped} already in cloud.`);
 }catch(e){cloudStatus('Upload stopped: '+e.message+' Some items may already be uploaded.')}finally{$('#cloudpush').disabled=false}
};
$('#cloudpull').onclick=async()=>{
 const automatic=autoMode;autoMode=false;if(!automatic&&!confirm('Download adverts missing from this device?'))return;
 $('#cloudpull').disabled=true;
 try{
  cloudStatus('Checking cloud adverts…');const client=await getCloud(),user=await signedUser(client),rows=await cloudRows(client);let count=0,skipped=0;
  for(const r of rows){if(r.owner_id!==user.id||!['apv','mds'].includes(r.business))continue;
   const found=db[r.business].ads.find(ad=>ad.cloudId===r.id||(r.client_id&&ad.clientId===r.client_id)||advertKey(r.business,ad)===remoteKey(r));
   if(found){found.cloudId=r.id;if(r.client_id)found.clientId=r.client_id;if(!found.pendingStatus)found.status=r.status==='approved'?'Approved':'Draft';save();skipped++;continue}
   let photo='';if(r.photo_path){const {data:file,error}=await client.storage.from('advert-photos').download(r.photo_path);if(error)throw error;photo=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)})}
   db[r.business].ads.push({cloudId:r.id,clientId:r.client_id||undefined,service:r.service,area:r.target_area,channel:r.destination,when:r.scheduled_at||'',caption:r.advert_text,photo,status:r.status==='approved'?'Approved':'Draft'});save();count++;
  }
  render();cloudStatus(`Downloaded ${count} new adverts; skipped ${skipped} already on this device.`);for(const business of ['apv','mds'])for(const ad of db[business].ads)if(ad.pendingStatus&&ad.cloudId)await syncAdvertStatus(ad);
 }catch(e){cloudStatus('Download stopped: '+e.message)}finally{$('#cloudpull').disabled=false}
};
render();setTimeout(async()=>{try{const client=await getCloud();await signedUser(client);autoMode=true;$('#cloudpull').click();await pullJobs()}catch(e){cloudStatus('Automatic download waiting for sign-in. Refresh after signing in.')}},2500)})();
