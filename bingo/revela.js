// Revelação 3D das bolas. A dezena escolhe o mundo (8) e a unidade escolhe a chegada (10):
// 8 x 10 = 80 aparições, uma para cada bola. Depende de three.min.js (r128).
// Contornos dos algarismos: fonte Rubik Black (SIL Open Font License).
window.Revela=(()=>{
const T=window.THREE;if(!T)return null;
const GLYPH={"0":[0.718,"M 0.358 -0.01 Q 0.283 -0.01 0.226 0.009 Q 0.169 0.029 0.13 0.064 Q 0.091 0.098 0.07 0.144 Q 0.048 0.191 0.044 0.246 Q 0.042 0.273 0.042 0.312 Q 0.041 0.351 0.042 0.391 Q 0.042 0.43 0.044 0.458 Q 0.048 0.513 0.07 0.559 Q 0.093 0.605 0.133 0.638 Q 0.173 0.672 0.23 0.691 Q 0.286 0.71 0.358 0.71 Q 0.43 0.71 0.486 0.691 Q 0.543 0.672 0.583 0.638 Q 0.623 0.605 0.645 0.559 Q 0.668 0.513 0.672 0.458 Q 0.674 0.43 0.674 0.391 Q 0.675 0.351 0.674 0.312 Q 0.674 0.273 0.672 0.246 Q 0.668 0.191 0.646 0.144 Q 0.625 0.098 0.586 0.064 Q 0.547 0.029 0.49 0.009 Q 0.433 -0.01 0.358 -0.01 M 0.358 0.186 Q 0.387 0.186 0.399 0.204 Q 0.411 0.223 0.412 0.251 Q 0.414 0.28 0.414 0.316 Q 0.415 0.352 0.414 0.389 Q 0.414 0.425 0.412 0.452 Q 0.411 0.478 0.4 0.497 Q 0.388 0.516 0.358 0.517 Q 0.328 0.516 0.317 0.497 Q 0.306 0.478 0.304 0.452 Q 0.303 0.425 0.302 0.389 Q 0.302 0.352 0.302 0.316 Q 0.303 0.28 0.304 0.251 Q 0.306 0.223 0.318 0.204 Q 0.33 0.186 0.358 0.186"],"1":[0.557,"M 0.278 0 Q 0.267 0 0.259 0.008 Q 0.251 0.016 0.251 0.027 L 0.251 0.431 L 0.139 0.345 Q 0.129 0.338 0.119 0.341 Q 0.109 0.343 0.101 0.353 L 0.013 0.467 Q 0.008 0.477 0.01 0.488 Q 0.012 0.5 0.022 0.506 L 0.263 0.693 Q 0.268 0.697 0.273 0.699 Q 0.278 0.7 0.285 0.7 L 0.474 0.7 Q 0.485 0.7 0.493 0.692 Q 0.501 0.684 0.501 0.673 L 0.501 0.027 Q 0.501 0.016 0.493 0.008 Q 0.485 0 0.474 0"],"2":[0.704,"M 0.062 0 Q 0.051 0 0.043 0.008 Q 0.035 0.016 0.035 0.027 L 0.035 0.131 Q 0.035 0.137 0.038 0.154 Q 0.041 0.172 0.06 0.185 L 0.071 0.193 Q 0.176 0.269 0.246 0.321 Q 0.317 0.373 0.352 0.41 Q 0.388 0.448 0.388 0.477 Q 0.388 0.491 0.383 0.504 Q 0.378 0.517 0.352 0.517 Q 0.332 0.517 0.321 0.507 Q 0.31 0.498 0.305 0.486 Q 0.3 0.474 0.297 0.466 Q 0.292 0.452 0.281 0.448 Q 0.271 0.443 0.257 0.443 L 0.069 0.443 Q 0.06 0.443 0.053 0.45 Q 0.047 0.456 0.047 0.465 Q 0.048 0.522 0.071 0.568 Q 0.095 0.613 0.136 0.646 Q 0.177 0.679 0.232 0.697 Q 0.287 0.714 0.351 0.714 Q 0.442 0.714 0.509 0.688 Q 0.576 0.661 0.613 0.611 Q 0.65 0.561 0.65 0.49 Q 0.65 0.435 0.623 0.388 Q 0.596 0.341 0.547 0.298 Q 0.499 0.256 0.434 0.211 L 0.427 0.206 L 0.638 0.206 Q 0.649 0.206 0.657 0.198 Q 0.665 0.19 0.665 0.179 L 0.665 0.027 Q 0.665 0.016 0.657 0.008 Q 0.649 0 0.638 0"],"3":[0.709,"M 0.348 -0.01 Q 0.258 -0.01 0.196 0.011 Q 0.134 0.032 0.097 0.065 Q 0.059 0.097 0.042 0.133 Q 0.024 0.168 0.023 0.198 Q 0.023 0.207 0.029 0.213 Q 0.036 0.22 0.045 0.22 L 0.246 0.22 Q 0.26 0.22 0.267 0.215 Q 0.273 0.211 0.28 0.204 Q 0.286 0.199 0.294 0.194 Q 0.302 0.189 0.315 0.186 Q 0.328 0.184 0.349 0.184 Q 0.384 0.184 0.4 0.2 Q 0.415 0.215 0.415 0.237 Q 0.415 0.26 0.399 0.271 Q 0.382 0.281 0.349 0.281 L 0.224 0.281 Q 0.213 0.281 0.205 0.289 Q 0.197 0.297 0.197 0.308 L 0.197 0.389 Q 0.197 0.404 0.203 0.414 Q 0.21 0.425 0.217 0.429 L 0.356 0.505 L 0.093 0.505 Q 0.082 0.505 0.074 0.513 Q 0.066 0.521 0.066 0.532 L 0.066 0.673 Q 0.066 0.684 0.074 0.692 Q 0.082 0.7 0.093 0.7 L 0.605 0.7 Q 0.616 0.7 0.624 0.692 Q 0.632 0.684 0.632 0.673 L 0.632 0.546 Q 0.632 0.532 0.626 0.521 Q 0.62 0.511 0.612 0.506 L 0.495 0.428 L 0.495 0.425 Q 0.545 0.413 0.586 0.389 Q 0.627 0.365 0.651 0.324 Q 0.675 0.282 0.675 0.219 Q 0.675 0.15 0.632 0.099 Q 0.59 0.047 0.516 0.018 Q 0.443 -0.01 0.348 -0.01"],"4":[0.735,"M 0.379 0 Q 0.368 0 0.36 0.008 Q 0.352 0.016 0.352 0.027 L 0.352 0.112 L 0.053 0.112 Q 0.042 0.112 0.034 0.12 Q 0.026 0.128 0.026 0.139 L 0.026 0.282 Q 0.026 0.295 0.03 0.302 Q 0.034 0.309 0.037 0.313 L 0.32 0.683 Q 0.334 0.7 0.357 0.7 L 0.565 0.7 Q 0.576 0.7 0.584 0.692 Q 0.592 0.684 0.592 0.673 L 0.592 0.315 L 0.679 0.315 Q 0.692 0.315 0.7 0.307 Q 0.707 0.299 0.707 0.288 L 0.707 0.139 Q 0.707 0.128 0.699 0.12 Q 0.691 0.112 0.68 0.112 L 0.592 0.112 L 0.592 0.027 Q 0.592 0.016 0.584 0.008 Q 0.576 0 0.565 0 M 0.254 0.304 L 0.359 0.304 L 0.359 0.448"],"5":[0.69,"M 0.344 -0.012 Q 0.238 -0.012 0.167 0.019 Q 0.096 0.05 0.06 0.101 Q 0.025 0.152 0.023 0.212 Q 0.023 0.221 0.029 0.228 Q 0.036 0.234 0.045 0.234 L 0.247 0.234 Q 0.263 0.234 0.272 0.228 Q 0.28 0.222 0.283 0.218 Q 0.292 0.207 0.3 0.199 Q 0.308 0.191 0.319 0.187 Q 0.329 0.183 0.345 0.183 Q 0.361 0.183 0.375 0.19 Q 0.389 0.197 0.398 0.211 Q 0.406 0.225 0.406 0.245 Q 0.406 0.261 0.399 0.275 Q 0.392 0.288 0.379 0.297 Q 0.365 0.306 0.345 0.306 Q 0.329 0.306 0.32 0.302 Q 0.31 0.299 0.303 0.294 Q 0.297 0.289 0.292 0.285 Q 0.287 0.282 0.281 0.282 L 0.082 0.282 Q 0.073 0.282 0.067 0.288 Q 0.06 0.295 0.06 0.304 L 0.1 0.666 Q 0.102 0.683 0.114 0.692 Q 0.125 0.7 0.139 0.7 L 0.586 0.7 Q 0.597 0.7 0.605 0.692 Q 0.613 0.684 0.613 0.673 L 0.613 0.532 Q 0.613 0.521 0.605 0.513 Q 0.597 0.505 0.586 0.505 L 0.294 0.505 L 0.286 0.434 Q 0.314 0.453 0.343 0.461 Q 0.371 0.468 0.42 0.468 Q 0.466 0.468 0.509 0.451 Q 0.553 0.434 0.588 0.403 Q 0.623 0.372 0.643 0.33 Q 0.664 0.288 0.664 0.238 Q 0.664 0.172 0.628 0.115 Q 0.592 0.058 0.521 0.023 Q 0.45 -0.012 0.344 -0.012"],"6":[0.692,"M 0.35 -0.01 Q 0.256 -0.01 0.181 0.021 Q 0.107 0.051 0.064 0.109 Q 0.02 0.167 0.02 0.249 Q 0.02 0.281 0.031 0.314 Q 0.042 0.347 0.059 0.377 Q 0.075 0.407 0.091 0.43 Q 0.107 0.454 0.117 0.467 L 0.28 0.68 Q 0.284 0.685 0.293 0.693 Q 0.303 0.7 0.319 0.7 L 0.52 0.7 Q 0.529 0.7 0.535 0.694 Q 0.542 0.687 0.542 0.678 Q 0.542 0.674 0.541 0.67 Q 0.54 0.667 0.538 0.665 L 0.412 0.498 L 0.419 0.498 Q 0.455 0.495 0.498 0.478 Q 0.542 0.461 0.582 0.431 Q 0.621 0.401 0.646 0.357 Q 0.671 0.313 0.671 0.254 Q 0.671 0.179 0.63 0.119 Q 0.589 0.059 0.516 0.025 Q 0.444 -0.01 0.35 -0.01 M 0.347 0.185 Q 0.366 0.185 0.382 0.193 Q 0.397 0.2 0.406 0.214 Q 0.416 0.229 0.416 0.25 Q 0.416 0.271 0.407 0.285 Q 0.398 0.3 0.383 0.307 Q 0.367 0.315 0.347 0.315 Q 0.328 0.315 0.312 0.307 Q 0.296 0.3 0.287 0.285 Q 0.278 0.271 0.278 0.25 Q 0.278 0.229 0.287 0.214 Q 0.297 0.2 0.312 0.193 Q 0.328 0.185 0.347 0.185"],"7":[0.625,"M 0.134 0 Q 0.125 0 0.118 0.006 Q 0.112 0.013 0.112 0.022 Q 0.112 0.027 0.114 0.031 L 0.33 0.495 L 0.055 0.495 Q 0.044 0.495 0.036 0.503 Q 0.028 0.511 0.028 0.522 L 0.028 0.673 Q 0.028 0.684 0.036 0.692 Q 0.044 0.7 0.055 0.7 L 0.572 0.7 Q 0.584 0.7 0.592 0.692 Q 0.599 0.684 0.599 0.673 L 0.599 0.541 Q 0.599 0.524 0.595 0.512 Q 0.591 0.5 0.586 0.49 L 0.368 0.023 Q 0.365 0.018 0.355 0.009 Q 0.346 0 0.327 0"],"8":[0.712,"M 0.355 -0.01 Q 0.267 -0.01 0.206 0.009 Q 0.145 0.029 0.107 0.061 Q 0.07 0.094 0.053 0.135 Q 0.036 0.175 0.036 0.218 Q 0.036 0.268 0.061 0.308 Q 0.086 0.348 0.123 0.37 Q 0.092 0.393 0.076 0.426 Q 0.061 0.459 0.061 0.5 Q 0.061 0.553 0.089 0.601 Q 0.117 0.649 0.181 0.679 Q 0.246 0.71 0.355 0.71 Q 0.464 0.71 0.527 0.68 Q 0.591 0.65 0.619 0.603 Q 0.646 0.555 0.646 0.502 Q 0.646 0.461 0.632 0.427 Q 0.618 0.394 0.587 0.37 Q 0.628 0.35 0.652 0.308 Q 0.676 0.266 0.676 0.216 Q 0.676 0.16 0.644 0.108 Q 0.613 0.056 0.542 0.023 Q 0.472 -0.01 0.355 -0.01 M 0.355 0.158 Q 0.375 0.158 0.391 0.165 Q 0.407 0.172 0.416 0.185 Q 0.425 0.199 0.425 0.217 Q 0.425 0.236 0.416 0.249 Q 0.407 0.262 0.391 0.269 Q 0.375 0.276 0.355 0.276 Q 0.335 0.276 0.319 0.269 Q 0.303 0.262 0.294 0.249 Q 0.285 0.236 0.285 0.217 Q 0.285 0.199 0.294 0.185 Q 0.303 0.172 0.319 0.165 Q 0.335 0.158 0.355 0.158 M 0.355 0.433 Q 0.375 0.433 0.39 0.441 Q 0.404 0.448 0.411 0.46 Q 0.419 0.472 0.419 0.487 Q 0.419 0.502 0.411 0.514 Q 0.404 0.527 0.39 0.534 Q 0.375 0.541 0.355 0.541 Q 0.335 0.541 0.321 0.534 Q 0.307 0.527 0.299 0.514 Q 0.292 0.502 0.292 0.487 Q 0.292 0.472 0.299 0.46 Q 0.307 0.448 0.321 0.441 Q 0.335 0.433 0.355 0.433"],"9":[0.683,"M 0.158 0 Q 0.149 0 0.142 0.006 Q 0.136 0.013 0.136 0.022 Q 0.136 0.027 0.138 0.03 L 0.14 0.035 L 0.271 0.21 Q 0.266 0.21 0.263 0.211 Q 0.227 0.215 0.185 0.231 Q 0.143 0.247 0.105 0.276 Q 0.068 0.304 0.044 0.347 Q 0.021 0.391 0.021 0.449 Q 0.021 0.5 0.041 0.547 Q 0.061 0.594 0.101 0.63 Q 0.141 0.667 0.2 0.689 Q 0.259 0.71 0.337 0.71 Q 0.415 0.71 0.475 0.692 Q 0.536 0.674 0.578 0.64 Q 0.619 0.607 0.64 0.561 Q 0.662 0.515 0.662 0.459 Q 0.662 0.41 0.642 0.366 Q 0.622 0.323 0.592 0.282 Q 0.562 0.241 0.53 0.196 L 0.398 0.02 Q 0.394 0.015 0.385 0.007 Q 0.376 0 0.359 0 M 0.34 0.385 Q 0.36 0.385 0.374 0.393 Q 0.388 0.4 0.396 0.414 Q 0.404 0.429 0.404 0.45 Q 0.404 0.471 0.396 0.485 Q 0.388 0.5 0.373 0.507 Q 0.359 0.515 0.34 0.515 Q 0.321 0.515 0.306 0.507 Q 0.292 0.5 0.284 0.485 Q 0.276 0.471 0.276 0.45 Q 0.276 0.429 0.284 0.414 Q 0.292 0.4 0.306 0.393 Q 0.321 0.385 0.34 0.385"]};
const R=1.25,IN=2.3,HIT=3.15,FLY=4.7,END=5.4,FLOOR=-1.95,TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
const out=t=>1-(1-t)**3,inn=t=>t**3,io=t=>t<.5?4*t**3:1-(2-2*t)**3/2,back=t=>1+2.7*(t-1)**3+1.7*(t-1)**2;
const bounce=t=>t<1/2.75?7.5625*t*t:t<2/2.75?7.5625*(t-=1.5/2.75)*t+.75:t<2.5/2.75?7.5625*(t-=2.25/2.75)*t+.9375:7.5625*(t-=2.625/2.75)*t+.984375;
const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/2**32};

/* ---------- texturas ---------- */
const dots=(c,r,n,a,b,cols)=>{for(let i=0;i<n;i++){c.fillStyle=cols[i%cols.length];const x=r()*1024,y=r()*512,s=a+r()*(b-a);for(const d of[-1024,0,1024]){c.beginPath();c.arc(x+d,y,s,0,TAU);c.fill()}}};
const waves=(c,r,n,w,cols)=>{for(let i=0;i<n;i++){c.strokeStyle=cols[i%cols.length];c.lineWidth=w*(.5+r());c.beginPath();const y=(i+.5)*512/n,a=8+r()*22,k=1+(r()*4|0),p=r()*TAU;for(let x=0;x<=1024;x+=16)c.lineTo(x,y+a*Math.sin(x/1024*TAU*k+p));c.stroke()}};
const cracks=(c,r,n,w,col)=>{c.strokeStyle=col;c.lineCap='round';for(let i=0;i<n;i++){let x=r()*1024,y=r()*512,a=r()*TAU;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x,y);for(let j=0;j<7;j++){a+=(r()-.5)*1.7;x+=Math.cos(a)*38;y+=Math.sin(a)*38;c.lineTo(x,y)}c.stroke()}};
const stripes=(c,r,cols)=>{const n=cols.length*(2+(r()*3|0)),w=1024/n,k=(r()<.5?-1:1)*(1+(r()*2|0))*w*cols.length;for(let i=-n*2;i<n*3;i++){c.fillStyle=cols[((i%cols.length)+cols.length)%cols.length];c.beginPath();c.moveTo(i*w,0);c.lineTo((i+1)*w+1,0);c.lineTo((i+1)*w+1+k,512);c.lineTo(i*w+k,512);c.fill()}};

