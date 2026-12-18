// Fill these in before launch. With no email the form works as a private preview.
const business = { serviceArea: "", email: "" };
const $ = selector => document.querySelector(selector);
const scenes = [
  ["terrace","Fire terrace","A fire pit and garden steps in the evening sun","Wide, softly lit steps connect the lawn to a conversation area by the fire."],
  ["garden","Garden path","Stone garden path flanked by hydrangeas","Broad stepping stones and low groundcover soften the walk from the gate."],
  ["patio","Outdoor dining","A pergola over an outdoor dining table","A timber pergola shades the dining area while keeping the grill within easy reach."],
  ["lawn","Open lawn","A large lawn bordered by flowers","Deep perennial beds frame a stretch of open lawn for play."]
];
function showPhoto(img,n){
  img.src='assets/'+scenes[n][0]+'.webp';
  img.alt=scenes[n][2];
}
let slide=0;
document.querySelectorAll('.slider button').forEach((button,index)=>{
  button.onclick=()=>{
    slide=(slide+(index?1:-1)+scenes.length)%scenes.length;
    showPhoto($('.scene'),slide);
    $('#counter').textContent='0'+(slide+1);
    $('.track').style.setProperty('--progress',(slide+1)*25+'%');
  };
});
if ($(".tabs")) scenes.forEach((scene,n)=>{
  const button=document.createElement('button');
  button.textContent=scene[1];
  $('.tabs').append(button);
  button.onclick=()=>{
    document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b===button));
    showPhoto($('figure img'),n);
    $('figcaption').textContent='Design concept 0'+(n+1)+' — '+scene[3];
  };
});
$('.tabs button')?.click();
const serviceBtn=$('#serviceBtn'),choices=$('#choices');
function showServices(open){
  choices.hidden=!open;
  serviceBtn.setAttribute('aria-expanded',open);
}
serviceBtn.onclick=()=>showServices(choices.hidden);
document.addEventListener('click',e=>{
  if(!e.target.closest('.submenu')) showServices(false);
  if(!e.target.closest('header')) toggleMenu(false);
});
document.addEventListener('focusin',e=>{
  if(!e.target.closest('.submenu')) showServices(false);
  if(!e.target.closest('header')) toggleMenu(false);
});
function toggleMenu(open){
  if(!open) showServices(false);
  $('nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>{
  const open=!$('nav').classList.contains('open');
  toggleMenu(open);
  if(open) $('nav a').focus();
};
$('nav').onclick=e=>{if(e.target.closest('a'))toggleMenu(false)};
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape') return;
  if(!choices.hidden){showServices(false);serviceBtn.focus()}
  else if($('nav').classList.contains('open')){toggleMenu(false);$('#menu').focus()}
});
const modal=$('dialog'),form=$('form');
if(business.serviceArea && $('#area')) $('#area').textContent=business.serviceArea;
if(business.email){
  $('#notice').textContent='Your email app will open so you can review and send the request.';
  $('#submit').textContent='Open email app';
}
const regions=[
  ['North Texas','North',69,38,'Dallas, Fort Worth & nearby towns','Plan a shaded patio, a new lawn, or planting beds that work with heavy clay soils.'],
  ['Houston & Gulf Coast','Gulf Coast',80,61,'Houston, Galveston & Beaumont','Our Gulf Coast crews plan drainage, raised beds, and patios around the way rain moves through your yard.'],
  ['Central Texas','Central',63,54,'Austin, Waco & the Hill Country','Ask about limestone paths, native planting beds, and shade for outdoor dining.'],
  ['San Antonio & South Central','San Antonio',56,65,'San Antonio, New Braunfels & nearby towns','Pair a shaded courtyard with low-water planting and paths that stay comfortable in the heat.'],
  ['East Texas','East',85,44,'Tyler, Longview & Nacogdoches','We design woodland paths and layered shade gardens around established trees.'],
  ['Panhandle & South Plains','Panhandle',40,19,'Amarillo, Lubbock & the South Plains','Sheltered seating and wind-tolerant planting help make an open yard more inviting.'],
  ['West Texas','West',29,51,'El Paso, Midland, Odessa & San Angelo','Use gravel paths, sculptural plants, and small pockets of shade to create a water-wise yard.'],
  ['South Texas & Rio Grande Valley','South',63,81,'Corpus Christi, Laredo, McAllen & Brownsville','Plan heat-tolerant borders, covered patios, and regular garden care for a long growing season.']
];
const region=$('#region'),branch=$('[name=Region]'),topic=$('[name=Service]');
regions.forEach(([name,label,x,y],index)=>{
  branch.add(new Option(name,name));
  if(!region) return;
  region.add(new Option(name,name));
  const pin=document.createElement('button');
  pin.style.left=x+'%';pin.style.top=y+'%';
  pin.setAttribute('aria-label',name);
  pin.append(document.createElement('span'));
  pin.firstChild.textContent=label;
  pin.onclick=()=>{region.selectedIndex=index;region.onchange()};
  $('.map').append(pin);
});
if(region) region.onchange=()=>{
  const index=region.selectedIndex;
  $('#places').textContent=regions[index][4];
  $('#focus').textContent=regions[index][5];
  document.querySelectorAll('.map button').forEach((pin,i)=>pin.setAttribute('aria-pressed',i===index));
};
region?.onchange();
const winterTask=$('#winterTask');
function preview(active){
  const inquiry=['General question','Existing project','Maintenance scheduling','Accessibility feedback'].includes(topic.value);
  if(winterTask){
    winterTask.hidden=topic.value!=='Winter care';
    winterTask.querySelector('select').disabled=winterTask.hidden;
  }
  form.style.display=active?'none':'grid';
  $('#review').hidden=!active;
  $('#title').textContent=active?'Request preview':inquiry?'Contact us':'Your project';
  $('#purpose').textContent=branch.selectedIndex?branch.value:inquiry?'Claystone Landscaping':'Free estimate';
}
topic.onchange=branch.onchange=()=>preview(false);
document.querySelectorAll('.quote').forEach(button=>button.onclick=()=>{
  toggleMenu(false);
  if($('#info').open) $('#info').close();
  topic.value=button.dataset.topic||document.body.dataset.default;
  if(winterTask) winterTask.querySelector('select').value=button.dataset.task||'Help me decide';
  branch.selectedIndex=button.dataset.local?region.selectedIndex+1:0;
  preview(false);
  modal.showModal();
  modal.scrollTop=0;
});
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function showInfo(access){
  $('#infoTitle').textContent=access?'Accessibility':'Privacy';
  $('#infoText').textContent=access?'On the homepage, choose a service region from the list as an alternative to the map. Use Tab to move between controls and Escape to close dialogs. If something is hard to use, tell us which section and device you were using.':(business.email?'The form opens your email app with your contact details, ZIP code, region, and message. You choose whether to send the email.':'This preview keeps form entries in the open page. No details are submitted. Saving a request creates a text file on your device containing the information you entered.')+' This page uses no tracking cookies or third-party analytics.';
  $('#info .quote').hidden=!access;
  $('#info .quote').style.display=access?'inline-flex':'none';
  $('#info').showModal();
}
$('#privacyBtn').onclick=()=>showInfo(false);
$('#accessBtn').onclick=()=>showInfo(true);
$('#review button').onclick=()=>preview(false);
form.onsubmit=e=>{
  e.preventDefault();
  const body=Array.from(new FormData(form),([key,value])=>key+': '+value).join('\n');
  if(business.email){
    location.href='mailto:'+business.email+'?subject='+encodeURIComponent('Claystone - '+topic.value)+'&body='+encodeURIComponent(body);
    return;
  }
  $('pre').textContent=body;
  $('#review a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(body);
  preview(true);
  $('#review a').focus();
};
document.querySelectorAll('.filters button').forEach(filter=>{
  filter.onclick=()=>{
    document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===filter));
    document.querySelectorAll('[data-category]').forEach(card=>{
      card.hidden=filter.textContent!=='All'&&card.dataset.category!==filter.textContent;
    });
  };
});
document.querySelectorAll('.enlarge').forEach(trigger=>{
  trigger.onclick=()=>{
    const photo=trigger.querySelector('img');
    $('#viewer img').src=photo.src;
    $('#viewer img').alt=photo.alt;
    $('#caption').textContent=trigger.parentElement.querySelector('h3').textContent;
    $('#viewer').showModal();
  };
});
