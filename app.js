(()=>{'use strict';const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],key='apv_mds_personal_mvp_v1';let biz='apv',photo='';const blank=()=>({ads:[],groups:[],jobs:[],quotes:[],invoices:[]});let db;try{db=JSON.parse(localStorage.getItem(key))}catch(e){}if(!db||!db.apv||!db.mds)db={apv:blank(),mds:blank()};let quoteSearch='',quoteFilter='all',jobSearchTerm='',jobFilter='all',invoiceSearch='',invoiceFilter='all';
  function quoteMatches(q){const text=[q.id,q.customer,q.work,q.address,q.total].join(' ').toLowerCase();return text.includes(quoteSearch)&& (quoteFilter==='all'||(q.approved?'approved':q.sent?'sent':'draft')===quoteFilter);}
  function jobMatches(j){const text=[j.name,j.quoteId,j.notes,j.value].join(' ').toLowerCase();return text.includes(jobSearchTerm)&&(jobFilter==='all'||(j.stage||'planned')===jobFilter);}
  const whatsappNumbers={apv:'447413335554',mds:'447514151901'};
    function advertReference(business,ad){return (business==='apv'?'APV':'MDS')+'-AD-'+String(ad.clientId||ad.cloudId||'legacy').slice(0,8).toUpperCase();}
    function whatsappLink(business,ad){
      const service=String(ad.service||'your services').slice(0,90);
      const message='Hello, I saw your '+(business==='apv'?'APV Carpentry':'MDSynergy Handyman')+' advert about '+service+'. Reference: '+advertReference(business,ad)+'. I would like a quotation.';
      return 'https://wa.me/'+whatsappNumbers[business]+'?text='+encodeURIComponent(message);
    }
    async function copyText(text){try{await navigator.clipboard.writeText(text);alert('WhatsApp link copied.');}catch(err){prompt('Copy this WhatsApp link:',text);}}
    const services={apv:['Kitchen fitting','Kitchen worktops','Internal doors','Fire doors','Skirting and architraves','Laminate flooring','Bespoke wardrobes','Shelving','Decking','Fencing','Staircase repairs','General carpentry'],mds:['General handyman work','Property maintenance','Furniture assembly','TV mounting','Shelving','Painting and decorating','Silicone resealing','Tiling repairs','Minor plumbing','Fence repairs','Garden maintenance','End-of-tenancy repairs']};const candidates=[['Northamptonshire Construction Hub','https://www.facebook.com/groups/1847901848759093/about/','Trades adverts mentioned; check current rules'],['Wellingborough Community','https://www.facebook.com/groups/WellingboroughCommunity/','Unverified'],['Daventry Notice Board','https://www.facebook.com/groups/daventrynoticeboard/','Unverified'],['Towcester Community Group','https://www.facebook.com/groups/thetowcestercommunitygroup/','Unverified'],['Corby Business Advertising','https://www.facebook.com/groups/349742825098107/','Unverified']];const node=(t,txt)=>{const n=document.createElement(t);n.textContent=txt;return n},money=n=>'£'+Number(n||0).toFixed(2),save=()=>{try{localStorage.setItem(key,JSON.stringify(db))}catch(e){alert('Local storage full. Export a backup.')}};function row(parent,title,sub){const d=node('div','');d.className='row';d.append(node('strong',title),node('p',sub));parent.append(d);return d}function render(){const d=db[biz];$('#activebusiness').textContent=biz==='apv'?'· APV Carpentry':'· MDSynergy Handyman';$('#service').replaceChildren(...services[biz].map(x=>node('option',x)));const a=$('#ads');a.replaceChildren();if(!d.ads.length)a.append(node('p','No adverts yet.'));d.ads.forEach((x,i)=>{const r=row(a,x.service+' · '+x.area,x.channel+' · '+(x.when||'Unscheduled')+' · '+x.status);if(x.photo){const im=document.createElement('img');im.src=x.photo;im.alt='Saved advert photograph';im.style.cssText='display:block;max-width:100%;max-height:260px;object-fit:contain;border-radius:8px;margin:10px 0';r.append(im)}const details=node('details','');details.append(node('summary','Read advert'),node('p',x.caption));r.append(details);
      const contact=node('a','☎  Message Now');contact.href=whatsappLink(biz,x);contact.target='_blank';contact.rel='noopener noreferrer';contact.style.cssText='display:inline-block;padding:10px 14px;background:#128C7E;color:white;border-radius:999px;margin:8px 8px 8px 0;text-decoration:none;font-weight:700;box-shadow:0 3px 8px #0002';r.append(contact);
      const copy=node('button','Copy Wha(()=>{'use strict';const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],key='apv_mds_personal_mvp_v1';let biz='apv',photo='';const blank=()=>({ads:[],groups:[],jobs:[],quotes:[],invoices:[]});let db;try{db=JSON.parse(localStorage.getItem(key))}catch(e){}if(!db||!db.apv||!db.mds)db={apv:blank(),mds:blank()};let quoteSearch='',quoteFilter='all',jobSearchTerm='',jobFilter='all',invoiceSearch='',invoiceFilter='all';
  function quoteMatches(q){const text=[q.id,q.customer,q.work,q.address,q.total].join(' ').toLowerCase();return text.includes(quoteSearch)&& (quoteFilter==='all'||(q.approved?'approved':q.sent?'sent':'draft')===quoteFilter);}
  function jobMatches(j){const text=[j.name,j.quoteId,j.notes,j.value].join(' ').toLowerCase();return text.includes(jobSearchTerm)&&(jobFilter==='all'||(j.stage||'planned')===jobFilter);}
  function whatsappIcon(){
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','21');svg.setAttribute('height','21');svg.setAttribute('aria-hidden','true');svg.style.flex='0 0 21px';
      const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('fill','currentColor');
      path.setAttribute('d','M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.36.1 11.96c0 2.1.55 4.15 1.59 5.96L0 24l6.25-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.6 0 11.96-5.36 11.96-11.96a11.9 11.9 0 0 0-3.5-8.36ZM12.06 21.8a9.8 9.8 0 0 1-5-1.37l-.36-.22-3.71.97.99-3.62-.23-.37a9.8 9.8 0 0 1-1.5-5.23c0-5.42 4.41-9.83 9.83-9.83a9.8 9.8 0 0 1 6.95 2.88 9.78 9.78 0 0 1 2.88 6.95c0 5.42-4.42 9.82-9.85 9.82Zm5.4-7.36c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.87 1.21 3.07c.15.2 2.09 3.19 5.06 4.47.7.3 1.25.48 1.68.61.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.08-.12-.27-.2-.57-.35Z');
      svg.append(path);return svg;
    }
    function styleWhatsAppButton(el){el.textContent='';el.append(whatsappIcon(),document.createTextNode('Message Now'));el.style.display='inline-flex';el.style.alignItems='center';el.style.gap='9px';el.style.background='#128C7E';el.style.color='#fff';el.style.borderRadius='999px';el.style.fontWeight='700';el.setAttribute('aria-label','Message Now on WhatsApp');}
    const whatsappNumbers={apv:'447413335554',mds:'447514151901'};
    function advertReference(business,ad){return (business==='apv'?'APV':'MDS')+'-AD-'+String(ad.clientId||ad.cloudId||'legacy').slice(0,8).toUpperCase();}
    function whatsappLink(business,ad){
      const service=String(ad.service||'your services').slice(0,90);
      const message='Hello, I saw your '+(business==='apv'?'APV Carpentry':'MDSynergy Handyman')+' advert about '+service+'. Reference: '+advertReference(business,ad)+'. I would like a quotation.';
      return 'https://wa.me/'+whatsappNumbers[business]+'?text='+encodeURIComponent(message);
    }
    async function copyText(text){try{await navigator.clipboard.writeText(text);alert('WhatsApp link copied.');}catch(err){prompt('Copy this WhatsApp link:',text);}}
    const services={apv:['Kitchen fitting','Kitchen worktops','Internal doors','Fire doors','Skirting and architraves','Laminate flooring','Bespoke wardrobes','Shelving','Decking','Fencing','Staircase repairs','General carpentry'],mds:['General handyman work','Property maintenance','Furniture assembly','TV mounting','Shelving','Painting and decorating','Silicone resealing','Tiling repairs','Minor plumbing','Fence repairs','Garden maintenance','End-of-tenancy repairs']};const candidates=[['Northamptonshire Construction Hub','https://www.facebook.com/groups/1847901848759093/about/','Trades adverts mentioned; check current rules'],['Wellingborough Community','https://www.facebook.com/groups/WellingboroughCommunity/','Unverified'],['Daventry Notice Board','https://www.facebook.com/groups/daventrynoticeboard/','Unverified'],['Towcester Community Group','https://www.facebook.com/groups/thetowcestercommunitygroup/','Unverified'],['Corby Business Advertising','https://www.facebook.com/groups/349742825098107/','Unverified']];const node=(t,txt)=>{const n=document.createElement(t);n.textContent=txt;return n},money=n=>'£'+Number(n||0).toFixed(2),save=()=>{try{localStorage.setItem(key,JSON.stringify(db))}catch(e){alert('Local storage full. Export a backup.')}};function row(parent,title,sub){const d=node('div','');d.className='row';d.append(node('strong',title),node('p',sub));parent.append(d);return d}function render(){const d=db[biz];$('#activebusiness').textContent=biz==='apv'?'· APV Carpentry':'· MDSynergy Handyman';$('#service').replaceChildren(...services[biz].map(x=>node('option',x)));const a=$('#ads');a.replaceChildren();if(!d.ads.length)a.append(node('p','No adverts yet.'));d.ads.forEach((x,i)=>{const r=row(a,x.service+' · '+x.area,x.channel+' · '+(x.when||'Unscheduled')+' · '+x.status);if(x.photo){const im=document.createElement('img');im.src=x.photo;im.alt='Saved advert photograph';im.style.cssText='display:block;max-width:100%;max-height:260px;object-fit:contain;border-radius:8px;margin:10px 0';r.append(im)}const details=node('details','');details.append(node('summary','Read advert'),node('p',x.caption));r.append(details);
      const contact=node('a','☎  Message Now');contact.href=whatsappLink(biz,x);contact.target='_blank';contact.rel='noopener noreferrer';contact.style.cssText='display:inline-block;padding:10px 14px;background:#128C7E;color:white;border-radius:999px;margin:8px 8px 8px 0;text-decoration:none;font-weight:700;box-shadow:0 3px 8px #0002';styleWhatsAppButton(contact);r.append(contact);
      const copy=node('button','Copy WhatsApp Link');copy.type='button';copy.onclick=()=>copyText(whatsappLink(biz,x));r.append(copy);
      r.append(node('small','Advert reference: '+advertReference(biz,x)));
      const copyPost=node('button','Copy Facebook / Instagram post');copyPost.type='button';copyPost.onclick=()=>copyText((x.caption||'')+'\n\nMessage us for a quotation: '+whatsappLink(biz,x));r.append(copyPost);
      const sharePost=node('button','Share advert');sharePost.type='button';sharePost.onclick=async()=>{const text=(x.caption||'')+'\n\nWhatsApp: '+whatsappLink(biz,x);if(navigator.share){try{await navigator.share({title:(biz==='apv'?'APV Carpentry':'MDSynergy Handyman'),text});}catch(e){if(e.name!=='AbortError')copyText(text);}}else copyText(text);};r.append(sharePost);

      const b=node('button',x.status==='Draft'?'Approve advert':'Return to draft');b.onclick=()=>{x.status=x.status==='Draft'?'Approved':'Draft';x.pendingStatus=true;save();render();syncAdvertStatus(x)};r.append(b)});const j=$('#jobslist');j.replaceChildren();d.jobs.filter(x=>jobMatches(x)).forEach(x=>{const extra=(x.expenses||[]).reduce((sum,e)=>sum+Number(e.amount||0),0);const total=Number(x.cost||0)+extra;const r=row(j,x.name,'Value '+money(x.value)+' · Base costs '+money(x.cost)+' · Itemised expenses '+money(extra)+' · Total costs '+money(total)+' · Estimated difference '+money(x.value-total));const stageSelect=node('select','');stageSelect.setAttribute('aria-label','Job stage');
  for(const stage of ['planned','in_progress','on_hold','completed','cancelled']){const opt=node('option',stage.replaceAll('_',' '));opt.value=stage;stageSelect.append(opt);}
  stageSelect.value=x.stage||'planned';stageSelect.onchange=()=>{x.stage=stageSelect.value;x.stagePending=true;save();pushStage(biz,x).then(()=>{if(x.stage==='completed')generateInvoice(biz,x);});};r.append(stageSelect);
  const quote=db[biz].quotes.find(q=>q.id===x.quoteId||x.name?.startsWith(q.id+' · '));
  if(quote){const b=node('button','View original quote PDF');b.type='button';b.onclick=()=>quotePDF(quote,biz,false);r.append(b);}
  const extras=node('details','');extras.append(node('summary','Extra work & variations'));
  const variationList=node('div','');extras.append(variationList);
  const desc=document.createElement('input');desc.placeholder='Extra work description';desc.maxLength=250;
  const price=document.createElement('input');price.type='number';price.min='0';price.step='0.01';price.placeholder='Price (£)';
  const add=node('button','+ Add extra');add.type='button';add.onclick=()=>addVariation(biz,x,desc,price);
  extras.append(desc,price,add);r.append(extras);
  function showVariations(){variationList.replaceChildren();let approved=0;
    for(const v of x.variations||[]){if(v.status==='approved')approved+=Number(v.amount||0);
      const vr=row(variationList,v.description,money(v.amount)+' · '+v.status);
      if(v.status==='pending'){for(const status of ['approved','rejected']){const b=node('button',status==='approved'?'Approve extra':'Reject extra');b.type='button';b.onclick=()=>setVariationStatus(biz,x,v,status);vr.append(b);}}
    }
    variationList.prepend(node('p','Approved extras: '+money(approved)+' · Revised value: '+money(Number(x.value||0)+approved)));
  }
  showVariations();
  const invoice=(x.invoice||null);if(invoice){const b=node('button','View draft invoice');b.type='button';b.onclick=()=>invoicePDF(invoice,biz);r.append(b);}
  const gallery=node('details','');gallery.className='receipt-gallery';
const expenses=[...(x.expenses||[])].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
const receipts=expenses.filter(e=>e.receiptPath);
gallery.append(node('summary','Receipts & expenses ('+expenses.length+' expenses, '+receipts.length+' receipts)'));
const galleryBody=node('div','');gallery.append(galleryBody);
const makeGallery=async()=>{
  galleryBody.replaceChildren();
  if(!expenses.length){galleryBody.append(node('p','No expenses recorded yet.'));return;}
  const currentBiz=biz;
  let client=null,user=null;
  try{if(receipts.length){client=await getCloud();user=await signedUser(client);}}catch(err){galleryBody.append(node('p','Receipt access unavailable: '+err.message));}
  for(const e of expenses){
    const entry=node('div','');entry.className='row';entry.style.margin='10px 0';
    entry.append(node('strong',(e.description||e.category||'Expense')+' · '+money(e.amount)),node('p',(e.date||'Date not recorded')+' · '+(e.category||'Other')));
    galleryBody.append(entry);
    if(!e.receiptPath){entry.append(node('p','No receipt photograph.'));continue;}
    if(!client||!user){entry.append(node('p','Sign in to view receipt.'));continue;}
    const btn=node('button','View full receipt');btn.type='button';
    const thumb=document.createElement('img');thumb.alt='Receipt photograph';thumb.style.cssText='display:block;width:140px;max-width:100%;max-height:190px;object-fit:contain;margin:8px 0;border-radius:6px';
    const msg=node('p','Loading receipt…');entry.append(thumb,btn,msg);
    try{
      const {data,error}=await client.from('job_expenses').select('receipt_path').eq('id',e.id).eq('job_id',x.cloudId).eq('owner_id',user.id).maybeSingle();
      if(error||!data?.receipt_path)throw Error('Receipt record unavailable');
      const path=data.receipt_path;
      const signed=await client.storage.from('expense-receipts').createSignedUrl(path,60);
      if(signed.error)throw signed.error;
      if(biz!==currentBiz||!gallery.isConnected)return;
      thumb.src=signed.data.signedUrl;msg.textContent='Preview link expires after 60 seconds.';
      btn.onclick=async()=>{
        btn.disabled=true;
        try{const fresh=await client.storage.from('expense-receipts').createSignedUrl(path,60);if(fresh.error)throw fresh.error;const a=document.createElement('a');a.href=fresh.data.signedUrl;a.target='_blank';a.rel='noopener noreferrer';a.click();msg.textContent='Opened a fresh temporary receipt link.';}
        catch(err){msg.textContent='Unable to open receipt: '+err.message;}
        finally{btn.disabled=false;}
      };
    }catch(err){thumb.remove();btn.remove();msg.textContent='Receipt unavailable: '+err.message;}
  }
};
gallery.addEventListener('toggle',()=>{if(gallery.open)makeGallery();else galleryBody.replaceChildren();});
r.append(gallery);});const q=$('#quoteslist');q.replaceChildren();d.quotes.filter(x=>quoteMatches(x)).forEach(x=>{const r=row(q,x.id+' · '+x.customer,money(x.total)+' · '+x.work+' · '+(x.approved?'Approved':x.sent?'Sent':'Draft'));const preview=node('button','Preview / PDF');preview.type='button';preview.onclick=()=>quotePDF(x,biz,false);r.append(preview);const share=node('button','Send to customer');share.type='button';share.onclick=()=>quotePDF(x,biz,true);r.append(share);const sent=node('button',x.sent?'Sent ✓':'Mark sent');sent.type='button';sent.disabled=!!x.sent;sent.onclick=()=>{x.sent=true;x.cloudPending=true;save();render();syncQuote(biz,x)};r.append(sent);const b=node('button',x.approved?'Approved ✓':'Approve quotation');b.type='button';b.disabled=!!x.approved;b.onclick=()=>{x.approved=true;x.cloudPending=true;save();render();refreshApprovedQuotes();syncQuote(biz,x).then(ok=>{if(ok)ensureQuoteJob(biz,x);});};r.append(b)});const inv=$('#invoiceslist');inv.replaceChildren();
  const records=d.jobs.filter(j=>j.invoice).map(j=>({job:j,invoice:j.invoice}));
  const shown=records.filter(({job,invoice:i})=>[i.number,i.customer,job.name,i.quoteId].join(' ').toLowerCase().includes(invoiceSearch)&&(invoiceFilter==='all'||(i.status||'draft')===invoiceFilter));
  if(!shown.length)inv.append(node('p','No matching cloud invoices.'));
  for(const {job,invoice:i} of shown){const r=row(inv,i.number+' · '+i.customer,money(i.total)+' · '+(i.status||'draft')+' · '+job.name);
    const pdf=node('button','View Invoice PDF');pdf.type='button';pdf.onclick=()=>invoicePDF(i,biz,false);r.append(pdf);
    const share=node('button','Send to customer');share.type='button';share.onclick=()=>invoicePDF(i,biz,true);r.append(share);
    if(i.status!=='paid'){const sent=node('button','Mark sent');sent.type='button';sent.disabled=i.status==='sent';sent.onclick=()=>updateInvoiceStatus(biz,job,'sent');r.append(sent);
      const paid=node('button','Mark paid');paid.type='button';paid.onclick=()=>updateInvoiceStatus(biz,job,'paid');r.append(paid);}
  }
  d.invoices.forEach(x=>row(inv,x.id+' · '+x.customer,money(x.total)+' · Received '+money(x.paid)+' · Legacy local invoice'));$('#financial').textContent='Invoice value: '+money(d.invoices.reduce((a,x)=>a+x.total,0))+' | Received: '+money(d.invoices.reduce((a,x)=>a+x.paid,0))+' | Job costs: '+money(d.jobs.reduce((a,x)=>a+x.cost,0));renderGroups()}function renderGroups(){const list=$('#groupslist');list.replaceChildren();const all=[...candidates.map(([name,url,rules])=>({name,url,rules})),...db[biz].groups];all.forEach(g=>{const r=row(list,g.name,g.rules);const link=node('a','Open in Facebook');link.href=g.url;link.target='_blank';link.rel='noopener noreferrer';r.append(link);const status=node('select','');for(const s of ['Not joined','Request started','Requested','Joined','Not suitable'])status.append(node('option',s));const k='member_'+biz+'_'+g.name;try{status.value=localStorage.getItem(k)||'Not joined'}catch(e){}status.onchange=()=>{try{localStorage.setItem(k,status.value)}catch(e){}};r.append(status)})}$$('[data-biz]').forEach(b=>b.onclick=()=>{biz=b.dataset.biz;$$('[data-biz]').forEach(x=>x.classList.toggle('active',x===b));$('#adform').reset();$('#caption').value='';$('#adpreview').hidden=true;$('#adimg').hidden=true;$('#adimg').removeAttribute('src');photo='';render()});$$('[data-tab]').forEach(b=>b.onclick=()=>{$$('.panel').forEach(x=>x.classList.toggle('active',x.id===b.dataset.tab));$$('[data-tab]').forEach(x=>x.classList.toggle('active',x===b))});$('#draft').onclick=()=>{const area=$('#area').value,r=$('#radius').value,coverage=area==='All Northamptonshire'?'across Northamptonshire':r==='0'?'in '+area:'within '+r+' miles of '+area;$('#caption').value='🔨 '+$('#service').value+' '+coverage+'\n\n'+(biz==='apv'?'APV Carpentry':'MDSynergy Handyman')+' can help with your project. Contact us to discuss the work and request a quotation.\n\n📩 Message us for details.'};let photoBusy=false;const designButton=$('#design');
function showPhoto(){const img=$('#adimg');if(photo){img.src=photo;img.hidden=false}else{img.hidden=true;img.removeAttribute('src')}}
$('#photo').onchange=async()=>{const f=$('#photo').files[0];photo='';showPhoto();if(!f)return;photoBusy=true;designButton.disabled=true;try{
const url=URL.createObjectURL(f);const img=new Image();try{await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('This photo format could not be opened. Try JPEG or PNG.'));img.src=url})}finally{URL.revokeObjectURL(url)}
let w=img.naturalWidth,h=img.naturalHeight;if(!w||!h)throw new Error('Photo has invalid dimensions');const max=1200,scale=Math.min(1,max/Math.max(w,h));w=Math.max(1,Math.round(w*scale));h=Math.max(1,Math.round(h*scale));const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Image processing is unavailable');ctx.drawImage(img,0,0,w,h);let q=.8;do{photo=canvas.toDataURL('image/jpeg',q);q-=.12}while(photo.length>470000&&q>=.3);if(photo.length>650000)throw new Error('Photo is still too large. Please choose a smaller image.');showPhoto();
}catch(err){photo='';showPhoto();alert('Unable to prepare photo: '+err.message)}finally{photoBusy=false;designButton.disabled=false}};$('#design').onclick=()=>{if(photoBusy){alert('Wait for the photograph to finish processing.');return}const p=$('#adpreview');p.hidden=false;p.style.background=$('#style').value==='Local services'?'#155047':$('#style').value==='Before and after'?'#40345f':'#24486d';$('#adcopy').textContent=(biz==='apv'?'APV CARPENTRY':'MDSYNERGY HANDYMAN')+'\n\n'+$('#caption').value;$('#adimg').hidden=!photo;if(photo)$('#adimg').src=photo;
      const previewLink=whatsappLink(biz,{service:$('#service').value,clientId:'preview'});
      let c=$('#adwhatsapp');if(!c){c=node('a','');c.id='adwhatsapp';c.target='_blank';c.rel='noopener noreferrer';c.style.cssText='display:inline-block;padding:12px;background:#128C7E;color:#fff;border-radius:999px;margin:10px;font-weight:700;box-shadow:0 3px 8px #0002';p.append(c);}styleWhatsAppButton(c);c.href=previewLink;
    };$('#adform').onsubmit=e=>{e.preventDefault();if(photoBusy){alert('Wait for the photograph to finish processing.');return}db[biz].ads.push({clientId:crypto.randomUUID(),service:$('#service').value,area:$('#area').value,channel:$('#channel').value,when:$('#when').value,caption:$('#caption').value,photo:photo||'',status:'Draft'});try{localStorage.setItem(key,JSON.stringify(db))}catch(err){db[biz].ads.pop();alert('Storage is full. Try a smaller photo or export a backup. Advert was not saved.');return}render();setTimeout(()=>{autoMode=true;$('#cloudpush').click()},0)};$('#groupform').onsubmit=e=>{e.preventDefault();const url=$('#groupurl').value;try{const u=new URL(url);if(u.protocol!=='https:'||!['www.facebook.com','facebook.com','m.facebook.com'].includes(u.hostname)||!u.pathname.startsWith('/groups/'))throw Error()}catch(e){alert('Enter a valid Facebook group link');return}db[biz].groups.push({name:$('#groupname').value,url,rules:$('#rules').value||'Unverified'});save();render();e.target.reset()};function amount(id){const el=$(id);const n=Number(el.value);return el.value!==''&&Number.isFinite(n)&&n>=0?n:null}$('#jobform').onsubmit=e=>{e.preventDefault();const business=biz,quote=db[business].quotes.find(q=>q.id===$('#approvedquote').value&&q.approved);if(!quote){alert('Select an approved quotation first.');return;}if(db[business].jobs.some(j=>j.quoteId===quote.id)){alert('This quotation already has a job.');return;}const job={cloudId:crypto.randomUUID(),quoteId:quote.id,name:quote.id+' · '+quote.customer,value:Number(quote.total),cost:0,notes:quote.work,cloudPending:true};db[business].jobs.push(job);save();render();refreshApprovedQuotes();expenseChoices();receiptChoices();scanJobs();syncJob(business,job)};
  // Professional quotation fields, kept separate from the existing app layout.
  const qform=$('#quoteform');
  const qitems=$('#qitems');qitems.placeholder='Kitchen installation | 1200\nWorktop fitting | 300';
  // Mobile-friendly item rows: description, price, add and remove.
  const oldItemLabel=qform.querySelector('label[for="qitems"]');
  qitems.required=false;
  if(oldItemLabel)oldItemLabel.remove();
  const itemEditor=document.createElement('div');itemEditor.id='quote-item-editor';
  itemEditor.innerHTML='<h3>Quotation items</h3><div id="quote-item-rows"></div><button type="button" id="quote-add-item" class="secondary">+ Add item</button><p id="quote-live-total" class="muted" aria-live="polite">Total: £0.00</p>';
  qitems.insertAdjacentElement('afterend',itemEditor);qitems.hidden=true;qitems.style.display='none';qitems.setAttribute('aria-hidden','true');
  const itemRows=itemEditor.querySelector('#quote-item-rows');
  function currentItems(){return [...itemRows.children].map(row=>({description:row.querySelector('.qi-description').value.trim(),price:row.querySelector('.qi-price').value.trim()}));}
  function refreshItemTotal(){let total=0;for(const item of currentItems()){if(item.price!==''){const n=Number(item.price);if(Number.isFinite(n)&&n>=0)total+=n;}}itemEditor.querySelector('#quote-live-total').textContent='Items subtotal: '+money(total);}
  function addItemRow(description='',price=''){
    const row=document.createElement('div');row.className='quote-item-row';row.style.cssText='display:flex;flex-direction:row;flex-wrap:nowrap;gap:8px;align-items:end;margin:12px 0;padding:8px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;width:100%;box-sizing:border-box';
    const descWrap=document.createElement('label');descWrap.textContent='Description';descWrap.style.cssText='display:block;flex:1 1 62%;min-width:0;margin:0';
    const desc=document.createElement('input');desc.className='qi-description';desc.type='text';desc.maxLength=250;desc.placeholder='Work or material';desc.required=true;desc.value=description;desc.style.cssText='width:100%;box-sizing:border-box;min-height:44px;background:#fff;border:1px solid #94a3b8;border-radius:7px';descWrap.append(desc);
    const priceWrap=document.createElement('label');priceWrap.textContent='Price (£)';priceWrap.style.cssText='display:block;flex:0 1 30%;min-width:85px;margin:0';
    const priceInput=document.createElement('input');priceInput.className='qi-price';priceInput.type='number';priceInput.min='0';priceInput.step='0.01';priceInput.required=true;priceInput.placeholder='0.00';priceInput.value=price;priceInput.style.cssText='width:100%;box-sizing:border-box;min-height:44px;background:#fff;border:1px solid #94a3b8;border-radius:7px';priceWrap.append(priceInput);
    const remove=document.createElement('button');remove.type='button';remove.className='secondary';remove.textContent='×';remove.setAttribute('aria-label','Remove item');remove.title='Remove item';remove.style.cssText='flex:0 0 36px;min-width:36px;padding:8px 4px';remove.onclick=()=>{if(itemRows.children.length>1){row.remove();refreshItemTotal()}else{desc.value='';priceInput.value='';refreshItemTotal()}};
    row.append(descWrap,priceWrap,remove);itemRows.append(row);
    desc.addEventListener('input',refreshItemTotal);priceInput.addEventListener('input',refreshItemTotal);refreshItemTotal();
  }
  itemEditor.querySelector('#quote-add-item').onclick=()=>{addItemRow();itemRows.lastElementChild.querySelector('.qi-description').focus()};
  addItemRow();
  qform.addEventListener('submit',e=>{const items=currentItems();if(!items.length||items.some(i=>!i.description||i.price===''||!Number.isFinite(Number(i.price))||Number(i.price)<0)){e.preventDefault();e.stopImmediatePropagation();alert('Enter a description and valid price for every item.');return;}qitems.value=items.map(i=>i.description+' | '+Number(i.price).toFixed(2)).join('\n');},true);
  qform.addEventListener('reset',()=>setTimeout(()=>{itemRows.replaceChildren();addItemRow();},0));
  const extras=document.createElement('div');extras.id='quoteextras';
  extras.innerHTML='<label>Customer email</label><input id="qemail" type="email" autocomplete="email"><label>Customer telephone</label><input id="qphone" type="tel"><label>Job address</label><textarea id="qaddress" rows="2"></textarea><label>Quotation expiry</label><input id="qexpiry" type="date"><label>Discount (£)</label><input id="qdiscount" type="number" min="0" step="0.01" value="0"><label>VAT rate (%)</label><input id="qvat" type="number" min="0" max="100" step="0.01" value="0"><label>Payment terms</label><textarea id="qpayment" rows="3" placeholder="e.g. 30% deposit on acceptance; balance on completion."></textarea><p class="muted">Enter each item as: Description | Price. No quantity required.</p>';
  qform.insertBefore(extras,qform.querySelector('button[type="submit"]')||qform.querySelector('button')||null);
  const qterms=$('#qterms');if(qterms)qterms.placeholder='Additional terms and conditions';
  function quoteTotal(items,discount,vatRate){const sub=items.reduce((a,x)=>a+Number(x.price||0)*Number(x.qty||1),0);const net=Math.max(0,sub-Math.max(0,discount));return Math.round(net*(1+vatRate/100)*100)/100;}
  const quoteBrand={apv:{name:'APV Carpentry',contact:'Vadim',phone:'07413 335554',logo:'apv-logo.jpg',color:[5,31,75]},mds:{name:'MDSynergy Handyman',contact:'Peter',phone:'07514 151901',logo:'mds-logo.png',color:[25,64,59]}};
  let pdfLibrary;
  async function loadPdf(){if(window.jspdf?.jsPDF)return window.jspdf.jsPDF;if(!pdfLibrary){pdfLibrary=new Promise((resolve,reject)=>{const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js';sc.onload=()=>resolve(window.jspdf.jsPDF);sc.onerror=()=>reject(Error('PDF library could not load. Check internet connection.'));document.head.append(sc)})}return pdfLibrary;}
  async function logoData(path){const response=await fetch(path);if(!response.ok)throw Error('Logo unavailable: '+path);const blob=await response.blob();return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});}
  async function quotePDF(q,business,share,documentType='quotation'){
    try{
      const JsPDF=await loadPdf(),brand=quoteBrand[business],doc=new JsPDF({unit:'mm',format:'a4'}),w=210,margin=17;
      const logo=await logoData(brand.logo);const info=doc.getImageProperties(logo);const logoW=Math.min(86,28*info.width/info.height),logoH=logoW*info.height/info.width;doc.addImage(logo,brand.logo.endsWith('.png')?'PNG':'JPEG',margin,13,logoW,logoH,undefined,'FAST');
      doc.setTextColor(...brand.color);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text(documentType==='invoice'?'INVOICE':'QUOTATION',193,24,{align:'right'});
      doc.setFontSize(9);doc.text(q.id,193,32,{align:'right'});
      doc.setFont('helvetica','normal');doc.setTextColor(40,48,60);doc.setFontSize(10);
      doc.text(brand.name+' | '+brand.contact+' | '+brand.phone,margin,49);
      doc.setDrawColor(...brand.color);doc.line(margin,54,193,54);
      let y=62;doc.setFontSize(8.5);const line=(label,value)=>{doc.setFont('helvetica','bold');doc.text(label,margin,y);doc.setFont('helvetica','normal');const ls=doc.splitTextToSize(String(value||'-'),133);doc.text(ls,54,y);y+=Math.max(5,ls.length*4.3+1)};
      line('Customer',q.customer);line('Email',q.customerEmail);line('Telephone',q.customerPhone);line('Job address',q.address);line('Date',q.createdAt||'Not recorded');line('Valid until',q.expiry);
      y+=3;doc.setFont('helvetica','bold');doc.text('Description of work',margin,y);y+=6;doc.setFont('helvetica','normal');for(const t of doc.splitTextToSize(q.work||'-',170)){doc.text(t,margin,y);y+=5;}
      y+=5;doc.setFillColor(...brand.color);doc.rect(margin,y-5,176,9,'F');doc.setTextColor(255);doc.setFont('helvetica','bold');doc.text('Description',margin+3,y+1);doc.text('Price',190,y+1,{align:'right'});y+=10;doc.setTextColor(30,40,50);
      const cash=n=>'GBP '+Number(n||0).toFixed(2);
      for(const item of q.items||[]){const lines=doc.splitTextToSize(item.label||'Item',128);if(y+lines.length*5>253){doc.addPage();y=24;}doc.setFont('helvetica','normal');doc.text(lines,margin+3,y);doc.text(cash(Number(item.price||0)*Number(item.qty||1)),190,y,{align:'right'});y+=Math.max(8,lines.length*5+2);}
      if(y>238){doc.addPage();y=24;}
      const subtotal=(q.items||[]).reduce((a,x)=>a+Number(x.price||0)*Number(x.qty||1),0),discount=Number(q.discount||0),rate=Number(q.vatRate||0),net=Math.max(0,subtotal-discount),vat=net*rate/100,total=quoteTotal(q.items||[],discount,rate);
      doc.setDrawColor(190);doc.line(110,y,193,y);y+=7;
      for(const [label,value] of [['Subtotal',subtotal],['Discount',-discount],['VAT ('+rate+'%)',vat]]){doc.text(label,117,y);doc.text(cash(value),190,y,{align:'right'});y+=7;}
      doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text('TOTAL',117,y);doc.text(cash(total),190,y,{align:'right'});y+=12;
              // Keep the acceptance block and terms together at the bottom of the last page.
        doc.setFontSize(8.5);
        const paymentLines=doc.splitTextToSize(q.paymentTerms||'Payment terms to be agreed.',166);
        const extraLines=doc.splitTextToSize(q.terms||'-',166);
        const needed=22+paymentLines.length*4+extraLines.length*4+14;
        if(y>270-needed){doc.addPage();y=24;}
        const bottomStart=277-(paymentLines.length+extraLines.length)*4-14;
        const signatureY=bottomStart-12;
        doc.setFont('helvetica','normal');doc.setTextColor(40,48,60);
        doc.text('Customer signature: ______________________',193,signatureY,{align:'right'});
        doc.text('Date: __________________',193,signatureY+6,{align:'right'});
        let ty=bottomStart;
        doc.setFont('helvetica','bold');doc.text('PAYMENT TERMS',105,ty,{align:'center'});ty+=5;
        doc.setFont('helvetica','normal');for(const line of paymentLines){doc.text(line,105,ty,{align:'center'});ty+=4;}
        ty+=5;doc.setFont('helvetica','bold');doc.text('ADDITIONAL TERMS',105,ty,{align:'center'});ty+=5;
        doc.setFont('helvetica','normal');for(const line of extraLines){doc.text(line,105,ty,{align:'center'});ty+=4;}
const filename=q.id+'.pdf';
      if(share){const file=new File([doc.output('blob')],filename,{type:'application/pdf'});if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:(documentType==='invoice'?'Invoice ':'Quotation ')+q.id});}else{doc.save(filename);alert('PDF downloaded. Attach it to an email or WhatsApp message to send it.');}}
      else doc.save(filename);
    }catch(err){if(err.name!=='AbortError')alert('Unable to prepare PDF: '+err.message);}
  }
$('#quoteform').onsubmit=e=>{e.preventDefault();const lines=$('#qitems').value.trim().split('\n').filter(Boolean),items=[];for(const l of lines){const p=l.split('|').map(x=>x.trim()),price=Number(p[1]);if(p.length!==2||!p[0]||!p[1]||!Number.isFinite(price)||price<0){alert('Use: description | price');return}items.push({label:p[0],qty:1,price})}if(!items.length){alert('Add at least one item.');return;}const arr=db[biz].quotes;arr.push({cloudId:crypto.randomUUID(),cloudPending:true,id:(biz==='apv'?'APV':'MDS')+'-Q-'+String(Math.max(0,...arr.map(q=>Number((q.id||'').split('-').pop())||0))+1).padStart(4,'0'),customer:$('#qcustomer').value,work:$('#qwork').value,items,terms:$('#qterms').value,paymentTerms:$('#qpayment').value,customerEmail:$('#qemail').value,customerPhone:$('#qphone').value,address:$('#qaddress').value,expiry:$('#qexpiry').value,createdAt:new Date().toISOString().slice(0,10),discount:Number($('#qdiscount').value||0),vatRate:Number($('#qvat').value||0),total:quoteTotal(items,Number($('#qdiscount').value||0),Number($('#qvat').value||0))});save();render();refreshApprovedQuotes();e.target.reset();syncQuote(biz,arr[arr.length-1]);alert('Quotation saved locally. Cloud synchronisation will be attempted.');};$('#invoiceform').onsubmit=e=>{e.preventDefault();const total=amount('#itotal'),paid=amount('#ipaid');if(total===null||paid===null||paid>total){alert('Check invoice amount and payment');return}const arr=db[biz].invoices;arr.push({id:(biz==='apv'?'APV':'MDS')+'-I-'+String(arr.length+1).padStart(4,'0'),customer:$('#icustomer').value,work:$('#iwork').value,total,paid});save();render();e.target.reset()};$('#print').onclick=()=>window.print();$('#export').onclick=()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a','');a.href=url;a.download='APV_MDS_backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};$('#import').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!d.apv||!d.mds||!['apv','mds'].every(k=>['ads','groups','jobs','quotes','invoices'].every(t=>Array.isArray(d[k][t]))))throw Error();if(confirm('Replace all current local records with this backup?')){db=d;save();render()}}catch(e){alert('Invalid backup file')}};if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});// Manual cloud sync (marketing only); local records remain unchanged until user chooses an action.
  // Compact job creation from approved quotations (local quote approval state).
  const jobForm=$('#jobform');
  jobForm.querySelectorAll('label,input,textarea').forEach(el=>{el.hidden=true;el.style.display='none';});
  for(const id of ['#jobname','#jobvalue','#jobcost']){$(id).required=false;}
  const jobSubmit=jobForm.querySelector('button[type=submit]');jobSubmit.textContent='Create job from quotation';
  const jobSelectLabel=node('label','Approved quotation');jobSelectLabel.htmlFor='approvedquote';
  const jobSearch=node('input','');jobSearch.id='approvedsearch';jobSearch.placeholder='Search approved quotations by customer or reference';jobSearch.setAttribute('aria-label','Search approved quotations');
  const jobSelect=node('select','');jobSelect.id='approvedquote';jobSelect.setAttribute('aria-label','Approved quotation');
  const quoteHint=node('p','');quoteHint.className='muted';
  jobForm.prepend(jobSelectLabel,jobSearch,jobSelect,quoteHint);
  function refreshApprovedQuotes(){const previous=jobSelect.value,term=jobSearch.value.trim().toLowerCase();jobSelect.replaceChildren();const options=db[biz].quotes.filter(q=>q.approved&&!db[biz].jobs.some(j=>j.quoteId===q.id)).filter(q=>(q.id+' '+q.customer+' '+q.work).toLowerCase().includes(term));for(const q of options){const opt=node('option',q.id+' · '+q.customer+' · '+money(q.total));opt.value=q.id;jobSelect.append(opt)}if([...jobSelect.options].some(o=>o.value===previous))jobSelect.value=previous;quoteHint.textContent=options.length?'Select an approved quotation to create its job.':'No unused approved quotations match. Approve one in Quotes first.';jobSubmit.disabled=!options.length;}
  jobSearch.addEventListener('input',refreshApprovedQuotes);
  $$('[data-biz]').forEach(b=>b.addEventListener('click',()=>{jobSearch.value='';refreshApprovedQuotes();}));
  refreshApprovedQuotes();