/* ---------- mundos: um para cada linha do painel ---------- */
const WORLDS=[
{ // 1 a 10: ouro
 bg:'radial-gradient(circle at 50% 42%,#e8a21c,#a3410f 48%,#4a0d0d)',mat:{metalness:.9,roughness:.22},ink:'#5a0d12',rim:'#fff0b0',light:'#ffe2a0',
 tex(c,r){c.fillStyle='#ffc52e';c.fillRect(0,0,1024,512);waves(c,r,7,16,['#fff0a8','#d98a10'])},
 geo:()=>new T.CylinderGeometry(.13,.13,.03,20),cols:['#ffd84a','#ffb300','#fff1a8'],shiny:1,move:'fall'},
{ // 11 a 20: fogo
 bg:'radial-gradient(circle at 50% 85%,#ff7a18,#a81c08 42%,#260404)',mat:{metalness:.1,roughness:.6},ink:'#2a0704',rim:'#ff6a1a',light:'#ff9a4a',glow:1,
 tex(c,r){c.fillStyle='#2b0f0b';c.fillRect(0,0,1024,512);cracks(c,r,46,17,'#c42a05');cracks(c,r,40,8,'#ffb52e')},
 geo:()=>new T.TetrahedronGeometry(.09),cols:['#ff7a18','#ffd23f','#ff3b0a'],lit:1,move:'rise'},
{ // 21 a 30: oceano
 bg:'radial-gradient(circle at 50% 0%,#7be3ea,#0b7fa6 45%,#04263f)',mat:{metalness:.05,roughness:.08,clearcoat:1},ink:'#06344f',rim:'#ff8f6b',light:'#c8fbff',
 tex(c,r){c.fillStyle='#0aa2c4';c.fillRect(0,0,1024,512);waves(c,r,11,20,['#0b6f9e','#4fd8e0','#c9fbf5'])},
 geo:()=>new T.SphereGeometry(.12,14,10),cols:['#d9ffff','#9feef5','#ffffff'],glass:1,move:'rise'},
{ // 31 a 40: gelo
 bg:'radial-gradient(circle at 50% 40%,#d5edff,#6da4d8 50%,#234a83)',mat:{metalness:.15,roughness:.12,clearcoat:1},ink:'#173a78',rim:'#ffffff',light:'#ffffff',
 tex(c,r){c.fillStyle='#a9d8f8';c.fillRect(0,0,1024,512);cracks(c,r,40,9,'#ffffff');cracks(c,r,22,4,'#5b9bd6')},
 geo:()=>new T.OctahedronGeometry(.08),cols:['#ffffff','#e2f3ff','#b9defa'],lit:1,move:'fall'},
{ // 41 a 50: espaço
 bg:'radial-gradient(circle at 65% 30%,#5a3a9c,#1d1450 45%,#05040f)',mat:{metalness:.1,roughness:.5},ink:'#24135e',rim:'#ffce7a',light:'#ffe9c9',ring:1,
 tex(c,r){const p=[['#e08a5a','#f2c08a','#b85c48'],['#6a8df0','#a9c4ff','#4058b8'],['#c86ad0','#f0b0e8','#8a3fa8'],['#58c0a8','#b8ecd0','#2f8088']][r()*4|0];c.fillStyle=p[0];c.fillRect(0,0,1024,512);waves(c,r,13,26,p);dots(c,r,5,14,44,[p[2]])},
 geo:()=>new T.OctahedronGeometry(.045),cols:['#ffffff','#bcd0ff','#ffe2a8'],lit:1,move:'orbit'},
{ // 51 a 60: floresta
 bg:'radial-gradient(circle at 50% 20%,#e4ee7c,#4e9a35 45%,#0d3b22)',mat:{metalness:0,roughness:.45,clearcoat:.5},ink:'#113d1f',rim:'#ffdf4f',light:'#fff8c8',
 tex(c,r){c.fillStyle='#2f8f3c';c.fillRect(0,0,1024,512);for(let i=0;i<90;i++){c.save();c.translate(r()*1024,r()*512);c.rotate(r()*TAU);c.fillStyle=['#7ccb3f','#1c6b34','#b9e05a'][i%3];c.beginPath();c.ellipse(0,0,46,15,0,0,TAU);c.fill();c.restore()}},
 geo:()=>{const g=new T.SphereGeometry(.17,10,6);g.scale(1,.12,.45);return g},cols:['#8ed645','#3fa03a','#f2c230'],move:'swirl'},
{ // 61 a 70: fliperama
 bg:'radial-gradient(circle at 50% 60%,#ff3fa4,#5d1aa8 45%,#100630)',mat:{metalness:.4,roughness:.25},ink:'#3a0a6e',rim:'#25f4ee',light:'#ff9ae0',glow:.6,
 tex(c,r){c.fillStyle='#2a0d63';c.fillRect(0,0,1024,512);const p=['#ff3fa4','#25f4ee','#ffe53b'];for(let i=0;i<150;i++){c.fillStyle=p[i%3];c.fillRect((r()*32|0)*32,(r()*16|0)*32,28,28)}},
 geo:()=>new T.BoxGeometry(.13,.13,.13),cols:['#25f4ee','#ff3fa4','#ffe53b'],lit:1,move:'orbit'},
{ // 71 a 80: doces
 bg:'radial-gradient(circle at 50% 30%,#fff0c9,#ff9dbb 48%,#c93f78)',mat:{metalness:0,roughness:.18,clearcoat:1},ink:'#a3134f',rim:'#fff6e6',light:'#fff4e6',
 tex(c,r){const p=[['#ff3d6e','#fff5ee'],['#38c6c0','#fff5ee','#ff6b9a'],['#ff8a2b','#fff5ee'],['#8b5cf0','#ffe7f3','#ff6b9a']][r()*4|0];stripes(c,r,p)},
 geo:()=>new T.TorusGeometry(.1,.05,10,18),cols:['#ff5c8f','#5ad6cf','#ffd34d','#a07bff'],move:'fall'}];

