const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const defaults={studio:{name:"ATELIER",email:"hello@example.com",whatsapp:"",intro:"A considered approach to interior architecture and enduring materials."},projects:[{id:"p1",title:"The Still House",category:"Residential",location:"Concept study",description:"A calm residential concept built around warm natural materials, considered light and quiet architectural forms.",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",tone:"linear-gradient(135deg,#a99a7d,#514638)"},{id:"p2",title:"House of Form",category:"Hospitality",location:"Concept study",description:"A welcoming hospitality concept balancing sculptural forms, tactile finishes and generous gathering spaces.",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",tone:"linear-gradient(135deg,#89775b,#302b22)"},{id:"p3",title:"Soft Geometry",category:"Residential",location:"Concept study",description:"A serene private interior exploring proportion, soft geometry and a restrained material palette.",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",tone:"linear-gradient(135deg,#c2b49a,#554a3a)"},{id:"p4",title:"The Workroom",category:"Commercial",location:"Concept study",description:"A thoughtful workplace concept shaped around focus, collaboration and natural textures.",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",tone:"linear-gradient(135deg,#817e6c,#35372f)"}],services:[["01","Interior architecture","Spatial planning, architectural language and the considered flow of every room."],["02","Interior design","Material palettes, lighting, furniture and objects selected with purpose."],["03","Design direction","A clear creative vision, from the first conversation through to the final expression."],["04","Project realisation","Thoughtful coordination with trusted specialists to bring the design into being."]],properties:[{id:"r1",title:"The Courtyard Residence",category:"Residence",location:"Location to be announced",status:"Concept",description:"A design-led residence concept. Replace with verified property information and approved photography.",image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",tone:"linear-gradient(135deg,#9a896d,#373329)"},{id:"r2",title:"A Private Retreat",category:"Villa",location:"Location to be announced",status:"Coming soon",description:"A private retreat listing concept. Add confirmed specifications, price and contact details when available.",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",tone:"linear-gradient(135deg,#7c806e,#373a30)"}]};
function clone(x){return JSON.parse(JSON.stringify(x))}let data=clone(defaults),filter="All";try{const saved=localStorage.getItem("atelierStudioData");if(saved)data=Object.assign(clone(defaults),JSON.parse(saved))}catch(e){}
function save(){try{localStorage.setItem("atelierStudioData",JSON.stringify(data));return true}catch(e){alert("Browser storage is full. Please use a smaller photo.");return false}}
function esc(v){return String(v||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function style(x){return x.image?'background-image:url("'+x.image+'")':'background-image:'+(x.tone||'linear-gradient(135deg,#84765f,#302b22)')}
function projects(){const list=data.projects.filter(x=>filter==="All"||x.category===filter);$("#project-grid").innerHTML=list.length?list.map((x,i)=>'<article class="project-card"><div class="card-image" style=\''+style(x)+'\'><span class="image-label">'+esc(x.category)+' · '+(i+1)+'</span></div><div class="card-meta"><div><small>'+esc(x.location)+'</small><h3>'+esc(x.title)+'</h3><p>'+esc(x.description)+'</p></div><button class="card-open" data-project="'+esc(x.id)+'">↗</button></div></article>').join(""):'<div class="empty-state">No projects in this category yet.</div>'}
function properties(){ $("#property-grid").innerHTML=data.properties.length?data.properties.map(x=>'<article class="property-card"><div class="property-image" style=\''+style(x)+'\'><span class="status">'+esc(x.status)+'</span></div><div class="property-meta"><small>'+esc(x.category)+' · '+esc(x.location)+'</small><h3>'+esc(x.title)+'</h3><p>'+esc([x.price,x.bedrooms?x.bedrooms+" beds":"",x.bathrooms?x.bathrooms+" baths":"",x.area].filter(Boolean).join(" · "))+'</p><p>'+esc(x.description)+'</p><a href="#contact" class="text-link">Enquire about this space ↗</a></div></article>').join(""):'<div class="empty-state">No properties listed yet. Add one in Studio Manager.</div>'}
function services(){ $("#service-grid").innerHTML=data.services.map(x=>'<article class="service-row"><span>'+esc(x[0])+'</span><div><h3>'+esc(x[1])+'</h3><p>'+esc(x[2])+'</p></div><b>↗</b></article>').join("")}
function admin(){[['projects',data.projects],['properties',data.properties]].forEach(pair=>{const type=pair[0],arr=pair[1],target=type==="projects"?"#project-admin-list":"#property-admin-list";$(target).innerHTML=arr.length?arr.map(x=>'<div class="admin-item"><div><b>'+esc(x.title)+'</b><small>'+esc(x.category)+' · '+esc(x.location)+'</small></div><div class="admin-actions"><button data-edit="'+type+'" data-id="'+esc(x.id)+'">Edit</button><button data-delete="'+type+'" data-id="'+esc(x.id)+'">Delete</button></div></div>').join(""):'<div class="empty-state">Nothing added yet. Use the form below to create your first entry.</div>'})}
function render(){projects();properties();services();admin();$("#year").textContent=new Date().getFullYear()}
function openManager(){$("#manager").classList.add("open");$("#manager-scrim").classList.add("open");admin()}
function closeManager(){$("#manager").classList.remove("open");$("#manager-scrim").classList.remove("open")}
function tab(n){$$(".tab").forEach(x=>x.classList.toggle("active",x.dataset.tab===n));$$(".manager-panel").forEach(x=>x.classList.toggle("active",x.id==="panel-"+n))}
function imageFile(file){return new Promise((resolve,reject)=>{if(!file){resolve("");return}if(!file.type.startsWith("image/")){reject(Error("Please choose an image."));return}const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement("canvas"),scale=Math.min(1,1400/Math.max(im.width,im.height));c.width=im.width*scale;c.height=im.height*scale;c.getContext("2d").drawImage(im,0,0,c.width,c.height);resolve(c.toDataURL("image/jpeg",.76))};im.onerror=reject;im.src=r.result};r.onerror=reject;r.readAsDataURL(file)})}
$("#project-filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;$$(".filter").forEach(x=>x.classList.toggle("active",x===b));projects()});
$("#project-grid").addEventListener("click",e=>{const b=e.target.closest("[data-project]");if(!b)return;const x=data.projects.find(p=>p.id===b.dataset.project);if(!x)return;$("#detail-content").innerHTML='<p class="eyebrow">'+esc(x.category)+' · '+esc(x.location)+'</p><h2>'+esc(x.title)+'</h2><div class="modal-photo" style=\''+style(x)+'\'></div><p>'+esc(x.description)+'</p><a class="button button-gold" href="#contact" data-close>Discuss a similar project ↗</a>';$("#detail-modal").classList.add("open")});
document.addEventListener("click",e=>{if(e.target.matches("[data-close]"))$("#detail-modal").classList.remove("open")});
$("#manager-open").addEventListener("click",openManager);$("#manager-close").addEventListener("click",closeManager);$("#manager-scrim").addEventListener("click",closeManager);$$(".tab").forEach(b=>b.addEventListener("click",()=>tab(b.dataset.tab)));
function bindEditor(type){const form=$("#"+type+"-form"),arr=type==="project"?data.projects:data.properties;form.addEventListener("submit",async e=>{e.preventDefault();const f=form.elements,old=arr.find(x=>x.id===f.id.value);try{const pic=await imageFile(f.image.files[0]);const item={id:old?old.id:type[0]+Date.now(),title:f.title.value.trim(),category:f.category.value,location:f.location.value.trim(),price:f.price?f.price.value.trim():"",bedrooms:f.bedrooms?f.bedrooms.value:"",bathrooms:f.bathrooms?f.bathrooms.value:"",area:f.area?f.area.value.trim():"",description:f.description.value.trim(),image:pic||(old&&old.image)||"",tone:(old&&old.tone)||"linear-gradient(135deg,#99866a,#393329)"};if(type==="property")item.status=f.status.value;if(old)arr[arr.indexOf(old)]=item;else arr.push(item);if(save()){form.reset();f.id.value="";render();alert("Saved in this browser preview only.")}}catch(err){alert(err.message||"Could not save image.")}})}
bindEditor("project");bindEditor("property");
document.addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit){const type=edit.dataset.edit,arr=type==="projects"?data.projects:data.properties,x=arr.find(a=>a.id===edit.dataset.id),form=type==="projects"?$("#project-form"):$("#property-form");["id","title","category","location","description","status","price","bedrooms","bathrooms","area"].forEach(k=>{if(form.elements[k])form.elements[k].value=x[k]||""});tab(type)}if(del){if(!confirm("Delete this entry?"))return;const arr=del.dataset.delete==="projects"?data.projects:data.properties;const i=arr.findIndex(x=>x.id===del.dataset.id);if(i>=0)arr.splice(i,1);save();render()}});
$("#studio-form").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;data.studio={name:f.elements.namedItem("name").value,email:f.elements.namedItem("email").value,whatsapp:f.elements.namedItem("whatsapp").value,intro:f.elements.namedItem("intro").value};save();alert("Saved in this browser preview only.")});
const sf=$("#studio-form").elements;sf.namedItem("name").value=data.studio.name;sf.namedItem("email").value=data.studio.email;sf.namedItem("whatsapp").value=data.studio.whatsapp||"";sf.namedItem("intro").value=data.studio.intro||"";
$("#export-data").addEventListener("click",()=>{const a=document.createElement("a"),u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.href=u;a.download="atelier-content-backup.json";a.click();URL.revokeObjectURL(u)});
$("#reset-data").addEventListener("click",()=>{if(!confirm("Reset all local preview edits?"))return;data=clone(defaults);save();render();alert("Demo content restored.")});
$("#enquiry-form").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget,s=encodeURIComponent("Website enquiry — "+f.interest.value),b=encodeURIComponent("Name: "+f.name.value+"\nEmail: "+f.email.value+"\nInterest: "+f.interest.value+"\n\n"+f.message.value);location.href="mailto:"+(data.studio.email||"hello@example.com")+"?subject="+s+"&body="+b});
const menu=$(".menu-toggle"),nav=$(".nav");menu.addEventListener("click",()=>{const o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(o));menu.textContent=o?"×":"☰"});$$(".nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));render();

// --- Supabase shared CMS bridge ---
(async function atelierSupabaseCMS(){
  const cfg=window.ATELIER_SUPABASE_CONFIG;
  const warning=document.querySelector(".manager-warning");
  if(!cfg || !window.supabase){ if(warning) warning.textContent="Supabase connection library/configuration could not load. Refresh the page and try again."; return; }
  const client=window.supabase.createClient(cfg.url,cfg.publishableKey);
  let signedIn=false, busy=false;
  const escCMS=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  if(warning) warning.innerHTML='<b>Shared Studio Manager</b><div id="cms-auth" style="margin-top:10px"><form id="cms-login" style="display:grid;gap:8px"><input name="email" type="email" required placeholder="Admin email" autocomplete="username"><input name="password" type="password" required placeholder="Password" autocomplete="current-password"><button class="button button-gold" type="submit">Admin sign in</button><small id="cms-auth-status">Sign in with the admin account created in Supabase Authentication.</small></form><button id="cms-logout" class="button button-outline" type="button" hidden>Sign out</button></div>';
  const status=msg=>{const el=document.querySelector("#cms-auth-status");if(el)el.textContent=msg;};
  const setAuth=async session=>{
    signedIn=!!session;
    const form=document.querySelector("#cms-login"),logout=document.querySelector("#cms-logout");
    if(form)form.hidden=signedIn;
    if(logout)logout.hidden=!signedIn;
    if(warning)warning.querySelector("b").textContent=signedIn?"Connected — shared CMS":"Shared Studio Manager";
    if(signedIn){status("Signed in. Changes save to the shared website database.");await loadAll();}
    else status("Sign in with your admin account created in Supabase Authentication.");
  };
  document.querySelector("#cms-login").addEventListener("submit",async e=>{
    e.preventDefault();const f=e.currentTarget;status("Signing in…");
    const {data,error}=await client.auth.signInWithPassword({email:f.email.value.trim(),password:f.password.value});
    if(error){status(error.message);return;}await setAuth(data.session);
  });
  document.querySelector("#cms-logout").addEventListener("click",async()=>{await client.auth.signOut();await setAuth(null);});
  client.auth.onAuthStateChange((_event,session)=>{setAuth(session);});
  async function loadAll(){
    const [p,r,s]=await Promise.all([
      client.from("projects").select("*").order("created_at"),
      client.from("properties").select("*").order("created_at"),
      client.from("studio_settings").select("*").eq("id","default").maybeSingle()
    ]);
    if(p.error||r.error||s.error){status("Database read error: "+(p.error||r.error||s.error).message);return;}
    data.projects=(p.data||[]).map(x=>({...x,tone:""}));
    data.properties=(r.data||[]).map(x=>({...x,tone:""}));
    if(s.data)data.studio={name:s.data.name,email:s.data.email,whatsapp:s.data.whatsapp||"",intro:s.data.intro||""};
    render();const sf=document.querySelector("#studio-form").elements;
    ["name","email","whatsapp","intro"].forEach(k=>{if(sf.namedItem(k))sf.namedItem(k).value=data.studio[k]||"";});
    status("Connected. Projects and properties are shared across visitors.");
  }
  async function upload(file){
    if(!file)return "";
    if(!file.type.startsWith("image/"))throw Error("Choose an image file.");
    if(file.size>12*1024*1024)throw Error("Image must be smaller than 12 MB.");
    const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"")||"jpg";
    const path=Date.now()+"-"+Math.random().toString(36).slice(2)+"."+ext;
    const {error}=await client.storage.from("site-media").upload(path,file,{upsert:false,contentType:file.type});
    if(error)throw error;
    return client.storage.from("site-media").getPublicUrl(path).data.publicUrl;
  }
  function intercept(form,handler){
    form.addEventListener("submit",async e=>{
      e.preventDefault();e.stopImmediatePropagation();
      if(!signedIn){alert("Please sign in to the Studio Manager first.");return;}
      if(busy)return;busy=true;
      try{await handler(form);await loadAll();form.reset();if(form.elements.id)form.elements.id.value="";alert("Saved to the shared website.");}
      catch(err){alert("Save failed: "+(err.message||err));}
      finally{busy=false;}
    },true);
  }
  intercept(document.querySelector("#project-form"),async form=>{
    const f=form.elements,old=f.id.value;const image=await upload(f.image.files[0]);
    const row={id:old||"p"+Date.now(),title:f.title.value.trim(),category:f.category.value,location:f.location.value.trim(),description:f.description.value.trim(),image:image||(data.projects.find(x=>x.id===old)||{}).image||null};
    const q=old?client.from("projects").update(row).eq("id",old):client.from("projects").insert(row);
    const {error}=await q;if(error)throw error;
  });
  intercept(document.querySelector("#property-form"),async form=>{
    const f=form.elements,old=f.id.value;const image=await upload(f.image.files[0]);
    const row={id:old||"r"+Date.now(),title:f.title.value.trim(),category:f.category.value,location:f.location.value.trim(),price:f.price.value.trim(),bedrooms:f.bedrooms.value,bathrooms:f.bathrooms.value,area:f.area.value.trim(),status:f.status.value,description:f.description.value.trim(),image:image||(data.properties.find(x=>x.id===old)||{}).image||null};
    const q=old?client.from("properties").update(row).eq("id",old):client.from("properties").insert(row);
    const {error}=await q;if(error)throw error;
  });
  document.querySelector("#studio-form").addEventListener("submit",async e=>{
    e.preventDefault();e.stopImmediatePropagation();if(!signedIn){alert("Please sign in first.");return;}
    const f=e.currentTarget.elements,row={id:"default",name:f.name.value.trim()||"ATELIER",email:f.email.value.trim()||"hello@example.com",whatsapp:f.whatsapp.value.trim(),intro:f.intro.value.trim()};
    const {error}=await client.from("studio_settings").upsert(row);if(error)alert(error.message);else{data.studio=row;alert("Studio details saved to the shared website.");}
  },true);
  document.addEventListener("click",async e=>{
    const b=e.target.closest("[data-delete]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();
    if(!signedIn){alert("Please sign in first.");return;}
    if(!confirm("Delete this item from the shared website?"))return;
    const table=b.dataset.delete==="projects"?"projects":"properties";
    const {error}=await client.from(table).delete().eq("id",b.dataset.id);
    if(error)alert(error.message);else await loadAll();
  },true);
  const {data:{session}}=await client.auth.getSession();await setAuth(session);if(!session)await loadAll();
})();