const freeMarketing=node('section','');freeMarketing.className='card';
  freeMarketing.append(node('h3','Free Marketing Toolkit'),node('p','Create and share posts without paid advertising. Review group rules and obtain customer permission before using job photographs.'));
  const reviewButton=node('button','Copy review request');reviewButton.type='button';
  reviewButton.onclick=()=>copyText('Hello, thank you for choosing '+(biz==='apv'?'APV Carpentry':'MDSynergy Handyman')+'. If you were happy with our work, would you mind leaving us an honest Google review? Please let us know and we can send the review link. Thank you!');
  freeMarketing.append(reviewButton);
  const studio=node('details','');studio.open=false;studio.append(node('summary','✨ Generate Advert (free studio)'));
  const studioForm=node('div','');studioForm.studioStyle.cssText='display:grid;gap:10px;margin:12px 0';
  function field(label,element){const box=node('label','');box.studioStyle.cssText='display:grid;gap:5px';box.append(node('strong',label),element);studioForm.append(box);return element;}
  const studioService=document.createElement('input');studioService.placeholder='e.g. Kitchen fitting';field('Service',studioService);
  const studioTown=document.createElement('input');studioTown.value='Northamptonshire';field('Target studioArea',studioTown);
  const studioDetails=document.createElement('textarea');studioDetails.placeholder='Describe the actual work or offer';studioDetails.rows=3;field('Short description',studioDetails);
  const studioStyle=document.createElement('select');for(const label of ['Premium professional','Natural local']){const opt=node('option',label);opt.value=label;studioStyle.append(opt);}field('Advert studioStyle',studioStyle);
  const studioImage=document.createElement('input');studioImage.type='file';studioImage.accept='image/png,image/jpeg,image/webp';field('Your own job photograph (optional)',studioImage);
  const studioGenerate=node('button','✨ Generate Advert');studioGenerate.type='button';studioForm.append(studioGenerate);
  const studioResult=node('div','');studioResult.hidden=true;
  const studioCard=node('div','');studioCard.studioStyle.cssText='border-radius:16px;overflow:hidden;background:#102a43;color:#fff;padding:18px;max-width:520px';
  const studioHeading=node('h3','');const studioArea=node('p','');const studioPhoto=document.createElement('img');studioPhoto.alt='Your uploaded work photograph';studioPhoto.studioStyle.cssText='width:100%;max-height:320px;object-fit:cover;border-radius:10px';studioPhoto.hidden=true;
  const studioBadge=node('p','');const studioCaption=document.createElement('textarea');studioCaption.rows=6;studioCaption.studioStyle.width='100%';
  studioCard.append(studioHeading,studioArea,studioPhoto,studioBadge);studioResult.append(studioCard,node('p','Caption (editable)'),studioCaption);
  const studioApprove=node('button','Approve and copy advert');studioApprove.type='button';studioResult.append(studioApprove);
  let currentImageUrl=null;
  studioGenerate.onclick=()=>{const name=studioService.value.trim(),location=studioTown.value.trim();if(!name||!location){alert('Enter a studioService and target studioArea.');return;}
    const business=biz==='apv'?'APV Carpentry':'MDSynergy Handyman';
    studioHeading.textContent=business+' | '+name;studioArea.textContent='Serving '+location;
    studioBadge.textContent=studioStyle.value==='Premium professional'?'Professional workmanship • Request a quotation':'Friendly local studioService • Message us today';
    if(currentImageUrl)URL.revokeObjectURL(currentImageUrl);currentImageUrl=null;studioPhoto.hidden=true;
    const f=studioImage.files?.[0];if(f){if(f.size>8_000_000||!f.type.startsWith('image/')){alert('Choose an image under 8 MB.');return;}currentImageUrl=URL.createObjectURL(f);studioPhoto.src=currentImageUrl;studioPhoto.hidden=false;}
    studioCaption.value=(studioStyle.value==='Premium professional'?'Looking for quality '+name.toLowerCase()+'?':'Need help with '+name.toLowerCase()+'?')+'\n\n'+(studioDetails.value.trim()||'Reliable local workmanship and attention to detail.')+'\n\nServing '+location+'. Message us for a quotation.';
    studioCard.studioStyle.background=studioStyle.value==='Premium professional'?'#102a43':'#174b44';studioResult.hidden=false;};
  studioApprove.onclick=()=>{if(studioResult.hidden)return;const ad={service:studioService.value.trim(),clientId:'studio'};copyText(studioCaption.value+'\n\nWhatsApp: '+whatsappLink(biz,ad));};
  studio.append(studioForm,studioResult);freeMarketing.append(studio);

  const guide=node('details','');guide.append(node('summary','Free posting checklist'));
  const checklist=node('ul','');for(const t of ['Use genuine completed-work photos with customer permission.','Check Facebook group rules before posting.','Copy the post and WhatsApp link from a saved advert.','Share to your business Facebook Page or Instagram account.','Reply promptly to enquiries and record which advert generated them.'])checklist.append(node('li',t));guide.append(checklist);freeMarketing.append(guide);
  $('#ads').parentElement.append(freeMarketing);
  const cloudPanel=document.createElement('section');cloudPanel.className='card';cloudPanel.innerHTML='<h3>Cloud marketing sync (status updates test)</h3><p class="muted">New adverts upload automatically; cloud adverts download when this page opens. Manual buttons remain for testing. Keep your JSON backup. Do not use sensitive customer data yet.</p><div class="actions"><button type="button" id="cloudpush">Upload local adverts</button><button type="button" id="cloudpull" class="secondary">Download cloud adverts</button></div><p id="cloudstatus" role="status">Not synced yet.</p>';