/* ---------- cena ---------- */
const canvas=document.createElement('canvas');let gl;
try{gl=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})}catch{return null}
gl.outputEncoding=T.sRGBEncoding;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.12;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.setClearColor(0,0);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,120),still=new T.PerspectiveCamera(36,1,.1,50);
{ // reflexos de estúdio
 const e=new T.Scene();e.add(new T.Mesh(new T.SphereGeometry(20,16,12),new T.MeshBasicMaterial({color:'#77706c',side:T.BackSide})));
 const p=(x,y,z,w,h,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 p(-6,9,6,8,5,7);p(9,3,5,3,9,4);p(-9,-1,2,2,8,2.5);p(0,-9,3,12,5,.7);
 const g=new T.PMREMGenerator(gl);scene.environment=g.fromScene(e,.03).texture;g.dispose()}
const key=new T.DirectionalLight('#fff',1.7);key.position.set(-4,7,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-6,right:6,top:7,bottom:-6,near:.5,far:26});key.shadow.bias=-.0008;key.shadow.normalBias=.03;
const fill=new T.HemisphereLight('#fff','#443',.45);scene.add(key,fill);
const floor=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.35}));floor.rotation.x=-Math.PI/2;floor.position.y=FLOOR;floor.receiveShadow=true;scene.add(floor);

