// Cambiá este número por el de ustedes: 549 + código de área sin 0 + número sin 15
var WHATSAPP = "5493415975409";

var PRICE = 35000;
var cart = [];
var lastMsg = "";

// Nombre que se muestra: el de remeras.js, o "Modelo N" si no tiene
function label(n){var d=DESIGNS.filter(function(x){return x.n===n;})[0];return (d && d.nombre) || "Modelo "+n;}

function money(n){return "$"+n.toLocaleString("es-AR");}

function add(){
  var m = document.getElementById("model").value, c = document.getElementById("color").value, z = document.getElementById("size").value;
  var f = cart.filter(function(x){return x.m===m && x.c===c && x.z===z;})[0];
  if(f){f.qty++;} else {cart.push({m:m,c:c,z:z,qty:1});}
  renderCart(); openCart();
}
function change(i,d){cart[i].qty += d; if(cart[i].qty<=0){cart.splice(i,1);} renderCart();}

function renderCart(){
  var box = document.getElementById("items"), total=0, count=0, lines=[];
  if(!cart.length){box.innerHTML='<p class="empty">Todavía no agregaste nada.</p>';}
  else{
    box.innerHTML = cart.map(function(x,i){
      total += PRICE*x.qty; count += x.qty;
      lines.push("\uD83D\uDDA4 "+x.qty+"x "+label(x.m)+", remera "+x.c+", talle "+x.z+" ("+money(PRICE*x.qty)+")");
      return '<div class="it"><div>'+label(x.m)+'<br><small>Remera '+x.c+', talle '+x.z+'</small></div>'+
        '<div class="q"><button data-d="-1" data-i="'+i+'" aria-label="Quitar uno">-</button>'+x.qty+
        '<button data-d="1" data-i="'+i+'" aria-label="Agregar uno">+</button></div></div>';
    }).join("");
  }
  document.getElementById("count").textContent = count;
  document.getElementById("total").textContent = money(total);
  lastMsg = "Hola! \u26A1\uFE0F Quiero hacer este pedido en Soft & Trash:\n"+lines.join("\n")+"\nTotal: "+money(total);
  var s = document.getElementById("send");
  s.href = cart.length ? "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(lastMsg) : "#";
  s.style.opacity = cart.length ? 1 : .5;
  document.getElementById("ig").style.opacity = cart.length ? 1 : .5;
}

function openCart(){document.getElementById("drawer").classList.add("open");document.getElementById("veil").classList.add("open");}
function closeCart(){document.getElementById("drawer").classList.remove("open");document.getElementById("veil").classList.remove("open");}

document.addEventListener("click", function(e){
  var t = e.target;
  if(t.dataset.add){add(Number(t.dataset.add));}
  if(t.dataset.d){change(Number(t.dataset.i), Number(t.dataset.d));}
});
document.getElementById("open-cart").onclick = openCart;
document.getElementById("close-cart").onclick = closeCart;
document.getElementById("veil").onclick = closeCart;
document.getElementById("send").onclick = function(e){if(!cart.length){e.preventDefault();}};
document.getElementById("wa-foot").href = "https://wa.me/"+WHATSAPP;

document.getElementById("ig").addEventListener("click", function(e){
  if(!cart.length){e.preventDefault(); return;}
  try{navigator.clipboard.writeText(lastMsg);}catch(err){}
  this.textContent = "Pedido copiado: pegalo en el DM";
});


function pic(d){return d.img ? '<img src="'+d.img+'" alt="'+label(d.n)+'">' : '<span class="ph">Foto pendiente</span>';}

function renderTiles(){
  document.getElementById("tiles").innerHTML = DESIGNS.map(function(d){
    return '<div class="tilewrap"><button class="tile" data-pick="'+d.n+'" aria-pressed="false">'+pic(d)+'<span class="tn">'+label(d.n)+'</span></button><button class="zoombtn" data-zoom="'+d.n+'" aria-label="Ver de cerca '+label(d.n)+'" title="Ver de cerca"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="3.5"/></svg></button></div>';
  }).join("");
  document.getElementById("model").innerHTML = DESIGNS.map(function(d){return '<option value="'+d.n+'">'+label(d.n)+'</option>';}).join("");
}

function pick(n, jump){
  var d = DESIGNS.filter(function(x){return x.n===n;})[0];
  document.getElementById("model").value = n;
  document.querySelectorAll(".tile").forEach(function(t){t.setAttribute("aria-pressed", String(t.dataset.pick===n));});
  document.getElementById("pv").innerHTML = pic(d);
  document.getElementById("pvname").textContent = label(n);
  if(jump){document.getElementById("pedido").scrollIntoView();}
}

function updCustom(){
  var msg = "Hola! \uD83D\uDCA5 Quiero una remera con mi propio diseño.\nColor: "+document.getElementById("c-color").value+"\nTalle: "+document.getElementById("c-size").value;
  var note = document.getElementById("c-note").value.trim();
  if(note){msg += "\nAclaraciones: "+note;}
  msg += "\nTe mando la estampa por acá \u26A1\uFE0F";
  document.getElementById("c-send").href = "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(msg);
}

document.addEventListener("click", function(e){
  var t = e.target.closest(".tile");
  if(t){pick(t.dataset.pick, true);}
});
document.getElementById("model").addEventListener("change", function(){pick(this.value, false);});
["c-color","c-size","c-note"].forEach(function(id){document.getElementById(id).addEventListener("input", updCustom);});

var zoomEl = document.getElementById("zoom"), zbox = document.getElementById("zbox");
function openZoom(n){
  var d = DESIGNS.filter(function(x){return x.n===n;})[0];
  if(!d){return;}
  document.getElementById("zimg").src = d.zoom || d.img;
  document.getElementById("zname").textContent = label(n);
  zbox.classList.remove("big"); zbox.scrollTop = 0; zbox.scrollLeft = 0;
  zoomEl.hidden = false;
  document.getElementById("zclose").focus();
}
function closeZoom(){zoomEl.hidden = true;}
document.addEventListener("click", function(e){
  var z = e.target.closest("[data-zoom]");
  if(z){openZoom(z.dataset.zoom); return;}
  if(e.target.closest("#pvzoom") || e.target.closest("#pv img")){openZoom(document.getElementById("model").value);}
});
document.getElementById("zimg").addEventListener("click", function(){zbox.classList.toggle("big");});
document.getElementById("zclose").addEventListener("click", closeZoom);
document.addEventListener("keydown", function(e){if(e.key==="Escape" && !zoomEl.hidden){closeZoom();}});

renderTiles(); pick("1", false); updCustom();
renderCart();
(function(){var d=document.getElementById("propio-d");if(!d)return;function op(){if(location.hash==="#propio")d.open=true;}window.addEventListener("hashchange",op);op();var l=document.querySelector('a[href="#propio"]');if(l)l.addEventListener("click",function(){d.open=true;});})();