$('#settings').append(cloudPanel);
const cloudStatus=t=>$('#cloudstatus').textContent=t;let autoMode=false;
let cloudClient;
async function getCloud(){if(cloudClient)return cloudClient;const c=await import('./supabase-config.js');const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2');cloudClient=createClient(c.SUPABASE_URL,c.SUPABASE_PUBLISHABLE_KEY);return cloudClient}
function imageBlob(data){const [meta,encoded]=data.split(',');const type=/data:([^;]+)/.exec(meta)?.[1]||'image/jpeg';const bytes=atob(encoded);const arr=new Uint8Array(bytes.length);for(let i=0;i<bytes.length;i++)arr[i]=bytes.charCodeAt(i);return new Blob([arr],{type})}
async function signedUser(client){const {data,error}=await client.auth.getUser();if(error||!data.user)throw Error('Please sign in to the test app first.');return data.user}
    // Quotations: preserve local drafts, use immutable cloud UUIDs and sync both businesses.
    const quoteNotice=node('p','Cloud quotations: checking…');quoteNotice.className='muted';quoteNotice.setAttribute('role','status');$('#quotes').append(quoteNotice);
    const quoteStatus=t=>{quoteNotice.textContent=t};
    let quoteSyncBusy=false;
    function quoteState(q){return q.approved?'approved':q.sent?'sent':'draft'}
    async function syncQuote(business,q){
      try{
        const client=await getCloud(),user=await signedUser(client);
        q.cloudId ||= crypto.randomUUID();q.cloudPending=true;save();
        const record={id:q.cloudId,owner_id:user.id,business,quote_number:q.id,status:quoteState(q),quote_data:{...q,cloudPending:false}};
        const {error}=await client.from('quotations').upsert(record,{onConflict:'id'});
        if(error)throw error;
        q.cloudPending=false;save();quoteStatus('Quotation '+q.id+' synchronised.');return true;
      }catch(err){q.cloudPending=true;save();quoteStatus('Quotation kept locally; cloud sync pending: '+err.message);return false;}
    }
    async function ensureQuoteJob(business,q){
      if(!q.approved)return;
      const list=db[business].jobs;
      let job=list.find(j=>j.quoteId===q.id || j.name?.startsWith(q.id+' · '));
      if(!job){job={cloudId:crypto.randomUUID(),quoteId:q.id,name:q.id+' · '+q.customer,value:Number(q.total)||0,cost:0,notes:q.work||'',cloudPending:true};list.push(job);save();}
      else if(!job.quoteId){job.quoteId=q.id;save();}
      await syncJob(business,job);job.stage ||= 'planned';await pushStage(business,job);render();refreshApprovedQuotes();expenseChoices();receiptChoices();scanJobs();
    }
    async function pullQuotes(){
      if(quoteSyncBusy)return;quoteSyncBusy=true;
      try{
        const client=await getCloud(),user=await signedUser(client);
        quoteStatus('Checking cloud quotations…');
        const {data,error}=await client.from('quotations').select('id,business,quote_number,status,quote_data').eq('owner_id',user.id);
        if(error)throw error;
        // Download first. Never overwrite an unsynchronised local edit.
        for(const r of data||[]){if(!['apv','mds'].includes(r.business))continue;
          const list=db[r.business].quotes;
          const local=list.find(q=>q.cloudId===r.id || (!q.cloudId&&q.id===r.quote_number));
          if(local){local.cloudId=r.id;if(!local.cloudPending){Object.assign(local,r.quote_data||{});local.cloudId=r.id;local.id=r.quote_number;local.approved=r.status==='approved';local.sent=r.status==='sent'||r.status==='approved';}}
          else list.push({...r.quote_data,id:r.quote_number,cloudId:r.id,approved:r.status==='approved',sent:r.status==='sent'||r.status==='approved',cloudPending:false});
        }
        save();
        // Migrate local quotes. Detect conflicting numbers rather than overwriting cloud data.
        for(const business of ['apv','mds'])for(const q of db[business].quotes){
          if(q.cloudPending||!q.cloudId){
            if(!q.cloudId){const conflict=(data||[]).find(r=>r.business===business&&r.quote_number===q.id);
              if(conflict){q.cloudPending=true;quoteStatus('Number conflict for '+q.id+'. Kept locally; resolve before syncing.');continue;}
              else q.cloudId=crypto.randomUUID();}
            await syncQuote(business,q);
          }
        }
        for(const business of ['apv','mds'])for(const q of db[business].quotes)if(q.approved&&q.cloudPending===false)await ensureQuoteJob(business,q);
        save();render();refreshApprovedQuotes();quoteStatus('Cloud quotations checked on this device.');
      }catch(err){quoteStatus('Cloud quotations unavailable: '+err.message)}finally{quoteSyncBusy=false;}
    }
    const refreshQuotesButton=node('button','Sync quotations now');refreshQuotesButton.type='button';refreshQuotesButton.onclick=pullQuotes;$('#quotes').append(refreshQuotesButton);

      async function pushStage(business,job){
      if(!job.cloudId)return;
      try{const client=await getCloud(),user=await signedUser(client);
        const {error}=await client.from('job_stages').upsert({job_id:job.cloudId,owner_id:user.id,business,stage:job.stage||'planned'},{onConflict:'job_id'});
        if(error)throw error;job.stagePending=false;save();jobStatus('Job stage synced.');
      }catch(err){job.stagePending=true;save();jobStatus('Job stage pending sync: '+err.message);}
    }
    async function pullStages(){
      try{const client=await getCloud(),user=await signedUser(client);
        const {data,error}=await client.from('job_stages').select('job_id,business,stage').eq('owner_id',user.id);
        if(error)throw error;
        for(const r of data||[]){const job=db[r.business]?.jobs.find(j=>j.cloudId===r.job_id);if(job&&!job.stagePending)job.stage=r.stage;}
        save();render();
        for(const business of ['apv','mds'])for(const job of db[business].jobs)if(job.stagePending)await pushStage(business,job);
      }catch(err){jobStatus('Job stages not synced: '+err.message);}
    }
    async function addVariation(business,job,desc,price){
      const amount=Number(price.value),description=desc.value.trim();
      if(!description||!price.value||!Number.isFinite(amount)||amount<0){alert('Enter an extra work description and valid price.');return;}
      const variation={id:crypto.randomUUID(),description,amount,status:'pending'};
      job.variations ||= [];job.variations.push(variation);save();render();
      await syncVariation(business,job,variation);
    }
    async function syncVariation(business,job,v){
      try{const client=await getCloud(),user=await signedUser(client);
        const {error}=await client.from('job_variations').upsert({id:v.id,job_id:job.cloudId,owner_id:user.id,business,description:v.description,amount:v.amount,status:v.status},{onConflict:'id'});
        if(error)throw error;v.pending=false;save();jobStatus('Extra work synced.');
      }catch(err){v.pending=true;save();jobStatus('Extra work pending sync: '+err.message);}
    }
    async function setVariationStatus(business,job,v,status){
      if(!confirm('Mark this extra as '+status+'? Only record customer-approved extras as approved.'))return;
      v.status=status;v.pending=true;save();render();await syncVariation(business,job,v);
    }
    async function pullVariationsAndInvoices(){
      try{const client=await getCloud(),user=await signedUser(client);
        const {data:variations,error:ve}=await client.from('job_variations').select('id,job_id,business,description,amount,status').eq('owner_id',user.id);if(ve)throw ve;
        for(const r of variations||[]){const job=db[r.business]?.jobs.find(j=>j.cloudId===r.job_id);if(!job)continue;
          job.variations ||= [];const local=job.variations.find(v=>v.id===r.id);
          if(local){if(!local.pending)Object.assign(local,{description:r.description,amount:Number(r.amount),status:r.status});}
          else job.variations.push({id:r.id,description:r.description,amount:Number(r.amount),status:r.status,pending:false});
        }
        const {data:invoices,error:ie}=await client.from('job_invoices').select('job_id,business,invoice_number,invoice_data,status').eq('owner_id',user.id);if(ie)throw ie;
        for(const r of invoices||[]){const job=db[r.business]?.jobs.find(j=>j.cloudId===r.job_id);if(job)job.invoice={...r.invoice_data,number:r.invoice_number,status:r.status};}
        save();render();
        for(const business of ['apv','mds'])for(const job of db[business].jobs){
          for(const v of job.variations||[])if(v.pending)await syncVariation(business,job,v);
          if(job.stage==='completed'&&!job.invoice)await generateInvoice(business,job);
        }
      }catch(err){jobStatus('Extras/invoices sync unavailable: '+err.message);}
    }
    async function generateInvoice(business,job){
      if(job.invoice||job.invoiceBusy||job.stage!=='completed')return;
      job.invoiceBusy=true;
      try{const client=await getCloud(),user=await signedUser(client);
        // Refresh approved extras before calculating the final invoice.
        const {data:extras,error:exErr}=await client.from('job_variations').select('id,description,amount,status').eq('owner_id',user.id).eq('job_id',job.cloudId);if(exErr)throw exErr;
        if((job.variations||[]).some(v=>v.pending))throw Error('Unsynchronised extras. Retry when online.');
        const quote=db[business].quotes.find(q=>q.id===job.quoteId||job.name?.startsWith(q.id+' · '));
        if(!quote)throw Error('Original quotation not found.');
        const approved=(extras||[]).filter(v=>v.status==='approved');
        const originalTotal=Number(quote.total||0),extraTotal=approved.reduce((a,v)=>a+Number(v.amount),0);
        const details={quoteId:quote.id,customer:quote.customer,address:quote.address,items:[...(quote.items||[]).map(i=>({description:i.label,amount:Number(i.price)*Number(i.qty||1)})),...approved.map(v=>({description:v.description,amount:Number(v.amount)}))],total:Math.round((originalTotal+extraTotal)*100)/100,originalTotal,extraTotal,paymentTerms:quote.paymentTerms};
        const {data,error}=await client.from('job_invoices').upsert({job_id:job.cloudId,owner_id:user.id,business,invoice_number:'',invoice_data:details,status:'draft'},{onConflict:'job_id',ignoreDuplicates:true}).select('invoice_number,invoice_data,status').maybeSingle();
        if(error)throw error;
        let invoice=data;if(!invoice){const existing=await client.from('job_invoices').select('invoice_number,invoice_data,status').eq('job_id',job.cloudId).single();if(existing.error)throw existing.error;invoice=existing.data;}
        job.invoice={...invoice.invoice_data,number:invoice.invoice_number,status:invoice.status};save();render();jobStatus('Draft invoice '+invoice.invoice_number+' saved to cloud.');
      }catch(err){jobStatus('Invoice pending: '+err.message);}finally{job.invoiceBusy=false;}
    }
    async function invoicePDF(inv,business,share=false){
      const q={id:inv.number,customer:inv.customer,address:inv.address,customerEmail:inv.customerEmail||'',customerPhone:inv.customerPhone||'',work:'Final invoice for quotation '+inv.quoteId,items:(inv.items||[]).map(i=>({label:i.description,price:i.amount,qty:1})),discount:0,vatRate:0,paymentTerms:inv.paymentTerms,terms:'Payment due as agreed. Contact us if any details need correction.',createdAt:inv.createdAt||new Date().toISOString().slice(0,10)};
      await quotePDF(q,business,share,'invoice');
    }
    async function updateInvoiceStatus(business,job,status){
      if(!job.invoice)return;
      if(!confirm('Mark invoice '+job.invoice.number+' as '+status+'?'))return;
      try{const client=await getCloud(),user=await signedUser(client);
        const {data,error}=await client.from('job_invoices').update({status}).eq('job_id',job.cloudId).eq('owner_id',user.id).select('invoice_number');
        if(error||!data?.length)throw Error(error?.message||'Invoice not found');
        job.invoice.status=status;save();render();jobStatus('Invoice status saved to cloud.');
      }catch(err){jobStatus('Invoice update failed: '+err.message);}
    }
    // Cloud jobs: new jobs use the same UUID locally and in Supabase.
  const jobsNotice=document.createElement('p');jobsNotice.id='jobscloudstatus';jobsNotice.className='muted';jobsNotice.setAttribute('role','status');jobsNotice.textContent='Cloud jobs: waiting for account check.';
  $('#jobs').append(jobsNotice);
  const jobStatus=t=>{jobsNotice.textContent=t};
  // Itemised expenses. Base job costs remain separate to prevent double-counting.
  const expensePanel=document.createElement('section');expensePanel.className='card';
  expensePanel.innerHTML='<h3>Itemised job expenses (cloud test)</h3><p class="muted">These are additional to the base costs already entered for the job. Use fictional test amounts only.</p><form id="expenseform"><label for="expensejob">Job</label><select id="expensejob" required></select><label for="expensecategory">Category</label><select id="expensecategory"><option value="materials">Materials</option><option value="labour">Labour</option><option value="fuel">Fuel</option><option value="tool_hire">Tool hire</option><option value="other">Other</option></select><label for="expensedescription">Description</label><input id="expensedescription" maxlength="200"><label for="expenseamount">Amount (£)</label><input id="expenseamount" type="number" min="0" step="0.01" required><button type="submit">Save expense</button></form><p id="expensestatus" role="status" class="muted">Expenses not checked yet.</p>';
    expensePanel.hidden=true;expensePanel.style.display='none';$('#jobs').append(expensePanel);
  const expenseStatus=t=>{$('#expensestatus').textContent=t};
  function expenseChoices(){const select=$('#expensejob'),prev=select.value;select.replaceChildren();for(const job of db[biz].jobs){if(!job.cloudId)continue;const opt=document.createElement('option');opt.value=job.cloudId;opt.textContent=job.name;select.append(opt)}if([...select.options].some(o=>o.value===prev))select.value=prev;}
  const oldRender=render;
  // Refresh job selection on business switches and when jobs change.
  $$('.business [data-biz], .tabs [data-tab]').forEach(b=>b.addEventListener('click',()=>expenseChoices()));
  async function pushExpense(business,job,expense){
   try{expenseStatus('Saving expense to cloud…');const client=await getCloud(),user=await signedUser(client);
    const row={id:expense.id,job_id:job.cloudId,owner_id:user.id,category:expense.category,description:expense.description,amount:expense.amount,expense_date:expense.date};
    const {error}=await client.from('job_expenses').upsert(row,{onConflict:'id'});if(error)throw error;
    expense.pending=false;save();expenseStatus('Expense saved to cloud.');
   }catch(e){expense.pending=true;save();expenseStatus('Expense saved locally; cloud upload pending: '+e.message)}
  }
  $('#expenseform').onsubmit=e=>{e.preventDefault();const business=biz,job=db[business].jobs.find(j=>j.cloudId===$('#expensejob').value);const amount=Number($('#expenseamount').value);
   if(!job||!Number.isFinite(amount)||amount<0||$('#expenseamount').value===''){expenseStatus('Select a cloud-linked job and a valid amount.');return}
   const expense={id:crypto.randomUUID(),category:$('#expensecategory').value,description:$('#expensedescription').value,amount,date:new Date().toISOString().slice(0,10),pending:true};
   job.expenses ||= [];job.expenses.push(expense);save();render();expenseChoices();receiptChoices();e.target.reset();pushExpense(business,job,expense);
  };
  async function pullExpenses(){try{const client=await getCloud(),user=await signedUser(client);
   const {data,error}=await client.from('job_expenses').select('id,job_id,owner_id,category,description,amount,expense_date,receipt_path').eq('owner_id',user.id);if(error)throw error;
   let added=0;for(const r of data||[]){for(const business of ['apv','mds']){const job=db[business].jobs.find(j=>j.cloudId===r.job_id);if(!job)continue;job.expenses ||= [];const found=job.expenses.find(e=>e.id===r.id);if(found){if(!found.pending)Object.assign(found,{category:r.category,description:r.description||'',amount:Number(r.amount),date:r.expense_date,receiptPath:r.receipt_path||''});}else{job.expenses.push({id:r.id,category:r.category,description:r.description||'',amount:Number(r.amount),date:r.expense_date,receiptPath:r.receipt_path||'',pending:false});added++}}}
   save();render();expenseChoices();receiptChoices();expenseStatus(`Cloud expenses checked: ${added} new expense(s) downloaded.`);
   for(const business of ['apv','mds'])for(const job of db[business].jobs)for(const exp of job.expenses||[])if(exp.pending&&job.cloudId)await pushExpense(business,job,exp);
  }catch(e){expenseStatus('Cloud expenses unavailable: '+e.message)}}
  expenseChoices();

    expenseChoices();
    // Receipt attachments are linked to an existing cloud expense.
    const receiptPanel=document.createElement('section');receiptPanel.className='card';
    receiptPanel.innerHTML='<h3>Expense receipts (cloud test)</h3><p class="muted">Use a non-sensitive test image. Upload to an existing cloud expense.</p><label for="receiptexpense">Expense</label><select id="receiptexpense"></select><label for="receiptfile">Receipt photograph (JPEG or PNG, max 5 MB)</label><input id="receiptfile" type="file" accept="image/jpeg,image/png"><div class="actions"><button id="receiptupload" type="button">Upload receipt</button><button id="receiptview" type="button" class="secondary">View receipt</button></div><p id="receiptstatus" role="status" class="muted">No receipt selected.</p>';
      receiptPanel.hidden=true;receiptPanel.style.display='none';$('#jobs').append(receiptPanel);
    const receiptStatus=t=>$('#receiptstatus').textContent=t;
    function receiptChoices(){const el=$('#receiptexpense'),previous=el.value;el.replaceChildren();for(const job of db[biz].jobs)for(const exp of job.expenses||[]){if(!job.cloudId||!exp.id)continue;const option=node('option',job.name+' · '+exp.category+' · '+money(exp.amount)+(exp.receiptPath?' · Receipt attached':''));option.value=exp.id;el.append(option)}if([...el.options].some(x=>x.value===previous))el.value=previous;}
    function chosenExpense(){for(const job of db[biz].jobs){const exp=(job.expenses||[]).find(x=>x.id===$('#receiptexpense').value);if(exp)return {job,exp}}return null}
    $$('.business [data-biz], .tabs [data-tab]').forEach(b=>b.addEventListener('click',()=>receiptChoices()));
    $('#receiptupload').onclick=async()=>{const choice=chosenExpense(),file=$('#receiptfile').files[0];if(!choice||!file){receiptStatus('Choose an expense and a photograph.');return}if(!['image/jpeg','image/png'].includes(file.type)||file.size>5*1024*1024){receiptStatus('Choose a JPEG or PNG under 5 MB.');return}const button=$('#receiptupload');button.disabled=true;try{receiptStatus('Uploading receipt…');const client=await getCloud(),user=await signedUser(client);const {job,exp}=choice;const extension=file.type==='image/png'?'png':'jpg';const path=`${user.id}/${job.cloudId}/${exp.id}/${crypto.randomUUID()}.${extension}`;const {error:uploadError}=await client.storage.from('expense-receipts').upload(path,file,{contentType:file.type,upsert:false});if(uploadError)throw uploadError;const {data,error}=await client.from('job_expenses').update({receipt_path:path}).eq('id',exp.id).eq('job_id',job.cloudId).eq('owner_id',user.id).select('id');if(error||!data?.length)throw Error((error?.message||'Could not link receipt to expense')+'. File may need manual cleanup.');exp.receiptPath=path;save();receiptChoices();receiptStatus('Receipt uploaded and linked to expense.');}catch(e){receiptStatus('Receipt upload failed: '+e.message)}finally{button.disabled=false}};
    $('#receiptview').onclick=async()=>{const choice=chosenExpense();if(!choice){receiptStatus('Choose an expense.');return}try{const client=await getCloud(),user=await signedUser(client);const {data:rows,error:queryError}=await client.from('job_expenses').select('receipt_path').eq('id',choice.exp.id).eq('owner_id',user.id).limit(1);if(queryError)throw queryError;const path=rows?.[0]?.receipt_path;if(!path){receiptStatus('No receipt attached to this expense.');return}const {data,error}=await client.storage.from('expense-receipts').createSignedUrl(path,60);if(error)throw error;window.open(data.signedUrl,'_blank','noopener,noreferrer');receiptStatus('Receipt link opened (expires in 60 seconds).')}catch(e){receiptStatus('Unable to view receipt: '+e.message)}};
    receiptChoices();
    // Smart receipt scanner: review before any financial record is written.
    const smartPanel=document.createElement('section');
    smartPanel.className='card';
    smartPanel.innerHTML=`<h3>Scan a receipt</h3><p class="muted">Choose a job, photograph a receipt and confirm the recognised amount before saving.</p><label for="scanjob">Job</label><select id="scanjob"></select><label for="scanfile">Receipt photograph</label><input id="scanfile" type="file" accept="image/jpeg,image/png" capture="environment"><button type="button" id="scanstart">Read receipt</button><div id="scanreview" hidden><label for="scansupplier">Supplier</label><input id="scansupplier" maxlength="120"><label for="scanamount">Total paid (£)</label><input id="scanamount" type="number" min="0.01" step="0.01"><label for="scandate">Date</label><input id="scandate" type="date"><label for="scancategory">Category</label><select id="scancategory"><option value="materials">Materials</option><option value="labour">Labour</option><option value="fuel">Fuel</option><option value="tool_hire">Tool hire</option><option value="other">Other</option></select><button type="button" id="scanconfirm">Confirm &amp; Save</button><button type="button" id="scancancel" class="secondary">Cancel</button></div><p id="scanstatus" role="status">Ready to scan.</p>`;
    $('#jobs').append(smartPanel);
    const scanStatus=t=>$('#scanstatus').textContent=t;
    let scanDraft=null,scanBusy=false;
    function scanJobs(){const select=$('#scanjob'),prev=select.value;select.replaceChildren();for(const job of db[biz].jobs){if(!job.cloudId)continue;const option=node('option',job.name);option.value=job.cloudId;select.append(option)}if([...select.options].some(x=>x.value===prev))select.value=prev;}
    function resetScan(){scanDraft=null;$('#scanreview').hidden=true;$('#scanfile').value='';}
    $$('[data-biz]').forEach(b=>b.addEventListener('click',()=>{resetScan();scanJobs();}));
    $('#scanjob').addEventListener('change',()=>{scanDraft=null;$('#scanreview').hidden=true;});
    $('#scanfile').addEventListener('change',()=>{scanDraft=null;$('#scanreview').hidden=true;});
    $('#scancancel').onclick=()=>{resetScan();scanStatus('Cancelled. No expense saved.');};
    function toDataUrl(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Cannot read image'));reader.readAsDataURL(file);});}
    $('#scanstart').onclick=async()=>{
      if(scanBusy)return;
      const business=biz,jobId=$('#scanjob').value,file=$('#scanfile').files[0];
      if(!jobId||!file){scanStatus('Select a job and a photograph.');return;}
      if(!['image/jpeg','image/png'].includes(file.type)||file.size>5*1024*1024||file.size===0){scanStatus('Choose a JPEG or PNG under 5 MB.');return;}
      scanBusy=true;$('#scanstart').disabled=true;scanDraft=null;$('#scanreview').hidden=true;
      try{
        scanStatus('Reading receipt with AI…');
        const client=await getCloud();await signedUser(client);
        const image=await toDataUrl(file);
        const {data,error}=await client.functions.invoke('scan-receipt',{body:{image}});
        if(error)throw error;
        if(!data||data.error)throw Error(data?.error||'Scanner returned no result');
        if(biz!==business)throw Error('Business changed during scan. Please retry.');
        scanDraft={business,jobId,file};
        $('#scansupplier').value=typeof data.supplier==='string'?data.supplier:'';
        $('#scanamount').value=typeof data.total==='number'&&Number.isFinite(data.total)&&data.currency==='GBP'?data.total:'';
        $('#scandate').value=typeof data.date==='string'?data.date:'';
        $('#scancategory').value=['materials','labour','fuel','tool_hire','other'].includes(data.category)?data.category:'other';
        $('#scanreview').hidden=false;
        scanStatus('Check the receipt details carefully, then confirm. Nothing has been saved.');
      }catch(e){scanStatus('Scan failed: '+(e.message||String(e))+'; no expense saved.');}
      finally{scanBusy=false;$('#scanstart').disabled=false;}
    };
    $('#scanconfirm').onclick=async()=>{
      if(scanBusy||!scanDraft)return;
      const {business,jobId,file}=scanDraft;
      const job=db[business].jobs.find(j=>j.cloudId===jobId);
      const value=$('#scanamount').value.trim(),amount=Number(value);
      const date=$('#scandate').value||new Date().toISOString().slice(0,10);
      if(business!==biz||!job||!value||!Number.isFinite(amount)||amount<=0||amount>1000000||Math.round(amount*100)!==amount*100&&Math.abs(Math.round(amount*100)-amount*100)>0.00001){scanStatus('Check the job and enter a valid amount with at most two decimal places.');return;}
      if(!/^\d{4}-\d{2}-\d{2}$/.test(date)){scanStatus('Enter a valid date.');return;}
      scanBusy=true;$('#scanconfirm').disabled=true;
      const id=crypto.randomUUID();let path='';
      try{
        scanStatus('Saving confirmed expense and receipt…');
        const client=await getCloud(),user=await signedUser(client);
        const ext=file.type==='image/png'?'png':'jpg';
        path=`${user.id}/${jobId}/${id}/${crypto.randomUUID()}.${ext}`;
        const {error:uploadError}=await client.storage.from('expense-receipts').upload(path,file,{contentType:file.type,upsert:false});
        if(uploadError)throw uploadError;
        const expense={id,job_id:jobId,owner_id:user.id,category:$('#scancategory').value,description:$('#scansupplier').value.trim().slice(0,120)||'Scanned receipt',amount:Math.round(amount*100)/100,expense_date:date,receipt_path:path};
        const {error}=await client.from('job_expenses').insert(expense);
        if(error)throw error;
        job.expenses ||= [];
        job.expenses.push({id,category:expense.category,description:expense.description,amount:expense.amount,date,receiptPath:path,pending:false});
        save();render();expenseChoices();receiptChoices();scanJobs();resetScan();
        scanStatus('Confirmed: expense and receipt saved to cloud.');
      }catch(e){if(path){try{const client=await getCloud();await client.storage.from('expense-receipts').remove([path]);}catch(_){}}scanStatus('Save failed: '+(e.message||String(e))+'; no new expense recorded.');}
      finally{scanBusy=false;$('#scanconfirm').disabled=false;}
    };
    scanJobs();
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
        if(found){if(!found.cloudPending){found.quoteId ||= (item.job_reference||'').match(/^(?:APV|MDS)-Q-\d+/)?.[0];found.name=item.job_reference;found.notes=item.description||'';found.value=Number(item.agreed_value);found.cost=Number(item.total_cost)}continue}
        list.push({cloudId:item.id,quoteId:(item.job_reference||'').match(/^(?:APV|MDS)-Q-\d+/)?.[0],name:item.job_reference,notes:item.description||'',value:Number(item.agreed_value),cost:Number(item.total_cost),cloudPending:false});added++;
      }
      save();render();scanJobs();refreshApprovedQuotes();jobStatus(`Cloud jobs checked: ${added} new job(s) downloaded.`);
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
  function addSearchPanel(sectionId,listId,placeholder,choices,onInput,onFilter){
    const list=$(listId),wrap=node('div','');wrap.className='row';
    const input=document.createElement('input');input.type='search';input.placeholder=placeholder;input.setAttribute('aria-label',placeholder);input.oninput=()=>{onInput(input.value.toLowerCase().trim());render();};
    const filter=document.createElement('select');filter.setAttribute('aria-label','Filter '+sectionId);
    for(const [value,label] of choices){const option=node('option',label);option.value=value;filter.append(option)}
    filter.onchange=()=>{onFilter(filter.value);render();};wrap.append(input,filter);list.before(wrap);
  }
  addSearchPanel('quotes','#quoteslist','Search quotation, customer or address', [['all','All statuses'],['draft','Draft'],['sent','Sent'],['approved','Approved']],v=>quoteSearch=v,v=>quoteFilter=v);
  addSearchPanel('jobs','#jobslist','Search job, customer or reference', [['all','All stages'],['planned','Planned'],['in_progress','In progress'],['on_hold','On hold'],['completed','Completed'],['cancelled','Cancelled']],v=>jobSearchTerm=v,v=>jobFilter=v);
  addSearchPanel('invoices','#invoiceslist','Search invoice, customer, job or quote', [['all','All invoices'],['draft','Draft'],['sent','Sent'],['paid','Paid']],v=>invoiceSearch=v,v=>invoiceFilter=v);
    window.addEventListener('online',()=>{pullJobs().then(pullStages).then(pullQuotes).then(pullVariationsAndInvoices);});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)pullJobs().then(pullStages).then(pullQuotes).then(pullVariationsAndInvoices);});