const mesh=(g,m,p)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;if(p)p.add(o);return o};
const lin=c=>new T.Color(c).convertSRGBToLinear(); // o r128 não converte cores sozinho
const std=(color,{emissive='#000',...o}={})=>new T.MeshStandardMaterial({color:lin(color),emissive:lin(emissive),roughness:.35,metalness:.1,...o});
function many(geo,mat,n,cols,parent){const o=new T.InstancedMesh(geo,mat,n);o.frustumCulled=false;const c=cols.map(lin);for(let i=0;i<n;i++)o.setColorAt(i,c[i%c.length]);parent.add(o);return o}
const D=new T.Object3D,put=(o,i,x,y,z,s,a=0,b=0,c=0)=>{D.position.set(x,y,z);D.rotation.set(a,b,c);D.scale.setScalar(Math.max(s,1e-4));D.updateMatrix();o.setMatrixAt(i,D.matrix)},done=o=>{o.instanceMatrix.needsUpdate=true};
const kill=g=>{scene.remove(g);g.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}if(o.isInstancedMesh)o.dispose()})};

const geoms={};
function digit(d){
 if(geoms[d])return geoms[d];
 const [w,s]=GLYPH[d],p=new T.ShapePath,k=s.split(' ');let i=0;const v=()=>+k[i++];
 while(i<k.length){const o=k[i++];if(o==='M')p.moveTo(v(),v());else if(o==='L')p.lineTo(v(),v());else if(o==='Q')p.quadraticCurveTo(v(),v(),v(),v());else p.bezierCurveTo(v(),v(),v(),v(),v(),v())}
 const g=new T.ExtrudeGeometry(p.toShapes(),{depth:.2,bevelEnabled:true,bevelThickness:.05,bevelSize:.016,bevelSegments:4,curveSegments:6});g.translate(-w/2,-.35,0);
 return geoms[d]={g,w}}

