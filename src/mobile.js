/* Phone behaviour: no zoom, and the phone layout even when the browser asks for the desktop site. */
(function(){
  var html=document.documentElement;
  var touch=("ontouchstart" in window)||(navigator.maxTouchPoints>0)||(window.matchMedia&&matchMedia("(pointer:coarse)").matches);
  var shortSide=Math.min(screen.width,screen.height);
  var phone=touch&&shortSide<=900;
  window.BPP_PHONE=phone;
  // Zoom off: the viewport tag, double-tap (touch-action in CSS) and iOS pinch gestures.
  var vp=document.querySelector('meta[name=viewport]');
  if(vp)vp.setAttribute("content","width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover");
  ["gesturestart","gesturechange","gestureend"].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault()},{passive:false})});
  document.addEventListener("touchmove",function(e){if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
  if(!phone)return;
  // "Desktop site" gives a ~980px wide page on a phone. Scale it back to the screen width and
  // switch the width-based CSS rules as if the page were as wide as the screen.
  function screenW(){var a=(screen.orientation&&screen.orientation.angle)||window.orientation||0,land=Math.abs(a)===90;return land?Math.max(screen.width,screen.height):Math.min(screen.width,screen.height)}
  function rules(cb){for(var i=0;i<document.styleSheets.length;i++){var r;try{r=document.styleSheets[i].cssRules}catch(e){continue}if(!r)continue;for(var j=0;j<r.length;j++){if(r[j].media&&r[j].cssRules)cb(r[j])}}}
  function fit(){
    html.style.zoom="";var vw=html.clientWidth,sw=screenW(),forced=vw>sw*1.15;
    html.classList.toggle("desk-on-phone",forced);
    if(forced)html.style.zoom=String(vw/sw);
    rules(function(m){
      if(m._o==null)m._o=m.media.mediaText;
      var o=m._o;if(!/(max|min)-width/.test(o)||/print/.test(o))return;
      var t=o;
      if(forced){var ok=true,x;var re=/(max|min)-width\s*:\s*(\d+)px/g;while((x=re.exec(o))){var n=+x[2];if(x[1]==="max"&&sw>n)ok=false;if(x[1]==="min"&&sw<n)ok=false}t=ok?"all":"not all"}
      if(m.media.mediaText!==t)m.media.mediaText=t});
    // vh units are not scaled by zoom, so give them the real screen height.
    var vh=window.innerHeight/(forced?vw/sw:1)/100;
    eachStyle(function(r){if(!r._vh){r._vh={};["height","min-height","max-height"].forEach(function(k){var v=r.style.getPropertyValue(k);if(/vh/.test(v))r._vh[k]=v})}
      for(var k in r._vh){var o=r._vh[k];r.style.setProperty(k,forced?o.replace(/(\d+(?:\.\d+)?)vh/g,function(_,n){return (n*vh).toFixed(1)+"px"}):o)}});
  }
  function eachStyle(cb){function w(list){for(var j=0;j<list.length;j++){var r=list[j];if(r.style)cb(r);if(r.cssRules)w(r.cssRules)}}for(var i=0;i<document.styleSheets.length;i++){var l;try{l=document.styleSheets[i].cssRules}catch(e){continue}if(l)w(l)}}
  window.addEventListener("resize",fit);window.addEventListener("orientationchange",function(){setTimeout(fit,250)});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fit);else fit();
})();