render();setTimeout(async()=>{try{const client=await getCloud();await signedUser(client);autoMode=true;$('#cloudpull').click();await pullJobs();await pullStages();await pullQuotes();await pullVariationsAndInvoices();await pullExpenses()}catch(e){cloudStatus('Automatic download waiting for sign-in. Refresh after signing in.')}},2500)})();
 
tsApp Link');copy.type='button';copy.onclick=()=>copyText(whatsappLink(biz,x));r.append(copy);
      r.append(node('small','Advert reference: '+advertReference(biz,x)));
      const copyPost=node('button','Copy Facebook / Instagram post');copyPost.type='button';copyPost.onclick=()=>copyText((x.caption||'')+'\n\nMessage us for a quotation: '+whatsappLink(biz,x));r.append(copyPost);
      const sharePost=node('button','Share advert');sharePost.type='button';sharePost.onclick=async()=>{const text=(x.caption||'')+'\n\nWhatsApp: '+whatsappLink(biz,x);if(navigator.share){try{await navigator.share({title:(biz==='apv'?'APV Carpentry':'MDSynergy Handyman'),text});}catch(e){if(e.name!=='AbortError')copyText(text);}}else copyText(text);};r.append(sharePost);

      const b=node('button',x.status==='Draft'?'Approve advert':'Return to draft');b.onclick=()=>{x.status=x.status==='Draft'?'Approved':'Draft';x.pendingStatus=true;save();render();syncAdvertStatus(x)};r.append(b)});const j=$('#jobslist');j.replaceChildren();d.jobs.filter(x=>jobMatches(x)).forEach(x=>{const extra=(x.expenses||[]).reduce((sum,e)=>sum+Number(e.amount||0),0);const total=Number(x.cost||0)+extra;const r=row(j,x.name,'Value '+money(x.value)+' · Base costs '+money(x.cost)+' · Itemised expenses '+money(extra)+' · Total costs '+money(total)+' · Estimated difference '+money(x.value-total));const stageSelect=node('select','');stageSelect.setAttribute('aria-label','Job stage');
  for(const stage of ['planned','in_progress','on_hold','completed','cancelled']){const opt=node('option',stage.replaceAll('_',' '));opt.value=stage;stageSelect.append(opt);}
  stageSelect.value=x.stage||'planned';stageSelect.onchange=()=>{x.stage=stageSelect.value;x.stagePending=true;save();pushStage(biz,x).then(()=>{if(x.stage==='completed')generateInvoice(biz,x);});};r.append(stageSelect);
  const quote=db[biz].quotes.find(q=>q.id===x.quoteId||x.name?.startsWith(q.id+' · '));
  if(quote){const b=node('button','View original quote PDF');b.type='button';b.onclick=()=>quotePDF(quote,biz,false);r.append(b);}
  const extras=node('details','');extras.append(node('summary','Extra work & variations'));
  const variationList=node('div','');extras.append(variationList);
  const desc=document.createElement('input');desc.placeholder='Extra work description';desc.maxLength=250;
  const price=document.createElement('input');price.type='number';price.min='0';price.step='0.01';price.placeholder='Price (£)';
  const add=node('button','+ Add extra');add.type='button';add.onclick=()=>addVariation(biz,x,desc,price);
  extras.append(desc,price,add);r.append(extras);
  function showVariations(){variationList.replaceChildren();let approved=0;
    for(const v of x.variations||[]){if(v.status==='approved')approved+=Number(v.amount||0);
      const vr=row(variationList,v.description,money(v.amount)+' · '+v.status);
      if(v.status==='pending'){for(const status of ['approved','rejected']){const b=node('button',status==='approved'?'Approve extra':'Reject extra');b.type='button';b.onclick=()=>setVariationStatus(biz,x,v,status);vr.append(b);}}
    }
    variationList.prepend(node('p','Approved extras: '+money(approved)+' · Revised value: '+money(Number(x.value||0)+approved)));
  }
  showVariations();
  const invoice=(x.invoice||null);if(invoice){const b=node('button','View draft invoice');b.type='button';b.onclick=()=>invoicePDF(invoice,biz);r.append(b);}
  const gallery=node('details','');gallery.className='receipt-gallery';
const expenses=[...(x.expenses||[])].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
const receipts=expenses.filter(e=>e.receiptPath);
gallery.append(node('summary','Receipts & expenses ('+expenses.length+' expenses, '+receipts.length+' receipts)'));
const galleryBody=node('div','');gallery.append(galleryBody);
const makeGallery=async()=>{
  galleryBody.replaceChildren();
  if(!expenses.length){galleryBody.append(node('p','No expenses recorded yet.'));return;}
  const currentBiz=biz;
  let client=null,user=null;
  try{if(receipts.length){client=await getCloud();user=await signedUser(client);}}catch(err){galleryBody.append(node('p','Receipt access unavailable: '+err.message));}
  for(const e of expenses){
    const entry=node('div','');entry.className='row';entry.style.margin='10px 0';
    entry.append(node('strong',(e.description||e.category||'Expense')+' · '+money(e.amount)),node('p',(e.date||'Date not recorded')+' · '+(e.category||'Other')));
    galleryBody.append(entry);
    if(!e.receiptPath){entry.append(node('p','No receipt photograph.'));continue;}
    if(!client||!user){entry.append(node('p','Sign in to view receipt.'));continue;}
    const btn=node('button','View full receipt');btn.type='button';
    const thumb=document.createElement('img');thumb.alt='Receipt photograph';thumb.style.cssText='display:block;width:140px;max-width:100%;max-height:190px;object-fit:contain;margin:8px 0;border-radius:6px';
    const msg=node('p','Loading receipt…');entry.append(thumb,btn,msg);
    try{
      const {data,error}=await client.from('job_expenses').select('receipt_path').eq('id',e.id).eq('job_id',x.cloudId).eq('owner_id',user.id).maybeSingle();
      if(error||!data?.receipt_path)throw Error('Receipt record unavailable');
      const path=data.receipt_path;
      const signed=await client.storage.from('expense-receipts').createSignedUrl(path,60);
      if(signed.error)throw signed.error;
      if(biz!==currentBiz||!gallery.isConnected)return;
      thumb.src=signed.data.signedUrl;msg.textContent='Preview link expires after 60 seconds.';
      btn.onclick=async()=>{
        btn.disabled=true;
        try{const fresh=await client.storage.from('expense-receipts').createSignedUrl(path,60);if(fresh.error)throw fresh.error;const a=document.createElement('a');a.href=fresh.data.signedUrl;a.target='_blank';a.rel='noopener noreferrer';a.click();msg.textContent='Opened a fresh temporary receipt link.';}
        catch(err){msg.textContent='Unable to open receipt: '+err.message;}
        finally{btn.disabled=false;}
      };
    }catch(err){thumb.remove();btn.remove();msg.textContent='Receipt unavailable: '+err.message;}
  }
};
gallery.addEventListener('toggle',()=>{if(gallery.open)makeGallery();else galleryBody.replaceChildren();});
r.append(gallery);});const q=$('#quoteslist');q.replaceChildren();d.quotes.filter(x=>quoteMatches(x)).forEach(x=>{const r=row(q,x.id+' · '+x.customer,money(x.total)+' · '+x.work+' · '+(x.approved?'Approved':x.sent?'Sent':'Draft'));const preview=node('button','Preview / PDF');preview.type='button';preview.onclick=()=>quotePDF(x,biz,false);r.append(preview);const share=node('button','Send to customer');share.type='button';share.onclick=()=>quotePDF(x,biz,true);r.append(share);const sent=node('button',x.sent?'Sent ✓':'Mark sent');sent.type='button';sent.disabled=!!x.sent;sent.onclick=()=>{x.sent=true;x.cloudPending=true;save();render();syncQuote(biz,x)};r.append(sent);const b=node('button',x.approved?'Approved ✓':'Approve quotation');b.type='button';b.disabled=!!x.approved;b.onclick=()=>{x.approved=true;x.cloudPending=true;save();render();refreshApprovedQuotes();syncQuote(biz,x).then(ok=>{if(ok)ensureQuoteJob(biz,x);});};r.append(b)});const inv=$('#invoiceslist');inv.replaceChildren();
  const records=d.jobs.filter(j=>j.invoice).map(j=>({job:j,invoice:j.invoice}));
  const shown=records.filter(({job,invoice:i})=>[i.number,i.customer,job.name,i.quoteId].join(' ').toLowerCase().includes(invoiceSearch)&&(invoiceFilter==='all'||(i.status||'draft')===invoiceFilter));
  if(!shown.length)inv.append(node('p','No matching cloud invoices.'));
  for(const {job,invoice:i} of shown){const r=row(inv,i.number+' · '+i.customer,money(i.total)+' · '+(i.status||'draft')+' · '+job.name);
    const pdf=node('button','View Invoice PDF');pdf.type='button';pdf.onclick=()=>invoicePDF(i,biz,false);r.append(pdf);
    const share=node('button','Send to customer');share.type='button';share.onclick=()=>invoicePDF(i,biz,true);r.append(share);
    if(i.status!=='paid'){const sent=node('button','Mark sent');sent.type='button';sent.disabled=i.status==='sent';sent.onclick=()=>updateInvoiceStatus(biz,job,'sent');r.append(sent);
      const paid=node('button','Mark paid');paid.type='button';paid.onclick=()=>updateInvoiceStatus(biz,job,'paid');r.append(paid);}
  }
  d.invoices.forEach(x=>row(inv,x.id+' · '+x.customer,money(x.total)+' · Received '+money(x.paid)+' · Legacy local invoice'));$('#financial').textContent='Invoice value: '+money(d.invoices.reduce((a,x)=>a+x.total,0))+' | Received: '+money(d.invoices.reduce((a,x)=>a+x.paid,0))+' | Job costs: '+money(d.jobs.reduce((a,x)=>a+x.cost,0));renderGroups()}function renderGroups(){const list=$('#groupslist');list.replaceChildren();const all=[...candidates.map(([name,url,rules])=>({name,url,rules})),...db[biz].groups];all.forEach(g=>{const r=row(list,g.name,g.rules);const link=node('a','Open in Facebook');link.href=g.url;link.target='_blank';link.rel='noopener noreferrer';r.append(link);const status=node('select','');for(const s of ['Not joined','Request started','Requested','Joined','Not suitable'])status.append(node('option',s));const k='member_'+biz+'_'+g.name;try{status.value=localStorage.getItem(k)||'Not joined'}catch(e){}status.onchange=()=>{try{localStorage.setItem(k,status.value)}catch(e){}};r.append(status)})}$$('[data-biz]').forEach(b=>b.onclick=()=>{biz=b.dataset.biz;$$('[data-biz]').forEach(x=>x.classList.toggle('active',x===b));$('#adform').reset();$('#caption').value='';$('#adpreview').hidden=true;$('#adimg').hidden=true;$('#adimg').removeAttribute('src');photo='';render()});$$('[data-tab]').forEach(b=>b.onclick=()=>{$$('.panel').forEach(x=>x.classList.toggle('active',x.id===b.dataset.tab));$$('[data-tab]').forEach(x=>x.classList.toggle('active',x===b))});$('#draft').onclick=()=>{const area=$('#area').value,r=$('#radius').value,coverage=area==='All Northamptonshire'?'across Northamptonshire':r==='0'?'in '+area:'within '+r+' miles of '+area;$('#caption').value='🔨 '+$('#service').value+' '+coverage+'\n\n'+(biz==='apv'?'APV Carpentry':'MDSynergy Handyman')+' can help with your project. Contact us to discuss the work and request a quotation.\n\n📩 Message us for details.'};let photoBusy=false;const designButton=$('#design');
