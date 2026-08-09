const $ = (selector) => document.querySelector(selector);
const icons = {Instagram:'◎♪',YouTube:'▶',LinkedIn:'in',Twitter:'𝕏',Facebook:'f',Website:'↗',Portfolio:'◈'};
const defaultData = {name:'Alex Morgan', bio:'designer · storyteller · human', slug:'alex-morgan', links:[{platform:'Instagram',url:'https://instagram.com'},{platform:'TikTok',url:'https://tiktok.com'},{platform:'My portfolio',url:'https://example.com'},{platform:'YouTube',url:'https://youtube.com'}]};
let data = JSON.parse(localStorage.getItem('linkloop-profile') || 'null') || defaultData;
let editing = null;
const iconFor = (name) => icons[name] || '↗';
function safeUrl(url){ try { return new URL(url).href; } catch { return '#'; } }
function render(){
  $('#previewName').textContent=data.name; $('#previewBio').textContent=data.bio; $('#slugText').textContent=data.slug;
  $('#previewLinks').innerHTML=data.links.map(link=>`<a class="preview-link" href="${safeUrl(link.url)}" target="_blank" rel="noopener"><span class="preview-icon">${iconFor(link.platform)}</span>${link.platform}<b>↗</b></a>`).join('');
  $('#linkList').innerHTML=data.links.map((link,index)=>`<article class="link-card"><span class="icon">${iconFor(link.platform)}</span><div class="link-data"><b>${link.platform}</b><span>${link.url}</span></div><button aria-label="Edit ${link.platform}" data-edit="${index}">✎</button><button aria-label="Remove ${link.platform}" data-remove="${index}">×</button></article>`).join('');
  localStorage.setItem('linkloop-profile',JSON.stringify(data));
}
function openLinkDialog(index){editing=index; const link=index === null ? {platform:'',url:''} : data.links[index]; $('#dialogLabel').textContent=index === null?'NEW LINK':'EDIT LINK';$('#dialogTitle').textContent=index === null?'Add a link':'Edit link';$('#platformInput').value=link.platform;$('#urlInput').value=link.url;$('#linkDialog').showModal();}
$('#addLink').onclick=()=>openLinkDialog(null);
$('#linkList').onclick=(event)=>{const i=event.target.dataset.edit ?? event.target.dataset.remove;if(i===undefined)return;if(event.target.dataset.remove!==undefined){data.links.splice(i,1);render();}else openLinkDialog(+i)};
$('#saveLink').onclick=(event)=>{event.preventDefault();const platform=$('#platformInput').value.trim(),url=$('#urlInput').value.trim();if(!platform||!url)return;if(editing===null)data.links.push({platform,url});else data.links[editing]={platform,url};$('#linkDialog').close();render();};
$('#editProfile').onclick=()=>{$('#nameInput').value=data.name;$('#bioInput').value=data.bio;$('#slugInput').value=data.slug;$('#profileDialog').showModal();};
$('#saveProfile').onclick=(event)=>{event.preventDefault();data.name=$('#nameInput').value.trim()||data.name;data.bio=$('#bioInput').value.trim()||data.bio;data.slug=$('#slugInput').value.trim().toLowerCase().replace(/[^a-z0-9-]/g,'-')||data.slug;$('#profileDialog').close();render();};
async function copyProfile(event){const link=`linkloop.me/${data.slug}`;const btn=event.currentTarget;try{await navigator.clipboard.writeText(link);const old=btn.textContent;btn.textContent='Copied!';setTimeout(()=>btn.textContent=old,1500);}catch{prompt('Copy your profile link:',link)}}
$('#copyLink').onclick=copyProfile;$('#shareTop').onclick=copyProfile;render();
