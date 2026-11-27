(function(){
var N="8801724084350",G="আসসালামু আলাইকুম। আমি সবুজ কম্পিউটার ট্রেনিং সেন্টারে ভর্তি হতে আগ্রহী। অনুগ্রহ করে কোর্স সম্পর্কে বিস্তারিত জানাবেন।";
function wa(t){return "https://wa.me/"+N+"?text="+encodeURIComponent(t)}
document.querySelectorAll(".wa-link").forEach(function(a){a.href=wa(G)});
document.querySelectorAll(".wa-course").forEach(function(a){a.href=wa("আসসালামু আলাইকুম। আমি সবুজ কম্পিউটার ট্রেনিং সেন্টারের \""+a.dataset.course+"\" কোর্সে ভর্তি হতে আগ্রহী। অনুগ্রহ করে বিস্তারিত জানাবেন।")});
document.getElementById("f").addEventListener("submit",function(e){e.preventDefault();var f=e.target,v=function(k){return f.elements[k].value.trim()};
var m="আসসালামু আলাইকুম। আমি সবুজ কম্পিউটার ট্রেনিং সেন্টারে ভর্তি হতে আগ্রহী।\n\nশিক্ষার্থীর নাম: "+v("n")+"\nমোবাইল নম্বর: "+v("m")+"\nপছন্দের কোর্স: "+v("c")+(v("t")?"\nবার্তা: "+v("t"):"")+"\n\nঅনুগ্রহ করে বিস্তারিত জানাবেন।";
window.open(wa(m),"_blank","noopener")});
var b=document.getElementById("bg"),n=document.getElementById("nv");
b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o);b.textContent=o?"✕":"☰"});
n.addEventListener("click",function(e){if(e.target.tagName==="A"){n.classList.remove("open");b.setAttribute("aria-expanded","false");b.textContent="☰"}});
var u=document.getElementById("up");u.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
addEventListener("scroll",function(){u.classList.toggle("show",scrollY>600)},{passive:true});

var hd=document.querySelector("header"),H=document.documentElement;H.classList.add("js");
function sc(){hd.classList.toggle("scrolled",scrollY>8)}sc();addEventListener("scroll",sc,{passive:true});
var hw=document.querySelector(".hero .wrap>div");if(hw)hw.classList.add("hero-in");
var sel=".about>*,.course,.why,.tc,.step,.cmp table,.mob .mc,.ci,form,details,.feat div,.center";
document.querySelectorAll(sel).forEach(function(el,i){el.classList.add("rv");el.style.setProperty("--d",(i%4)*.08+"s")});
if("IntersectionObserver" in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
 document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
 var ls=[].slice.call(document.querySelectorAll("nav a.l[href^='#']")),map={};
 ls.forEach(function(a){var s=document.querySelector(a.getAttribute("href"));if(s)map[s.id]=a});
 var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){ls.forEach(function(a){a.classList.remove("active")});if(map[e.target.id])map[e.target.id].classList.add("active")}})},{rootMargin:"-45% 0px -50% 0px"});
 Object.keys(map).forEach(function(k){so.observe(document.getElementById(k))});
}else{document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in")})}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&n.classList.contains("open")){n.classList.remove("open");b.setAttribute("aria-expanded","false");b.textContent="☰";b.focus()}});
})();