function showPhoto(){const img=$('#adimg');if(photo){img.src=photo;img.hidden=false}else{img.hidden=true;img.removeAttribute('src')}}
$('#photo').onchange=async()=>{const f=$('#photo').files[0];photo='';showPhoto();if(!f)return;photoBusy=true;designButton.disabled=true;try{
const url=URL.createObjectURL(f);const img=new Image();try{await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('This photo format could not be opened. Try JPEG or PNG.'));img.src=url})}finally{URL.revokeObjectURL(url)}
let w=img.naturalWidth,h=img.naturalHeight;if(!w||!h)throw new Error('Photo has invalid dimensions');const max=1200,scale=Math.min(1,max/Math.max(w,h));w=Math.max(1,Math.round(w*scale));h=Math.max(1,Math.round(h*scale));const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Image processing is unavailable');ctx.drawImage(img,0,0,w,h);let q=.8;do{photo=canvas.toDataURL('image/jpeg',q);q-=.12}while(photo.length>470000&&q>=.3);if(photo.length>650000)throw new Error('Photo is still too large. Please choose a smaller image.');showPhoto();
}catch(err){photo='';showPhoto();alert('Unable to prepare photo: '+err.message)}finally{photoBusy=false;designButton.disabled=false}};$('#design').onclick=()=>{if(photoBusy){alert('Wait for the photograph to finish processing.');return}const p=$('#adpreview');p.hidden=false;p.style.background=$('#style').value==='Local services'?'#155047':$('#style').value==='Before and after'?'#40345f':'#24486d';$('#adcopy').textContent=(biz==='apv'?'APV CARPENTRY':'MDSYNERGY HANDYMAN')+'\n\n'+$('#caption').value;$('#adimg').hidden=!photo;if(photo)$('#adimg').src=photo;
      const previewLink=whatsappLink(biz,{service:$('#service').value,clientId:'preview'});
      let c=$('#adwhatsapp');if(!c){c=node('a','');c.id='adwhatsapp';c.target='_blank';c.rel='noopener noreferrer';c.style.cssText='display:inline-block;padding:12px;background:#128C7E;color:#fff;border-radius:999px;margin:10px;font-weight:700;box-shadow:0 3px 8px #0002';p.append(c);}c.textContent='☎  Message Now';c.href=previewLink;
    };$('#adform').onsubmit=e=>{e.preventDefault();if(photoBusy){alert('Wait for the photograph to finish processing.');return}db[biz].ads.push({clientId:crypto.randomUUID(),service:$('#service').value,area:$('#area').value,channel:$('#channel').value,when:$('#when').value,caption:$('#caption').value,photo:photo||'',status:'Draft'});try{localStorage.setItem(key,JSON.stringify(db))}catch(err){db[biz].ads.pop();alert('Storage is full. Try a smaller photo or export a backup. Advert was not saved.');return}render();setTimeout(()=>{autoMode=true;$('#cloudpush').click()},0)};$('#groupform').onsubmit=e=>{e.preventDefault();const url=$('#groupurl').value;try{const u=new URL(url);if(u.protocol!=='https:'||!['www.facebook.com','facebook.com','m.facebook.com'].includes(u.hostname)||!u.pathname.startsWith('/groups/'))throw Error()}catch(e){alert('Enter a valid Facebook group link');return}db[biz].groups.push({name:$('#groupname').value,url,rules:$('#rules').value||'Unverified'});save();render();e.target.reset()};function amount(id){const el=$(id);const n=Number(el.value);return el.value!==''&&Number.isFinite(n)&&n>=0?n:null}$('#jobform').onsubmit=e=>{e.preventDefault();const business=biz,quote=db[business].quotes.find(q=>q.id===$('#approvedquote').value&&q.approved);if(!quote){alert('Select an approved quotation first.');return;}if(db[business].jobs.some(j=>j.quoteId===quote.id)){alert('This quotation already has a job.');return;}const job={cloudId:crypto.randomUUID(),quoteId:quote.id,name:quote.id+' · '+quote.customer,value:Number(quote.total),cost:0,notes:quote.work,cloudPending:true};db[business].jobs.push(job);save();render();refreshApprovedQuotes();expenseChoices();receiptChoices();scanJobs();syncJob(business,job)};
  // Professional quotation fields, kept separate from the existing app layout.
  const qform=$('#quoteform');
  const qitems=$('#qitems');qitems.placeholder='Kitchen installation | 1200\nWorktop fitting | 300';
  // Mobile-friendly item rows: description, price, add and remove.
  const oldItemLabel=qform.querySelector('label[for="qitems"]');
  qitems.required=false;
  if(oldItemLabel)oldItemLabel.remove();
  const itemEditor=document.createElement('div');itemEditor.id='quote-item-editor';
  itemEditor.innerHTML='<h3>Quotation items</h3><div id="quote-item-rows"></div><button type="button" id="quote-add-item" class="secondary">+ Add item</button><p id="quote-live-total" class="muted" aria-live="polite">Total: £0.00</p>';
  qitems.insertAdjacentElement('afterend',itemEditor);qitems.hidden=true;qitems.style.display='none';qitems.setAttribute('aria-hidden','true');
  const itemRows=itemEditor.querySelector('#quote-item-rows');
  function currentItems(){return [...itemRows.children].map(row=>({description:row.querySelector('.qi-description').value.trim(),price:row.querySelector('.qi-price').value.trim()}));}
  function refreshItemTotal(){let total=0;for(const item of currentItems()){if(item.price!==''){const n=Number(item.price);if(Number.isFinite(n)&&n>=0)total+=n;}}itemEditor.querySelector('#quote-live-total').textContent='Items subtotal: '+money(total);}
  function addItemRow(description='',price=''){
    const row=document.createElement('div');row.className='quote-item-row';row.style.cssText='display:flex;flex-direction:row;flex-wrap:nowrap;gap:8px;align-items:end;margin:12px 0;padding:8px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;width:100%;box-sizing:border-box';
    const descWrap=document.createElement('label');descWrap.textContent='Description';descWrap.style.cssText='display:block;flex:1 1 62%;min-width:0;margin:0';
    const desc=document.createElement('input');desc.className='qi-description';desc.type='text';desc.maxLength=250;desc.placeholder='Work or material';desc.required=true;desc.value=description;desc.style.cssText='width:100%;box-sizing:border-box;min-height:44px;background:#fff;border:1px solid #94a3b8;border-radius:7px';descWrap.append(desc);
    const priceWrap=document.createElement('label');priceWrap.textContent='Price (£)';priceWrap.style.cssText='display:block;flex:0 1 30%;min-width:85px;margin:0';
    const priceInput=document.createElement('input');priceInput.className='qi-price';priceInput.type='number';priceInput.min='0';priceInput.step='0.01';priceInput.required=true;priceInput.placeholder='0.00';priceInput.value=price;priceInput.style.cssText='width:100%;box-sizing:border-box;min-height:44px;background:#fff;border:1px solid #94a3b8;border-radius:7px';priceWrap.append(priceInput);
    const remove=document.createElement('button');remove.type='button';remove.className='secondary';remove.textContent='×';remove.setAttribute('aria-label','Remove item');remove.title='Remove item';remove.style.cssText='flex:0 0 36px;min-width:36px;padding:8px 4px';remove.onclick=()=>{if(itemRows.children.length>1){row.remove();refreshItemTotal()}else{desc.value='';priceInput.value='';refreshItemTotal()}};
    row.append(descWrap,priceWrap,remove);itemRows.append(row);
    desc.addEventListener('input',refreshItemTotal);priceInput.addEventListener('input',refreshItemTotal);refreshItemTotal();
  }
  itemEditor.querySelector('#quote-add-item').onclick=()=>{addItemRow();itemRows.lastElementChild.querySelector('.qi-description').focus()};
  addItemRow();
  qform.addEventListener('submit',e=>{const items=currentItems();if(!items.length||items.some(i=>!i.description||i.price===''||!Number.isFinite(Number(i.price))||Number(i.price)<0)){e.preventDefault();e.stopImmediatePropagation();alert('Enter a description and valid price for every item.');return;}qitems.value=items.map(i=>i.description+' | '+Number(i.price).toFixed(2)).join('\n');},true);
  qform.addEventListener('reset',()=>setTimeout(()=>{itemRows.replaceChildren();addItemRow();},0));
  const extras=document.createElement('div');extras.id='quoteextras';
  extras.innerHTML='<label>Customer email</label><input id="qemail" type="email" autocomplete="email"><label>Customer telephone</label><input id="qphone" type="tel"><label>Job address</label><textarea id="qaddress" rows="2"></textarea><label>Quotation expiry</label><input id="qexpiry" type="date"><label>Discount (£)</label><input id="qdiscount" type="number" min="0" step="0.01" value="0"><label>VAT rate (%)</label><input id="qvat" type="number" min="0" max="100" step="0.01" value="0"><label>Payment terms</label><textarea id="qpayment" rows="3" placeholder="e.g. 30% deposit on acceptance; balance on completion."></textarea><p class="muted">Enter each item as: Description | Price. No quantity required.</p>';
  qform.insertBefore(extras,qform.querySelector('button[type="submit"]')||qform.querySelector('button')||null);
  const qterms=$('#qterms');if(qterms)qterms.placeholder='Additional terms and conditions';
  function quoteTotal(items,discount,vatRate){const sub=items.reduce((a,x)=>a+Number(x.price||0)*Number(x.qty||1),0);const net=Math.max(0,sub-Math.max(0,discount));return Math.round(net*(1+vatRate/100)*100)/100;}
  const quoteBrand={apv:{name:'APV Carpentry',contact:'Vadim',phone:'07413 335554',logo:'apv-logo.jpg',color:[5,31,75]},mds:{name:'MDSynergy Handyman',contact:'Peter',phone:'07514 151901',logo:'mds-logo.png',color:[25,64,59]}};
  let pdfLibrary;
  async function loadPdf(){if(window.jspdf?.jsPDF)return window.jspdf.jsPDF;if(!pdfLibrary){pdfLibrary=new Promise((resolve,reject)=>{const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js';sc.onload=()=>resolve(window.jspdf.jsPDF);sc.onerror=()=>reject(Error('PDF library could not load. Check internet connection.'));document.head.append(sc)})}return pdfLibrary;}
  async function logoData(path){const response=await fetch(path);if(!response.ok)throw Error('Logo unavailable: '+path);const blob=await response.blob();return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)});}
  async function quotePDF(q,business,share,documentType='quotation'){
    try{
      const JsPDF=await loadPdf(),brand=quoteBrand[business],doc=new JsPDF({unit:'mm',format:'a4'}),w=210,margin=17;
      const logo=await logoData(brand.logo);const info=doc.getImageProperties(logo);const logoW=Math.min(86,28*info.width/info.height),logoH=logoW*info.height/info.width;doc.addImage(logo,brand.logo.endsWith('.png')?'PNG':'JPEG',margin,13,logoW,logoH,undefined,'FAST');
      doc.setTextColor(...brand.color);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text(documentType==='invoice'?'INVOICE':'QUOTATION',193,24,{align:'right'});
      doc.setFontSize(9);doc.text(q.id,193,32,{align:'right'});
      doc.setFont('helvetica','normal');doc.setTextColor(40,48,60);doc.setFontSize(10);
      doc.text(brand.name+' | '+brand.contact+' | '+brand.phone,margin,49);
      doc.setDrawColor(...brand.color);doc.line(margin,54,193,54);
      let y=62;doc.setFontSize(8.5);const line=(label,value)=>{doc.setFont('helvetica','bold');doc.text(label,margin,y);doc.setFont('helvetica','normal');const ls=doc.splitTextToSize(String(value||'-'),133);doc.text(ls,54,y);y+=Math.max(5,ls.length*4.3+1)};
      line('Customer',q.customer);line('Email',q.customerEmail);line('Telephone',q.customerPhone);line('Job address',q.address);line('Date',q.createdAt||'Not recorded');line('Valid until',q.expiry);
      y+=3;doc.setFont('helvetica','bold');doc.text('Description of work',margin,y);y+=6;doc.setFont('helvetica','normal');for(const t of doc.splitTextToSize(q.work||'-',170)){doc.text(t,margin,y);y+=5;}
      y+=5;doc.setFillColor(...brand.color);doc.rect(margin,y-5,176,9,'F');doc.setTextColor(255);doc.setFont('helvetica','bold');doc.text('Description',margin+3,y+1);doc.text('Price',190,y+1,{align:'right'});y+=10;doc.setTextColor(30,40,50);
      const cash=n=>'GBP '+Number(n||0).toFixed(2);
      for(const item of q.items||[]){const lines=doc.splitTextToSize(item.label||'Item',128);if(y+lines.length*5>253){doc.addPage();y=24;}doc.setFont('helvetica','normal');doc.text(lines,margin+3,y);doc.text(cash(Number(item.price||0)*Number(item.qty||1)),190,y,{align:'right'});y+=Math.max(8,lines.length*5+2);}
      if(y>238){doc.addPage();y=24;}
      const subtotal=(q.items||[]).reduce((a,x)=>a+Number(x.price||0)*Number(x.qty||1),0),discount=Number(q.discount||0),rate=Number(q.vatRate||0),net=Math.max(0,subtotal-discount),vat=net*rate/100,total=quoteTotal(q.items||[],discount,rate);
      doc.setDrawColor(190);doc.line(110,y,193,y);y+=7;
      for(const [label,value] of [['Subtotal',subtotal],['Discount',-discount],['VAT ('+rate+'%)',vat]]){doc.text(label,117,y);doc.text(cash(value),190,y,{align:'right'});y+=7;}
      doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text('TOTAL',117,y);doc.text(cash(total),190,y,{align:'right'});y+=12;
              // Keep the acceptance block and terms together at the bottom of the last page.
        doc.setFontSize(8.5);
        const paymentLines=doc.splitTextToSize(q.paymentTerms||'Payment terms to be agreed.',166);
        const extraLines=doc.splitTextToSize(q.terms||'-',166);
        const needed=22+paymentLines.length*4+extraLines.length*4+14;
        if(y>270-needed){doc.addPage();y=24;}
        const bottomStart=277-(paymentLines.length+extraLines.length)*4-14;
        const signatureY=bottomStart-12;
        doc.setFont('helvetica','normal');doc.setTextColor(40,48,60);
        doc.text('Customer signature: ______________________',193,signatureY,{align:'right'});
        doc.text('Date: __________________',193,signatureY+6,{align:'right'});
        let ty=bottomStart;
        doc.setFont('helvetica','bold');doc.text('PAYMENT TERMS',105,ty,{align:'center'});ty+=5;
        doc.setFont('helvetica','normal');for(const line of paymentLines){doc.text(line,105,ty,{align:'center'});ty+=4;}
        ty+=5;doc.setFont('helvetica','bold');doc.text('ADDITIONAL TERMS',105,ty,{align:'center'});ty+=5;
        doc.setFont('helvetica','normal');for(const line of extraLines){doc.text(line,105,ty,{align:'center'});ty+=4;}
const filename=q.id+'.pdf';
      if(share){const file=new File([doc.output('blob')],filename,{type:'application/pdf'});if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:(documentType==='invoice'?'Invoice ':'Quotation ')+q.id});}else{doc.save(filename);alert('PDF downloaded. Attach it to an email or WhatsApp message to send it.');}}
      else doc.save(filename);
    }catch(err){if(err.name!=='AbortError')alert('Unable to prepare PDF: '+err.message);}
  }
