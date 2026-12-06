(function(){
var G=GIC,NOOP=new Proxy(()=>{},{get:function(){return NOOP},set:function(){return true},apply:function(){return NOOP}}),$=function(s){return document.querySelector(s)||NOOP},reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-gic-text]").forEach(function(e){e.textContent=G[e.dataset.gicText]});
document.querySelectorAll("[data-call]").forEach(function(e){e.href="tel:"+G.phoneTel});
document.querySelectorAll("[data-wa]").forEach(function(e){e.href="https://wa.me/"+G.whatsapp+"?text="+encodeURIComponent("Hello, I would like to ask about shipping.");e.target="_blank";e.rel="noopener"});
var nt=$("#nav-toggle"),nm=$("#nav-menu");
nt.addEventListener("click",function(){nt.setAttribute("aria-expanded",nm.classList.toggle("hidden")===false)});
nm.addEventListener("click",function(e){if(e.target.tagName==="A"){nm.classList.add("hidden");nt.setAttribute("aria-expanded","false")}});
// ticker
var items=["DHL","FedEx","UPS","Aramex","Bluedart","DPD","USA","UK","UAE","Canada","Australia"],h=items.map(function(i){return"<span>"+i+"</span>"}).join("<span>✦</span>");
$("#ticker").innerHTML=h+"<span>✦</span>"+h+"<span>✦</span>";
// route map
var NS="http://www.w3.org/2000/svg",O=[340,210],D={USA:[45,150],Canada:[130,55],UK:[240,45],UAE:[200,175],Australia:[540,290]},
cap={USA:"Hyderabad to the USA",Canada:"Hyderabad to Canada",UK:"Hyderabad to the UK",UAE:"Hyderabad to the UAE",Australia:"Hyderabad to Australia"},arcs={},nodes={};
function path(p){return"M"+O[0]+" "+O[1]+" Q "+(O[0]+p[0])/2+" "+(Math.min(O[1],p[1])-60)+" "+p[0]+" "+p[1]}
function pick(k){
  Object.keys(D).forEach(function(n){arcs[n].classList.toggle("on",n===k);nodes[n].classList.toggle("on",n===k);nodes[n].setAttribute("aria-pressed",n===k)});
  $("#route-cap").textContent=cap[k]+". One of our key destinations. Ask us which carrier suits your parcel.";
  var m=$("#mot");if(reduce){$("#plane").setAttribute("r",0)}else{m.setAttribute("path",path(D[k]));m.beginElement&&m.beginElement()}
}
Object.keys(D).forEach(function(k){
  var a=document.createElementNS(NS,"path");a.setAttribute("d",path(D[k]));a.setAttribute("class","arc");$("#arcs").appendChild(a);arcs[k]=a;
  var g=document.createElementNS(NS,"g");g.setAttribute("class","node");g.setAttribute("tabindex","0");g.setAttribute("role","button");g.setAttribute("aria-label",k);
  g.innerHTML='<circle cx="'+D[k][0]+'" cy="'+D[k][1]+'" r="11"/><text x="'+D[k][0]+'" y="'+(D[k][1]-18)+'" text-anchor="middle">'+k+"</text>";
  g.addEventListener("click",function(){pick(k)});g.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(k)}});
  $("#nodes").appendChild(g);nodes[k]=g;
});
pick("USA");
// services
var S=[["Homemade food and pickles","Homemade food / pickles","Dry, well-sealed foods travel best. Pickles need leak-proof, double packing. Rules differ by destination, so check with us first."],
["Medicines","Medicines","Personal-use medicines only. Keep the prescription handy. Some countries restrict certain medicines, and we will check before you send."],
["Student documents","Student documents","Transcripts, admission papers and certificates. Keep a copy and note the tracking number as soon as we give it."],
["Excess baggage","Excess baggage","Extra bags sent by weight. A written list of contents makes customs questions quick to answer."],
["Commercial cargo","Commercial cargo","For sellers and small businesses. Have your invoice and product details ready when you ask for a quote."],
["Domestic shipping","Domestic shipping","Sending within India? We handle domestic parcels too, and we can collect them from your location."]];
function tab(i){
  document.querySelectorAll("#tabs button").forEach(function(b,j){b.setAttribute("aria-selected",i===j)});
  $("#tp-title").textContent=S[i][0];$("#tp-text").textContent=S[i][2];$("#tp-cta").dataset.v=S[i][1];
}
S.forEach(function(s,i){var b=document.createElement("button");b.type="button";b.className="tab";b.setAttribute("role","tab");b.textContent=s[0];b.addEventListener("click",function(){tab(i)});$("#tabs").appendChild(b)});
tab(0);
$("#tp-cta").addEventListener("click",function(){var v=this.dataset.v,s=document.getElementById("q-parcel");
  if(s){s.value=v;if(document.querySelector("[data-page]")&&location.hash!=="#contact"){location.hash="#contact"}else{document.getElementById("quote").scrollIntoView({behavior:reduce?"auto":"smooth"})}}
  else{location.href="contact.html?parcel="+encodeURIComponent(v)+"#quote"}});