function makeBall(n,W,r){
 const b=new T.Group,c=document.createElement('canvas');c.width=1024;c.height=512;W.tex(c.getContext('2d'),r);
 const map=new T.CanvasTexture(c);map.encoding=T.sRGBEncoding;map.anisotropy=4;
 const m=new T.MeshPhysicalMaterial({map,...W.mat});if(W.glow){m.emissive.set('#fff');m.emissiveMap=map;m.emissiveIntensity=W.glow*.55}
 mesh(new T.SphereGeometry(R,72,48),m,b).rotation.y=r()*TAU;
 const cap=mesh(new T.SphereGeometry(R*1.012,48,16,0,TAU,0,.76),std('#fffaf0',{roughness:.3}),b);cap.rotation.x=Math.PI/2;
 const rim=mesh(new T.TorusGeometry(Math.sin(.76)*R*1.012,.05,14,72),std(W.rim,{metalness:.6,roughness:.2}),b);rim.position.z=Math.cos(.76)*R*1.012;
 if(W.ring){const o=mesh(new T.RingGeometry(R*1.28,R*1.62,96),std(W.rim,{side:T.DoubleSide,roughness:.5,transparent:true,opacity:.85}),b);o.rotation.set(2.14,.16,0)}
 const ds=[...String(n)].map(digit),tot=ds.reduce((s,d)=>s+d.w,0),k=ds.length>1?.94:1.3;let x=-tot/2;
 b.digits=ds.map(d=>{const o=mesh(d.g.clone(),std(W.ink,{metalness:.25,roughness:.25}),b);o.scale.set(k,k,1);o.home=[(x+d.w/2)*k,0,1.06];o.position.set(...o.home);o.k=k;x+=d.w;return o});
 return b}

/* ---------- chegadas: uma para cada coluna do painel ----------
   Cada função monta os objetos em g e devolve f(t, s): t vai de 0 a 1 na entrada, s são os segundos. */