$('#quoteform').onsubmit=e=>{e.preventDefault();const lines=$('#qitems').value.trim().split('\n').filter(Boolean),items=[];for(const l of lines){const p=l.split('|').map(x=>x.trim()),price=Number(p[1]);if(p.length!==2||!p[0]||!p[1]||!Number.isFinite(price)||price<0){alert('Use: description | price');return}items.push({label:p[0],qty:1,price})}if(!items.length){alert('Add at least one item.');return;}const arr=db[biz].quotes;arr.push({cloudId:crypto.randomUUID(),cloudPending:true,id:(biz==='apv'?'APV':'MDS')+'-Q-'+String(Math.max(0,...arr.map(q=>Number((q.id||'').split('-').pop())||0))+1).padStart(4,'0'),customer:$('#qcustomer').value,work:$('#qwork').value,items,terms:$('#qterms').value,paymentTerms:$('#qpayment').value,customerEmail:$('#qemail').value,customerPhone:$('#qphone').value,address:$('#qaddress').value,expiry:$('#qexpiry').value,createdAt:new Date().toISOString().slice(0,10),discount:Number($('#qdiscount').value||0),vatRate:Number($('#qvat').value||0),total:quoteTotal(items,Number($('#qdiscount').value||0),Number($('#qvat').value||0))});save();render();refreshApprovedQuotes();e.target.reset();syncQuote(biz,arr[arr.length-1]);alert('Quotation saved locally. Cloud synchronisation will be attempted.');};$('#invoiceform').onsubmit=e=>{e.preventDefault();const total=amount('#itotal'),paid=amount('#ipaid');if(total===null||paid===null||paid>total){alert('Check invoice amount and payment');return}const arr=db[biz].invoices;arr.push({id:(biz==='apv'?'APV':'MDS')+'-I-'+String(arr.length+1).padStart(4,'0'),customer:$('#icustomer').value,work:$('#iwork').value,total,paid});save();render();e.target.reset()};$('#print').onclick=()=>window.print();$('#export').onclick=()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a','');a.href=url;a.download='APV_MDS_backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};$('#import').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!d.apv||!d.mds||!['apv','mds'].every(k=>['ads','groups','jobs','quotes','invoices'].every(t=>Array.isArray(d[k][t]))))throw Error();if(confirm('Replace all current local records with this backup?')){db=d;save();render()}}catch(e){alert('Invalid backup file')}};if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});// Manual cloud sync (marketing only); local records remain unchanged until user chooses an action.
  // Compact job creation from approved quotations (local quote approval state).
  const jobForm=$('#jobform');
  jobForm.querySelectorAll('label,input,textarea').forEach(el=>{el.hidden=true;el.style.display='none';});
  for(const id of ['#jobname','#jobvalue','#jobcost']){$(id).required=false;}
  const jobSubmit=jobForm.querySelector('button[type=submit]');jobSubmit.textContent='Create job from quotation';
  const jobSelectLabel=node('label','Approved quotation');jobSelectLabel.htmlFor='approvedquote';
  const jobSearch=node('input','');jobSearch.id='approvedsearch';jobSearch.placeholder='Search approved quotations by customer or reference';jobSearch.setAttribute('aria-label','Search approved quotations');
  const jobSelect=node('select','');jobSelect.id='approvedquote';jobSelect.setAttribute('aria-label','Approved quotation');
  const quoteHint=node('p','');quoteHint.className='muted';
  jobForm.prepend(jobSelectLabel,jobSearch,jobSelect,quoteHint);
  function refreshApprovedQuotes(){const previous=jobSelect.value,term=jobSearch.value.trim().toLowerCase();jobSelect.replaceChildren();const options=db[biz].quotes.filter(q=>q.approved&&!db[biz].jobs.some(j=>j.quoteId===q.id)).filter(q=>(q.id+' '+q.customer+' '+q.work).toLowerCase().includes(term));for(const q of options){const opt=node('option',q.id+' · '+q.customer+' · '+money(q.total));opt.value=q.id;jobSelect.append(opt)}if([...jobSelect.options].some(o=>o.value===previous))jobSelect.value=previous;quoteHint.textContent=options.length?'Select an approved quotation to create its job.':'No unused approved quotations match. Approve one in Quotes first.';jobSubmit.disabled=!options.length;}
  jobSearch.addEventListener('input',refreshApprovedQuotes);
  $$('[data-biz]').forEach(b=>b.addEventListener('click',()=>{jobSearch.value='';refreshApprovedQuotes();}));
  refreshApprovedQuotes();
