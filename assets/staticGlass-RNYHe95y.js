import{r as e}from"./chunk-CMxvf4Kt.js";var t=e({loadWallpaper:()=>l,loadedWallpaper:()=>u,paintStaticGlass:()=>g,staticGlassSupported:()=>h,wallpaperUrl:()=>o,warmStaticGlass:()=>_}),n=`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`,r=`#version 300 es
precision highp float;
uniform sampler2D uImg;   // the page background, lightly Gaussian-blurred (the rim)
uniform vec4 uImgRect;    // area uImg covers, CSS px
uniform sampler2D uSoft;  // the page background, fully Gaussian-blurred (the body)
uniform vec4 uSoftRect;   // area uSoft covers, CSS px
uniform bool uHasImg;
uniform vec3 uSolid;
uniform vec4 uRect;       // surface x, y, w, h (CSS px, viewport, y down)
uniform vec4 uCover;      // wallpaper drawn rect x, y, w, h (CSS px)
uniform float uRadius;
uniform float uBezel;
uniform float uRefract;
uniform float uChroma;
uniform float uDpr;
uniform float uSaturate;
uniform vec4 uTint;
uniform float uSpecular;
uniform float uLift;
out vec4 outColor;

float sdRoundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Both layers are real Gaussian blurs made on the CPU and sampled bilinearly: no mipmaps,
// whose box-filtered levels showed up as blocky smears.
vec3 sharp(vec2 css) {
  if (!uHasImg) return uSolid;
  return texture(uImg, (css - uImgRect.xy) / uImgRect.zw).rgb;
}

vec3 soft(vec2 css) {
  if (!uHasImg) return uSolid;
  return texture(uSoft, (css - uSoftRect.xy) / uSoftRect.zw).rgb;
}

void main() {
  vec2 frag = gl_FragCoord.xy / uDpr;
  vec2 local = vec2(frag.x, uRect.w - frag.y);
  vec2 hs = uRect.zw * 0.5;
  vec2 c = local - hs;
  float r = min(uRadius, min(hs.x, hs.y));
  float d = sdRoundRect(c, hs, r);
  float alpha = clamp(0.5 - d, 0.0, 1.0);
  if (alpha <= 0.0) { outColor = vec4(0.0); return; }

  float e = 0.5;
  vec2 n = normalize(vec2(
    sdRoundRect(c + vec2(e, 0.0), hs, r) - sdRoundRect(c - vec2(e, 0.0), hs, r),
    sdRoundRect(c + vec2(0.0, e), hs, r) - sdRoundRect(c - vec2(0.0, e), hs, r)) + 1e-6);

  float bezel = min(uBezel, min(hs.x, hs.y));
  float t = clamp(-d / bezel, 0.0, 1.0);              // 0 at the edge, 1 past the bezel
  float curve = (1.0 - t) * (1.0 - t);                // lens: strongest at the edge
  vec2 disp = -n * curve * bezel * uRefract;

  float inner = smoothstep(0.0, 1.0, t);
  vec2 screen = uRect.xy + local;
  vec3 rimCol = vec3(
    sharp(screen + disp * (1.0 + uChroma)).r,
    sharp(screen + disp).g,
    sharp(screen + disp * (1.0 - uChroma)).b);
  vec3 col = mix(rimCol, soft(screen + disp), inner);

  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luma), col, uSaturate);
  col = mix(col, uTint.rgb, uTint.a);
  col = mix(col, uLift > 0.0 ? vec3(1.0) : vec3(0.0), abs(uLift) * (0.6 + 0.4 * inner));

  vec2 L = normalize(vec2(-0.55, -1.0));
  float rim = (1.0 - t) * (1.0 - t);
  col += rim * uSpecular * (0.55 * max(dot(n, L), 0.0) + 0.22 * max(dot(n, -L), 0.0));
  col += smoothstep(1.4, 0.0, abs(d + 0.9)) * uSpecular * 0.18;

  outColor = vec4(col * alpha, alpha);
}`,i=e=>e<=3?Math.min(window.devicePixelRatio||1,2):e<=8?.5:.25,a=[`uImg`,`uImgRect`,`uSoft`,`uSoftRect`,`uHasImg`,`uSolid`,`uRect`,`uCover`,`uRadius`,`uBezel`,`uRefract`,`uChroma`,`uDpr`,`uSaturate`,`uTint`,`uSpecular`,`uLift`];function o(){return getComputedStyle(document.documentElement).getPropertyValue(`--page-bg-url`).match(/url\(\s*["']?(.*?)["']?\s*\)/)?.[1]||null}var s=new Map,c=new Map;function l(e){return e?(s.has(e)||s.set(e,new Promise(t=>{let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>{c.set(e,n),t(n)},n.onerror=()=>{c.set(e,null),t(null)},n.src=e})),s.get(e)):Promise.resolve(null)}function u(e){return e?c.has(e)?c.get(e):void 0:null}function d(e){let t=e.match(/rgba?\(([^)]+)\)/);if(!t)return[.04,.04,.06];let[n,r,i]=t[1].split(/[\s,/]+/).map(Number);return[n/255,r/255,i/255]}function f(e,t,n,r,a=i(r)){let o=Math.ceil(Math.max(r,4)*2),s=t+2*o,c=n+2*o,l=Math.max(1,Math.round(s*a)),u=Math.max(1,Math.round(c*a)),d=Math.max(t/e.naturalWidth,n/e.naturalHeight),f=e.naturalWidth*d,p=e.naturalHeight*d,m=((t-f)/2+o)*a,h=((n-p)/2+o)*a,g=document.createElement(`canvas`);g.width=l,g.height=u;let _=g.getContext(`2d`);_.drawImage(e,m,h,f*a,p*a);let v=Math.max(0,Math.ceil(m)),y=Math.max(0,Math.ceil(h)),b=Math.min(l,Math.floor(m+f*a)),x=Math.min(u,Math.floor(h+p*a));v>0&&_.drawImage(g,v,0,1,u,0,0,v,u),b<l&&_.drawImage(g,b-1,0,1,u,b,0,l-b,u),y>0&&_.drawImage(g,0,y,l,1,0,0,l,y),x<u&&_.drawImage(g,0,x-1,l,1,0,x,l,u-x);let S=document.createElement(`canvas`);S.width=l,S.height=u;let C=S.getContext(`2d`);return C.filter=r>0?`blur(${r*a}px)`:`none`,C.drawImage(g,0,0),{canvas:S,rect:[-o,-o,s,c]}}var p;function m(){let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{premultipliedAlpha:!0,alpha:!0,antialias:!1,preserveDrawingBuffer:!0});if(!t)return null;let o=(e,n)=>{let r=t.createShader(e);if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(r));return r},s=t.createProgram();if(t.attachShader(s,o(t.VERTEX_SHADER,n)),t.attachShader(s,o(t.FRAGMENT_SHADER,r)),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS))throw Error(t.getProgramInfoLog(s));t.useProgram(s),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let c=t.getAttribLocation(s,`aPos`);t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0);let l=Object.fromEntries(a.map(e=>[e,t.getUniformLocation(s,e)])),u=t.createTexture(),p=t.createTexture(),m=()=>{t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)},h=new Map,g={key:``,rect:[0,0,1,1]},_={key:``,rect:[0,0,1,1]},v=(e,t,n,r)=>`${e.src.length}:${e.src.slice(-64)}|${t}x${n}@${r}`,y=(e,t,n,r,i,a)=>{let o=h.get(e);return o||(o=f(t,n,r,i,a),h.set(e,o),h.size>8&&h.delete(h.keys().next().value)),o};return{canvas:e,gl:t,warm(e,t,n){let r=window.innerWidth,a=window.innerHeight,o=Math.min(window.devicePixelRatio||1,2),s=n===`rim`?t.blur*t.edgeBlur:t.blur;y(`${v(e,r,a,o)}|${n}${s}`,e,r,a,s,i(s))},draw({image:n,rect:r,radius:a,dpr:o,opts:s}){let c=Math.max(1,Math.round(r.width*o)),f=Math.max(1,Math.round(r.height*o));(e.width!==c||e.height!==f)&&(e.width=c,e.height=f),t.viewport(0,0,c,f);let h=window.innerWidth,b=window.innerHeight,x=[0,0,h,b],S=s.blur*s.edgeBlur;if(n){let e=Math.max(h/n.naturalWidth,b/n.naturalHeight),r=n.naturalWidth*e,a=n.naturalHeight*e;x=[(h-r)/2,(b-a)/2,r,a];let c=v(n,h,b,o),l=(e,r,i,a,o,s)=>{if(t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,r),i===a.key)return;let c=y(i,n,h,b,o,s);t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,c.canvas),m(),a.key=i,a.rect=c.rect};l(t.TEXTURE0,u,`${c}|rim${S}`,g,S,i(S)),l(t.TEXTURE1,p,`${c}|body${s.blur}`,_,s.blur,i(s.blur))}return t.uniform1i(l.uImg,0),t.uniform4fv(l.uImgRect,g.rect),t.uniform1i(l.uSoft,1),t.uniform4fv(l.uSoftRect,_.rect),t.uniform1i(l.uHasImg,+!!n),t.uniform3fv(l.uSolid,d(getComputedStyle(document.body).backgroundColor)),t.uniform4f(l.uRect,r.left,r.top,r.width,r.height),t.uniform4fv(l.uCover,x),t.uniform1f(l.uRadius,a),t.uniform1f(l.uBezel,s.bezel),t.uniform1f(l.uRefract,s.refraction),t.uniform1f(l.uChroma,s.chroma),t.uniform1f(l.uDpr,o),t.uniform1f(l.uSaturate,s.saturate),t.uniform4f(l.uTint,s.tint[0]/255,s.tint[1]/255,s.tint[2]/255,s.tint[3]),t.uniform1f(l.uSpecular,s.specular),t.uniform1f(l.uLift,s.lift),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,3),e}}}function h(){if(p===void 0)try{p=m()}catch(e){console.warn(`Static glass unavailable:`,e),p=null}return!!p}function g(e,{image:t,rect:n,radius:r,opts:i}){if(!h())return!1;let a=Math.min(window.devicePixelRatio||1,2),o=p.draw({image:t,rect:n,radius:r,dpr:a,opts:i});(e.width!==o.width||e.height!==o.height)&&(e.width=o.width,e.height=o.height);let s=e.getContext(`2d`);return s.clearRect(0,0,e.width,e.height),s.drawImage(o,0,0),!0}function _(e){if(typeof window>`u`||!h())return;let t=e=>window.requestIdleCallback?window.requestIdleCallback(e,{timeout:5e3}):setTimeout(e,500);l(o()).then(n=>{if(!n)return;let r=e.flatMap(e=>[()=>p.warm(n,e,`body`),()=>p.warm(n,e,`rim`)]),i=()=>{let e=r.shift();if(e){try{e()}catch{}t(i)}};t(i)})}export{t as a,h as i,u as n,o,g as r,l as t};