const ENTRIES=[
 // 1: despenca e quica
 (g,b)=>(t)=>{const a=seg(t,0,.82),y=mix(8,FLOOR+R,bounce(a)),up=io(seg(t,.82,1)),q=Math.max(0,1-Math.abs(y-FLOOR-R)*4)*(1-a)*.45;b.position.set(mix(-2.2,0,out(a)),mix(y,0,up),0);b.scale.set(1+q,1-q,1+q);b.rotation.set((1-t)*9,0,(1-out(t))*6)},
 // 2: globo de bingo gira e solta a bola
 (g,b,W,r)=>{const cage=new T.Group;g.add(cage);const m=std(W.rim,{metalness:.9,roughness:.2});for(let i=0;i<7;i++)mesh(new T.TorusGeometry(1.75,.03,8,64),m,cage).rotation.y=i*Math.PI/7;for(const y of[-1,0,1]){const o=mesh(new T.TorusGeometry(Math.sqrt(1.75**2-y*y),.035,8,64),m,cage);o.rotation.x=Math.PI/2;o.position.y=y}
  const balls=many(new T.SphereGeometry(.3,20,14),std('#fff',{roughness:.2}),22,[...W.cols,W.ink],g),q=[...Array(22)].map(()=>[r()*TAU,r()*TAU,.4+r()*.95,2+r()*3]);
  return(t,s)=>{const go=io(seg(t,.62,1)),z=-1.5-go*9,sc=1-inn(seg(t,.75,1));cage.position.set(0,0,z);cage.scale.setScalar(Math.max(sc,1e-3));cage.rotation.set(0,0,0);cage.rotateZ(.35);cage.rotateX(s*5);
   q.forEach(([a,c,d,v],i)=>{const u=a+s*v;put(balls,i,Math.cos(u)*d*sc,Math.sin(u*1.3+c)*d*sc,z+Math.sin(u)*Math.cos(c)*d*sc,sc,u,c)});done(balls);
   const o=seg(t,.55,1);b.position.set(0,Math.sin(o*Math.PI)*1.1,mix(-1.5,0,out(o)));b.scale.setScalar(mix(.24,1,back(o)));b.visible=t>.5;b.rotation.set(-(1-o)*10,0,0)}},
 // 3: caixa de presente se abre
 (g,b,W)=>{const box=new T.Group,lid=new T.Group;g.add(box);box.add(lid);const m=std(W.cols[0],{roughness:.3}),rb=std(W.ink,{roughness:.3}),w=2.3,th=.1,h=1.9;
  for(const[x,z,a]of[[0,w/2,0],[0,-w/2,0],[w/2,0,1],[-w/2,0,1]]){const p=mesh(new T.BoxGeometry(w,h,th),m,box);p.position.set(x,0,z);p.rotation.y=a*Math.PI/2;const f=mesh(new T.BoxGeometry(.36,h+.01,th+.05),rb,box);f.position.copy(p.position);f.rotation.copy(p.rotation)}
  mesh(new T.BoxGeometry(w+.25,.34,w+.25),m,lid);mesh(new T.BoxGeometry(w+.3,.36,.37),rb,lid);mesh(new T.BoxGeometry(.37,.36,w+.3),rb,lid);
  for(const s of[-1,1]){const o=mesh(new T.TorusGeometry(.32,.1,12,28),rb,lid);o.position.set(s*.33,.42,0);o.rotation.z=s*.5;o.scale.y=.7}
  return(t,s)=>{const i=back(seg(t,0,.22)),sh=seg(t,.22,.5)*(1-seg(t,.5,.54)),o=seg(t,.5,1),dn=inn(seg(t,.72,1));box.position.set(0,mix(-7,FLOOR+.95,i)-dn*6,-.3);box.rotation.set(.32,.55+Math.sin(s*46)*.06*sh,Math.sin(s*38)*.06*sh);
   lid.position.set(o*2.5,1.06+Math.sin(o*2.4)*4,-o*3);lid.rotation.set(-o*5,0,-o*4);b.visible=t>.48;const u=back(seg(t,.52,.95));b.position.set(0,mix(-1,0,u),mix(-.3,0,o));b.scale.setScalar(mix(.6,1,out(o)));b.rotation.y=(1-out(o))*12}},
 // 4: casca de cristal racha e explode
 (g,b,W,r)=>{const src=new T.IcosahedronGeometry(1.5,1),p=src.attributes.position,parts=[],m=std(W.cols[1],{flatShading:true,side:T.DoubleSide,metalness:.35,roughness:.18});for(let i=0;i<p.count;i+=3){const v=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(p,i+j)),c=v[0].clone().add(v[1]).add(v[2]).divideScalar(3);const q=new T.BufferGeometry().setFromPoints([...v.map(a=>a.sub(c)),c.clone().multiplyScalar(-.16)]);q.setIndex([0,1,2,0,3,1,1,3,2,2,3,0]);q.computeVertexNormals();const o=mesh(q,m,g);o.c=c;o.v=2.5+r()*5;o.w=[r()*9-4,r()*9-4];parts.push(o)}src.dispose();
  return(t,s)=>{const a=out(seg(t,0,.25)),k=seg(t,.25,.6),e=seg(t,.6,1),j=k*(e?0:1)*.09;parts.forEach(o=>{const d=1+k*.07+e*o.v;o.position.set(o.c.x*d+Math.sin(s*50)*j,o.c.y*d-e*e*3,o.c.z*d+mix(-14,0,a));o.rotation.set(e*o.w[0],e*o.w[1],0);o.scale.setScalar(Math.max(1-inn(e),1e-3))});b.visible=t>.3;b.position.set(Math.sin(s*50)*j,0,mix(-14,0,a));b.scale.setScalar(mix(.93,1,back(e)));b.rotation.y=(1-out(e))*-5}},
 // 5: cometa em espiral
 (g,b,W)=>{const tr=many(new T.SphereGeometry(.3,14,10),new T.MeshBasicMaterial({color:'#fff'}),46,W.cols,g),at=t=>{const k=1-out(cl(t)),a=k*13;return[Math.cos(a)*k*4,Math.sin(a)*k*3.4,-k*34]};
  return t=>{b.position.set(...at(t));b.rotation.set((1-t)*6,(1-t)*14,0);for(let i=0;i<46;i++){const u=t-(i+2)*.011;put(tr,i,...at(u),u>0?(1-i/46)*(1-seg(t,.85,1)):0)}done(tr)}},
 // 6: atravessa um muro de blocos
 (g,b,W,r)=>{const nx=11,ny=9,wall=many(new T.BoxGeometry(.74,.5,.5),std('#fff',{roughness:.4}),nx*ny,[...W.cols,W.rim],g),q=[...Array(nx*ny)].map((_,i)=>{const y=i/nx|0,x=i%nx;return[(x-5+(y%2)*.5)*.77,(y-4)*.53,r(),r()*8-4,r()*8-4]});
  return t=>{const a=out(seg(t,0,.28)),e=seg(t,.52,1);q.forEach(([x,y,k,u,v],i)=>{const d=Math.hypot(x,y),f=Math.max(0,e-d*.05),p=(3.4+k*4)/(1+d*.35);put(wall,i,x+x/(d+.4)*f*p*1.9,mix(y+9+k*4,y,a)+y/(d+.4)*f*p-f*f*7,.4+f*p*1.5,1-seg(e,.72,1),f*u,f*v)});done(wall);b.visible=t>.4;b.position.set(0,0,mix(-20,0,t<.52?seg(t,.36,.52)*.93:mix(.93,1,out(e))));b.rotation.x=(1-out(seg(t,.36,1)))*-12}},
 // 7: tiro de canhão
 (g,b,W,r,hw)=>{const c=new T.Group,br=new T.Group;g.add(c);c.add(br);const m=std(W.ink,{metalness:.7,roughness:.3}),y=std(W.rim,{metalness:.8,roughness:.2}),tube=mesh(new T.CylinderGeometry(.62,.8,2.5,36,1,true),m,br);m.side=T.DoubleSide;tube.position.y=.7;mesh(new T.SphereGeometry(.8,28,18),m,br).position.y=-.55;for(const h of[1.9,.4]){const o=mesh(new T.TorusGeometry(h>1?.64:.74,.1,12,36),y,br);o.rotation.x=Math.PI/2;o.position.y=h}
  for(const z of[-.85,.85]){const w=mesh(new T.TorusGeometry(.62,.13,12,36),y,c);w.position.set(0,-.5,z);for(let i=0;i<3;i++){const s=mesh(new T.BoxGeometry(1.2,.12,.1),y,c);s.position.copy(w.position);s.rotation.z=i*Math.PI/3}}
  const sm=many(new T.SphereGeometry(.42,14,10),std('#fff',{roughness:1}),20,['#ffffff',W.cols[0]],g),q=[...Array(20)].map(()=>[r()*2-.6,r()*2-.5,r()*2-1,.5+r()]),X=-Math.min(hw*.72,3.4),Y=FLOOR+1,k=Math.min(1,hw/2.6);
  return(t,s)=>{const i=out(seg(t,0,.25)),f=seg(t,.45,1),rec=Math.sin(cl(f*4)*Math.PI)*.45,o=inn(seg(t,.75,1));c.position.set(X-(1-i)*5-rec-o*6,Y-rec*.2,0);c.scale.setScalar(k*(1+Math.sin(s*50)*.03*seg(t,.25,.44)*(f?0:1)));c.rotation.y=-.3;br.rotation.z=mix(-1.4,-.72,io(seg(t,.12,.38)));
   q.forEach(([x,y,z,v],j)=>{const e=out(f);put(sm,j,X+k*1.3+x*e*1.6,Y+k*1.4+y*e*1.6,z*e,f?v*Math.sin(cl(f*1.5)*Math.PI)*1.3:0)});done(sm);b.visible=f>0;b.position.set(mix(X+k*1.3,0,out(f)),mix(Y+k*1.4,0,out(f))+Math.sin(f*Math.PI)*1.5,0);b.scale.setScalar(mix(.4,1,out(f)));b.rotation.z=(1-out(f))*10}},
 // 8: túnel de portais
 (g,b,W)=>{const rs=[...Array(9)].map((_,i)=>mesh(new T.TorusGeometry(2,.11,14,i%3===1?6:i%3===2?4:72),std(W.cols[i%W.cols.length],{metalness:.5,roughness:.2,emissive:W.cols[i%W.cols.length],emissiveIntensity:.45}),g));
  return(t,s)=>{rs.forEach((o,i)=>{const z=mix(-34+i*3.6,9+i*3.6,io(seg(t,0,.96)));o.visible=z<7.4;o.position.z=z;o.rotation.z=s*(i%2?2.4:-2.4)+i;o.scale.setScalar(back(seg(t,i*.02,.25+i*.02))+1e-3)});const a=io(seg(t,.12,1));b.position.set(Math.sin(a*TAU)*.5*(1-a),0,mix(-40,0,a));b.rotation.set(0,(1-a)*8,(1-a)*8)}},
 // 9: partículas se juntam e formam a bola
 (g,b,W,r)=>{const n=260,o=many(new T.IcosahedronGeometry(.17,1),std('#fff',{metalness:.3,roughness:.25}),n,[...W.cols,W.rim],g),q=[...Array(n)].map((_,i)=>{const y=1-2*(i+.5)/n,a=i*2.39996,h=Math.sqrt(1-y*y),u=r()*TAU,d=5+r()*7;return[Math.cos(a)*h*R,y*R,Math.sin(a)*h*R,Math.cos(u)*d,(r()-.5)*9,Math.sin(u)*d-4,r()*.3]});
  return(t,s)=>{const sp=(1-out(t))*5,e=seg(t,.8,1);q.forEach(([x,y,z,X,Y,Z,d],i)=>{const a=io(seg(t,d,.52+d)),px=mix(X,x,a),pz=mix(Z,z,a),c=Math.cos(sp),q=Math.sin(sp);put(o,i,px*c-pz*q,mix(Y,y,a),px*q+pz*c,(1-e)*(.5+a*.6),s*3+i,s*2)});done(o);b.visible=t>.76;b.scale.setScalar(mix(.8,1,back(e)));b.rotation.y=(1-out(e))*3}},
 // 0: pião que rodopia pela pista
 (g,b,W,r,hw)=>{const tr=many(new T.SphereGeometry(.11,10,8),new T.MeshBasicMaterial({color:'#fff'}),60,W.cols,g),A=Math.min(hw,3.4),at=t=>{const k=(1-io(cl(t/.8))),a=-k*11;return[Math.cos(a)*k*A*1.7,0,Math.sin(a)*k*3.2-k*3]};
  return(t,s)=>{const p=at(t),k=1-seg(t,.6,1),up=back(seg(t,.78,1));b.position.set(p[0],mix(FLOOR+R,0,up),p[2]);b.rotation.set(Math.sin(s*13)*.28*k,(1-out(t))*42,Math.cos(s*13)*.28*k);for(let i=0;i<60;i++){const u=t-(i+4)*.006,q=at(u);put(tr,i,q[0],FLOOR+.12,q[2],u>0?(1-i/60)*(1-seg(t,.8,1)):0)}done(tr)}}
];