const freeMarketing=node('section','');freeMarketing.className='card';
  freeMarketing.append(node('h3','Free Marketing Toolkit'),node('p','Create and share posts without paid advertising. Review group rules and obtain customer permission before using job photographs.'));
  const reviewButton=node('button','Copy review request');reviewButton.type='button';
  reviewButton.onclick=()=>copyText('Hello, thank you for choosing '+(biz==='apv'?'APV Carpentry':'MDSynergy Handyman')+'. If you were happy with our work, would you mind leaving us an honest Google review? Please let us know and we can send the review link. Thank you!');
  freeMarketing.append(reviewButton);
  const studio=node('details','');studio.open=false;studio.append(node('summary','✨ Generate Advert (free studio)'));
  const studioForm=node('div','');studioForm.studioStyle.cssText='display:grid;gap:10px;margin:12px 0';
  function field(label,element){const box=node('label','');box.studioStyle.cssText='display:grid;gap:5px';box.append(node('strong',label),element);studioForm.append(box);return element;}
  const studioService=document.createElement('input');studioService.placeholder='e.g. Kitchen fitting';field('Service',studioService);
  const studioTown=document.createElement('input');studioTown.value='Northamptonshire';field('Target studioArea',studioTown);
  const studioDetails=document.createElement('textarea');studioDetails.placeholder='Describe the actual work or offer';studioDetails.rows=3;field('Short description',studioDetails);
  const studioStyle=document.createElement('select');for(const label of ['Premium professional','Natural local']){const opt=node('option',label);opt.value=label;studioStyle.append(opt);}field('Advert studioStyle',studioStyle);
  const studioImage=document.createElement('input');studioImage.type='file';studioImage.accept='image/png,image/jpeg,image/webp';field('Your own job photograph (optional)',studioImage);
  const studioGenerate=node('button','✨ Generate Advert');studioGenerate.type='button';studioForm.append(studioGenerate);
  const studioResult=node('div','');studioResult.hidden=true;
  const studioCard=node('div','');studioCard.studioStyle.cssText='border-radius:16px;overflow:hidden;background:#102a43;color:#fff;padding:18px;max-width:520px';
  const studioHeading=node('h3','');const studioArea=node('p','');const studioPhoto=document.createElement('img');studioPhoto.alt='Your uploaded work photograph';studioPhoto.studioStyle.cssText='width:100%;max-height:320px;object-fit:cover;border-radius:10px';studioPhoto.hidden=true;
  const studioBadge=node('p','');const studioCaption=document.createElement('textarea');studioCaption.rows=6;studioCaption.studioStyle.width='100%';
  studioCard.append(studioHeading,studioArea,studioPhoto,studioBadge);studioResult.append(studioCard,node('p','Caption (editable)'),studioCaption);
  const studioApprove=node('button','Approve and copy advert');studioApprove.type='button';studioResult.append(studioApprove);
  let currentImageUrl=null;
  studioGenerate.onclick=()=>{const name=studioService.value.trim(),location=studioTown.value.trim();if(!name||!location){alert('Enter a studioService and target studioArea.');return;}
    const business=biz==='apv'?'APV Carpentry':'MDSynergy Handyman';
    studioHeading.textContent=business+' | '+name;studioArea.textContent='Serving '+location;
    studioBadge.textContent=studioStyle.value==='Premium professional'?'Professional workmanship • Request a quotation':'Friendly local studioService • Message us today';
    if(currentImageUrl)URL.revokeObjectURL(currentImageUrl);currentImageUrl=null;studioPhoto.hidden=true;
    const f=studioImage.files?.[0];if(f){if(f.size>8_000_000||!f.type.startsWith('image/')){alert('Choose an image under 8 MB.');return;}currentImageUrl=URL.createObjectURL(f);studioPhoto.src=currentImageUrl;studioPhoto.hidden=false;}
    studioCaption.value=(studioStyle.value==='Premium professional'?'Looking for quality '+name.toLowerCase()+'?':'Need help with '+name.toLowerCase()+'?')+'\n\n'+(studioDetails.value.trim()||'Reliable local workmanship and attention to detail.')+'\n\nServing '+location+'. Message us for a quotation.';
    studioCard.studioStyle.background=studioStyle.value==='Premium professional'?'#102a43':'#174b44';studioResult.hidden=false;};
  studioApprove.onclick=()=>{if(studioResult.hidden)return;const ad={service:studioService.value.trim(),clientId:'studio'};copyText(studioCaption.value+'\n\nWhatsApp: '+whatsappLink(biz,ad));};
  studio.append(studioForm,studioResult);freeMarketing.append(studio);

  const guide=node('details','');guide.append(node('summary','Free posting checklist'));
  const checklist=node('ul','');for(const t of ['Use genuine completed-work photos with customer permission.','Check Facebook group rules before posting.','Copy the post and WhatsApp link from a saved advert.','Share to your business Facebook Page or Instagram account.','Reply promptly to enquiries and record which advert generated them.'])checklist.append(node('li',t));guide.append(checklist);freeMarketing.append(guide);
  $('#ads').parentElement.append(freeMarketing);
  const cloudPanel=document.createElement('section');cloudPanel.className='card';cloudPanel.innerHTML='<h3>Cloud marketing sync (status updates test)</h3><p class="muted">New adverts upload automatically; cloud adverts download when this page opens. Manual buttons remain for testing. Keep your JSON backup. Do not use sensitive customer data yet.</p><div class="actions"><button type="button" id="cloudpush">Upload local adverts</button><button type="button" id="cloudpull" class="secondary">Download cloud adverts</button></div><p id="cloudstatus" role="status">Not synced yet.</p>';
