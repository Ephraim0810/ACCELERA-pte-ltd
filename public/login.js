import {$,$$,brand,api,saveToken,token} from "/shared.js";
$$("[data-brand]").forEach(x=>x.innerHTML=brand);
// Local starter values are never valid for the hosted operations account.
if(!["localhost","127.0.0.1","[::1]"].includes(location.hostname)){
 const form=$("#loginForm");
 for(const input of form.querySelectorAll("input")) {
  if(input.value===input.defaultValue)input.value="";
  input.defaultValue="";
 }
 form.querySelector("h2").textContent="Explore Accelera";
 form.querySelector("p").textContent="Try a fictional payment and see how the system handles an exception. No account needed.";
 const start=form.querySelector("a[href='/payment']");
 start.className="button primary full";
 start.textContent="Try payment intake →";
 form.querySelector("p").after(start);
 form.querySelector(".caption").textContent="The operations workspace is for authorised staff.";
 form.querySelector("button").textContent="Staff sign in →";
 form.querySelector("button").className="button full";
 for(const label of form.querySelectorAll("label.field")){
  label.firstChild.textContent=label.firstChild.textContent.replace("Demo ","Staff ");
 }
}
function destination(){const next=new URLSearchParams(location.search).get("next");return next&&/^\/(transactions|admin|overview)(\?|$)/.test(next)?next:"/overview";}
if(token())api("/api/demo/session").then(x=>{if(x.authenticated)location.replace(destination());}).catch(()=>{});
$("#loginForm").addEventListener("submit",async e=>{e.preventDefault();const b=e.target.querySelector("button"),f=new FormData(e.target);b.disabled=true;b.textContent="Opening workspace…";$("#loginError").hidden=true;try{const r=await api("/api/demo/login",{method:"POST",body:JSON.stringify({username:f.get("username"),password:f.get("password")})});saveToken(r.token);location.href=destination();}catch(err){$("#loginError").textContent=err.message;$("#loginError").hidden=false;b.disabled=false;b.textContent="Open workspace →";}});
api("/api/demo/accounts").then(meta=>{
 if(!meta.localDemo)return;
 const label=document.createElement("label");label.className="field";label.innerHTML='<span>Local synthetic demo account</span><select id="demoAccount">'+meta.accounts.map(a=>'<option value="'+a.username+'">'+a.label+'</option>').join('')+'</select>';
 const form=$("#loginForm");form.querySelector(".field").before(label);
 const demoPasswords={admin:"casepilot",agent:"agent-demo",reviewer:"reviewer-demo","risk-reviewer":"risk-demo",owner:"owner-demo"};
 $("#demoAccount").onchange=e=>{form.elements.username.value=e.target.value;form.elements.password.value=demoPasswords[e.target.value]||"";};
}).catch(()=>{});