/* ---------- partículas do mundo e explosão final ---------- */
function ambience(g,W,r,hw){
 const n=90,m=W.lit?new T.MeshBasicMaterial({color:'#fff'}):std('#fff',W.glass?{transparent:true,opacity:.55,roughness:.05}:W.shiny?{metalness:.9,roughness:.2}:{roughness:.35}),o=many(W.geo(),m,n,W.cols,g);o.castShadow=false;
 const q=[...Array(n)].map(()=>[(r()*2-1)*(hw+3),r()*12,-1.8-r()*7,.6+r()*1.1,.6+r()*1.5,r()*TAU]);
 return(s,f)=>{q.forEach(([x,y,z,k,v,a],i)=>{let X=x,Y=y,Z=z;if(W.move==='orbit'){const u=a+s*.22*v,d=3+Math.abs(x)*.9;X=Math.cos(u)*d;Z=Math.sin(u)*d*.5-5;Y=y-6}else{Y=((W.move==='rise'?y+s*v*1.5:y-s*v*1.5)%12+12)%12-6;X=x+Math.sin(s*v+a)*(W.move==='swirl'?1.4:.3)}put(o,i,X,Y,Z,k*f,s*v+a,s*v*1.4,a)});done(o)}}
function burst(g,W,r){
 const n=130,o=many(W.geo(),std('#fff',{metalness:W.shiny?.8:.1,roughness:.3,emissive:'#fff',emissiveIntensity:W.lit?.25:0}),n,[...W.cols,W.rim],g),q=[...Array(n)].map(()=>{const a=r()*TAU,e=r()*2-1,h=Math.sqrt(1-e*e),v=3+r()*6;return[Math.cos(a)*h*v,e*v+1.5,Math.sin(a)*h*v*.6,1+r()*1.3,r()*9]});
 const ring=mesh(new T.TorusGeometry(1,.035,10,90),new T.MeshBasicMaterial({color:lin(W.rim),transparent:true}),g);ring.castShadow=false;
 return s=>{const e=s-HIT,on=e>0&&e<1.9;o.visible=on;ring.visible=e>0&&e<.7;if(on){const d=1-Math.exp(-2.2*e);q.forEach(([x,y,z,k,w],i)=>put(o,i,x*d*.75,y*d*.75-e*e*1.5,z*d*.75,k*(1-seg(e,1,1.9)),e*w,e*w*.7));done(o)}if(ring.visible){ring.scale.setScalar(1.3+out(e/.7)*4);ring.material.opacity=1-e/.7}}}

