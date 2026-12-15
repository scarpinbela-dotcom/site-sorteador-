const items=["Síndrome da mão alheia","Membro fantasma","Porfiria aguda intermitente","Síndrome de raio-roubo","Efeito Nocebo","Dormência tumoral","Angiogênese tumoral","Efeito Warburg","Síndromes paraneoplásicas","Síndrome de Munchausen","Folie à Deux","Colapso da Idade do Bronze","Grande inundação de Bacon","Neurociência","Insetos","Plantas comestíveis","Fé Bahá’í","Drusos","Sikhismo","Taoísmo","Xintoísmo","Umbanda","Tambor de Mina","Qi","Yin e Yang","Moxabustão","Constelações","Principais universos","Vida após a morte","Tarô","Presidentes do Brasil","Presidentes mais importantes","Espécies de flores","Malala","Mitos","Alfabeto grego","Efeito das drogas","Principais conflitos","Capital de cada país","Autismo","Sonhos","Cera","Gene","Células-tronco"];
let done=[],busy=false;
const $=id=>document.getElementById(id);

function render(){
 $("cnt").textContent=done.length;
 $("hist").innerHTML=done.slice().reverse().map(x=>"<li>"+x+"</li>").join("");
 $("all").innerHTML=items.map(x=>'<li class="'+(done.includes(x)?"done":"")+'">'+x+"</li>").join("");
}

$("btn").onclick=()=>{
 if(busy)return;
 let pool=$("norep").checked?items.filter(x=>!done.includes(x)):items;
 if(!pool.length){$("res").textContent="Acabaram! 🎉 Clique em Recomeçar.";return}
 const pick=pool[Math.floor(Math.random()*pool.length)];
 busy=true;$("btn").disabled=true;$("res").classList.add("spin");
 let n=0;
 const t=setInterval(()=>{
  $("res").textContent=items[Math.floor(Math.random()*items.length)];
  if(++n>=18){
   clearInterval(t);
   $("res").classList.remove("spin");
   $("res").textContent=pick;
   if(!done.includes(pick))done.push(pick);
   busy=false;$("btn").disabled=false;render();
  }
 },90);
};

$("reset").onclick=()=>{done=[];$("res").textContent="💗";render()};
render();