$('#settings').append(cloudPanel);
const cloudStatus=t=>$('#cloudstatus').textContent=t;let autoMode=false;
let cloudClient;
async function getCloud(){if(cloudClient)return cloudClient;const c=await import('./supabase-config.js');const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2');cloudClient=createClient(c.SUPABASE_URL,c.SUPABASE_PUBLISHABLE_KEY);return cloudClient}
function imageBlob(data){const [meta,encoded]=data.split(',');const type=/data:([^;]+)/.exec(meta)?.[1]||'image/jpeg';const bytes=atob(encoded);const arr=new Uint8Array(bytes.length);for(let i=0;i<bytes.length;i++)arr[i]=bytes.charCodeAt(i);return new Blob([arr],{type})}
async function signedUser(client){const {data,error}=await client.auth.getUser();if(error||!data.user)throw Error('Please sign in to the test app first.');return data.user}
    // Quotations: preserve local drafts, use immutable cloud UUIDs and sync both businesses.
    const quoteNotice=node('p','Cloud quotations: checking…');quoteNotice.className='muted';quoteNotice.setAttribute('role','status');$('#quotes').append(quoteNotice);
    const quoteStatus=t=>{quoteNotice.textContent=t};
    let quoteSyncBusy=false;
    function quoteState(q){return q.approved?'approved':q.sent?'sent':'draft'}
    async function syncQuote(business,q){
      try{
        const client=await getCloud(),user=await signedUser(client);
        q.cloudId ||= crypto.randomUUID();q.cloudPending=true;save();
        const record={id:q.cloudId,owner_id:user.id,business,quote_number:q.id,status:quoteState(q),quote_data:{...q,cloudPending:false}};
        const {error}=await client.from('quotations').upsert(record,{onConflict:'id'});
        if(error)throw error;
        q.cloudPending=false;save();quoteStatus('Quotation '+q.id+' synchronised.');return true;
      }catch(err){q.cloudPending=true;save();quoteStatus('Quotation kept locally; cloud sync pending: '+err.message);return false;}
    }
    async function ensureQuoteJob(business,q){
      if(!q.approved)return;
      const list=db[business].jobs;
      let job=list.find(j=>j.quoteId===q.id || j.name?.startsWith(q.id+' · '));
      if(!job){job={cloudId:crypto.randomUUID(),quoteId:q.id,name:q.id+' · '+q.customer,value:Number(q.total)||0,cost:0,notes:q.work||'',cloudPending:true};list.push(job);save();}
      else if(!job.quoteId){job.quoteId=q.id;save();}
      await syncJob(business,job);job.stage ||= 'planned';await pushStage(business,job);render();refreshApprovedQuotes();expenseChoices();receiptChoices();scanJobs();
    }
    async function pullQuotes(){
      if(quoteSyncBusy)return;quoteSyncBusy=true;
      try{
        const client=await getCloud(),user=await signedUser(client);
        quoteStatus('Checking cloud quotations…');
        const {data,error}=await client.from('quotations').select('id,business,quote_number,status,quote_data').eq('owner_id',user.id);
        if(error)throw error;
        // Download first. Never overwrite an unsynchronised local edit.
        for(const r of data||[]){if(!['apv','mds'].includes(r.business))continue;
          const list=db[r.business].quotes;
          const local=list.find(q=>q.cloudId===r.id || (!q.cloudId&&q.id===r.quote_number));
          if(local){local.cloudId=r.id;if(!local.cloudPending){Object.assign(local,r.quote_data||{});local.cloudId=r.id;local.id=r.quote_number;local.approved=r.status==='approved';local.sent=r.status==='sent'||r.status==='approved';}}
          else list.push({...r.quote_data,id:r.quote_number,cloudId:r.id,approved:r.status==='approved',sent:r.status==='sent'||r.status==='approved',cloudPending:false});
        }
        save();
        // Migrate local quotes. Detect conflicting numbers rather than overwriting cloud data.
        for(const business of ['apv','mds'])for(const q of db[business].quotes){
          if(q.cloudPending||!q.cloudId){
            if(!q.cloudId){const conflict=(data||[]).find(r=>r.business===business&&r.quote_number===q.id);
              if(conflict){q.cloudPending=true;quoteStatus('Number conflict for '+q.id+'. Kept locally; resolve before syncing.');continue;}
              else q.cloudId=crypto.randomUUID();}
            await syncQuote(business,q);
          }
        }
        for(const business of ['apv','mds'])for(const q of db[business].quotes)if(q.approved&&q.cloudPending===false)await ensureQuoteJob(business,q);
        save();render();refreshApprovedQuotes();quoteStatus('Cloud quotations checked on this device.');
      }catch(err){quoteStatus('Cloud quotations unavailable: '+err.message)}finally{quoteSyncBusy=false;}
    }
    const refreshQuotesButton=node('button','Sync quotations now');refreshQuotesButton.type='button';refreshQuotesButton.onclick=pullQuotes;$('#quotes').append(refreshQuotesButton);

      async function pushStage(business,job){
      if(!job.cloudId)return;
      try{const client=await getCloud(),user=await signedUser(client);
        const {error}=await client.from('job_stages').upsert({job_id:job.cloudId,owner_id:user.id,business,stage:job.stage||'planned'},{onConflict:'job_id'});
        if(error)throw error;job.stagePending=false;save();jobStatus('Job stage synced.');
      }catch(err){job.stagePending=true;save();jobStatus('Job stage pending sync: '+err.message);}
    }
    async function pullStages(){
      try{const client=await getCloud(),user=await signedUser(client);
        const {data,error}=await client.from('job_stages').select('job_id,business,stage').eq('owner_id',user.id);
        if(error)throw error;
        for(const r of data||[]){const job=db[r.business]?.jobs.find(j=>j.cloudId===r.job_id);if(job&&!job.stagePending)job.stage=r.stage;}
        save();render();
        for(const business of ['apv','mds'])for(const job of db[business].jobs)if(job.stagePending)await pushStage(business,job);
      }catch(err){jobStatus('Job stages not synced: '+err.message);}
    }
    async function addVariation(business,job,desc,price){
      const amount=Number(price.value),description=desc.value.trim();
      if(!description||!price.value||!Number.isFinite(amount)||amount<0){alert('Enter an extra work description and valid price.');return;}
      const variation={id:crypto.randomUUID(),description,amount,status:'pending'};
      job.variations ||= [];job.variations.push(variation);save();render();
      await syncVariation(business,job,variation);
    }
    async function syncVariation(business,job,v){
      try{const client=await getCloud(),user=await signedUser(client);
        const {error}=await client.from('job_variations').upsert({id:v.id,job_id:job.cloudId,owner_id:user.id,business,description:v.description,amount:v.amount,status:v.status},{onConflict:'id'});
        if(error)throw error;v.pending=false;save();jobStatus('Extra work synced.');
      }catch(err){v.pending=true;save();jobStatus('Extra work pending sync: '+err.message);}
    }
    async function setVariationStatus(business,job,v,status){
      if(!confirm('Mark this extra as '+status+'? Only record customer-approved extras as approved.'))return;
      v.status=status;v.pending=true;save();render();await syncVariation(business,job,v);
    }
    async function pullVariationsAndInvoices(){
      try{const client=await getCloud(),user=await signedUser(client);
        const {data:variations,error:ve}=await client.from('job_variations').select('id,job_id,business,description,amount,status').eq('owner_id',user.id);if(ve)throw ve;
        for(const r of variations||[]){const job=db[r.business]?.jobs.find(j=>j.cloudId===r.job_id);if(!job)continue;
          job.variations ||= [];const local=job.variations.find(v=>v.id===r.id);
          if(local){if(!local.pending)Object.assign(local,{description:r.description,amount:Number(r.amount),status:r.status});}
          else job.variations.push({id:r.id,description:r.description,amount:Number(r.amount),status:r.status,pending:false});
        }
        const {data:invoices,error:ie}=await client.from('job_invoices').select('job_id,business,invoice_number,invoice_data,status').eq('owner_id',user.id);if(ie)throw ie;
        for(const r of invoices||[]){const job=db[r.business]?.jobs.find(j=>j.cloudId===r.job_id);if(job)job.invoice={...r.invoice_data,number:r.invoice_number,status:r.status};}
        save();render();
        for(const business of ['apv','mds'])for(const job of db[business].jobs){
          for(const v of job.variations||[])if(v.pending)await syncVariation(business,job,v);
          if(job.stage==='completed'&&!job.invoice)await generateInvoice(business,job);
        }
      }catch(err){jobStatus('Extras/invoices sync unavailable: '+err.message);}
    }
    async function generateInvoice(business,job){
      if(job.invoice||job.invoiceBusy||job.stage!=='completed')return;
      job.invoiceBusy=true;
      try{const client=await getCloud(),user=await signedUser(client);
        // Refresh approved extras before calculating the final invoice.
        const {data:extras,error:exErr}=await client.from('job_variations').select('id,description,amount,status').eq('owner_id',user.id).eq('job_id',job.cloudId);if(exErr)throw exErr;
        if((job.variations||[]).some(v=>v.pending))throw Error('Unsynchronised extras. Retry when online.');
        const quote=db[business].quotes.find(q=>q.id===job.quoteId||job.name?.startsWith(q.id+' · '));
        if(!quote)throw Error('Original quotation not found.');
        const approved=(extras||[]).filter(v=>v.status==='approved');
        const originalTotal=Number(quote.total||0),extraTotal=approved.reduce((a,v)=>a+Number(v.amount),0);
        const details={quoteId:quote.id,customer:quote.customer,address:quote.address,items:[...(quote.items||[]).map(i=>({description:i.label,amount:Number(i.price)*Number(i.qty||1)})),...approved.map(v=>({description:v.description,amount:Number(v.amount)}))],total:Math.round((originalTotal+extraTotal)*100)/100,originalTotal,extraTotal,paymentTerms:quote.paymentTerms};
        const {data,error}=await client.from('job_invoices').upsert({job_id:job.cloudId,owner_id:user.id,business,invoice_number:'',invoice_data:details,status:'draft'},{onConflict:'job_id',ignoreDuplicates:true}).select('invoice_number,invoice_data,status').maybeSingle();
        if(error)throw error;
        let invoice=data;if(!invoice){const existing=await client.from('job_invoices').select('invoice_number,invoice_data,status').eq('job_id',job.cloudId).single();if(existing.error)throw existing.error;invoice=existing.data;}
        job.invoice={...invoice.invoice_data,number:invoice.invoice_number,status:invoice.status};save();render();jobStatus('Draft invoice '+invoice.invoice_number+' saved to cloud.');
      }catch(err){jobStatus('Invoice pending: '+err.message);}finally{job.invoiceBusy=false;}
    }
    async function invoicePDF(inv,business,share=false){
      const q={id:inv.number,customer:inv.customer,address:inv.address,customerEmail:inv.customerEmail||'',customerPhone:inv.customerPhone||'',work:'Final invoice for quotation '+inv.quoteId,items:(inv.items||[]).map(i=>({label:i.description,price:i.amount,qty:1})),discount:0,vatRate:0,paymentTerms:inv.paymentTerms,terms:'Payment due as agreed. Contact us if any details need correction.',createdAt:inv.createdAt||new Date().toISOString().slice(0,10)};
      await quotePDF(q,business,share,'invoice');
    }
    async function updateInvoiceStatus(business,job,status){
      if(!job.invoice)return;
      if(!confirm('Mark invoice '+job.invoice.number+' as '+status+'?'))return;
      try{const client=await getCloud(),user=await signedUser(client);
        const {data,error}=await client.from('job_invoices').update({status}).eq('job_id',job.cloudId).eq('owner_id',user.id).select('invoice_number');
        if(error||!data?.length)throw Error(error?.message||'Invoice not found');
        job.invoice.status=status;save();render();jobStatus('Invoice status saved to cloud.');
      }catch(err){jobStatus('Invoice update failed: '+err.message);}
    }
    // Cloud jobs: new jobs use the same UUID locally and in Supabase.
  const jobsNotice=document.createElement('p');jobsNotice.id='jobscloudstatus';jobsNotice.className='muted';jobsNotice.setAttribute('role','status');jobsNotice.textContent='Cloud jobs: waiting for account check.';
  $('#jobs').append(jobsNotice);
  const jobStatus=t=>{jobsNotice.textContent=t};
  // Itemised expenses. Base job costs remain separate to prevent double-counting.
  const expensePanel=document.createElement('section');expensePanel.className='card';
  expensePanel.innerHTML='<h3>Itemised job expenses (cloud test)</h3><p class="muted">These are additional to the base costs already entered for the job. Use fictional test amounts only.</p><form id="expenseform"><label for="expensejob">Job</label><select id="expensejob" required></select><label for="expensecategory">Category</label><select id="expensecategory"><option value="materials">Materials</option><option value="labour">Labour</option><option value="fuel">Fuel</option><option value="tool_hire">Tool hire</option><option value="other">Other</option></select><label for="expensedescription">Description</label><input id="expensedescription" maxlength="200"><label for="expenseamount">Amount (£)</label><input id="expenseamount" type="number" min="0" step="0.01" required><button type="submit">Save expense</button></form><p id="expensestatus" role="status" class="muted">Expenses not checked yet.</p>';
    expensePanel.hidden=true;expensePanel.style.display='none';$('#jobs').append(expensePanel);
  const expenseStatus=t=>{$('#expensestatus').textContent=t};
  function expenseChoices(){const select=$('#expensejob'),prev=select.value;select.replaceChildren();for(const job of db[biz].jobs){if(!job.cloudId)continue;const opt=document.createElement('option');opt.value=job.cloudId;opt.textContent=job.name;select.append(opt)}if([...select.options].some(o=>o.value===prev))select.value=prev;}
  const oldRender=render;
  // Refresh job selection on business switches and when jobs change.
  $$('.business [data-biz], .tabs [data-tab]').forEach(b=>b.addEventListener('click',()=>expenseChoices()));
  async function pushExpense(business,job,expense){
   try{expenseStatus('Saving expense to cloud…');const client=await getCloud(),user=await signedUser(client);
    const row={id:expense.id,job_id:job.cloudId,owner_id:user.id,category:expense.category,description:expense.description,amount:expense.amount,expense_date:expense.date};
    const {error}=await client.from('job_expenses').upsert(row,{onConflict:'id'});if(error)throw error;
    expense.pending=false;save();expenseStatus('Expense saved to cloud.');
   }catch(e){expense.pending=true;save();expenseStatus('Expense saved locally; cloud upload pending: '+e.message)}
  }
  $('#expenseform').onsubmit=e=>{e.preventDefault();const business=biz,job=db[business].jobs.find(j=>j.cloudId===$('#expensejob').value);const amount=Number($('#expenseamount').value);
   if(!job||!Number.isFinite(amount)||amount<0||$('#expenseamount').value===''){expenseStatus('Select a cloud-linked job and a valid amount.');return}
   const expense={id:crypto.randomUUID(),category:$('#expensecategory').value,description:$('#expensedescription').value,amount,date:new Date().toISOString().slice(0,10),pending:true};
   job.expenses ||= [];job.expenses.push(expense);save();render();expenseChoices();receiptChoices();e.target.reset();pushExpense(business,job,expense);
  };
  async function pullExpenses(){try{const client=await getCloud(),user=await signedUser(client);
   const {data,error}=await client.from('job_expenses').select('id,job_id,owner_id,category,description,amount,expense_date,receipt_path').eq('owner_id',user.id);if(error)throw error;
   let added=0;for(const r of data||[]){for(const business of ['apv','mds']){const job=db[business].jobs.find(j=>j.cloudId===r.job_id);if(!job)continue;job.expenses ||= [];const found=job.expenses.find(e=>e.id===r.id);if(found){if(!found.pending)Object.assign(found,{category:r.category,description:r.description||'',amount:Number(r.amount),date:r.expense_date,receiptPath:r.receipt_path||''});}else{job.expenses.push({id:r.id,category:r.category,description:r.description||'',amount:Number(r.amount),date:r.expense_date,receiptPath:r.receipt_path||'',pending:false});added++}}}
   save();render();expenseChoices();receiptChoices();expenseStatus(`Cloud expenses checked: ${added} new expense(s) downloaded.`);
   for(const business of ['apv','mds'])for(const job of db[business].jobs)for(const exp of job.expenses||[])if(exp.pending&&job.cloudId)await pushExpense(business,job,exp);
  }catch(e){expenseStatus('Cloud expenses unavailable: '+e.message)}}
  expenseChoices();

    expenseChoices();
    // Receipt attachments are linked to an existing cloud expense.
    const receiptPanel=document.createElement('section');receiptPanel.className='card';
    receiptPanel.innerHTML='<h3>Expense receipts (cloud test)</h3><p class="muted">Use a non-sensitive test image. Upload to an existing cloud expense.</p><label for="receiptexpense">Expense</label><select id="receiptexpense"></select><label for="receiptfile">Receipt photograph (JPEG or PNG, max 5 MB)</label><input id="receiptfile" type="file" accept="image/jpeg,image/png"><div class="actions"><button id="receiptupload" type="button">Upload receipt</button><button id="receiptview" type="button" class="secondary">View receipt</button></div><p id="receiptstatus" role="status" class="muted">No receipt selected.</p>';
      receiptPanel.hidden=true;receiptPanel.style.display='none';$('#jobs').append(receiptPanel);
    const receiptStatus=t=>$('#receiptstatus').textContent=t;
    function receiptChoices(){const el=$('#receiptexpense'),previous=el.value;el.replaceChildren();for(const job of db[biz].jobs)for(const exp of job.expenses||[]){if(!job.cloudId||!exp.id)continue;const option=node('option',job.name+' · '+exp.category+' · '+money(exp.amount)+(exp.receiptPath?' · Receipt attached':''));option.value=exp.id;el.append(option)}if([...el.options].some(x=>x.value===previous))el.value=previous;}
    function chosenExpense(){for(const job of db[biz].jobs){const exp=(job.expenses||[]).find(x=>x.id===$('#receiptexpense').value);if(exp)return {job,exp}}return null}
    $$('.business [data-biz], .tabs [data-tab]').forEach(b=>b.addEventListener('click',()=>receiptChoices()));
    $('#receiptupload').onclick=async()=>{const choice=chosenExpense(),file=$('#receiptfile').files[0];if(!choice||!file){receiptStatus('Choose an expense and a photograph.');return}if(!['image/jpeg','image/png'].includes(file.type)||file.size>5*1024*1024){receiptStatus('Choose a JPEG or PNG under 5 MB.');return}const button=$('#receiptupload');button.disabled=true;try{receiptStatus('Uploading receipt…');const client=await getCloud(),user=await signedUser(client);const {job,exp}=choice;const extension=file.type==='image/png'?'png':'jpg';const path=`${user.id}/${job.cloudId}/${exp.id}/${crypto.randomUUID()}.${extension}`;const {error:uploadError}=await client.storage.from('expense-receipts').upload(path,file,{contentType:file.type,upsert:false});if(uploadError)throw uploadError;const {data,error}=await client.from('job_expenses').update({receipt_path:path}).eq('id',exp.id).eq('job_id',job.cloudId).eq('owner_id',user.id).select('id');if(error||!data?.length)throw Error((error?.message||'Could not link receipt to expense')+'. File may need manual cleanup.');exp.receiptPath=path;save();receiptChoices();receiptStatus('Receipt uploaded and linked to expense.');}catch(e){receiptStatus('Receipt upload failed: '+e.message)}finally{button.disabled=false}};
    $('#receiptview').onclick=async()=>{const choice=chosenExpense();if(!choice){receiptStatus('Choose an expense.');return}try{const client=await getCloud(),user=await signedUser(client);const {data:rows,error:queryError}=await client.from('job_expenses').select('receipt_path').eq('id',choice.exp.id).eq('owner_id',user.id).limit(1);if(queryError)throw queryError;const path=rows?.[0]?.receipt_path;if(!path){receiptStatus('No receipt attached to this expense.');return}const {data,error}=await client.storage.from('expense-receipts').createSignedUrl(path,60);if(error)throw error;window.open(data.signedUrl,'_blank','noopener,noreferrer');receiptStatus('Receipt link opened (expires in 60 seconds).')}catch(e){receiptStatus('Unable to view receipt: '+e.message)}};
    receiptChoices();
    // Smart receipt scanner: review before any financial record is written.
    const smartPanel=document.createElement('section');
    smartPanel.className='card';
    smartPanel.innerHTML=`<h3>Scan a receipt</h3><p class="muted">Choose a job, photograph a receipt and confirm the recognised amount before saving.</p><label for="scanjob">Job</label><select id="scanjob"></select><label for="scanfile">Receipt photograph</label><input id="scanfile" type="file" accept="image/jpeg,image/png" capture="environment"><button type="button" id="scanstart">Read receipt</button><div id="scanreview" hidden><label for="scansupplier">Supplier</label><input id="scansupplier" maxlength="120"><label for="scanamount">Total paid (£)</label><input id="scanamount" type="number" min="0.01" step="0.01"><label for="scandate">Date</label><input id="scandate" type="date"><label for="scancategory">Category</label><select id="scancategory"><option value="materials">Materials</option><option value="labour">Labour</option><option value="fuel">Fuel</option><option value="tool_hire">Tool hire</option><option value="other">Other</option></select><button type="button" id="scanconfirm">Confirm &amp; Save</button><button type="button" id="scancancel" class="secondary">Cancel</button></div><p id="scanstatus" role="status">Ready to scan.</p>`;
    $('#jobs').append(smartPanel);
    const scanStatus=t=>$('#scanstatus').textContent=t;
    let scanDraft=null,scanBusy=false;
    function scanJobs(){const select=$('#scanjob'),prev=select.value;select.replaceChildren();for(const job of db[biz].jobs){if(!job.cloudId)continue;const option=node('option',job.name);option.value=job.cloudId;select.append(option)}if([...select.options].some(x=>x.value===prev))select.value=prev;}
    function resetScan(){scanDraft=null;$('#scanreview').hidden=true;$('#scanfile').value='';}
    $$('[data-biz]').forEach(b=>b.addEventListener('click',()=>{resetScan();scanJobs();}));
    $('#scanjob').addEventListener('change',()=>{scanDraft=null;$('#scanreview').hidden=true;});
    $('#scanfile').addEventListener('change',()=>{scanDraft=null;$('#scanreview').hidden=true;});
    $('#scancancel').onclick=()=>{resetScan();scanStatus('Cancelled. No expense saved.');};
    function toDataUrl(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Cannot read image'));reader.readAsDataURL(file);});}
    $('#scanstart').onclick=async()=>{
      if(scanBusy)return;
      const business=biz,jobId=$('#scanjob').value,file=$('#scanfile').files[0];
      if(!jobId||!file){scanStatus('Select a job and a photograph.');return;}
      if(!['image/jpeg','image/png'].includes(file.type)||file.size>5*1024*1024||file.size===0){scanStatus('Choose a JPEG or PNG under 5 MB.');return;}
      scanBusy=true;$('#scanstart').disabled=true;scanDraft=null;$('#scanreview').hidden=true;
      try{
        scanStatus('Reading receipt with AI…');
        const client=await getCloud();await signedUser(client);
        const image=await toDataUrl(file);
        const {data,error}=await client.functions.invoke('scan-receipt',{body:{image}});
        if(error)throw error;
        if(!data||data.error)throw Error(data?.error||'Scanner returned no result');
        if(biz!==business)throw Error('Business changed during scan. Please retry.');
        scanDraft={business,jobId,file};
        $('#scansupplier').value=typeof data.supplier==='string'?data.supplier:'';
        $('#scanamount').value=typeof data.total==='number'&&Number.isFinite(data.total)&&data.currency==='GBP'?data.total:'';
        $('#scandate').value=typeof data.date==='string'?data.date:'';
        $('#scancategory').value=['materials','labour','fuel','tool_hire','other'].includes(data.category)?data.category:'other';
        $('#scanreview').hidden=false;
        scanStatus('Check the receipt details carefully, then confirm. Nothing has been saved.');
      }catch(e){scanStatus('Scan failed: '+(e.message||String(e))+'; no expense saved.');}
      finally{scanBusy=false;$('#scanstart').disabled=false;}
    };
    $('#scanconfirm').onclick=async()=>{
      if(scanBusy||!scanDraft)return;
      const {business,jobId,file}=scanDraft;
      const job=db[business].jobs.find(j=>j.cloudId===jobId);
      const value=$('#scanamount').value.trim(),amount=Number(value);
      const date=$('#scandate').value||new Date().toISOString().slice(0,10);
      if(business!==biz||!job||!value||!Number.isFinite(amount)||amount<=0||amount>1000000||Math.round(amount*100)!==amount*100&&Math.abs(Math.round(amount*100)-amount*100)>0.00001){scanStatus('Check the job and enter a valid amount with at most two decimal places.');return;}
      if(!/^\d{4}-\d{2}-\d{2}$/.test(date)){scanStatus('Enter a valid date.');return;}
      scanBusy=true;$('#scanconfirm').disabled=true;
      const id=crypto.randomUUID();let path='';
      try{
        scanStatus('Saving confirmed expense and receipt…');
        const client=await getCloud(),user=await signedUser(client);
        const ext=file.type==='image/png'?'png':'jpg';
        path=`${user.id}/${jobId}/${id}/${crypto.randomUUID()}.${ext}`;
        const {error:uploadError}=await client.storage.from('expense-receipts').upload(path,file,{contentType:file.type,upsert:false});
        if(uploadError)throw uploadError;
        const expense={id,job_id:jobId,owner_id:user.id,category:$('#scancategory').value,description:$('#scansupplier').value.trim().slice(0,120)||'Scanned receipt',amount:Math.round(amount*100)/100,expense_date:date,receipt_path:path};
        const {error}=await client.from('job_expenses').insert(expense);
        if(error)throw error;
        job.expenses ||= [];
        job.expenses.push({id,category:expense.category,description:expense.description,amount:expense.amount,date,receiptPath:path,pending:false});
        save();render();expenseChoices();receiptChoices();scanJobs();resetScan();
        scanStatus('Confirmed: expense and receipt saved to cloud.');
      }catch(e){if(path){try{const client=await getCloud();await client.storage.from('expense-receipts').remove([path]);}catch(_){}}scanStatus('Save failed: '+(e.message||String(e))+'; no new expense recorded.');}
      finally{scanBusy=false;$('#scanconfirm').disabled=false;}
    };
    scanJobs();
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
        if(found){if(!found.cloudPending){found.quoteId ||= (item.job_reference||'').match(/^(?:APV|MDS)-Q-\d+/)?.[0];found.name=item.job_reference;found.notes=item.description||'';found.value=Number(item.agreed_value);found.cost=Number(item.total_cost)}continue}
        list.push({cloudId:item.id,quoteId:(item.job_reference||'').match(/^(?:APV|MDS)-Q-\d+/)?.[0],name:item.job_reference,notes:item.description||'',value:Number(item.agreed_value),cost:Number(item.total_cost),cloudPending:false});added++;
      }
      save();render();scanJobs();refreshApprovedQuotes();jobStatus(`Cloud jobs checked: ${added} new job(s) downloaded.`);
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
  function addSearchPanel(sectionId,listId,placeholder,choices,onInput,onFilter){
    const list=$(listId),wrap=node('div','');wrap.className='row';
    const input=document.createElement('input');input.type='search';input.placeholder=placeholder;input.setAttribute('aria-label',placeholder);input.oninput=()=>{onInput(input.value.toLowerCase().trim());render();};
    const filter=document.createElement('select');filter.setAttribute('aria-label','Filter '+sectionId);
    for(const [value,label] of choices){const option=node('option',label);option.value=value;filter.append(option)}
    filter.onchange=()=>{onFilter(filter.value);render();};wrap.append(input,filter);list.before(wrap);
  }
  addSearchPanel('quotes','#quoteslist','Search quotation, customer or address', [['all','All statuses'],['draft','Draft'],['sent','Sent'],['approved','Approved']],v=>quoteSearch=v,v=>quoteFilter=v);
  addSearchPanel('jobs','#jobslist','Search job, customer or reference', [['all','All stages'],['planned','Planned'],['in_progress','In progress'],['on_hold','On hold'],['completed','Completed'],['cancelled','Cancelled']],v=>jobSearchTerm=v,v=>jobFilter=v);
  addSearchPanel('invoices','#invoiceslist','Search invoice, customer, job or quote', [['all','All invoices'],['draft','Draft'],['sent','Sent'],['paid','Paid']],v=>invoiceSearch=v,v=>invoiceFilter=v);
    window.addEventListener('online',()=>{pullJobs().then(pullStages).then(pullQuotes).then(pullVariationsAndInvoices);});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)pullJobs().then(pullStages).then(pullQuotes).then(pullVariationsAndInvoices);});
render();setTimeout(async()=>{try{const client=await getCloud();await signedUser(client);autoMode=true;$('#cloudpull').click();await pullJobs();await pullStages();await pullQuotes();await pullVariationsAndInvoices();await pullExpenses()}catch(e){cloudStatus('Automatic download waiting for sign-in. Refresh after signing in.')}},2500)})();
 