var pq=new URLSearchParams(location.search).get("parcel"),qp=document.getElementById("q-parcel");if(pq&&qp)qp.value=pq;
// reference decoder
var SG=[["GIC","Global International Couriers, the company that issued it."],["P","Request type. Q is a quote, P is a pickup booking."],["261208","The date it was made, as year, month, day. This one is 8 December 2026."],["1937","A random four-digit number so no two requests match."]];
SG.forEach(function(s,i){
  if(i)$("#segs").insertAdjacentHTML("beforeend",'<span class="font-mono font-bold">-</span>');
  var b=document.createElement("button");b.type="button";b.className="seg";b.textContent=s[0];b.setAttribute("aria-pressed",i===0);
  b.addEventListener("click",function(){document.querySelectorAll(".seg").forEach(function(x){x.setAttribute("aria-pressed",x===b)});$("#seg-note").textContent=s[1]});
  $("#segs").appendChild(b)});
$("#seg-note").textContent=SG[0][1];
// reviews
var R=[
["Affordable pricing compared to other parcel services","Pavan Murthy",5],
["The delivery agents are very humble and the delivery was done fast","Dharavathrajesh Dharavth",5],
["Shipments are handled with proper care. The service feels dependable and efficient.","Sagar Pradhan",5],
["Very nice service with well behaved manner and exact time delivery and fully safe delivery without any crack.. really thankful . Highly recommend","soumya das",5],
["EXCELLENT service and shipping times at a reasonable price. Have used them a few times and quite happy with the service.","puppala akhil",5],
["so easy to send a parcel this way, parcel collected at specified time and delivered as promised.","Rohith Bobby",5],
["Prompt collection and very good tracking service.","Jamalpur Ayushraj",5],
["Amazing service in less expenses.It saves time and money.It is my option to recommend to others without any hesitation.","mupparapu spoorthysharone",5],
["Best courier service you can possibly get in the locality","Pavan Maddi",5],
["First class couriers services give you a best quality service around the world","Mohammed Afroz",5]],ri=0;
function rv(){var s=R[ri][2],st="";for(var k=0;k<5;k++)st+=k<s?"★":"☆";$("#bill-stars").textContent=st;$("#bill-stars").setAttribute("aria-label",s+" out of 5 stars");$("#bill-text").textContent="“"+R[ri][0]+"”";$("#bill-by").textContent="— "+R[ri][1]+", Google review";$("#tear-n").textContent=(ri+1)+" / "+R.length}
rv();
$("#tear").addEventListener("click",function(){var b=$("#bill");ri=(ri+1)%R.length;
  if(reduce){rv();return}b.classList.add("tear");setTimeout(function(){rv();b.classList.remove("tear")},420)});
// hours status + copy address
function openNow(){var p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date()),h=0,m=0;
  p.forEach(function(x){if(x.type==="hour")h=+x.value%24;if(x.type==="minute")m=+x.value});var n=h*60+m;
  $("#open-status").textContent=(n>=570&&n<1260)?"Open now · closes 9 pm":"Closed now · opens 9:30 am"}
try{openNow()}catch(e){}
$("#copy-addr").addEventListener("click",function(){var b=this;
  if(navigator.clipboard){navigator.clipboard.writeText(G.address).then(function(){b.textContent="Copied"},function(){b.textContent="Copy failed"})}else{b.textContent="Copy not supported"}});