// O número entra algarismo por algarismo, com trajetória própria de cada chegada.
const FROM=[[0,5,3,-9,0,0],[0,0,6,0,0,12],[0,-5,3,8,0,0],[0,0,-3,0,9,0],[5,2,4,0,10,4],[0,0,6.5,7,0,0],[-6,1,3,0,0,14],[0,0,6,0,10,0],[4,-4,3,6,6,0],[0,4,4,0,14,0]];
function digits(b,m,s){const f=FROM[m],n=b.digits.length;b.digits.forEach((o,i)=>{const at=HIT-.62+(i-n+1)*.42,a=seg(s,at,at+.62),e=out(a),h=o.home,sg=i%2?-1:1,pop=1+Math.sin(seg(s,HIT,HIT+.5)*Math.PI)*.28;o.visible=a>0;o.position.set(h[0]+f[0]*sg*(1-e),h[1]+f[1]*(1-e),h[2]+f[2]*(1-e));o.rotation.set(f[3]*(1-e),f[4]*sg*(1-e),f[5]*sg*(1-e));o.scale.set(o.k*pop,o.k*pop,pop*1.1)})}

function light(W){key.color.copy(lin(W.light));fill.color.copy(key.color)}
const box=document.createElement('div'),bg=document.createElement('div'),tip=document.createElement('p');box.id='revela';box.hidden=true;box.setAttribute('aria-hidden','true');tip.textContent='Toque para pular';box.append(bg,canvas,tip);document.body.append(box);
let run=null;
const W_=n=>WORLDS[(n-1)/10|0];

function snapshot(n,target){ // retrato 3D da bola em repouso
 if(run)return;const W=W_(n),b=makeBall(n,W,seeded(n*7919));light(W);scene.add(b);floor.visible=false;b.rotation.set(.06,-.16,0);
 gl.setPixelRatio(1);gl.setSize(640,640,false);still.position.z=W.ring?9:8;still.updateProjectionMatrix();still.fov=still.position.z===9?25.5:20;still.updateProjectionMatrix();gl.render(scene,still);
 const c=target.getContext('2d');c.clearRect(0,0,640,640);c.drawImage(canvas,0,0);kill(b);floor.visible=true}

function play(n,{to,onReveal,onDone}){
 const W=W_(n),m=(n-1)%10,r=seeded(n*7919),g=new T.Group,b=makeBall(n,W,r);scene.add(g);g.add(b);light(W);
 let vw,vh,dist;const size=()=>{vw=innerWidth;vh=innerHeight;gl.setPixelRatio(Math.min(devicePixelRatio||1,2));gl.setSize(vw,vh,false);cam.aspect=vw/vh;const tn=Math.tan(cam.fov*Math.PI/360);dist=Math.max(8.2,2/(tn*cam.aspect));cam.updateProjectionMatrix()};
 box.hidden=false;bg.style.background=W.bg;bg.style.opacity=0;tip.style.opacity=1;size();
 const half=()=>Math.tan(cam.fov*Math.PI/360)*dist,hw=half()*cam.aspect,enter=ENTRIES[m](g,b,W,r,hw),amb=ambience(g,W,r,hw),boom=burst(g,W,r);
 let t0=performance.now(),told=false,raf,target;
 const tell=()=>{if(!told){told=true;onReveal()}};
 const end=()=>{if(!run)return;cancelAnimationFrame(raf);clearTimeout(guard);removeEventListener('resize',size);box.hidden=true;kill(g);run=null;floor.material.opacity=.35;tell();onDone()};
 const guard=setTimeout(end,END*1000+2500); // a aba pode ficar em segundo plano
 function frame(now){
  const s=Math.max(0,(now-t0)/1000);if(s>=END)return end();raf=requestAnimationFrame(frame);
  const t=seg(s,.1,IN),fly=io(seg(s,FLY,END));
  b.visible=true;b.position.set(0,0,0);b.rotation.set(0,0,0);b.scale.setScalar(1);enter(t,s);
  if(t>=1){g.children.forEach(o=>{if(o!==b)o.visible=false});b.visible=true;const i=s-IN,w=seg(s,IN,IN+.5);b.position.set(0,Math.sin(i*2)*.07*w,0);b.rotation.set(Math.sin(i*1.7)*.09*w,Math.sin(i*2.1)*.28*w,0);b.scale.setScalar(1+.12*out(seg(s,HIT,HIT+.3)))}
  g.children.forEach(o=>{if(o.amb)o.visible=true});
  digits(b,m,s);amb(s,1-fly);boom(s);
  const k=s>HIT&&s<HIT+.35?(HIT+.35-s)*.35:0;cam.position.set(Math.sin(s*71)*k,Math.sin(s*83)*k,dist);
  if(s>=HIT)tell();
  bg.style.opacity=Math.min(seg(s,0,.25),1-seg(s,FLY+.15,END));if(s>FLY)tip.style.opacity=0;floor.material.opacity=.35*(1-fly);
  if(fly){target=to();const u=half()*2/vh,x=(target.left+target.width/2-vw/2)*u,y=(vh/2-target.top-target.height/2)*u,sc=target.width/2*u/R*.9*(W.ring?.77:1);b.position.lerp(new T.Vector3(x,y,0),fly);b.scale.setScalar(mix(1.12,sc,fly));b.rotation.x=mix(b.rotation.x,.06,fly);b.rotation.y=mix(b.rotation.y,-.16,fly)}
  gl.render(scene,cam)}
 // marca o que continua em cena depois da entrada
 g.children.slice(-3).forEach(o=>o.amb=true);
 run={skip(){const s=(performance.now()-t0)/1000;if(s<HIT)t0=performance.now()-HIT*1000;else if(s<FLY)t0=performance.now()-FLY*1000}};
 addEventListener('resize',size);raf=requestAnimationFrame(frame)}
box.addEventListener('pointerdown',()=>run?.skip());
return{play,snapshot,skip:()=>run?.skip(),get busy(){return!!run}}
})();