// distance
$("#measure").addEventListener("click",function(){
  var out=$("#dist");if(!navigator.geolocation){out.textContent="Your browser cannot share location.";return}
  out.textContent="Checking...";
  navigator.geolocation.getCurrentPosition(function(p){
    var r=Math.PI/180,la=17.4065,lo=78.4610,a=Math.sin((p.coords.latitude-la)*r/2),b=Math.sin((p.coords.longitude-lo)*r/2);
    var x=a*a+Math.cos(la*r)*Math.cos(p.coords.latitude*r)*b*b,km=2*6371*Math.asin(Math.sqrt(x));
    out.textContent="About "+(km<10?km.toFixed(1):Math.round(km))+" km from our counter, in a straight line."
  },function(){out.textContent="We could not get your location. Allow location access and try again."},{timeout:8000});
});
// tracking
var tf=$("#track-form");tf.addEventListener("submit",function(e){e.preventDefault();
  var c=tf.carrier.value,n=tf.number.value.trim().replace(/\s+/g,""),er=$("#track-error");er.textContent="";
  if(!c){er.textContent="Choose the carrier that is shipping your parcel.";return}
  if(!/^[A-Za-z0-9-]{6,40}$/.test(n)){er.textContent="Enter a tracking number of 6 to 40 letters or digits, with no spaces.";return}
  window.open(G.tracking[c].replace("{n}",encodeURIComponent(n)),"_blank","noopener")});
// forms
function ref(k){var d=new Date(),p=function(n){return String(n).padStart(2,"0")};return"GIC-"+k+"-"+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+"-"+(1000+Math.floor(Math.random()*9000))}
var t=new Date(),iso=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");
document.querySelectorAll('input[type="date"]').forEach(function(i){i.min=iso});
var CF={quote:{k:"Q",t:"Quote request",f:[["name","Name"],["phone","Phone"],["country","Destination"],["parcel","Parcel type"],["weight","Approx. weight (kg)"],["message","Message"]]},
pickup:{k:"P",t:"Pickup booking",f:[["name","Name"],["phone","Phone"],["area","Pickup area"],["date","Preferred date"],["slot","Time slot"],["item","Item type"]]}};
function val(f,ty){var ok=true;f.querySelectorAll("[data-err]").forEach(function(n){n.textContent=""});
  function bad(n,m){f.querySelector('[data-err="'+n+'"]').textContent=m;ok=false}
  var v=function(n){return(f.elements[n].value||"").trim()};
  if(v("name").length<2)bad("name","Enter your name.");
  if(!/^\+?[0-9][0-9\s-]{8,15}$/.test(v("phone")))bad("phone","Enter a valid phone number, e.g. 98765 43210.");
  if(ty==="quote"){if(!v("country"))bad("country","Choose a destination.");if(!v("parcel"))bad("parcel","Choose a parcel type.");var w=parseFloat(v("weight"));if(!(w>0&&w<=1000))bad("weight","Enter the approximate weight in kg.")}
  else{if(v("area").length<2)bad("area","Enter your pickup area.");if(!v("date"))bad("date","Choose a date.");else if(v("date")<iso)bad("date","Choose today or a later date.");if(!v("slot"))bad("slot","Choose a time slot.");if(!v("item"))bad("item","Choose an item type.")}
  return ok}
document.querySelectorAll("form[data-form]").forEach(function(f){var ty=f.dataset.form,c=CF[ty];f.setAttribute("novalidate","");
  f.addEventListener("submit",function(e){e.preventDefault();
    if(!val(f,ty)){var x=f.querySelector("[data-err]:not(:empty)");if(x)x.parentElement.querySelector("input,select,textarea").focus();return}
    var id=ref(c.k),L=["*"+c.t+"* ("+id+")"];c.f.forEach(function(q){var v=(f.elements[q[0]].value||"").trim();if(v)L.push(q[1]+": "+v)});
    var b=document.getElementById(f.dataset.done);b.querySelector("[data-ref]").textContent=id;var a=b.querySelector("a");
    a.href="https://wa.me/"+G.whatsapp+"?text="+encodeURIComponent(L.join("\n"));a.target="_blank";a.rel="noopener";
    f.classList.add("hidden");b.classList.remove("hidden");b.focus()})});
// reveal
var rs=document.querySelectorAll(".reveal");
if(!("IntersectionObserver"in window)||reduce){rs.forEach(function(e){e.classList.add("in")})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});rs.forEach(function(e){io.observe(e)})}
})();
