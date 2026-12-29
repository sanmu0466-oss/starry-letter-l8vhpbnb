(()=>{var{sin:x,cos:P,PI:j,pow:ol}=Math,W=2*j,le=e=>Math.min(1,Math.max(0,e));function b(e,t,o){let n=le((o-e)/(t-e));return n*n*(3-2*n)}var X=(e,t,o)=>e+(t-e)*o,y1=e=>b(3.15,4.57,e)*(1-b(5.94,9.36,e));function re(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Te(e,t,o,n,a="#fff4cd",s=0){e.save(),e.translate(t,o),e.rotate(s);let r=e.createRadialGradient(0,0,0,0,0,n*1.35);r.addColorStop(0,a),r.addColorStop(.2,a+"88"),r.addColorStop(1,a+"00"),e.fillStyle=r,e.fillRect(-n*1.4,-n*1.4,n*2.8,n*2.8),e.beginPath();for(let c=0;c<16;c++){let i=c%2?.09:c%4?.4:1;e.lineTo(n*i*P(c*j/8),n*i*x(c*j/8))}e.fillStyle="#fffdf3",e.fill(),e.restore()}var Qe=18.98;function Ge(e){let t=b(13.08,18.74,e);return{x:-322*t,y:-16*t,scale:1-.33*b(11.96,18.57,e)}}var Kt=e=>b(15.6,17.6,e)*(1-b(19.04,20.03,e)),_t=2.48,w1=1.16;function da(e){let t=b(-_t,-.88,e),o=b(-2.17,-.46,e),n=b(-2.34,-.28,e),a=b(-1.36,.24,e),s=b(-.17,1.12,e),r=1-b(-2.24,-.96,e),c=b(-_t,-.79,e),i=b(-1.22,-.04,e)*(1-b(.02,1.14,e)),l={x:-322*(1-t),y:-16*(1-t)-29*Math.sin(Math.PI*t),scale:.67+.33*t};return{t:e,pan:t,focus:o,closer:n,lens:a,peel:s,ring:r,flow:c,mist:i,view:l}}var x1=[[0,-8,127,131,.44,.06,0],[-176,-36,31,117,.45,-.46,.84],[178,-13,48,120,.54,.37,1.14],[-108,-164,-24,117,.62,-.21,1.22],[105,-165,-40,117,.63,.32,1.57],[-277,-144,-65,101,.73,-.59,1.7],[273,-141,-72,105,.64,.66,1.97],[-346,-8,-52,106,.52,-.68,1.62],[343,-18,-54,105,.52,.77,2.17],[-265,133,-27,102,.24,-.59,2.14],[271,117,-19,104,.3,.72,1.64],[-117,137,32,111,.25,-.24,1.82],[67,152,33,105,.15,.16,1.34],[-14,-252,-86,104,.66,-.18,1.87],[192,88,-91,76,.13,.7,1.57],[-194,72,-94,85,.23,-.62,1.19],[62,59,-36,92,.43,.17,1.7],[-426,81,-137,76,.52,-.83,2.14],[399,82,-131,80,.39,.69,1.93],[-383,-114,-129,69,.47,-.58,2.02],[361,-125,-127,77,.55,.48,2.18],[-181,-213,-118,92,.51,-.46,1.73],[167,-222,-117,85,.5,.41,1.54],[181,186,-51,82,.18,.35,2.45],[-220,179,-62,69,.27,-.58,2.22]],pa=e=>b(11.12,16.91,e),g1=e=>b(13.3,17.33,e),ha=[14,23,12,11,24,9,7,1,5,21,3,13,4,22,6,2],ma=x1.map((e,t)=>ha.indexOf(t)),J1=ha.map((e,t)=>{let o=j/2+t*W/16,n=o+.16*x(2*o)-.21*P(o)-.05*P(3*o)-1.27,a=.79*(1+.94*x(2*o-1.13))+.08*(1+P(3*o));return{id:e,x:0,y:0,stamp:-1,at:11.27+a,dx:.54*P(n),dy:.46*x(n)-.11}}),$1=(e,t)=>(t-J1[e].at)/3.98;function ba(e,t,o,n,a){let s=J1[e];return s.stamp=t,s.x=o+a*s.dx,s.y=n+a*s.dy,s}function et(e,t,o=0,n=t){let a=J1[e],s=$1(e,t),r=b(0,1,s),c=j/2+e*W/16+o-.32*(1-r)-.64*(1-b(11.55,16.9,t))-.32*(1-b(13.5,Qe,t)),i=c+.16*x(2*c)-.21*P(c)-.05*P(3*c),l=P(i),f=x(i),d=785.26*l+39.22*f,u=-20+367.78*f-83.74*l;if(r>=1)return{x:d,y:u,a:i,p:s,q:r};let p=a.x,h=a.y;if(a.stamp!==n){let[v,y,,w]=x1[a.id],g=pa(n),Q=.928-.473*g;p=(v+w*a.dx)*Q,h=-189+159*g+(y+w*a.dy)*Q}let m=x(j*r);return{x:X(p,d,r)+m*(88*l+79*f),y:X(h,u,r)+m*(57*f-45*l-10),a:i,p:s,q:r}}function M1(e){let{t,time:o,dive:n}=e,a=n?.focus??0,s=n?.lens??0,r=b(19.21,20.44,t),c=n?1-b(.71,1.15,n.t):1-r,i=pa(t),l=b(3.04,5.13,t),f=b(0,1.37,t),d=b(1.48,2.94,t),u=i,p=f*(1-b(3.08,4.59,t)),h=f*(1-d),m=d*(1-b(3.08,4.53,t)),v=x(o*.91)*.012,y=.29*x(o*.55)*(1-l)+(.208*x(o*.76)+.39*x(j*i))*l,w=(X(y,-.225+.395*d,p)+.23*e.mx*(1-.79*p))*(1-.57*u)*(1-a),Q=.047*(b(10.36,11.25,t)*(1-b(11.25,12.73,t)))+X(1.36,.928,l)+.637*m+.059*x(b(4.19,6.49,t)*j)-.473*i-.146*r+v+1.59*(n?.closer??0),M=(12*x(o*.63)+e.mx*42)*(1-.85*u)*(1-a),A=X(-14,-261,d),T=(X(X(A,-189,l),-14+43*h,p)+159*i+(7*P(o*1.1)+e.my*25)*(1-.66*u))*(1-a),S=[];for(let L=0;L<x1.length;L++){let[C,k,E,H,R,q,G]=x1[L];if(L&&s>.78)continue;let _=Math.hypot(C,k),V=L?2.66+.0018*_+.17*G:0,I=L?b(V,V+1.39,t):1;if(I<.004)continue;let B=L?b(V+.13,V+1.61,t):X(.76+.14*P(o*.91),1,f)-.61*h,Z=C*(.58+.42*l)+x(o*.8+L*1.7)*(L?6:2),N=k*l+(1-I)*109+x(o*1.17+L)*3;L||(Z*=1-a,N*=1-a);let ie=E*l+(L?0:75*(1-l)),me=(L?H*I*(1+.048*l):X(177,139,l))*(1+.026*x(L*41+o)),F=X(R+.08*x(o*.74+L*1.13),.21+.24*h,L?0:p),U=Z*x(w)+ie*P(w),te=Q*1830/(1830-U*Q),ae=M+te*(Z*P(w)-ie*x(w)),se=T+te*N,Fe=te*me;S.push({i:L,x:C,y:k,z:E,distance:_,at:V,grow:I,flowering:B,dx:Z,dy:N,dz:ie,radius:me,tip:F,side:q,delay:G,d:U,x1:ae,y1:se,r1:Fe})}return{heads:S,cx:M,cy:T,yaw:w,scale:Q,spread:l,aim:a,near:s,alpha:c,k:i,fold:h,zoom:m}}var k1=[0,.52,1.37,1.85,2.08,2.27,2.47,2.68,2.94,3.3,3.91,5.13],L1=re(1227),Q1=Array.from({length:2400},()=>[L1(),L1(),L1(),L1()]),ya=["#ffd7b4","#ffb8ce","#b6daff","#fff2ea"];function fr(e,t,o,n){let a=P(n),s=x(n);for(let r of[-1,1]){let l=function(u,p){let h=c[u],m=i[u];return[X(h[0],m[0],p),X(h[1],m[1],p)]},c=[],i=[];for(let u=0;u<=112;u++){let p=u/112,h=p*7.2-t*1.31+r*.86,m=.42+.58*b(0,.4,p),v=.69*x(6*p-t*1.06+r)+.6*x(h+.16),y=397+110*p+77*m*x(h)+48*x(4*p),w=43*m*(1+.21*x(p*10));for(let g of[-1,1]){let Q=r*(749*p+13*x(11*p)+g*12*p+g*13*x(h)*m),M=36+w*g*x(v)+x(h)*64*m,A=1830/(1830-(Q*s+M*a)*o);(g<0?c:i).push([(Q*a-M*s)*A,(y+w*g*P(v))*A])}}let f=e.createLinearGradient(0,0,r*760,0);f.addColorStop(0,"#ffb2d855"),f.addColorStop(.41,"#ef98bf76"),f.addColorStop(.73,"#ffa2c050"),f.addColorStop(1,"#fea9d100"),e.beginPath();for(let[u,p]of c)e.lineTo(u,p);for(let u=112;u>=0;u--)e.lineTo(i[u][0],i[u][1]);e.fillStyle=f,e.fill(),e.save(),e.globalCompositeOperation="lighter";for(let u of[c,i]){e.beginPath();for(let[p,h]of u)e.lineTo(p,h);e.strokeStyle=f,e.lineWidth=1.6,e.stroke()}let d=e.globalAlpha;for(let u=0;u<570;u++){let[p,h,m,v]=Q1[u],y=(p+(u%5?0:.087*t))%1,w=y*111,g=w|0,Q=u%3?h:h<.5?.02:.98,[M,A]=l(g,Q),[T,S]=l(g+1,Q),L=.5+.5*P(p*55+t*(1.7+m*1.5)+r);e.globalAlpha=d*(.16+.46*L**5+.21*v)*(1-b(.67,1,y)),e.fillStyle=ya[u%4];let C=1+1.65*v+1.19*L**5;e.fillRect(X(M,T,w-g),X(A,S,w-g),C,C)}e.restore()}}var va=new Map;function Jt(e,t,o,n,a,s){if(s<.002)return;let r=va.get(a);if(!r){r=document.createElement("canvas"),r.width=r.height=160;let i=r.getContext("2d",{willReadFrequently:!0}),l=i.createRadialGradient(80,80,0,80,80,80);l.addColorStop(0,a),l.addColorStop(.53,a+"55"),l.addColorStop(1,a+"00"),i.fillStyle=l,i.fillRect(0,0,160,160),va.set(a,r)}let c=e.globalAlpha;e.globalAlpha=c*le(s),e.drawImage(r,t-n,o-n,2*n,2*n),e.globalAlpha=c}function ur(e,t,o,n){if(!(t<=1.54||t>=4.35)){e.save(),e.globalCompositeOperation="lighter",e.translate(o,n);for(let a=0;a<13;a++){let s=x(a*27.83)*.5+.5,r=t-1.54-.56*s,c=b(.04,.46,r)*(1-b(1.13,2.19,r));if(!c)continue;let i=le(r/2.27),l=i*(2-i);e.strokeStyle=e.fillStyle=a%2?"#ff93b4":"#82c6ff",e.beginPath();for(let f=0;f<=144;f++){let d=f/144,u=2*d-1,p=a*2.39996-.16+u*(.55+.22*s)+1.13*(1-l)+.09*r,h=l*((715+336*s)*(1-.46*u*u+.031*x(9*d+a))+23*x(d*11+a+i*4)),m=P(p)*h,v=x(p)*(.59+.16*s)*h+84*i*i;e.lineTo(m,v);let[y,w,g,Q]=Q1[145*a+f],M=7+58*y**3;e.globalAlpha=c*(.22+.6*g),e.fillRect(m+(w-.5)*M,v+(Q-.5)*M,1.2+2*y,1.2+2*y)}e.globalAlpha=.37*c,e.lineWidth=1.5,e.stroke(),e.globalAlpha=.047*c,e.lineWidth=9,e.stroke()}e.restore()}}function dr(e,t,o,n){if(!(t<=0||t>=2.32)){e.save(),e.globalCompositeOperation="lighter";for(let a of[-1,1]){let s=a<0?"#ff83a5":"#84cbff";e.fillStyle=s;for(let r=0;r<1730;r++){let[c,i,l,f]=r?Q1[r]:[0,.5,.5,.5],d=t-.81*c,u=le(d/1.56),p=-.64+u*(4.9+1.91*u),h=1030*(1-u)*(.95+.24*u)*a,m=9+u*8+188*f**4*c,v=o+h*P(p),y=n+h*(.46*x(p)-.14*P(p)+.061*x(p*2+a));e.globalAlpha=b(.03,.27,d)*(1-b(1.47,1.6,d))*(1-c)**1.6*(1-b(1.65,2.07,t));let w=.96+f*1.85;e.globalAlpha*=.67-.41*b(1.34,1.58,d),e.fillRect(v+(i-.5)*m,y+(l-.5)*m,w,w),!r&&t<1.59&&(Jt(e,v,y,108,s,.88),Te(e,v,y,42,s,p))}}e.globalAlpha=b(1.36,1.58,t)*(1-b(1.61,2.32,t)),Jt(e,o,n,156,"#ffc783",.32),Te(e,o,n,52,"#ffe1d4",-.045),e.restore()}}function xa(e,t){let o={willReadFrequently:!0},n=(y,w,g,Q)=>{let M=document.createElement("canvas");return M.width=g,M.height=Q,M.getContext("2d",o).drawImage(t,y,w,g,Q,0,0,g,Q),M},a=Array.from({length:24},(y,w)=>n(w%8*320,(w>>3)*320,320,320)),s=k1.map((y,w)=>n(w%4*640,960+(w>>2)*640,640,640)),r=n(1760,2880,800,700),c=n(0,2880,1760,1e3),i=e.getContext("2d",o),l=document.createElement("canvas");l.width=l.height=640;let f=l.getContext("2d",o),d=0,u=0,p=0,h=0,m=0;window.addEventListener("pointermove",y=>{d=y.clientX/innerWidth-.5,u=y.clientY/innerHeight-.5});function v(y,w){let g=0;for(;g<11&&y>=k1[g+1];)g++;let Q=g===11?0:b(k1[g],k1[g+1],y);function M(A,T,S,L,C){A.drawImage(s[T],S,L,C,C)}if(!Q){M(i,g,-w,-w,2*w);return}f.clearRect(0,0,640,640),f.globalCompositeOperation="lighter",f.globalAlpha=1-Q,M(f,g,0,0,640),f.globalAlpha=Q,M(f,g+1,0,0,640),i.drawImage(l,-w,-w,2*w,2*w)}return(y,w,g)=>{let Q=le((w-m)*4);m=w,p+=(d-p)*Q,h+=(u-h)*Q;let{heads:M,scale:A,spread:T,cx:S,cy:L,yaw:C,k,aim:E,near:H}=M1({t:y,time:w,mx:p,my:h,dive:g}),R=g?.view||Ge(y);i.clearRect(0,0,1920,1080),i.save(),i.translate(960+R.x,540+R.y),i.scale(R.scale,R.scale);let q=M[0],G=q.x1-q.r1*.5*x(C-q.side)*P(q.tip),_=q.y1-q.r1*.5*x(q.tip);if(y<4.32){let I=b(.05,1.18,y)*(1-b(2.83,4.37,y));i.fillStyle="rgba(9,6,31,"+.64*I+")",i.fillRect(-960,-540,1920,1080),i.globalCompositeOperation="lighter",Jt(i,G,_,550,"#ff79b9",.23),Jt(i,G-372,_+35,621,"#508cff",.19*I),Jt(i,G+386,_-55,621,"#fe597f",.21*I),i.globalCompositeOperation="source-over",ur(i,y,G,_)}let V=(1-b(0,.73,y)*(1-b(3.23,4.51,y)))*(1-b(.17,.74,E));if(V>.001){if(i.save(),i.translate(S,L),i.scale(A,A),T<.56){let I=1-.65*b(.015,.56,T);i.save(),i.rotate(.025*x(.85*w)),i.scale(I,I),i.globalAlpha=V*(1-b(.14,.56,T)),i.drawImage(r,-400,-290,800,700),i.restore()}T>.07&&(i.translate(-36*x(C),130*(1-T)),i.scale(T,T),i.globalAlpha=V*b(0,.8,T),fr(i,w,A,C),i.translate(0,404),i.rotate(.015*x(w*.99)+.006*x(w*1.37+.6)),i.scale(P(C),1),i.drawImage(c,-880,-759,1760,1e3)),i.restore()}T>.05&&(i.save(),i.translate(S,L),i.scale(1,.74),i.globalCompositeOperation="lighter",Jt(i,0,0,656*A,"#ff729c",.31*T*(1-E)),i.restore()),M.sort((I,B)=>I.i&&B.i?I.d-B.d:B.i-I.i);for(let{i:I,x1:B,y1:Z,r1:N,distance:ie,delay:me,grow:F,flowering:U,at:te,side:ae}of M){let se=1+3.42*H*H,Fe=se*(I?1+H*1.76:1),Le=S+(B-S)*Fe,Ze=L+(Z-L)*Fe,be=N*se,pt=I?b(.1,1,F)*b(te+.4,te+1.49,y)*(1-b(.08,.55,H)):1,ht=I?Math.exp(-14*(y-3.52-ie*.0032-.075*me)**2):0;if(I&&be<1)continue;i.save(),i.translate(Le,Ze),i.globalCompositeOperation="lighter",(!I||ht>.02)&&Jt(i,0,0,be*(I?1.66:2.24),"#ff729c",I?.16*ht:.18+.12*(1-T)),i.globalCompositeOperation="source-over",i.globalAlpha=pt,i.save(),i.rotate(.031*x(w*.9+I)+.13*C+ae*.09*x(w*.57)+(I?.31*(1-U):.31*H)),i.scale(1+.13*ae*C,1+.025*x(w*1.17+I));let He=be*1.28;I&&pt>0?i.drawImage(a[I-1],-He,-He,2*He,2*He):I||v(y,He),i.restore(),i.globalCompositeOperation="lighter";let Y=I?1-b(te,te+1.5,y):b(0,.58,y)*(1-b(.75,2.61,y)),d1=Math.round(I?61-36*k+27*Y:1200-830*T-250*k);for(let mt=0;mt<d1;mt++){let[p1,Oo,Bo,h1]=Q1[mt],At=(p1+w*(.13+.07*Oo)+me*.71)%1,Ue=W*h1+I*2.39+.22*w+.49*At+Y*1.34,Ye=be*(.22+.77*Math.sqrt(Bo)+.26*At*At)+Y*(I?146:543)*Bo,$e=P(Ue)*Ye,m1=x(Ue)*Ye*.84-At*At*be*.23,Go=(I?1.05:1.25)+1.75*Oo*Oo;i.globalAlpha=(.25+.62*Bo)*(.57+.41*x(w*3.67+p1*51+I))*(1-b(.64,1,At))*(1-.58*k)*F,i.fillStyle=ya[mt&3],i.fillRect($e,m1,Go,Go)}if(i.globalAlpha=pt,I){let mt=Math.max(0,x(1.82*w+I*54.1))**5;(mt>.1||ht>.1)&&Te(i,be*.54*P(I),-be*.5,be*(.23*mt+.37*ht),"#ffdbc3",.52*w+I)}else{let mt=b(.03,.75,y)*(1-b(3.23,5.06,y));i.globalAlpha=(.85-.79*mt)*(1-b(.1,.62,E)),Te(i,be*.34,-be*.45,be*(.29+.06*x(w*2.7)),"#ffce9c",.11+.14*x(.9*w))}i.restore()}dr(i,y,G,_),i.restore()}}function wa(e){let t=we(e,`
 layout(location=0) in vec4 bud;
 layout(location=1) in vec4 data;
 uniform vec4 bounds;
 uniform vec4 clock;
 uniform vec3 root;
 out vec4 material;
 void main(){
   float t=clock.x;
   float bloom=smoothstep(.22,.95,clock.w);
   float w=data.y<0.?1.-bloom:bloom;
   vec3 p=bud.xyz;
   // A shared breeze bends each fork continuously. The tip lags the base.
   float wind=.96*t+data.x-.0038*p.x+.0018*p.y;
   p.x+=(10.*sin(wind)+4.*sin(1.34*t+.007*p.y))*data.w;
   p.y+=(6.*cos(wind+.41)+2.*sin(1.1*t+.007*p.x))*data.w;
   if(data.y<0.)p.y+=clock.w*86.;
   else p.xy=mix(vec2(0.,165.+180.*clock.w),p.xy,bloom);
   float a=clock.y;
   p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
   float zoom=clock.z*1830./(1830.-p.z*clock.z);
   vec2 q=root.xy+p.xy*zoom;
   gl_Position=vec4(q.x/bounds.x,-q.y/bounds.y,-p.z/1300.,1.);
   gl_PointSize=max(1.,bud.w*zoom*bounds.z);
   material=vec4(data.z,root.z*w,abs(data.y),data.x+t*.19);
 }`,`
 in vec4 material;
 out vec4 color;
 void main(){
   vec2 p=gl_PointCoord*2.-1.;
   float r=length(p),id=material.x,a=material.y;
   if(r>=1.)discard;
   vec3 c=vec3(.95,.73,.48);
   if(id<.1){
     a*=.54*(1.-r*r);
   }else{
     float h=.74+.17*cos(5.*atan(p.y,p.x)+material.w);
     a*=(.46+.28*material.z)*(1.-smoothstep(h-.40,h+.14,r));
     c=mix(vec3(1.,.63,.22),mix(vec3(.89,.97,1.),vec3(1.,.79,.85),material.z),smoothstep(.02,.33,r));
     c+=.24*pow(max(0.,cos(material.w*9.)),4.);
   }
   color=vec4(c*a,a);
 }`),o=re(23641),n=[];function a(c,i,l,f,d,u,p,h,m=!1,v=!1){let y=Math.ceil(d*.86);for(let w=0;w<=y;w++){let g=w/y,Q=p*g*(1-g)*(.88+.27*x(h+3.2*g))+d*.043*g*x(g*5.4+h),M=i+c*(d*g*P(u)-Q*x(u)),A=l+d*g*x(u)+Q*P(u)+d*.045*g*g,T=f+g*26,S=Math.min(1,Math.abs(M)/(v?174:453));if(n.push(M,A,T,(m?1.86:2.82)*(1-.39*g),h,v?-1:1,0,S),!m&&w>y*.4&&w%17===0&&a(c,M,A,T,24+58*o(),u+(w%2?1:-1)*(.37+o()*.88),46*o(),h,!0,v),w===y)for(let L=0;L<5;L++){let C=L*2.4,k=o()*18;n.push(M+P(C)*k,A+x(C)*k,T+3,5+10*o(),h,v?-o():o(),1,S)}}}for(let c of[-1,1]){for(let i=0;i<8;i++){let l=-1.13+.18*i+o()*.18;a(c,c*(172+o()*74),106+i*12,-112+o()*85,254+109*o(),l,-76-139*o(),o()*W)}a(c,c*3,161,-54,211,-.45-o()*.2,-184,o()*W,!1,!0),a(c,c*5,176,-34,153,-.15,-63,o()*W,!1,!0)}let{vao:s,count:r}=je(e,n,[4,4]);return c=>{c(t),e.bindVertexArray(s),e.depthMask(!1),e.drawArrays(e.POINTS,0,r),e.depthMask(!0)}}var A1=`
uniform vec4 bounds;
uniform vec3 cue;
vec2 path(float t,float side){
  float u=clamp(t/1.56,0.,1.);
  float a=-.64+u*(4.9+1.91*u);
  float r=1030.*(1.-u)*(.95+.24*u);
  return vec2(cos(a),.46*sin(a)-.14*cos(a)+.061*sin(a*2.+side))*r*side;
}
vec3 tint(float d){
  return d<0.?vec3(1.,.34,.54):vec3(.22,.7,1.);
}
`;function Ma(e){let t=we(e,`
 uniform vec4 bounds;
 uniform vec3 cue;
 out vec2 point;
 void main(){
   vec2 c=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;
   gl_Position=vec4(c,0.,1.);
   point=c*vec2(bounds.x,-bounds.y)-cue.xy;
 }`,`
 uniform vec3 exposure;
 in vec2 point;
 out vec4 color;
 void main(){
   vec2 q=point*vec2(.0011,.00165);
   float r=dot(q,q);
   float dim=exposure.x*(.61+.27*smoothstep(.0,1.7,r));
   vec3 sky=vec3(.014,.019,.07)*dim;
   sky+=mix(vec3(.029,.116,.305),vec3(.33,.038,.14),clamp(.5+.5*q.x,0.,1.))
       *exp(-1.52*r)*exposure.y;
   sky+=vec3(.39,.16,.08)*exposure.z*exp(-3.8*r);
   color=vec4(sky,dim);
 }`),o=we(e,A1+`
 layout(location=0) in vec4 seed;
 out vec4 light;
 void main(){
   float d=gl_VertexID%2==0?-1.:1.;
   float s=seed.x, k=seed.y, f=seed.z, j=seed.w;
   float t=cue.z, age=t-.81*s;
   vec2 v=path(age,d);
   vec2 dir=normalize(v-path(age-.006,d)+vec2(.001));
   float strand=floor(k*5.);
   float wave=sin(15.*s+strand*2.55+t*4.3)*(.7+strand*.25);
   float width=pow(f,4.)*(j-.5);
   float spread=wave*(3.+26.*s)+width*(23.+315.*s);
   vec2 pos=cue.xy+v+vec2(dir.y,-dir.x)*spread+dir*width*154.*s;
   pos+=vec2(sin(f*53.+t),cos(j*66.+t))*max(0.,t-1.55)*150.;
   float glow=smoothstep(.03,.27,age)*(1.-smoothstep(1.47,1.6,age));
   glow*=pow(1.-s,1.6)*(.4+.6*f)*(1.-smoothstep(1.65,2.07,t));
   float halo=step(.976,j);
   gl_PointSize=max(1.,(1.12+f*2.45+halo*15.)*bounds.z);
   gl_Position=vec4(pos.x/bounds.x,-pos.y/bounds.y,0.,1.);
   light=vec4(mix(tint(d),vec3(1.,.92,.72),k*.41)*glow*1.55,halo);
 }`,ga),n=we(e,A1+`
 out vec2 uv;
 out vec4 gleam;
 void main(){
   float d=gl_InstanceID==0?-1.:1.,t=cue.z;
   bool impact=gl_InstanceID==2;
   vec2 o=cue.xy+(impact?vec2(0.):path(t,d));
   float strength=impact?smoothstep(1.36,1.58,t)*(1.-smoothstep(1.61,2.32,t)):
       smoothstep(.04,.36,t)*(1.-smoothstep(1.42,1.59,t));
   float r=impact?mix(140.,455.,smoothstep(1.44,1.76,t)):154.;
   uv=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;
   vec2 pos=o+uv*vec2(1.6,1.)*r;
   gl_Position=vec4(pos.x/bounds.x,-pos.y/bounds.y,0.,1.);
   gleam=vec4(impact?vec3(1.,.63,.29):tint(d),strength);
 }`,`
 in vec2 uv;
 in vec4 gleam;
 out vec4 color;
 void main(){
   vec2 p=uv*vec2(1.6,1.);
   float r=length(p);
   vec2 q=abs(p);
   float inner=exp(-42.*r);
   float streak=exp(-abs(p.y+.045*p.x)*231.-q.x*2.92);
   float crossRay=exp(-min(abs(p.x+.28*p.y),abs(p.y-.28*p.x))*112.-5.9*r);
   float haze=.42*exp(-6.3*r)+.08*exp(-2.9*r);
   float b=8.5*inner+streak+.94*crossRay+haze;
   vec3 c=mix(gleam.rgb,vec3(1.,.98,.91),.65*exp(-11.*r));
   float a=b*gleam.a*(1.-smoothstep(.71,1.,length(uv)));
   color=vec4(c*a,.38*a);
 }`),a=`
 vec2 petal(float rank,float u,float age){
   float h=sin(rank*27.83)*.5+.5;
   float s=clamp(age/2.27,0.,1.), ease=s*(2.-s);
   float across=2.*u-1.;
   float edge=1.-.46*across*across+.031*sin(9.*u+rank);
   float angle=rank*2.39996-.16+across*(.55+.22*h)+1.13*(1.-ease)+.09*age;
   float radius=ease*((715.+336.*h)*edge+23.*sin(u*11.+rank+s*4.));
   return vec2(cos(angle),(.59+.16*h)*sin(angle))*radius+vec2(0.,84.*s*s);
 }
 vec2 spray(float rank,float u,float age){
   float h=sin(rank*27.83)*.5+.5;
   float s=clamp(age/2.42,0.,1.);
   float w=1.-exp(-max(0.,age-.76*u)*(.85+.42*h));
   float angle=rank*2.39996-.16+.72*w+.16*h+.059*sin(7.*w+rank);
   float radius=w*(908.+487.*h);
   return vec2(cos(angle),.64*sin(angle))*radius+vec2(0.,173.*s*s*(.5+h));
 }`,s=we(e,A1+a+`
 uniform int phase;
 out vec3 thread;
 out vec2 uv;
 vec2 curve(float rank,float u,float age){
   if(phase==0)return path(age-u*.83,rank);
   if(phase==1)return petal(rank,u,age);
   return spray(rank,u,age);
 }
 void main(){
   float t=cue.z, u=float(gl_VertexID/2)/112.;
   float edge=gl_VertexID%2==0?-1.:1.;
   float rank=phase==0?float(gl_InstanceID*2-1):float(gl_InstanceID);
   float h=sin(rank*27.83)*.5+.5;
   float age=phase==0?t:phase==1?t-1.54-.56*h:t-3.48-.31*h;
   vec2 c=curve(rank,u,age);
   vec2 v=curve(rank,u+.003,age)-curve(rank,u-.003,age);
   vec2 perp=normalize(vec2(v.y,-v.x)+vec2(.0001));
   float width=phase==0?21.+u*28.:phase==1?46.+17.*h:12.;
   vec2 pos=cue.xy+c+edge*width*perp;
   gl_Position=vec4(pos.x/bounds.x,-pos.y/bounds.y,0.,1.);
   uv=vec2(u,edge);
   float amp;
   if(phase==0){
     float e=t-u*.83;
     amp=smoothstep(.03,.3,e)*(1.-smoothstep(1.45,1.56,e))*(1.-smoothstep(1.51,1.88,t));
     thread=tint(rank)*amp*pow(1.-u,1.71)*1.21;
   }else if(phase==1){
     amp=smoothstep(.23,.86,age)*(1.-smoothstep(.93,1.96,age));
     float crest=.52+.48*cos(8.*u+2.3*rank-3.6*t);
     thread=mix(vec3(.32,.68,1.),vec3(1.,.39,.58),.5+.5*sin(7.1*rank))
         *amp*(.22+.49*crest)*sin(3.14159*u);
   }else{
     amp=smoothstep(.0,.86,age)*(1.-smoothstep(1.11,2.35,age));
     thread=mix(vec3(1.,.66,.39),vec3(.69,.78,1.),h)*amp*pow(1.-u,2.)*.75;
   }
 }`,`
 in vec3 thread;
 in vec2 uv;
 out vec4 color;
 void main(){
   float q=abs(uv.y);
   float y=uv.y-.12*sin(8.4*uv.x)*uv.x;
   float b=.23*exp(-q*4.8)+.94*exp(-q*46.)+.4*exp(-abs(y)*56.);
   color=vec4(thread*b,.48*thread.g*b);
 }`),r=we(e,A1+a+`
 layout(location=0) in vec4 seed;
 out vec4 light;
 void main(){
   float t=cue.z, k=seed.x, u=seed.y, f=seed.z, j=seed.w;
   bool late=gl_VertexID>=12960;
   float rank=late?floor(k*32.):floor(k*13.);
   float h=sin(rank*27.83)*.5+.5;
   float age=t-(late?3.48+.31*h:1.54+.56*h);
   float s=clamp(age/(late?2.42:2.27),0.,1.);
   float scatter=(j-.5)*pow(f,3.);
   vec2 pos=late?spray(rank,u,age):petal(rank,u,age);
   pos+=normalize(pos+vec2(.001))*(scatter*182.+(f-.5)*(7.+31.*s));
   pos+=cue.xy+vec2(sin(65.*f+rank+t),cos(71.*j+rank+t))*s*s*(late?79.:51.);
   float b=smoothstep(.0,late?.75:.49,age)*(1.-smoothstep(late?.91:1.04,late?3.09:2.48,age));
   float shimmer=.5+.5*cos(t*(3.+f*3.)+seed.w*523.);
   b*=late?(.43+.46*shimmer)*(1.-.72*u):(.35+.36*shimmer+.43*f)*sin(3.14159*u);
   b*=1.-smoothstep(302.,495.,pos.y)*smoothstep(5.12,6.,t);
   float halo=step(.965,j);
   float size=1.+2.27*f*f+halo*(6.+14.*shimmer);
   vec3 hue=mix(vec3(.26,.63,1.),vec3(1.,.33,.57),.5+.5*sin(7.1*rank));
   hue=mix(hue,vec3(1.,.77,.45),late?.41+.41*j:.21*j);
   gl_PointSize=max(1.,size*bounds.z);
   gl_Position=vec4(pos.x/bounds.x,-pos.y/bounds.y,0.,1.);
   light=vec4(hue*b*(late?1.57:1.21),halo);
 }`,ga),c=re(31415),{vao:i}=je(e,Float32Array.from({length:4*21360},c),[4]);function l(p,h,m,v){e.useProgram(p.p),e.bindVertexArray(i),e.uniform4f(p.u.bounds,...h.bounds),e.uniform3f(p.u.cue,m,v,h.t)}function f(p,h,m,v,y){l(s,p,h,m),e.uniform1i(s.u.phase,v),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,226,y)}function d(p,h,m){let{t:v}=p;v<=0||v>6.91||(v<6.15&&(l(t,p,h,m),e.uniform3f(t.u.exposure,b(0,.94,v)*(1-.37*b(1.46,2.73,v))*(1-b(4.02,6.15,v)),b(.85,1.61,v)*(1-b(2.46,4.65,v)),Math.exp(-((v-1.63)**2)*18)+.54*Math.exp(-((v-3.69)**2)*6)),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArrays(e.TRIANGLE_STRIP,0,4)),v>1.54&&(l(r,p,h,m),e.blendFuncSeparate(e.ONE,e.ONE,e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArrays(e.POINTS,0,v<3.48?12960:21360),v<4.1&&f(p,h,m,1,13),v>3.48&&v<6.15&&f(p,h,m,2,32)))}function u(p,h,m){p.t<=0||p.t>2.32||(l(o,p,h,m),e.drawArrays(e.POINTS,0,8520),p.t<1.88&&f(p,h,m,0,2),l(n,p,h,m),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,3))}return{sky:d,meet:u}}var ga=`
in vec4 light;
out vec4 color;
void main(){
  vec2 q=gl_PointCoord*2.-1.;
  float d=dot(q,q);
  float a=light.a>.5?exp(-d*18.)+.17*exp(-d*4.):1.-smoothstep(.03,.98,d);
  color=vec4(light.rgb*a,light.g*a*.59);
}`;var ka=`
layout(location=0) in vec3 grid;
layout(location=1) in vec4 center;
layout(location=2) in vec4 pose;
layout(location=4) in vec2 timing;
uniform vec4 bounds;
uniform vec4 clock; // ambient, camera angle, scale, spread
uniform vec4 passageLens; // align, focal travel, petal release, transmitted light
uniform vec3 root;
uniform float age;
#ifdef SPARKS
uniform float fineStart;
layout(location=3) in vec3 seed;
out vec4 radiant;
#endif
out vec3 local;
out vec4 pigment;
out vec3 uv;
flat out vec2 stage;
const float TAU=6.2831853;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void main(){
 float t=clock.x, open=pose.x, k=grid.z,opening=timing.x;
 float u=grid.x,v=grid.y,id=pose.w;
 float hero=1.-step(1.,id);
#ifdef SPARKS
 // Eleven of the existing grains travel on alternating lips. Compute
 // their UV positions before the fold, so even the glints are occluded.
 bool guide=hero>.5&&age>1.41&&age<3.55&&gl_VertexID<11;
 float passage=0.;
 if(guide){
   k=float(gl_VertexID*2+1);
   passage=age-(1.71+.066*k+.052*cos(8.*k));
   v=.997;
   u=mix(-.52,.53,smoothstep(-.26,.26,passage));
 }
#endif
 float f=(k+1.)/22.;
 float phase=k*2.39996+id*5.2;
 float variation=sin(k*82.7+id*93.);
 // The cup closes around the incoming stars. Each lip then unrolls
 // on its own hinge. Mesh and stardust use exactly the same coordinates.
 float macro=hero*smoothstep(.0,.94,age)*(1.-smoothstep(3.1,3.77,age));
 float hinge=1.43+.72*f+.085*variation+.058*u;
 float unfurl=smoothstep(hinge,hinge+.78+.12*f+.035*sin(phase),age);
 float flex=sin(unfurl*3.14159)*macro;
 open=mix(open,.39+.61*unfurl,macro);
 float spiral=1.-smoothstep(.08,.5,f);
 float arc=1.48-.55*f+.81*spiral+.15*variation;
 float a=k*2.39996+u*arc+(1.-v)*.62+.21*variation+.39*f*sin(id*8.1);
 // Fold the narrow side margins under the neighbouring petal, with
 // different tension on the leading and trailing edges.
 float corner=pow(abs(u),2.65);
 float tuck=smoothstep(.68,1.,abs(u))*(.92+.23*u+.13*variation);
 float roll=smoothstep(.69,1.,v);
 float r=.046+pow(f,1.24)*.94;
 float breath=sin(t*1.12+phase+.85*u);
 float edge=sin(u*5.+phase)*.04+.018*sin(u*9.+phase)+.009*sin(18.*u+phase)
           +.005*sin(27.*u-phase)+.014*breath;
 float rise=.89-.305*f;
 float radius=r*(.28+.57*v+.15*roll+.105*u-.135*corner+edge*roll);
 radius-=r*roll*tuck*.078;
 radius*=mix(.84,.26,f)*(1.-open)+open;
 float z=-.54+v*(rise+.18)+.226*f*sin(3.14159*v)-.066*f*roll;
 z-=.097*tuck*v*v*(.6+.4*f);
 z+=v*(-.15*corner-.045*u+roll*(edge+.016*breath))+.072*variation*v;
 z+=v*.085*f*sin(4.*u+phase+id);
 z-=roll*f*.043*exp(-35.*u*u);
 z+=(1.-open)*f*v*.52;
 // A thin petal curls back along its lip. It also twists about the stem.
 z-=.086*pow(v,6.)*(.5+.5*cos(u*5.+phase))*f;
 a+=.27*spiral*v*u+.02*sin(t*1.24+phase)*roll;
 // Round the receptacle under the folded petals during the close-up.
 float cup=macro*(1.-unfurl);
 z+=cup*(.50*(1.-smoothstep(-.15,.86,v))+.055*f);
 radius+=cup*f*.142*sin(3.14159*v);
 a+=macro*(.46*(1.-unfurl)+.23*flex*u)*v;
 radius+=flex*f*v*(.12*roll+.038);
 z+=flex*v*f*(.15*(1.-roll)-.085*roll+.04*u);
 // The live central rose becomes the doorway. Each lip rolls out
 // before its base, with the gold-angle spiral preserved in the dust.
 float alignFace=passageLens.x*hero;
 float travel=passageLens.y;
 float release=passageLens.z;
 vec2 hingeShift=vec2(0.);
 if(alignFace>0.){
   // Uncurl individual petals. The near edge overtakes the base on
   // one side, so the passage follows the spiral instead of a circle.
   float lag=.87+.19*variation+.17*cos(phase*1.61);
   float slip=release*mix(lag,1.17,release*release);
   float petal=pow(slip,1.71);
   float scallop=.96+.16*f+.29*u+.19*corner-.21*v+.14*sin(phase+2.*u);
   a+=.16*alignFace+.31*travel+slip*(.32+.065*v+.19*variation);
   float hingeDir=a-.84*u*arc-.42*(1.-v)+.18*variation;
   hingeShift=petal*(.49+.11*variation)*vec2(cos(hingeDir),sin(hingeDir));
   radius+=petal*(scallop*.64+.1);
   z+=.48*slip*(v-.43)*cos(phase+u)+.11*slip*variation;
 }
 vec3 p=vec3(cos(a)*radius,sin(a)*radius,z);
 p.xy+=hingeShift;
 p.xy=rot(pose.w+sin(t*.58+id)*.03)*p.xy;
 p.yz=rot((pose.y+sin(t*.75+id)*.044)*(1.-alignFace))*p.yz;
 p.xz=rot(-pose.z*(1.-alignFace))*p.xz;
 vec3 c=center.xyz;
 vec3 world=p*center.w+c;
 world.xz=rot(clock.y)*world.xz;
 // The lens and the mesh share the perspective divide. Let the outer
 // blossoms slip out of frame while the centre alone comes into focus.
 float magnify=1.+3.42*travel*travel;
 world.xy*=1.+(1.-hero)*travel*1.76;
 float scale=clock.z*magnify*1830./(1830.-world.z*clock.z);
 vec2 screen=root.xy+world.xy*scale;
 gl_Position=vec4(screen.x/bounds.x,-screen.y/bounds.y,-world.z/1300.,1.);
 local=p;
 uv=vec3(u,v,f);
 pigment=vec4(.5+.5*sin(id*2.8),variation,phase,world.z);
 // Each blossom has its own gathering phase, including the second
 // entrance beside the letter. Keep the first close-up on its original cue.
 float elapsed=age-opening;
 float bloomTime=mix(elapsed*1.19,age,hero);
 if(age>0.&&age<6.){
   float arrival=mix((age-timing.y)*1.94,age+smoothstep(.0,1.52,age)*(age-3.14)*.57,hero);
   bloomTime=mix(arrival,bloomTime,smoothstep(4.9,6.,age));
 }
 stage=vec2(bloomTime,hero);
#ifdef SPARKS
 // Identical surface and camera to the flower. Mid-air grains are drawn
 // along a curved, depth-varying path, then lock onto the moving petal.
 float life=fract(seed.x+t*(.17+.089*seed.z)+.73*opening);
 float delay=seed.y*.71+f*.63;
 float arrival=smoothstep(delay,delay+1.47,bloomTime);
 float haze=1.-smoothstep(1.,4.1,bloomTime);
 float settled=mix(1.,smoothstep(1.89,3.02,age),hero);
 float sweep=(1.-arrival)*smoothstep(.0,.66,bloomTime);
 float afloat=step(.64,seed.z);
 float lift=smoothstep(.0,.78,bloomTime)*(1.-smoothstep(.6+f*.29,1.56+f*.7,bloomTime));
 float distanceLeft=afloat*max(.94*sweep,life*life*(.26+.74*haze));
 distanceLeft+=lift*step(.25,seed.z)*(1.-afloat)*.123*seed.y*f;
 float curve=distanceLeft*(1.61+.43*seed.y);
 float bearing=(floor(seed.x*6.)+.27*fract(seed.x*6.))*TAU/6.+.27*t+curve+opening*7.;
 float radial=(.65+.45*seed.y)*distanceLeft;
 vec3 flight=vec3(cos(bearing)*1040.,sin(bearing)*590.+230.,sin(2.*bearing)*480.);
 flight*=radial*mix(.21,1.,hero);
 flight.xy+=vec2(17.*sin(phase+2.*t),12.*cos(phase+2.*t))*distanceLeft;
 // A few grains peel off a petal and rise in the surrounding air.
 // They fade before the cycle resets to the same point on the lip.
 float flying=step(.942,seed.z)*settled;
 vec3 drift=vec3(cos(bearing)*137.,-207.+sin(bearing)*103.,90.+73.*seed.y);
 flight=mix(flight,drift*life*life,flying);
 flight*=1.-.67*macro;
 // A loose cloud of grains straddles the lip, riding the curl rather
 // than following the camera. Some gather in little drifting wisps.
 vec3 scatter=fract(seed.yzx*vec3(13.67,27.31,8.19)+seed.zxy*3.61+id*.417);
 float lip=smoothstep(.73,1.,v);
 float plume=pow(scatter.z,2.17);
 float breeze=.5+.5*sin(6.3*u+phase+.77*t);
 bool fine=float(gl_VertexID)>=fineStart;
 float span=center.w*(.008+lip*(.039+plume*(.096+.124*breeze)))*(.32+.68*f);
 vec2 wind=vec2(sin(phase+u*3.2+t*.67),cos(u*4.6-phase+t*.91));
 vec3 offset=vec3(2.*scatter.xy-1.+wind*.76*plume,2.*fract(seed.y*17.4)-.75);
 if(fine)span*=1.+.42*plume;
 flight+=span*offset*(1.-smoothstep(.04,.28,distanceLeft));
 if(guide)flight=vec3(0.);
 world+=flight;
 float perspective=1830./(1830.-world.z*clock.z);
 screen=root.xy+world.xy*clock.z*perspective*magnify;
 gl_Position=vec4(screen.x/bounds.x,-screen.y/bounds.y,-(world.z+2.5+5.*seed.z)/1300.,1.);
 float rim=smoothstep(.76,.982,v);
 float awake=.5+.5*sin(3.7*t+phase+seed.y*66.);
 float glint=pow(awake,6.);
 float crest=exp(-19.*pow(abs(f-.51*bloomTime+.24),2.));
 float grain=(.84+1.38*seed.y+glint*.69+rim*.31)*clamp(center.w*.0073,.42,1.15);
 float halo=step(.984,seed.y);
 float size=mix(grain,grain*(2.25+2.2*glint),halo);
 float intensity=mix(.42,.81,hero)*(.32+.54*awake+.47*rim+crest*.39);
 intensity*=mix(.39+.11*glint,.94,haze)*smoothstep(4.,51.,center.w);
 intensity*=mix(1.,(.31+.68*f)*mix(.46,1.,haze),hero);
 // The petals stay particulate at full bloom. Cooler outer flowers and
 // dense, warm rolled edges catch a moving glimmer as the bouquet turns.
 float brush=pow(max(0.,cos(2.3*u+phase+t*1.55)),8.);
 float flicker=.36+.29*awake+.71*glint+.46*rim+.41*crest+.46*brush;
 float depth=smoothstep(-135.,115.,center.z);
 float power=mix(.40,.70,depth)*(.27+.73*f)*flicker;
 power*=mix(1.,.51+.25*f,hero);
 power*=mix(.70,1.,smoothstep(.38,.95,clock.z*bounds.z));
 power*=mix(.61,1.,smoothstep(.0,1.,open));
 power*=mix(.57,1.,smoothstep(6.,74.,center.w));
 intensity=mix(intensity,power,settled);
 size*=mix(1.,1.16+.31*brush-.13*hero,settled);
 intensity*=smoothstep(.08,.56,clock.z*bounds.z)*.81+.19;
 float floating=mix(.31,1.,hero)*(.24+.52*awake)*smoothstep(3.,62.,center.w);
 intensity=mix(intensity,floating,afloat*smoothstep(.04,.2,distanceLeft));
 intensity=mix(intensity,(.24+.58*awake)*smoothstep(12.,80.,center.w),flying);
 if(age>0. && age<5.72 && hero<.5)intensity*=smoothstep(5.,51.,center.w);
 size+=flying*life*(2.3+glint);
 float flowFade=1.-smoothstep(.61,1.,life);
 intensity*=mix(1.,mix(flowFade,1.,smoothstep(.02,.53,sweep)),afloat);
 float ignition=exp(-28.*pow(abs(age-hinge-.32),2.))*macro;
 intensity*=1.-macro*(.36+.42*afloat)*(1.-.62*unfurl);
 intensity*=1.-.30*macro*unfurl;
 intensity+=ignition*rim*(.16+.19*glint);
 size*=1.-.23*macro;
 // A minority of the dust is out of focus. Lower its peak energy
 // as its footprint grows so a distant flower never becomes a white disc.
 float veil=step(.77,fract(seed.x*19.37+seed.z*7.12))*step(seed.y,.982)*(1.-afloat);
 size*=1.+veil*(1.68+1.45*plume)+.26*plume*lip;
 intensity*=mix(1.,.103,veil)*(.73-.10*rim+.167*glint)*(.91-.062*plume);
 // Damp the core of the cluster when the other roses first gather.
 intensity*=1.-.26*hero*smoothstep(3.05,3.9,age)*(1.-smoothstep(4.1,5.48,age));
 vec3 hue=mix(vec3(1.,.21,.37),vec3(1.,.785,.72),.2+.5*seed.x+.19*rim);
 hue=mix(hue,vec3(.62,.56,1.),settled*(.54-.39*depth)*(.57+.43*sin(id)));
 hue=mix(hue,vec3(.44,.87,1.),step(.875,seed.x)*(.58+distanceLeft*.34));
 hue+=vec3(.08,.23,.22)*glint;
 hue=mix(hue,mix(vec3(.36,.77,1.),vec3(1.,.75,.4),unfurl),macro*(.56-.3*unfurl+.32*ignition));
 // Preserve the old points and interleave smaller, softer highlights.
 // Small flowers reach the one-pixel limit, so attenuate those by energy.
 if(fine){
   halo=0.;
   float sheen=smoothstep(.48,.98,brush)*rim;
   size=grain*(.68+.32*sheen+.19*plume);
   intensity*=mix(.42,.73,smoothstep(.32,.94,clock.z*bounds.z))*(.64+.31*rim+.48*sheen+.32*plume);
   hue=mix(hue,vec3(1.,.79,.61),.24*rim+.28*sheen);
 }else intensity*=mix(.89,.942,hero);
 // Protect the overlaps at full bloom. Keep grazing highlights on the
 // lips but let the darker folds show through the luminous centre.
 float crowd=1.-smoothstep(.12,.86,length(world.xy*vec2(.00185,.00242)));
 float full=smoothstep(3.42,5.08,age)*(1.-smoothstep(12.,18.6,age));
 intensity*=1.-full*(.035+.29*crowd)*(.99-.42*glint);
 gl_PointSize=clamp(size*bounds.z*perspective*clock.z*(1.+.59*travel),1.,47.);
 intensity*=1.-.29*travel;
 radiant=vec4(hue*intensity*root.z,halo);
 if(guide){
   float glimmer=exp(-55.*passage*passage);
   gl_PointSize=max(1.,bounds.z*glimmer*(99.+96.*f));
   radiant=vec4(vec3(1.,.8,.49)*glimmer*1.12,2.);
 }
#endif
}`,pr=`
in vec3 local;
in vec3 uv;
in vec4 pigment;
flat in vec2 stage;
uniform vec4 passageLens;
uniform vec4 clock;
uniform vec3 root;
uniform float age;
out vec4 color;
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);
 return fract((q.x+q.y)*q.z);
}
void main(){
 vec3 n=normalize(cross(dFdx(local),dFdy(local)));
 if(n.z<0.)n=-n;
 float u=uv.x,v=uv.y,k=uv.z,phase=pigment.z,t=clock.x;
 float bright=.5+.5*dot(n,normalize(vec3(-.41,-.62,.74)));
 float fresnel=pow(1.-abs(n.z),2.);
 float dl=max(fwidth(v),.0001);
 float tip=1.-smoothstep(.004,.044+dl*.75,1.-v);
 float fold=smoothstep(.49,1.,v);
 float facing=smoothstep(-.85,.72,local.z);
 float groove=sin(141.*u+9.*sin(15.*u+phase)+v*7.+3.*sin(v*4.+u*18.));
 // Warm light passes through a band of silk rather than tracing its outline.
 float translucency=.58+.18*sin(phase+u*5.8)+.12*sin(u*11.6+phase*2.-.31*t)+.12*bright;
 float glow=exp(-9.7*(1.-v))*(.48+.52*translucency);
 float side=1.-smoothstep(.0,.062+fwidth(u),1.-abs(u));
 vec3 inner=vec3(.235,.019,.104);
 float dye=clamp(pigment.x+.13*pigment.y+.14*sin(phase+u*3.),0.,1.);
 vec3 red=mix(vec3(.895,.205,.288),vec3(.985,.425,.611),dye);
 float deep=clamp(.48+.34*bright+.14*facing+.082*pigment.y-.14*u*u,0.,1.);
 vec3 c=mix(inner,red,smoothstep(.37,.98,v))*deep;
 float light=.5+.5*cos(u*3.+1.5*phase);
 c+=vec3(.24,.14,.15)*pow(fold,3.)*(.22+light);
 c+=vec3(.12,.13,.15)*fresnel*fold;
 c+=vec3(.24,.29,.24)*glow;
 c+=vec3(.05,.035,.037)*groove*.42*fold;
 c+=vec3(.08,.135,.28)*(1.-smoothstep(-180.,180.,pigment.w))*.51;
 // Tiny crystalline glints are anchored to the petal's own UV surface.
 vec2 st=vec2(u*(17.+42.*k),v*54.);
 vec2 cell=floor(st);
 float j=hash(cell+phase),w=hash(cell.yx+phase+100.);
 float d=length(fract(st)-.13-.74*vec2(j,w));
 float glitter=(1.-smoothstep(.03,.092+min(.13,dl*3.),d))*smoothstep(.74,.95,j);
 float twinkle=.65+.35*sin(w*44.+t*2.6);
 c+=vec3(.92,.83,.62)*glitter*twinkle*(.14+.75*v);
 float dust=hash(floor(st*5.));
 c+=vec3(.84,.77,.66)*((dust-.5)*.105+step(.966,dust)*twinkle*.57)*v;
 float accent=pow(max(0.,cos(u*2.1-phase+1.74*t)),6.);
 c=mix(c,vec3(1.,.87,.74)+accent*.24,clamp(tip*(.085+.078*bright)+side*v*.052,0.,1.));
 c+=glow*accent*vec3(.38,.37,.22);
 // A travelling wave fills the initially translucent rose with colour,
 // from the tightly wound centre towards the outermost petals.
 float localAge=stage.x;
 float arriving=1.-smoothstep(.45+k*1.52,1.7+1.47*k,localAge);
 float ripple=pow(max(0.,cos(phase+u*4.+clock.x*1.63)),4.);
 vec3 ember=vec3(.17,.028,.112)+red*(.31+.14*bright)*fold;
 ember+=vec3(.56,.278,.32)*(glow+.12*side*v);
 ember+=vec3(.42,.33,.26)*pow(v,5.)*ripple;
 c=mix(c,ember,arriving*.96);
 c+=vec3(1.,.4,.46)*(.56+.44*accent)*pow(v,16.)*.21;
 float lift=smoothstep(.0,.75,localAge)*(1.-smoothstep(.76+k*.39,1.75+k*.69,localAge));
 float density=(1.-arriving*.29)*(1.-lift*.945);
 float settled=mix(1.,smoothstep(1.89,3.02,age),stage.y);
 // Light is concentrated on the curled edge. Leave dark blue-violet
 // pockets between the luminous faces so adjacent roses remain distinct.
 float under=smoothstep(-180.,130.,pigment.w);
 vec3 shade=mix(vec3(.086,.037,.161),vec3(.195,.026,.096),under);
 vec3 silk=shade+mix(vec3(.37,.147,.375),red*.68,under)*smoothstep(.38,1.,v)*(.38+.47*bright);
 silk+=vec3(.104,.077,.102)*fresnel*fold;
 silk+=vec3(.165,.107,.103)*pow(fold,2.)*(.2+light);
 silk+=vec3(.59,.355,.335)*(glow*(.55+ripple*.29)+.09*side*v);
 silk+=vec3(.86,.77,.68)*(tip*.11*translucency+glitter*twinkle*.59)*v;
 silk+=vec3(1.,.59,.76)*twinkle*step(.944,dust)*.46*v;
 c=mix(c,silk,settled);
 density=mix(density,(.74+.15*glow-.19*arriving)*(1.-.74*lift),settled);
 if(stage.y>.5 && age>0. && age<3.8){
   float hush=smoothstep(.0,.94,age)*(1.-smoothstep(1.53,2.49,age));
   float trail=age-1.50-.88*k-.11*u-.055*pigment.y;
   float heat=exp(-15.*trail*trail);
   float line=glow+.14*side*v;
   vec3 moon=shade*.65+mix(vec3(.14,.02,.13),vec3(.17,.12,.36),k)*fold;
   moon+=mix(vec3(1.,.27,.54),vec3(.39,.68,1.),k)*line*(.68+.35*ripple);
   c=mix(c,moon,.78*hush);
   c+=mix(vec3(.36,.74,1.),vec3(1.,.57,.28),smoothstep(-.23,.17,trail))*heat*(line*1.13+.235*fold);
   float silkLight=smoothstep(1.7,2.47,age)*(1.-smoothstep(3.34,3.8,age));
   c*=1.-.24*silkLight*(1.-glow);
   c+=silkLight*vec3(.19,.54,.81)*fresnel*fold*.36;
   density=max(density,.69*hush+.16*heat);
 }
 // The feather and pigment noise live on the petal, not the screen.
 // Grains floating over the silhouette fill the gaps between folded layers.
 float feather=mix(.038,.078,k)*(1.+.38*sin(7.*u+phase)+.21*sin(16.*u+phase));
 float top=smoothstep(-.012,feather,1.-v+(dust-.5)*feather*.81);
 float flank=smoothstep(-.008,.14+dl*.44,1.-abs(u)+(j-.5)*.035);
 float velvet=.078*(dust-.5)+.038*(j-.5)+.024*groove;
 // A soft band of transmitted colour sits just inside each turned lip.
 float curl=(1.-v-.052-.021*sin(phase+u*8.))/.10;
 float blush=exp(-curl*curl)*(.32+.68*translucency);
 c+=vec3(.213,.184,.15)*blush*(.49+.51*settled);
 density*=mix(.25,1.,top)*mix(.085,1.,flank);
 c+=vec3(.98,.71,.64)*(velvet+.055*sin(6.2*u+phase+1.3*v))*fold;
 if(passageLens.x>0.){
   float backlight=passageLens.w*stage.y;
   float lit=backlight*(.34+.66*fold)*(.52+.48*bright);
   vec3 petalLight=mix(vec3(.36,.20,.55),vec3(1.,.48,.56),translucency);
   c+=lit*petalLight*.49+backlight*vec3(.47,.29,.18)*(glow+.22*blush);
   float escape=passageLens.z;
   float lining=1.-smoothstep(0.,.46,v);
   float rimLight=exp(-11.*v)+.38*exp(-7.*(1.-abs(u)));
   vec3 oyster=mix(vec3(.38,.17,.35),vec3(.96,.46,.52),.5+.5*cos(phase+3.*u));
   c+=escape*(lining*oyster*.65+(.46+.39*ripple)*rimLight*vec3(.83,.57,.44));
   float base=smoothstep(.0,.065+.07*escape,v);
   float fineFeather=mix(1.,base,smoothstep(.0,.44,escape));
   density=mix(density,.93*top*flank,passageLens.y*.69)*fineFeather;
 }
 color=vec4(c*root.z*density,root.z*density);
}`,La=`
in vec4 radiant;
out vec4 color;
void main(){
 vec2 q=gl_PointCoord*2.-1.;
 float d=dot(q,q);
 if(d>1.)discard;
 float w=radiant.w>.5?exp(-d*25.)+.18*exp(-d*4.):1.-smoothstep(.025,1.,d);
 if(radiant.w>1.5){
   vec2 xy=abs(mat2(.924,.382,-.382,.924)*q);
   float rays=exp(-min(xy.x,xy.y)*64.)+.41*exp(-abs(xy.x-xy.y)*70.-7.*d);
   w=exp(-d*170.)*2.+.36*exp(-d*12.)+rays*pow(1.-sqrt(d),2.)*2.;
 }
 color=vec4(radiant.rgb*w,.68*radiant.r*w);
}`,Qa=`
layout(location=0) in vec3 grid;
layout(location=1) in vec4 center;
layout(location=2) in vec4 pose;
uniform vec4 bounds;
uniform vec4 clock;
uniform vec3 root;
uniform float kind;
#ifdef SPARKS
layout(location=3) in vec3 seed;
out vec4 radiant;
#endif
out vec4 detail;
out vec3 normalPos;
out vec2 tex;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
// The flower, binding and cut end are distinct constraints. Both the
// skin and the particles sample this curve, as do the little leaf stalks.
vec3 branch(vec3 head,float n,float u){
 float t=clock.x,w=clock.w;
 float id=n*2.39996;
 float bend=sin(3.27*id+.47),twist=cos(1.53*id-.38);
 float wind=sin(.99*t-.003*head.x)+.42*sin(.77*t+id);
 vec2 slot=vec2(cos(id+.31),sin(id+.31))*sqrt(n/24.)*27.5*w;
 vec3 knot=vec3(slot.x,397.*mix(.326,1.,w),36.+slot.y);
 // A hand-tied bunch has a small spiral through the binding. Keep the
 // tangent continuous at the ribbon even while the bouquet is unfolding.
 vec2 fall=w*(vec2(slot.y,-slot.x)*.83-.084*head.xz+
             vec2(-9.+11.*bend,5.*twist));
 float lengthBelow=mix(.326,1.,w)*(145.-w*(6.-22.*sin(id*2.17-.81)-13.*twist+9.*abs(head.x)/410.));
 vec3 axis=vec3(fall.x,lengthBelow,fall.y);
 vec3 p;
 if(u<=.7){
   float h=u/.7,r=1.-h;
   float arch=w*(1.-smoothstep(92.,212.,head.y));
   vec3 a=mix(head,knot,.31);
   a.x+=w*(-.221*head.x+39.*bend+9.*wind);
   a.z+=w*31.*twist-arch*64.;
   vec3 b=knot-axis*min(1.24,.47*(knot.y-head.y)/lengthBelow);
   p=r*r*r*head+3.*h*r*r*a+3.*h*h*r*b+h*h*h*knot;
   float arc=16.*h*h*r*r;
   p.z-=arch*94.*arc;
   p.x+=w*arc*(9.*sin(id+3.7*h)+11.*twist+4.*wind);
 }else{
   float h=(u-.7)/.3;
   vec2 curl=vec2(19.*twist+9.*bend+6.*wind,14.*bend-7.*twist);
   p=knot+axis*h;
   p.xz+=w*h*h*(curl+slot*.26+vec2(7.*sin(id+2.9*h),0.));
 }
 // The single flower bends gently with the weight of its head.
 p.x+=(1.-w)*((17.+3.*wind)*sin(u*4.14)+6.*sin(u*7.5+.36*wind));
 return p;
}
void main(){
 float t=clock.x,u=grid.y,v=grid.x,side=pose.x;
 const float tie=397.;
 const float tieDepth=36.;
 float spread=clock.w;
 float lengthScale=mix(.326,1.,spread);
 vec3 p;
 float illum=0.,tint=0.;
#ifdef SPARKS
 // Follow the same bent stem, vein or silk seam as the mesh below.
 // Most motes are anchored, while a few drift along the actual surface.
 float offset=dot(pose,vec4(.113,.27,.36,.97));
 float moving=step(.82,seed.x);
 float speed=kind<.5?-.174:.087;
 u=fract(u+offset+t*speed*moving);
 if(seed.y<.33)v=sign(v)*(1.-.105*abs(v));
 else if(kind==1.&&seed.y>.77)v*=.064;
#endif
 if(kind==0.){
   float id=side*2.39996;
   float sway=sin(id*3.27+.47);
   float radius=mix(3.67,5.84,pose.z)*(.96+.052*sin(id+u*5.));
   float node=1.-smoothstep(.0,.041,abs(u-.51-.083*sway));
   radius*=.83+.17*smoothstep(.05,.48,u)+.086*node-.18*smoothstep(.75,1.,u);
   p=branch(center.xyz,side,u);
   float roundSide=sqrt(max(0.,1.-v*v));
   p.y+=smoothstep(.956,1.,u)*radius*(.83*v*sway+.4*roundSide);
   p.x+=v*radius;
   p.z+=roundSide*radius;
   illum=roundSide;tint=side;
 }else if(kind==1.){
   bool single=pose.w>5.;
   bool attached=single||pose.w< -1.5;
   float tuck=single?smoothstep(.015,.56,spread):0.;
   float phase=pose.z;
   float flutter=sin(1.02*t+.63*phase-1.12*u);
   float theta=pose.y+.035*flutter*u;
   vec2 dir=vec2(cos(theta),sin(theta));
   float serrate=abs(fract(15.*u+.3*v)-.5);
   float blade=attached?clamp((u-.106)/.894,0.,1.):u;
   float w=pow(max(0.,sin(3.14159*blade)),.84)*center.w*(.216-.072*blade+.016*serrate);
   if(attached)w=max(w,1.75*(1.-smoothstep(.13,.32,u)));
   float twist=(attached?sin(phase)*.52:pose.w)+.17*flutter+.54*sin(u*3.91+phase);
   p=attached?branch(center.xyz,single?0.:phase,pose.x*(1.-.6*tuck)):center.xyz;
   vec3 anchor=p;
   float curve=(.117*sin(3.48*u)*cos(phase)+.047*sin(5.18*u)*sin(phase*4.3));
   p.xy+=dir*center.w*u+vec2(-dir.y,dir.x)*(w*v*cos(twist)+curve*center.w);
   p.y+=u*u*(.075+.046*flutter+.036*cos(phase))*center.w;
   p.z+=w*abs(v)*.42+sin(u*3.14159)*23.+v*w*sin(twist);
   if(attached)p.z+=34.*u;
   if(single)p=mix(p,anchor,.84*tuck);
   illum=twist; tint=pose.z;
 }else{
   float signX=side;
   if(kind==2.){
     // Loose tails, each constructed from a sheet with a rotating cross section.
     float s=u*7.2-t*1.31+signX*.86;
     float h=mix(.42,1.,smoothstep(0.,.4,u));
     float twist=.69*sin(6.*u-t*1.06+signX)+.60*sin(s+.16);
     float strip=43.*h*v*(1.+.21*sin(u*10.));
     float x=749.*u+13.*sin(11.*u)+v*12.*u;
     float y=tie+110.*u+77.*h*sin(s)+48.*sin(4.*u);
     p=vec3(signX*x,y+strip*cos(twist),tieDepth+strip*sin(twist)+sin(s)*64.*h);
     p.x+=signX*v*13.*sin(s)*h;
     illum=cos(twist);tint=s;
   }else if(kind==3.){
     // Loop up and return to the knot, with an opening framed by both edges.
     float arc=u*3.1415926;
     float st=sin(arc),ct=cos(arc);
     float r=(.36+.64*st)*v;
     p=vec3(signX*(234.*st+12.*ct+11.*r*st),
       tie-57.*st-66.*sin(2.*arc)+r*(26.+10.*ct)+6.*sin(t+side)*st,
       tieDepth+st*12.-ct*41.+r*28.*st);
     illum=ct;tint=side*3.+u*9.;
   }else{
     p=vec3((u-.5)*(100.-9.*v*v)+v*4.,tie-5.+v*34.*(1.-.14*sin(u*3.14))+(u-.5)*8.,tieDepth+22.+35.*sin(u*3.14));
     illum=sin(u*3.14);tint=u*3.14;
   }
 }
 normalPos=p;
 if(kind==1.&&pose.w<5.&&pose.w> -1.5)p.xy*=mix(.4,1.,clock.w);
 if(kind>=2.){
   p.xy=vec2(0.,tie*lengthScale)+(p.xy-vec2(0.,tie))*spread;
   p.z=mix(tieDepth,p.z,spread);
 }
 p.xz=rot(clock.y)*p.xz;
 float scale=clock.z*1830./(1830.-p.z*clock.z);
 vec2 screen=root.xy+p.xy*scale;
 gl_Position=vec4(screen.x/bounds.x,-screen.y/bounds.y,-p.z/1300.,1.);
 detail=vec4(kind,illum,tint,pose.w);
 tex=vec2(u,v);
#ifdef SPARKS
 float w=clock.w;
 float seam=smoothstep(.8,.98,abs(v));
 float loose=step(.847,seed.z);
 float dance=seed.x*55.+offset*12.+t*(1.7+seed.y*1.5);
 float wink=pow(.5+.5*cos(dance),5.);
 float ripple=pow(.5+.5*cos(8.*u+offset+speed*t*47.),6.);
 float mask=smoothstep(0.,.072,u)*(1.-smoothstep(.89,1.,u));
 float light=(.24+.56*wink+.19*seed.z+.24*ripple+.21*seam)*mask;
 float size=1.03+1.21*seed.z+1.3*wink+.66*seam;
 vec3 gold=vec3(1.,.71,.46);
 vec3 pink=vec3(1.,.36,.63);
 vec3 blue=vec3(.47,.78,1.);
 vec3 hue;
 if(kind==0.){
   hue=mix(vec3(.51,.89,.78),mix(gold,pink,.43),.49+.39*cos(offset+u*4.));
   light*=pose.w*(.45+.30*abs(v))*(1.-.36*smoothstep(.9,1.,u));
   light*=.28+.72*smoothstep(.0,.18,abs(u-.70));
 }else if(kind==1.){
   hue=mix(blue,vec3(.96,.86,.91),seed.x);
   light*=(pose.w< -1.5?.53:.82)*(pose.w>5.?1.-smoothstep(.14,.56,w):w);
 }else{
   hue=mix(pink,vec3(1.,.87,.78),seed.z);
   hue=mix(hue,blue,.6*step(.85,seed.x));
   light*=smoothstep(.16,.98,w)*(.57+.42*seam);
   if(kind==2.)light*=1.-smoothstep(.67,1.,u);
 }
 vec2 drift=vec2(sin(dance*.49),cos(dance*.43+u*6.));
 screen+=drift*loose*scale*(2.+19.*wink+5.*seed.y);
 gl_Position=vec4(screen.x/bounds.x,-screen.y/bounds.y,-(p.z+2.+seed.z*4.)/1300.,1.);
 float halo=step(.967,seed.y);
 gl_PointSize=clamp(size*scale*bounds.z*(1.+halo*2.44),1.,26.);
 radiant=vec4(hue*light*root.z,halo);
#endif
}`,hr=`
in vec4 detail;
in vec3 normalPos;
in vec2 tex;
uniform vec4 clock;
uniform vec3 root;
out vec4 color;
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.0671,.005837))));}
void main(){
 float u=tex.x,v=tex.y;
 float kind=detail.x,s=detail.z,lum=detail.y;
 float grain=hash(floor(normalPos.xy*.98));
 float rim=smoothstep(1.-min(.3,1.32*fwidth(v)),1.,abs(v));
 vec3 c;
 float a=1.;
 if(kind<.5){
   float warm=.45+.34*sin(s*4.11+.83);
   float fibre=.5+.5*sin(v*17.+s+1.14*sin(u*12.+s));
   vec3 bark=mix(vec3(.157,.40,.422),vec3(.58,.331,.337),warm);
   c=mix(vec3(.074,.084,.181),bark,.81*lum+.08*fibre);
   float gloss=exp(-abs(v+.27+.19*sin(u*6.+s))*4.4);
   c+=vec3(.91,.78,.63)*(.31*gloss+.088*rim)*(.66+.30*sin(u*14.+s));
   c*=.69+.31*smoothstep(.02,.121,abs(u-.70));
   c+=grain*.047+step(.987,grain)*.28;
   float fade=smoothstep(.9+.032*sin(s*2.38),1.,u);
   a=detail.w*(.43+.39*lum)*(1.-.69*fade);
 }else if(kind<1.5){
   float mid=exp(-abs(v)*18.);
   float nerve=exp(-18.*abs(fract(8.*u-.61*abs(v)-.28*v*v+.3*sin(6.*u))-.5));
   c=mix(vec3(.069,.145,.228),vec3(.25,.51,.54),.46+.4*sin(s+u*3.+lum*2.7+v));
   c+=vec3(.29,.064,.216)*smoothstep(.3,1.,u);
   c+=(.41*mid+.16*nerve+.28*rim+.096*grain)*vec3(.91,.72,.48);
   c+=step(.967,grain)*.48;
   a=(.54+.15*rim)*(detail.w>5.?1.-smoothstep(.14,.56,clock.w):clock.w);
 }else{
   vec3 n=normalize(cross(dFdx(normalPos),dFdy(normalPos)));
   float silk=sin(v*7.+s*.25)*.12+pow(abs(n.z),4.)*.22;
   float spec=pow(abs(dot(n,normalize(vec3(-.2,.29,.92)))),13.);
   float seam=exp(-abs(v)*5.)*.22;
   c=mix(vec3(.77,.18,.43),vec3(1.,.61,.77),.5+.45*lum);
   c+=vec3(1.,.8,.68)*(silk+spec*.38+seam+.52*rim+.05*grain);
   c+=step(.974,grain)*.45;
   a=kind<2.5?.21+.09*lum:kind<3.5?.45:.68;
   c=mix(c,vec3(.48,.11,.45),.27-.16*rim);
   a+=.4*rim+.06*grain;
   if(kind<2.5)a*=1.-smoothstep(.77,1.,u);
   if(kind>3.5)c+=.105*cos(u*29.+.4*sin(v*2.))-.19*abs(v);
 }
 a=clamp(a,0.,1.)*root.z;
 color=vec4(c*a,a);
}`;function Dt(e,t,o,n=1,a=0,s=!1,r=a){let c=[],i=[];if(a){let u=re(5256+r);for(let p=0;p<a;p++){if(!s){c.push(2*u()-1,u(),0);continue}let h=u()**.7,m=Math.floor(22*h),y=u()<.17?1-.102*u()**1.37:1-.64*u()**1.57;c.push(2*u()-1,y,m)}}else for(let u=0;u<n;u++)for(let p=0;p<=o;p++)for(let h=0;h<=t;h++){let m=c.length/3;c.push(2*h/t-1,p/o,u),h*p>0&&i.push(m-t-2,m-t-1,m,m-t-2,m,m-1)}let{vao:l}=je(e,c,[3]);a?(e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,Float32Array.from({length:a*3},re(8721)),e.STATIC_DRAW),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,3,e.FLOAT,!1,12,0)):(e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(i),e.STATIC_DRAW));let f=s?10:8,d=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,f*64*4,e.DYNAMIC_DRAW);for(let u=1;u<=2;u++)e.enableVertexAttribArray(u),e.vertexAttribPointer(u,4,e.FLOAT,!1,f*4,16*(u-1)),e.vertexAttribDivisor(u,1);return s&&(e.enableVertexAttribArray(4),e.vertexAttribPointer(4,2,e.FLOAT,!1,f*4,32),e.vertexAttribDivisor(4,1)),(u,p=a)=>{u.length&&(e.bindVertexArray(l),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferSubData(e.ARRAY_BUFFER,0,new Float32Array(u)),a?e.drawArraysInstanced(e.POINTS,0,p,u.length/f):e.drawElementsInstanced(e.TRIANGLES,i.length,e.UNSIGNED_SHORT,0,u.length/f))}}function mr(e){let{p:t,u:o}=we(e,`
 layout(location=0) in vec4 spark;
 layout(location=1) in vec4 light;
 uniform vec4 bounds;
 out vec4 shade;
 void main(){
  gl_Position=vec4(spark.x/bounds.x,-spark.y/bounds.y,0.,1.);
  gl_PointSize=clamp(spark.z*bounds.z,1.,730.);
  shade=vec4(light.rgb*spark.w,light.w);
 }`,`
 in vec4 shade;
 out vec4 color;
 void main(){
  vec2 q=gl_PointCoord*2.-1.;
  float r=dot(q,q);
  if(r>1.)discard;
  float a;
  if(shade.w<0.)a=exp(-r*4.5)*(1.-r);
  else {
   float h=shade.w;
   vec2 xy=abs(mat2(cos(h),sin(h),-sin(h),cos(h))*q);
   float l=1.-sqrt(r);
   float rays=exp(-min(xy.x,xy.y)*62.)+.53*exp(-abs(xy.x-xy.y)*62.-r*7.);
   a=exp(-r*290.)*2.+exp(-r*17.)*.29+rays*l*l*2.;
  }
  color=vec4(shade.rgb*a,.46*shade.r*a);
 }`),n=new Float32Array(8*1024),{vao:a,buffer:s}=je(e,n,[4,4]);return(r,c)=>{n.set(c),e.useProgram(t),e.bindVertexArray(a),e.uniform4f(o.bounds,...r.bounds),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferSubData(e.ARRAY_BUFFER,0,n,0,c.length),e.blendFuncSeparate(e.ONE,e.ONE,e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArrays(e.POINTS,0,c.length/8)}}var C1=re(2703),br=Array.from({length:360},()=>[C1(),C1(),C1(),C1()]);function vr(e,t){let{t:o,focus:n,lens:a,mist:s}=t,r=b(-1.62,-.6,o)*(1-b(.33,1.05,o));if(!r)return;for(let[h,m,v,y]of br){let w=(m+.39*(o+2.48))%1,g=(52+560*v)/(.31+1.21*(1-w)),Q=h*W+.29*w+.49*a,M=g*P(Q),A=.77*g*x(Q);if(Math.abs(M)>998||Math.abs(A)>577)continue;let T=y>.87,S=Math.sin(j*w)**2,L=(T?12+61*y:3.2+y*12)*(1.15+w*w*1.72),C=S*r*(T?.094:.26+.44*y)*(.68+.32*x(o*5+h*39));e.push(M,A,L,C,1-.47*(y<.26?1:0),.68+.21*v,y<.26?1:.49+.42*m,T||y<.68?-1:Q)}let c=b(-1.48,.11,o),i=-1.2+c*4.32,l=(42+231*n)*(1-c),f=l*P(i),d=l*x(i)-18,u=b(-1.52,-.68,o)*(1-b(.02,.38,o)),p=Math.exp(-((o+.06)**2)*27);e.push(f,d,195+400*p,u*(.24+.28*p),1,.51,.31,-1,f,d,102+163*p,u*.98,1,.86,.55,.26+.23*c,0,0,650,s*.19,1,.41,.24,-1)}function Aa(e){let t=mr(e),o=wa(e),n=Ma(e),a=we(e,ka,pr),s=we(e,Qa,hr),r=we(e,`#define SPARKS
`+ka,La),c=we(e,`#define SPARKS
`+Qa,La),i={base:36e3,total:54e3},l={base:12700,total:16e3},f={base:6400,total:7700},d=Dt(e,0,0,0,i.total,!0,i.base),u=Dt(e,0,0,0,l.total,!0,l.base),p=Dt(e,38,15,22,0,!0),h=Dt(e,20,10,22,0,!0),m=Dt(e,8,40),v=Dt(e,6,56),y=Dt(e,16,74),w=Dt(e,0,0,0,6200),g=[],Q=re(7623),M=[];for(let S=0;S<35;S++){let L=S/35*W,C=P(L),k=x(L),E=132+Q()*124;M.push(C*(317+Q()*96),k*(k>0?113:86),-176-Q()*22,E,0,L+.78*(Q()-.5),S,Q()*1.5-.75)}for(let S of[1,-1])for(let L=0;L<4;L++){let C=.28*L+.06;M.push(S*(91+53*L),203-L*28,-42,164+18*L,0,S>0?C:j-C,L+1,.45*x(L))}for(let S of[-1,1]){let L=S===1?0:j;M.push(63*S,306,-12,146,0,L-S*.49,5,S*.4,96*S,280,-30,149,0,L-S*.09,8,S*.34)}let A=M.length,T=[0,0,0,0,1,0,0,0,0,0,0,0,-1,0,0,0];return S=>{let{t:L,wait:C,time:k,dive:E}=S,{heads:H,cx:R,cy:q,yaw:G,scale:_,spread:V,aim:I,near:B,alpha:Z,k:N,fold:ie,zoom:me}=M1(S);if(Z<.001)return;let F=b(10.28,11.17,L)*(1-b(11.17,12.5,L)),U=[],te=[],ae=[],se=[],Fe=[],Le=[];M.length=A,g.length=0;let Ze=0,be=0;for(let{i:Y,x:d1,y:mt,z:p1,distance:Oo,at:Bo,grow:h1,flowering:At,dx:Ue,dy:Ye,dz:$e,radius:m1,tip:Go,side:X1,delay:K1,d:lr,x1:Ht,y1:Vt,r1:Re}of H){(Y?p1<-65?ae:te:U).push(Ue,Ye,$e,m1,At,Go,X1,Y*2.393+.3,K1,Bo),se.push(Ue,Ye,$e,1,Y,Y%5*.25,Y?.3+.22*x(Y*2.4):.82,h1),!Y&&V<.56&&g.push(Ue,Ye,$e,173,.73,-.58,2,6.4,Ue,Ye,$e,164,.83,3.81,3,6.2,Ue,Ye,$e,114,.9,.09,4,6.6),V>0&&(Y===1&&M.push(Ue,Ye,$e,116,.61,j+.66,Y,-2),Y===2&&M.push(Ue,Ye,$e,101,.594,-.57,Y,-2),Y===11&&M.push(Ue,Ye,$e,77,.53,j+.94,Y,-2),Y===12&&M.push(Ue,Ye,$e,89,.554,-1.07,Y,-2));let vo=Z*h1*(1-b(.01,.6,B));if(L>10.22&&L<17.94){let Ne=ma[Y];if(Y===0&&F>0&&(Fe.push(Ht,Vt,4.2*Re,.26*F,1,.51,.48,-1),Le.push(Ht,Vt,1.6*Re,.76*F,1,.83,.61,.16+.39*F)),Ne>=0){let rt=ba(Ne,L,Ht,Vt,Re),Ct=$1(Ne,L),St=b(-.18,0,Ct)*(1-b(.018,.175,Ct));St>0&&Le.push(rt.x,rt.y,1.74*Re,St*.34,1,.46,.33,-1,rt.x,rt.y,Re*1.16,St*.92,1,.8,.59,.48+Ne*.36+L*.3)}}let cr=3.52+Oo*.0032+.075*K1,jo=Math.exp(-((L-cr)**2)*14),fa=1-(1-b(5.37,6.43,L))*b(0,.68,L);Fe.push(Ht,Vt,4.57*Re,vo*(Y?.137+.23*jo:.58-.281*V-.5*ie-.23*me),1,.34+.18*jo,.58+.29*ie,-1);for(let Ne=0;Ne<7;Ne++){let rt=Ne*2.4+Y*10.1+.16*x(k*.71+Y),Ct=Math.max(0,x(k*(1.6+Ne*.09)+Y*54.1+Ne*1.77))**4;if(Ct<.03)continue;let St=Re*(.78+.16*x(Ne*14+3*Y))*(.52+.48*At),b1=Ht+St*P(rt),v1=Vt+St*x(rt)*.91;Le.push(b1,v1,Re*(.29+.47*Ct),vo*Ct*.93*(.34+.66*fa)*(1-.84*ie),1,.81,.79,.65+.36*x(Y+k*.69))}if(Y&&jo>.015&&Le.push(Ht+d1*Re*.0011,Vt-.31*Re,Re*1.68,vo*jo*.29,1,.49,.39,-1,Ht+d1*Re*.0011,Vt-.31*Re,Re*1.22,vo*jo*.82,1,.84,.58,.16+K1*.33),!Y){let Ne=m1*.505,rt=Go+.044*x(k*.75+.3),Ct=_*1830/(1830-(lr+Ne*P(rt)*P(G-X1))*_);Ze=R+Ct*(Ue*P(G)-$e*x(G)-Ne*P(rt)*x(G-X1)),be=q+Ct*(Ye-Ne*x(rt));let St=.92+.18*x(2.7*k)+.3*x(Math.PI*b(3.3,5.4,L)),b1=Ht+.34*Re,v1=Vt-.45*Re,ua=(.55+.45*b(1.1,3.4,L))*fa;Le.push(b1,v1,Re*1.06*St,(.2-.068*V)*vo*ua,1,.59,.18,-1,b1,v1,Re*1.21*St,(.91-.29*V)*vo*ua,1,.78,.44,.11+.14*x(.9*k))}}function pt(Y){e.useProgram(Y.p),e.uniform4f(Y.u.bounds,...S.bounds),e.uniform4f(Y.u.clock,k,G,_,V),e.uniform3f(Y.u.root,R,q,Z),Y.u.age&&e.uniform1f(Y.u.age,L),Y.u.passageLens&&e.uniform4f(Y.u.passageLens,I,B,E?.peel??0,E?.mist??0)}n.sky(S,Ze,be),B<.6?t(S,Fe):Le.length=0,e.enable(e.DEPTH_TEST),e.depthMask(!0),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),pt(a),p(U),h(te),h(ae);let ht=(1-.986*b(0,.73,L)*(1-b(3.23,4.51,L)))*(1-b(.17,.74,I));if(ht>0&&(pt(s),e.uniform3f(s.u.root,R,q,Z*ht),e.uniform1f(s.u.kind,0),m(se),V<.56&&(e.uniform1f(s.u.kind,1),v(g)),V>.001&&(e.uniform1f(s.u.kind,1),v(M)),o(Y=>{pt(Y),e.uniform3f(Y.u.root,R,q,Z*ht)}),V>.001)){pt(s);for(let Y=2;Y<=4;Y++)e.uniform1f(s.u.kind,Y),y(Y===4?T.slice(0,8):T)}pt(r),e.depthMask(!1),e.blendFuncSeparate(e.ONE,e.ONE,e.ONE,e.ONE_MINUS_SRC_ALPHA);let He=1-.63*N+.63*I;e.uniform1f(r.u.fineStart,Math.floor(i.base*He)),d(U,Math.floor(i.total*He)),e.uniform1f(r.u.fineStart,Math.floor(l.base*He)),u(te,Math.floor(l.total*He)),e.uniform1f(r.u.fineStart,Math.floor(f.base*He)),u(ae,Math.floor(f.total*He)),ht>0&&(pt(c),e.uniform3f(c.u.root,R,q,Z*ht),e.uniform1f(c.u.kind,0),w(se,Math.floor(480*He)),e.uniform1f(c.u.kind,1),V<.56&&w(g,740),V>.001&&w(M,Math.floor(515*He)),V>.16&&(e.uniform1f(c.u.kind,2),w(T,Math.floor(6200*He)),e.uniform1f(c.u.kind,3),w(T,Math.floor(3280*He)),e.uniform1f(c.u.kind,4),w(T.slice(0,8),655))),e.depthMask(!0),e.disable(e.DEPTH_TEST),E&&vr(Le,E),t(S,Le),n.meet(S,Ze,be)}}function Ca(e){let{p:t,u:o}=we(e,`
 uniform vec4 bounds;
 uniform vec4 view;
 out vec2 uv;
 void main(){
   float f=float(gl_VertexID/2)/160.;
   float h=gl_VertexID%2==0?-1.:1.;
   float t=view.x;
   float y=645.-1080.*sin(f*1.76)-183.*f;
   vec2 pos=vec2(-1240.+2450.*f,y);
   float bend=sin(f*12.-t*.37)*22.+sin(f*5.+t*.34)*34.;
   pos+=view.yz*18.+vec2(-11.,13.)*view.w;
   pos.y+=bend+340.*h;
   gl_Position=vec4(pos.x/bounds.x,-pos.y/bounds.y,.99,1.);
   uv=vec2(f,h);
 }`,`
 uniform sampler2D dust;
 uniform vec4 view;
 uniform float quiet;
 in vec2 uv;
 out vec4 color;
 float n(vec2 p){return texture(dust,p*(1./128.)).r-.5;}
 void main(){
   float f=uv.x,h=uv.y,t=view.x;
   vec2 p=vec2(f*25.-t*.55,h*3.3);
   float noise=n(p)*.42+.26*n(p*2.21)+.12*n(p*4.89)+.08*n(p*11.);
   float u=h+noise+.08*sin(f*31.-t*.49);
   float veil=.19*exp(-u*u*5.9)+.095*exp(-u*u*52.);
   float silk=0.;
   for(int j=0;j<4;j++){
     float i=float(j);
     float k=h+.075*noise+.17*sin(f*(11.+i)-t*(.45+.14*i)+i*.67)+.08*cos(27.*f+1.4*i-t*.55);
     silk+=exp(-k*k*(110.+i*155.))*(.5+.5*cos(f*36.-t*(1.4+.3*i)+i*3.));
   }
   float intensity=(veil+silk*.098)*(.81+.65*noise)*(1.-smoothstep(.54,.99,abs(h)));
   intensity*=smoothstep(.025,.155,f)*(1.-smoothstep(.86,1.,f))*(1.-quiet*.32);
   vec3 gas=mix(vec3(1.,.36,.68),vec3(.17,.73,1.),smoothstep(.18,.75,f+.085*sin(t*.45+f*7.)));
   color=vec4(gas*intensity,.39*intensity);
 }`),n=e.createTexture(),a=re(8373);return e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.R8,128,128,0,e.RED,e.UNSIGNED_BYTE,Uint8Array.from({length:16384},()=>a()*256)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),s=>{e.useProgram(t),e.uniform4f(o.bounds,...s.bounds),e.uniform4f(o.view,s.time,s.mx,s.my,s.dolly),e.uniform1f(o.quiet,s.quiet),e.drawArrays(e.TRIANGLE_STRIP,0,322)}}function Sa(e){let{p:t,u:o}=we(e,`
 uniform vec4 bounds;
 uniform float t;
 out vec2 uv;
 void main(){
   float a=float(gl_VertexID/2)*6.283185/320.;
   float side=gl_VertexID%2==0?-1.:1.;
   float h=side*25.;
   vec2 q=vec2((790.+h)*cos(a),(370.+h)*sin(a));
   q=mat2(.994,-.106,.106,.994)*q*(.49+.51*bounds.w)-vec2(0.,20.);
   gl_Position=vec4(q.x/bounds.x,-q.y/bounds.y,.9,1.);
   uv=vec2(a,side);
 }`,`
 uniform vec4 bounds;
 uniform float t;
 uniform float birth;
 in vec2 uv;
 out vec4 color;
 void main(){
   float a=uv.x,h=uv.y;
   float p=sin(a*3.-t*2.2)*.4;
   float b=.32*exp(-abs(h)*14.)+.47*exp(-abs(h+p)*20.)+.12*exp(-h*h*4.);
   b*=bounds.w*(.89+.51*cos(a*4.-t*2.5));
   // Two soft crests follow the paired flights, then pass their light
   // to the quiet, permanently rotating ring.
   float sweep=smoothstep(13.62,17.96,birth);
   float peak=cos(2.*(a-.11-3.14159*sweep));
   float landing=sin(3.14159*sweep);
   b+=landing*exp(5.*(peak-1.))*(.22*exp(-5.*h*h)+.52*exp(-22.*abs(h)));
   color=vec4(mix(vec3(.44,.87,1.),vec3(1.,.73,.6),.5+.5*cos(a))*b,.56*b);
 }`);return n=>{n.orbit&&(e.useProgram(t),e.uniform4f(o.bounds,...n.bounds),e.uniform1f(o.t,n.time),e.uniform1f(o.birth,n.t),e.drawArrays(e.TRIANGLE_STRIP,0,642))}}function za(e){let{p:t,u:o}=we(e,`
 layout(location=0) in vec4 track;
 layout(location=1) in vec4 drift;
 uniform vec4 bounds;
 uniform float age;
 out vec4 glow;
 float hash(float n){
   vec3 p=fract(vec3(n)*vec3(.1021,.0993,.1131));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 void main(){
   float id=float(gl_VertexID),s=track.z;
   float j=drift.w*193.+id;
   float r=hash(j*17.78),k=hash(j+16.31),h=hash(j*5.23);
   float theta=6.283185*k+age*(.6+h)+3.*s;
   vec2 off=vec2(cos(theta),sin(theta));
   vec2 n=vec2(-drift.y,drift.x);
   float curl=sin(s*6.9+drift.w*.22-age*2.2);
   float wave=sin(3.14159*s);
   float bloom=drift.z;
   vec2 pos=track.xy;
   float power=track.w;
   float size=1.;
   vec3 col=mix(vec3(1.,.49,.64),vec3(.54,.82,1.),.5+.5*sin(drift.w*1.8+s));
   if(id<2.){
     pos+=n*(curl+id*1.4-.7)*wave*18.;
     size=6.4+3.1*wave;
     power*=.21;
     col=mix(col,vec3(1.,.84,.63),.62);
   }else{
     float spread=(13.+67.*s+21.*bloom)*pow(r,1.6);
     pos+=off*spread+n*curl*wave*13.;
     size=2.4+7.6*h*h;
     power*=(.34+.67*k)*(.63+.37*sin(age*4.+j*21.));
     col=mix(col,vec3(1.,.84,.54),h*h);
   }
   if(id==2.){
     size=55.+56.*wave;
     power*=.046;
   }
   if(s==0.&&id<2.){
     size=id==0.?215.+140.*bloom:89.+78.*bloom;
     power=track.w*(id==0.?.29:.96);
     col=vec3(1.,.76,.48);
   }
   gl_Position=vec4(pos.x/bounds.x,-pos.y/bounds.y,0.,1.);
   gl_PointSize=max(1.,size*bounds.z);
   glow=vec4(col*power,(s==0.&&id==1.)?1.:0.);
 }`,`
 in vec4 glow;
 out vec4 color;
 void main(){
   vec2 p=gl_PointCoord*2.-1.;
   float d=dot(p,p);
   if(d>1.)discard;
   float a=exp(-4.9*d)*(1.-d);
   if(glow.a>.5){
     p=abs(mat2(.942,.336,-.336,.942)*p);
     a=exp(-d*26.)+(1.-sqrt(d))*exp(-min(p.x,p.y)*58.);
   }
   color=vec4(glow.rgb*a,glow.g*.62*a);
 }`),n=we(e,`
 layout(location=0) in vec4 strip;
 layout(location=1) in vec2 weave;
 uniform vec4 bounds;
 out vec4 light;
 void main(){
   gl_Position=vec4(strip.x/bounds.x,-strip.y/bounds.y,0.,1.);
   light=vec4(strip.zw,weave);
 }`,`
 in vec4 light;
 out vec4 color;
 void main(){
   float v=light.x,strength=light.y,s=light.z,turn=light.w;
   float bend=.43*sin(s*7.2+turn)*sin(s*3.14159);
   float a=exp(-abs(v-bend)*12.);
   float b=exp(-abs(v+.71*bend)*19.);
   float silk=exp(-v*v*5.);
   vec3 c=vec3(1.,.70,.44)*a*.75+vec3(.44,.79,1.)*b*.63+vec3(.92,.52,.70)*silk*.16;
   color=vec4(c*strength,.41*(a+b)*strength);
 }`),a=44,s=new Float32Array(16*(a+1)*8),r=new Float32Array(16*(a+3)*12),c=je(e,r,[4,2]),{vao:i,buffer:l}=je(e,s,[4,4]);return e.vertexAttribDivisor(0,1),e.vertexAttribDivisor(1,1),e.bindVertexArray(null),f=>{let d=f.t;if(d<11.02||d>18.16)return;let u=0,p=0;for(let h=0;h<16;h++){let m=et(h,d+.2,0,d);if(m.p<0||m.p>1.23)continue;let v=m,y=p;for(let w=0;w<=a;w++){let g=w/a,Q=et(h,d+.2-(w+1)*1.37/a,0,d),{x:M,y:A,p:T}=v;if(T<0)break;let S=M-Q.x,L=A-Q.y,C=Math.max(.1,Math.hypot(S,L)),E=b(0,.18,T)*(1-b(.63,.94,T))*(1-b(.85,1.18,m.p))*(1-g*g)*(1-.61*g);if(E>.002){let H=12+8*g;p===y&&p&&(r.copyWithin(p,p-6,p),p+=6,p+=6);for(let R=-1;R<=1;R+=2)r[p++]=M-R*H*L/C,r[p++]=A+R*H*S/C,r[p++]=R,r[p++]=E,r[p++]=g,r[p++]=h*.83+d*1.81;y&&p===y+24&&r.copyWithin(y+6,y+12,y+18),s[u++]=M,s[u++]=A,s[u++]=g,s[u++]=E,s[u++]=S/C,s[u++]=L/C,s[u++]=Math.exp(-((T-.38)**2)*71),s[u++]=h*53+w}v=Q}}u&&(e.useProgram(n.p),e.uniform4f(n.u.bounds,...f.bounds),e.bindVertexArray(c.vao),e.bindBuffer(e.ARRAY_BUFFER,c.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,r,0,p),e.drawArrays(e.TRIANGLE_STRIP,0,p/6),e.useProgram(t),e.uniform4f(o.bounds,...f.bounds),e.uniform1f(o.age,d),e.bindVertexArray(i),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferSubData(e.ARRAY_BUFFER,0,s,0,u),e.drawArraysInstanced(e.POINTS,0,13,u/8))}}function Ta(e){let{p:t,u:o}=we(e,`
 layout(location=0) in vec2 surface;
 layout(location=1) in vec4 seed;
 uniform vec4 bounds;
 uniform vec4 breeze;
 uniform vec4 scene;
 uniform float clearance;
 uniform vec4 releasePath[16];
 uniform vec2 rimOrigin[16];
 out vec3 eye;
 out vec2 uv;
 out vec3 weight;
 mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 void main(){
  float t=breeze.x, age=breeze.y;
  float f=seed.x, l=seed.y, k=seed.z, j=seed.w;
  float a=6.283185*f;
  float z=fract(k+t*(.041+.037*l));
  float radius=16.+j*16.;
  float drift=t*(.74+.39*f)+a+j*18.;
  float d=.58/(1.14-z);
  float amp=smoothstep(.0,.14,z)*(1.-smoothstep(.85,1.,z));
  vec2 pos=vec2((f-.5)*2710.+114.*sin(drift*.75),
    (l-.5)*1350.+760.*(z-.5)+109.*cos(drift*.92));
  pos*=d;
  bool casting=gl_InstanceID>=486;
  if(casting){
    int lane=(gl_InstanceID-486)/10;
    int petal=(gl_InstanceID-486)%10;
    vec4 path=releasePath[lane];
    float u=path.z;
    float side=f<.5?-1.:1.;
    float v=clamp((u-.016-.28*l)/(.55+.36*j),0.,1.);
    bool lead=petal==0;
    float slip=lead?smoothstep(.25,.68,u):v;
    float bearing=path.w+side*(.5+1.82*k)+.64*v;
    vec2 aim=vec2(cos(bearing),.84*sin(bearing));
    float loose=lead?302.*slip:(177.+940.*f)*pow(v,1.26);
    // Most petals keep their own momentum once they lift. Only the leading
    // one escorts the paper until its front face turns towards the viewer.
    vec2 origin=rimOrigin[lane];
    float follow=mix(.19,.78,k)*smoothstep(.0,.48,v);
    pos=lead?path.xy:mix(origin,path.xy,follow);
    pos+=aim*loose+vec2(-aim.y,aim.x)*sin(v*3.14159)*91.*k;
    pos.y+=(lead?83.:384.*k)*slip*slip;
    drift=4.6*u+1.32*float(lane)+j*3.1+slip*(1.+2.3*k);
    d=lead?.88+.92*sin(3.14159*clamp(u*1.53,0.,1.)):.36+v*(.87+2.6*k);
    radius=lead?31.:10.+j*12.;
    z=.86;
    amp=lead?smoothstep(-.01,.16,u)*(1.-smoothstep(.34,.65,u)):
       .74*smoothstep(.0,.19,v)*(1.-smoothstep(.54,1.,v));
    amp*=1.-smoothstep(16.17,17.31,age);
  }else if(gl_InstanceID>=215){
    float launch=gl_InstanceID<328?1.72+.76*j:3.46+.79*j;
    float w=clamp((age-launch)*(.184+.157*l),0.,1.);
    float b=a+1.56*w-.35*k;
    pos=vec2(0.,mix(-54.,-188.,smoothstep(3.0,4.63,age)))+vec2(cos(b),.69*sin(b))*mix(85.,995.+885.*k,pow(w,.93));
    pos.y+=482.*w*w;
    d=.29+w*(.48+2.17*l);
    amp=smoothstep(.0,.24,w)*(1.-smoothstep(.65,1.,w));
    amp*=gl_InstanceID<328?.47+.38*smoothstep(3.5,4.8,age):1.;
    z=w;
  }else if(gl_InstanceID>=193){
    // Slow, out-of-focus petals entering from outside the frustum.
    float b=fract(k+t*(.063+.038*j));
    float signX=l<.5?-1.:1.;
    pos=vec2(signX*(705.+270.*cos(b*4.5+a)),mix(-730.,798.,b));
    d=2.7+2.32*j;z=.99;
    amp=smoothstep(.03,.29,b)*(1.-smoothstep(.74,.975,b))*.78*(1.-smoothstep(7.9,13.,age));
  }else{
    float edge=smoothstep(210.,465.,abs(pos.x+scene.z*322.));
    if(gl_InstanceID>=61){
     radius*=.46+.36*f;
     amp*=1.-smoothstep(7.,14.,age);
    }
    amp*=mix(.17,1.,edge)*scene.x;
    amp*=1.-scene.z*smoothstep(190.,350.,pos.x);
    amp*=1.-scene.w*(1.-edge)*smoothstep(-95.,43.,pos.y);
    amp*=1.-.98*breeze.z*(1.-smoothstep(365.,493.,abs(pos.y)))*(1.-smoothstep(803.,938.,abs(pos.x)));
  }
  float rest=smoothstep(.0,.91,age)*(1.-smoothstep(1.8,3.87,age));
  amp*=1.-.84*rest;
  amp*=1.-.85*smoothstep(5.45,6.12,age)*(1.-smoothstep(11.,12.,age))*
    smoothstep(319.,409.,pos.y)*(1.-smoothstep(266.,531.,abs(pos.x)));
  if(!casting)pos+=vec2(breeze.w,scene.y)*36.*d;
  // Leave the outer spray intact. Thin the brightest, nearest flakes
  // over the flower heads, not the rose particles or the print trails.
  if(clearance>0.){
    vec2 offset=pos-vec2(42.*breeze.w,-183.+25.*scene.y);
    vec2 ellipse=offset/vec2(418.,279.);
    float veil=clearance*(1.-smoothstep(.63,3.22,dot(ellipse,ellipse)));
    float closePetal=smoothstep(15.,66.,radius*d);
    amp*=1.-veil*(.53+.26*closePetal);
    radius*=1.-veil*(.06+.115*closePetal);
  }
  float s=surface.x,v=surface.y;
  float w=pow(max(.0,1.-s*s),.66);
  float width=(.49+.21*s)*w;
  vec3 q=vec3(s,width*v+.46*s*s+.06*sin(s*5.+a),
      .26*s*s+.22*v*v*w+.13*s*v+.09*sin(2.6*s+drift)*v);
  q.yz=rot(drift*1.53+l)*q.yz;
  q.xz=rot(.57*cos(drift+.65))*q.xz;
  q.xy=rot(a+sin(drift*.65)*1.7+6.28*k)*q.xy;
  vec2 screen=pos+q.xy*d*radius;
  gl_Position=vec4(screen.x/bounds.x,-screen.y/bounds.y,.84-z*1.52-q.z*.02,1.);
  uv=surface;
  weight=vec3(amp,j,smoothstep(1.86,3.96,d));
  eye=q;
 }`,`
 in vec3 eye;
 in vec2 uv;
 in vec3 weight;
 out vec4 color;
 void main(){
  vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
  float b=.5+.5*dot(n,normalize(vec3(-.45,.64,-.7)));
  float edge=max(abs(uv.x),abs(uv.y));
  float rim=smoothstep(.78,1.,edge);
  float vein=pow(cos(uv.x*24.+uv.y*4.)*.5+.5,8.);
  vec3 c=mix(vec3(.88,.087,.25),vec3(1.,.55,.72),b);
  c+=vec3(.26,.45,.39)*(rim+vein*.10+.18*uv.x+.26*abs(uv.y));
  c=mix(c,vec3(1.,.42,.62)+uv.x*.17,.79*weight.z);
  // Close petals diffuse at the edge, distant ones retain a fine rim.
  float focus=1.-weight.z;
  float a=weight.x*(.79+.13*rim*focus)*(1.-weight.z*smoothstep(.16,.97,edge));
  a*=mix(.73,1.,focus)*(1.-.46*smoothstep(.89,1.,edge));
  color=vec4(c*a,a);
 }`),n=[],a=[],s=16,r=8;for(let d=0;d<=r;d++)for(let u=0;u<=s;u++){let p=n.length/2;n.push(2*u/s-1,2*d/r-1),u*d&&a.push(p-s-2,p-s-1,p,p-s-2,p,p-1)}let{vao:c}=je(e,n,[2]);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(a),e.STATIC_DRAW);let i=re(8737);e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,Float32Array.from({length:4*646},i),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,16,0),e.vertexAttribDivisor(1,1);let l=new Float32Array(64),f=new Float32Array(32);return d=>{let{t:u}=d;if(u>=300)return;let p=d.wait?.91:1-.74*b(11,17,u)-.1*b(20,21,u);e.useProgram(t),e.bindVertexArray(c),e.uniform4f(o.bounds,...d.bounds),e.uniform4f(o.breeze,d.time,u,d.quiet,d.mx);let h=u>11.02&&u<17.32;if(h){let m=Ge(u);for(let v=0;v<16;v++){let{x:y,y:w,p:g,a:Q}=et(v,u+.17,0,u),M=et(v,11,0,u);f[2*v]=m.x+M.x*m.scale,f[2*v+1]=m.y+M.y*m.scale,l[v*4]=m.x+y*m.scale,l[v*4+1]=m.y+w*m.scale,l[v*4+2]=g,l[v*4+3]=Q}e.uniform4fv(o["releasePath[0]"],l),e.uniform2fv(o["rimOrigin[0]"],f)}e.uniform4f(o.scene,p,d.my,d.reveal,1-b(0,1,u)),e.uniform1f(o.clearance,y1(u)),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.enable(e.DEPTH_TEST),e.depthMask(!1),e.drawElementsInstanced(e.TRIANGLES,a.length,e.UNSIGNED_SHORT,0,h?646:u>=.1&&u<9.7?486:u<14?215:61),e.disable(e.DEPTH_TEST)}}function we(e,t,o){let n=e.createProgram();for(let[s,r]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,o]]){let c=e.createShader(s);if(e.shaderSource(c,`#version 300 es
precision highp float;
`+r),e.compileShader(c),!e.getShaderParameter(c,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(c));e.attachShader(n,c),e.deleteShader(c)}if(e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(e.getProgramInfoLog(n));let a={};for(let s=0;s<e.getProgramParameter(n,e.ACTIVE_UNIFORMS);s++){let r=e.getActiveUniform(n,s).name;a[r]=e.getUniformLocation(n,r)}return{p:n,u:a}}function je(e,t,o){let n=e.createVertexArray();e.bindVertexArray(n);let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t),e.STATIC_DRAW);let s=o.reduce((c,i)=>c+i,0),r=0;return o.forEach((c,i)=>{e.enableVertexAttribArray(i),e.vertexAttribPointer(i,c,e.FLOAT,!1,4*s,4*r),r+=c}),{vao:n,count:t.length/s,buffer:a}}var yr=`
layout(location=0) in vec4 seed;
layout(location=1) in float population;
uniform vec4 time; // seconds, camera advance, quiet reading area, focus
uniform vec4 space; // half width, half height, resolution, orbit opacity
uniform vec2 look;
uniform float age;
uniform float reading;
out vec3 tint;
out vec3 shape;
const float TAU=6.283185;
void main(){
 float t=time.x, l=seed.x, f=seed.y, z=seed.z, r=seed.w;
 float a=1.,sz=1., flare=0., soft=0.;
 bool fine=fract(population)>.1;
 vec2 p;
 float flicker=.64+.36*sin(t*(.83+f*2.)+r*635.);
 vec3 ice=vec3(.39,.8,1.), pink=vec3(1.,.48,.69);
 if(population<.5){
    // Perspective field. Stars approach, then fade before wrapping behind us.
    float d=fract(z+t*(.024+.025*r)+time.y*.142);
    float s=.46/(1.18-d);
    p=(vec2(l,f)-.5)*vec2(5650.,3540.)*s;
    p+=vec2(47.*sin(t*.16+d*2.),22.*cos(t*.19+z))*s+look*(12.+s*23.);
    a=smoothstep(0.,.12,d)*(1.-smoothstep(.80,1.,d))*(.4+.6*flicker);
    tint=mix(vec3(.54,.79,1.),vec3(1.,.83,.72),f);
    sz=(.8+1.65*r+pow(r,9.)*2.4)*s;
    flare=step(.971,r);sz+=flare*(14.+flicker*47.)*min(s,1.6);
    if(fine){
      // Tiny, cooler background stars. Do not multiply the bright flares.
      sz=(1.27+1.48*r*r)*min(1.,.69*s+.37);
      flare=0.;a*=.33+.33*f;
    }else if(r<.063){soft=1.;sz=9.+32.*s*s;a*=.53;}
 }else if(population<1.5){
    // The same single Milky Way as the background. A moving stream of
    // ice-blue and pink dust follows its long curved crest.
    float u=fract(l+(.012+z*.015)*t+.043*time.y);
    float phase=u*17.+z*TAU+t*.42;
    float width=(.36+1.4*abs(z-.5));
    p=vec2(-1240.+2450.*u,645.-1080.*sin(1.76*u)-183.*u);
    if(fine){
      // The same galactic crest, with narrow currents of dust at different
      // depths. Each current breaks up into little clusters as it drifts.
      float lane=floor(z*5.)*.83;
      float curl=sin(u*13.+lane+.15*t);
      float spread=(f-.5)*(52.+220.*r*r);
      p+=vec2((z-.5)*83.,spread+45.*curl+19.*cos(u*31.+lane*2.-t*.17));
    }else p+=vec2((z-.5)*114.,(f-.5)*340.*width+56.*sin(phase*.54)+20.*cos(phase*1.8));
    p+=look*(4.+z*26.);
    a=(.18+.66*flicker)*smoothstep(0.,.07,u)*(1.-smoothstep(.9,1.,u));
    tint=mix(pink,ice,smoothstep(.18,.79,u))+vec3(.21*r);
    sz=.83+3.2*r*r;
    if(fine){
      float cluster=.5+.5*sin(62.*u+floor(z*5.)*2.2-.56*t+2.3*sin(21.*u));
      sz=1.28+1.28*r*r;
      tint=mix(tint,vec3(1.,.88,.71),.18+.25*r);
      a*=(.31+.54*cluster)*(.54+.46*flicker);
    }else if(r>.996){sz=14.+46.*flicker;flare=1.;}
    else if(r<.035){sz=68.+126.*f;soft=1.;a*=.31;}
 }else if(population<2.5){
    float u=l*TAU+t*(.12+.36*z),v=t*.65+r*TAU;
    float rad=(f-.5)*(6.+31.*z);
    if(fine)rad=(f-.5)*(12.+68.*z*z)+11.*sin(5.*u-.76*t+z*2.);
    vec2 xy=vec2((789.+rad)*cos(u),(365.+rad+sin(v+u*4.)*6.)*sin(u));
    p=mat2(.994,-.106,.106,.994)*xy*(.49+.51*space.w)-vec2(0.,20.);
    tint=mix(vec3(.49,.86,1.),vec3(1.,.83,.61),.5+.5*cos(u));
    a=space.w*(.4+.59*flicker);sz=1.7+2.3*f;
    if(fine){
       a*=.25+.42*pow(abs(.5+.5*cos(6.*u-.91*t)),2.);
       sz=2.+1.55*r;
       tint=mix(tint,pink,.35);
    }else if(r>.993){flare=1.;sz=20.+20.*flicker;}
 }else if(population<3.5){
    // A luminous wake spirals out of the opening bud.
    float h=fract(l+t*(.089+.04*r));
    float u=h*TAU*1.49+1.35+t*.24;
    float rr=192.+780.*pow(h,1.4)+(f-.5)*(44.+164.*z*z);
    p=vec2(rr*cos(u),-231.+rr*.44*sin(u)-cos(u)*113.)+look*24.;
    p.y+=sin(f*12.+u*3.+t)*24.*r;
    a=time.w*flicker*(.36+.64*z)*smoothstep(.0,.16,h)*(1.-smoothstep(.8,1.,h));
    tint=mix(vec3(.56,.83,1.),vec3(1.,.68,.45),.49+.51*cos(u*.84));
    sz=1.1+4.55*z*z;
    if(fine){sz=1.28+1.52*z;a*=.64;}
    else if(r>.988){flare=1.;sz=48.*flicker;}
    else if(r<.041){soft=1.;sz=105.*z+66.;a*=.36;}
 }else{
    // Two continuous streams of particles climb in opposite helices.
    // Distance along each streamline is stable across the play gesture.
    float dir=step(.5,l)*2.-1.;
    float dt=max(0.,age);
    float h=fract(f-t*.067-dt*.21-z*.031);
    float lift=smoothstep(.04,1.3,dt);
    float angle=3.65*h-.9+z*.084+dt*.57+dir*.19;
    float spread=(r-.5)*(.18+2.12*pow(fract(l*2.),3.));
    float radius=171.+h*h*1126.+74.*spread;
    float x=dir*cos(angle)*radius;
    float y=sin(angle)*radius*.57;
    p=vec2(x,-230.+y+317.*h+lift*139.+dir*56.*cos(8.*h))+look*14.;
    p.y+=spread*(84.+45.*sin(angle*5.)) + 13.*cos(h*18.+t*1.6+z*5.);
    float pulse=exp(-88.*pow(abs(h-.89+dt*.44),2.));
    a=(.24+.44*lift+pulse*.69)*(.35+.65*flicker)*smoothstep(0.,.08,h)*(1.-smoothstep(.86,1.,h));
    a*=1.-smoothstep(.0,.72,age);
    if(age<.6)a*=1.-smoothstep(-37.,109.,p.y)*(1.-smoothstep(320.,670.,abs(p.x)))*(1.-smoothstep(0.,.6,age));
    tint=dir>0.?vec3(1.,.54,.44):vec3(.35,.75,1.);
    tint+=vec3(.19+pulse*.14);
    sz=1.+z*z*3.35;
    if(fine){sz=1.25+1.9*z*z;a*=.69;}
    else if(z>.99){sz=20.+flicker*37.;flare=1.;}
    else if(z<.086){sz=55.+83.*f;soft=1.;a*=.21;}
 }
 float avoid=smoothstep(5.,230.,p.x)*(1.-smoothstep(294.,515.,abs(p.y)));
 a*=1.-time.z*avoid*.91;
 if(fine){
   // Keep the letter, opening rose and closing line free of glints.
   a*=1.-reading*smoothstep(246.,355.,p.x);
   a*=1.-.83*time.w*smoothstep(15.,116.,p.y)*(1.-smoothstep(390.,740.,abs(p.x)));
   a*=1.-.86*smoothstep(313.,317.,age)*(1.-smoothstep(54.,155.,abs(p.y+242.)));
 }
 gl_Position=vec4(p.x/space.x,-p.y/space.y,.98,1.);
 gl_PointSize=clamp(sz*space.z,1.,240.);
 tint*=a*clamp(sz*space.z,.52,1.)*1.29;
 shape=vec3(flare,soft,r);
}`,xr=`
in vec3 tint;
in vec3 shape;
out vec4 color;
void main(){
 vec2 q=abs(gl_PointCoord*2.-1.);
 float d=dot(q,q);
 float b=1.-smoothstep(0.,1.,d);
 if(shape.x>.5){
  vec2 ray=exp(-q*vec2(52.,44.))*pow(max(1.-q.yx,0.),vec2(2.4));
  b=exp(-d*340.)*2.+exp(-d*7.)*.15+(ray.x+ray.y)*1.7;
 }else if(shape.y>.5)b=exp(-d*6.)*.46;
 color=vec4(tint*b,b*max(max(tint.r,tint.g),tint.b)*.85);
}`;function wr(e){let t=re(33921),{vao:o}=je(e,Float32Array.from({length:4*390},t),[4]);e.vertexAttribDivisor(0,1);let{p:n,u:a}=we(e,`
 layout(location=0) in vec4 seed;
 uniform vec4 frame;
 uniform vec4 bounds;
 out vec2 uv;
 out vec3 light;
 void main(){
   float s=float(gl_VertexID/2),h=gl_VertexID%2==0?-1.:1.;
   float a=seed.x*6.283185;
   vec2 direction=vec2(cos(a),sin(a));
   float d=fract(seed.y+frame.x*(.27+.21*seed.z));
   float r=(120.+235.*seed.w)/(1.16-d);
   float width=1.4+2.6*d;
   float tail=6.+r*.075*d*frame.y;
   vec2 pos=vec2(0.,frame.z)+direction*(r-s*tail)+vec2(direction.y,-direction.x)*h*width;
   gl_Position=vec4(pos.x/bounds.x,-pos.y/bounds.y,.95,1.);
   uv=vec2(s,h);
   float intensity=smoothstep(.04,.44,d)*(1.-smoothstep(.88,1.,d))*frame.y;
   light=mix(vec3(.41,.79,1.),vec3(1.,.66,.53),seed.w)*intensity;
 }`,`
 in vec2 uv;
 in vec3 light;
 out vec4 color;
 void main(){
   float i=exp(-abs(uv.y)*5.4)*(1.-uv.x)*(1.+exp(-uv.x*16.));
   color=vec4(light*i,light.g*i*.75);
 }`);return s=>{let r=s.t,c=(l,f,d)=>b(l,f,r)*(1-b(f,d,r)),i=.87*c(1.59,2.19,3.08)+1.4*c(3.25,3.79,5.19)+c(18.98,20.17,21)+c(300,301,303.5);i&&(e.bindVertexArray(o),e.useProgram(n),e.uniform4f(a.bounds,...s.bounds),e.uniform4f(a.frame,r,i,r<7?-52-137*b(3,4.7,r):0,0),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,390))}}function gr(e){let{p:t,u:o}=we(e,`
 uniform vec4 bounds;
 uniform vec4 path;
 out vec2 xy;
 void main(){
   float s=float(gl_VertexID/2);
   float h=(gl_VertexID%2==0?-1.:1.);
   vec2 q=path.xy+vec2(.87,-.49)*s*path.z+vec2(.49,.87)*h*7.;
   gl_Position=vec4(q.x/bounds.x,-q.y/bounds.y,0.,1.);
   xy=vec2(s,h);
 }`,`
 in vec2 xy;
 uniform vec4 path;
 out vec4 color;
 void main(){
  float y=abs(xy.y);
  float b=pow(1.-xy.x,2.6)*(exp(-y*14.)+.19*exp(-y*3.5)) + .8*exp(-xy.x*90.-y*3.);
  color=vec4(vec3(.66,.89,1.)*path.w*b,path.w*b*.8);
 }`);return n=>{e.useProgram(t),e.uniform4f(o.bounds,...n.bounds);for(let a=0;a<3;a++){let s=(n.time+6.1+a*.19)%10.8,r=Math.floor((n.time+6.1+a*.19)/10.8);if(s>1.55)continue;let c=790-r*557%1040+a*146-850*s,i=-610+a*11+480*s,l=b(0,.24,s)*(1-b(.63,1.5,s))*(a?.44:1)*(1-n.quiet*.62);e.uniform4f(o.path,c,i,Math.min(1,s*2)*(a?210:425),l),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}}function Pa(e){let t={alpha:!0,antialias:!1,premultipliedAlpha:!0},o=e.getContext("webgl2",{...t,powerPreference:"high-performance"})||e.getContext("webgl2",t);if(!o)throw Error("WebGL 2");let n;function a(){let d=we(o,yr,xr),u=[],p=re(120),h=re(5619);function m(C,k,E){let H=u.length/5;for(let R=0;R<k;R++)u.push(p(),p(),p(),p(),C);for(let R=0;R<E;R++)u.push(h(),h(),h(),h(),C+.25);return{start:H,count:k+E}}m(0,4700,5300),m(1,4100,13400);let v=m(2,1680,2720);m(3,3450,2900),m(4,5840,4100);let y=je(o,u,[4,1]),w=gr(o),g=Aa(o),Q=Ta(o),M=Ca(o),A=Sa(o),T=wr(o),S=za(o),L=!1;return function(k){if(!L){o.viewport(0,0,8,8),o.enable(o.BLEND),o.blendFuncSeparate(o.ONE,o.ONE,o.ONE,o.ONE_MINUS_SRC_ALPHA),T({...k,t:20}),o.bindVertexArray(null);let q={...k,t:14,orbit:1,bounds:[960,540,1,1]};A(q),S(q),L=!0}o.viewport(0,0,e.width,e.height),o.depthMask(!0),o.clear(o.COLOR_BUFFER_BIT|o.DEPTH_BUFFER_BIT),o.disable(o.DEPTH_TEST),o.enable(o.BLEND),o.blendFuncSeparate(o.ONE,o.ONE,o.ONE,o.ONE_MINUS_SRC_ALPHA);let E=k.dive;M(k),T(k);let{p:H,u:R}=d;if(o.useProgram(H),o.bindVertexArray(y.vao),o.uniform4f(R.time,k.time,k.dolly,k.quiet,k.wake),o.uniform4f(R.space,...k.bounds),o.uniform2f(R.look,k.mx,k.my),o.uniform1f(R.age,k.t),o.uniform1f(R.reading,k.reveal),o.drawArrays(o.POINTS,0,k.wake>0?y.count:v.start),w(k),k.orbit||E||k.t>=11.02&&k.t<13.4){let{x:q,y:G,scale:_}=E?E.view:Ge(k.t),[V,I,B]=k.bounds,Z={...k,bounds:[V,I,B*_,k.orbit]};if(o.viewport(Math.round((V*(1-_)+q)*B),Math.round((I*(1-_)-G)*B),Math.round(e.width*_),Math.round(e.height*_)),k.orbit){let N=E?(1+.87*E.flow)/(.49+.51*k.orbit):k.t<Qe?(.86+.14*k.orbit)/(.49+.51*k.orbit):1,ie=N===1?Z:{...Z,bounds:[V/N,I/N,B*_,k.orbit]};A(ie),o.useProgram(H),o.bindVertexArray(y.vao),o.uniform4f(R.space,...ie.bounds),o.drawArrays(o.POINTS,v.start,v.count)}g(Z),S(Z),o.viewport(0,0,e.width,e.height)}else k.t<12&&g(k);Q(k),o.bindVertexArray(null)}}n=a();let s=!1;e.addEventListener("webglcontextlost",d=>{d.preventDefault(),s=!0}),e.addEventListener("webglcontextrestored",()=>{n=a(),s=!1});let r=0,c=0,i=0,l=0;window.addEventListener("pointermove",d=>{r=d.clientX/innerWidth-.5,c=d.clientY/innerHeight-.5});let f=0;return(d,u,p)=>{if(s||o.isContextLost())return!1;let h=Math.min(1.5,devicePixelRatio,2240/innerWidth),v=innerWidth<=1024&&innerHeight<=1440?Math.min(3,1680/innerWidth,2688/innerHeight,Math.sqrt(2073600/(innerWidth*innerHeight))):0,y=Math.max(h,v),w=Math.round(innerWidth*y),g=Math.round(innerHeight*y);if(w!==e.width||g!==e.height||!e.style.width){e.width=w,e.height=g;let H=Math.min(w/1920,g/1080);e.style.width=w/H+"px",e.style.height=g/H+"px"}let Q=Math.min(w/1920,g/1080),M=le((d-f)*4);f=d,i+=(r-i)*M,l+=(c-l)*M;let A=u<0,T=g1(u)*(1-b(19.28,20.69,u)),S=Kt(u),L=b(19.8,21,u)*(1-b(300,302,u)),C=1-b(.03,1.12,u),k=b(0,4.9,u)+.66*b(12,18,u)+.6*b(19.8,21,u)+1.3*b(300,316,u);p&&(T=p.ring,k+=.6*p.focus+1.3*b(0,16,p.t));let E={time:d,t:u,wait:A,orbit:T,quiet:L,wake:C,dolly:k,dive:p,reveal:p?S*(1-p.pan):S,mx:i,my:l,bounds:[w/(2*Q),g/(2*Q),Q,T]};return n(E),!0}}function on(e){let t=[],o="";function n(){o.trim()&&t.push(o.trim()),o=""}for(let a of e.trim().split(/\r?\n/)){if(!a){o&&(o+=`
`);continue}for(o.length>78&&o.length+a.length>155&&n(),o&&(o+=`
`);a.length+o.length>161;){let s=161-o.length,r=a.slice(0,s),c=l=>Math.max(...Array.from(l,f=>r.lastIndexOf(f)))+1,i=c("\u3002\uFF1F\uFF01");if(i+o.length<76&&(i=c("\uFF0C\u3001\uFF1B")),!i&&o.length>76){n();continue}i||(i=s),o+=a.slice(0,i),a=a.slice(i),n()}o+=a}return n(),t}function nn(e,t,o=(n,a)=>n.append(a)){let n=t.match(/[\u3400-\u9fff]{4}[。？！]$/u);if(!n||t.length<10){o(e,t);return}o(e,t.slice(0,-n[0].length));let a=document.createElement("i");a.className="lineEnd",o(a,n[0]),e.append(a)}var en='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',tn='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 5 5M10 7v6M7 10h6"/></svg>';function Ra(e,t){let o=document.createElement("dialog");o.id="reader",o.setAttribute("aria-labelledby","readTitle"),o.innerHTML='<header><strong id="readTitle"></strong><nav><button id="colBack" aria-label="\u5F80\u524D\u770B">'+en+'</button><output id="range"></output><button id="colNext" aria-label="\u5F80\u540E\u770B">'+en+'</button></nav><button id="enlarge" aria-label="\u653E\u5927\u539F\u56FE">'+tn+'</button><button id="dismiss" aria-label="\u8FD4\u56DE\u661F\u6CB3" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></header><div id="scrollPaper" tabindex="0"><article></article><div id="framePhoto"><img draggable="false"></div></div><footer></footer>',document.body.append(o);let n=C=>o.querySelector(C),a=n("#scrollPaper"),s=n("#framePhoto"),r=n("img"),c=n("article"),i=n("#colBack"),l=n("#colNext"),f=n("#enlarge"),d=n("#dismiss"),u=n("#readTitle"),p=n("#range"),h=n("footer"),m=0,v=!1,y=1,w=!1,g=!1;for(let[C,k]of e.letter.split(/\r?\n/).entries()){if(!k.trim())continue;let E=document.createElement(C===0&&/[：:]$/.test(k)?"h2":"p");C===e.emphasis&&(E.className="emphasis"),nn(E,k),c.append(E)}if(e.signature){let C=document.createElement("address");C.textContent=e.signature,c.append(C)}function Q(){if(!o.open||g)return;let C=a.clientWidth;if(y=C>=1536?4:C>=752?2:1,m=Math.floor(m/y)*y,v){let k=Math.min(C,y*535);s.style.width=k+"px",r.style.width=400/y+"%",r.style.transform="translateX("+-25*m+"%)",n("nav").hidden=y===4,p.textContent=m+1+(y===1?"":"\u2013"+(m+y))+" / 4 \u680F",i.disabled=m===0,l.disabled=m+y===4}else{let k=r.naturalWidth,E=r.naturalHeight,H=k&&E?Math.min(C,a.clientHeight*k/E):C;s.style.width=(w?Math.max(k,H*1.6):H)+"px",r.style.width="100%",r.style.transform="",f.innerHTML=w?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 5 5M7 10h6"/></svg>':tn,f.setAttribute("aria-label",w?"\u8FD8\u539F\u5927\u5C0F":"\u653E\u5927\u539F\u56FE"),r.style.cursor=w?"zoom-out":"zoom-in"}}function M(C=-1){if(!o.open){if(S=null,g=C<0,v=!1,w=!1,m=0,o.classList.toggle("fullLetter",g),s.hidden=g,c.hidden=!g,h.hidden=g,g)u.textContent="\u5199\u7ED9"+e.name+"\u7684\u4FE1";else{let[k,E,H,,R]=e.memories[C];v=R===4,u.textContent=String(C+1).padStart(2,"0")+" \xB7 "+k,h.textContent=E.replace(/\n/g,""),r.alt=k,r.style.cursor="",r.src=H,window.originalPic(C).then(q=>{o.open&&!g&&r.src===H&&(r.src=q)}).catch(()=>{o.open&&!g&&r.src===H&&(u.textContent+=" \xB7 \u539F\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u53EF\u91CD\u65B0\u6253\u5F00")})}n("nav").hidden=!v,f.hidden=v||g,o.classList.toggle("columns",v),t(!0),o.showModal(),Q(),a.scrollTo(0,0),a.focus({preventScroll:!0})}}function A(C){!v||m+C*y<0||m+C*y>=4||(m+=C*y,Q(),a.scrollTop=0)}function T(C){if(g||v)return;let k=r.getBoundingClientRect(),E=C?(C.clientX-k.left)/k.width:.5,H=C?(C.clientY-k.top)/k.height:.5;w=!w,Q(),a.scrollTo(E*r.clientWidth-a.clientWidth/2,H*r.clientHeight-a.clientHeight/2)}let S=null,L=!1;return a.onpointerdown=C=>{g||C.button!==0||(L=!1,S={x:C.clientX,y:C.clientY,l:a.scrollLeft,t:a.scrollTop},C.pointerType==="mouse"&&a.setPointerCapture(C.pointerId))},a.onpointermove=C=>{if(!S||C.pointerType!=="mouse")return;let k=C.clientX-S.x,E=C.clientY-S.y;Math.abs(k)+Math.abs(E)>5&&(L=!0),L&&a.scrollTo(S.l-k,S.t-E)},a.onpointercancel=()=>{S=null},a.onpointerup=C=>{if(!S)return;let k=C.clientX-S.x,E=C.clientY-S.y;S=null,v&&Math.abs(k)>55&&Math.abs(k)>Math.abs(E)*1.5&&A(k<0?1:-1),!v&&!L&&Math.abs(k)+Math.abs(E)<6&&T(C)},r.onload=Q,window.addEventListener("resize",Q),o.onkeydown=C=>{C.stopPropagation(),v&&["ArrowLeft","ArrowRight"].includes(C.key)&&(C.preventDefault(),A(C.key==="ArrowRight"?1:-1))},f.onclick=()=>T(),d.onclick=()=>o.close(),i.onclick=()=>A(-1),l.onclick=()=>A(1),o.onclose=()=>{o.open||(S=null,r.removeAttribute("src"),t(!1))},{panel:o,open:M,glass:tn,arrow:en}}var qt=2*Math.PI;function Ea(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Wo(e,t){let o=document.createElement("canvas");return o.width=e,o.height=t,o.getContext("2d",{willReadFrequently:!0})}function an(e,t,o,n,a,s){let r=e.createLinearGradient(t,o,n,a);return s.forEach((c,i)=>r.addColorStop(i/(s.length-1),c)),r}function Mr(){let t=Wo(384,384),o=Ea(6891),n=new Float32Array(384*384),a=new Float32Array(384*384);for(let r of[2,4,8,16,32,64,96]){let c=384/r,i=Float32Array.from({length:c*c},()=>o()-.5),l=(f,d)=>i[d%c*c+f%c];for(let f=0;f<384;f++){let d=Math.floor(f/r),u=f/r-d;for(let p=0;p<384;p++){let h=Math.floor(p/r),m=p/r-h,v=f*384+p,y=(1-u)*((1-m)*l(h,d)+m*l(h+1,d))+u*((1-m)*l(h,d+1)+m*l(h+1,d+1));n[v]+=y*Math.sqrt(r),r>4&&(a[v]+=y)}}}let s=t.createImageData(384,384);for(let r=0;r<384;r++)for(let c=0;c<384;c++){let i=r*384+c,f=11*(n[i]-n[(r+384-1)%384*384+(c+384-1)%384])+4*a[i]+(o()-.5)*21;s.data.set([251+f,246+f,236+f,255],4*i)}t.putImageData(s,0,0);for(let r=0;r<1750;r++){let c=o()*384,i=o()*384,l=qt*o(),f=3+o()**2*23,d=f*Math.cos(l),u=f*Math.sin(l);t.lineWidth=.35+o()*.85,t.strokeStyle=o()>.45?"#ffffffaf":"#8d5a3828",t.beginPath(),t.moveTo(c,i),t.quadraticCurveTo(c+d*.3+o()*4,i+u*.3+o()*3,c+d,i+u),t.stroke()}return t}function kr(){let e=Wo(288,220);e.scale(2,2),e.translate(72,42);function t(n,a,s,r,c,i){let l=new Path2D(n);e.fillStyle=an(e,a,s,r,c,i),e.strokeStyle="#923c5666",e.lineWidth=1.2,e.stroke(l),e.fill(l)}for(let n of[-1,1]){e.save(),e.scale(n,1),e.rotate(n*.097);let a=["#c45676","#fe98ae","#ffe2db","#fbafbe","#e47999","#d64c79"];t("M2 -2 Q14 14 25 25 Q34 34 52 26 Q43 34 48 44 Q37 49 28 44 Q12 38 2 -2",11,18,49,31,a),t("M1 1 Q6 21 16 31 Q30 42 27 60 L19 53 L11 60 Q16 45 9 38 Q1 31 1 1",5,30,20,24,a),t("M0 1 C15 -17 54 -48 62 -23 C73 16 40 26 0 1",14,-22,40,7,a),t("M3 1 C38 5 66 2 62 -24 Q68 10 44 16 Q30 21 3 1",33,-3,37,16,["#b74867","#983655","#ec8b9e","#ffdacb"]);let s=new Path2D("M6 -4 Q39 -34 52 -28 M5 -2 Q33 -14 56 -13 M9 9 Q27 44 48 29 M8 7 Q18 21 32 25");e.strokeStyle="#fff5d99e",e.lineWidth=1.3,e.stroke(s),e.restore()}e.beginPath(),e.arc(0,0,11,0,qt),e.fillStyle="#ca9252",e.fill();let o=e.createRadialGradient(-4,-5,1,-2,-2,13);return o.addColorStop(0,"#fff"),o.addColorStop(.35,"#fff9ec"),o.addColorStop(.85,"#d9aa9a"),o.addColorStop(1,"#fae2cc"),e.beginPath(),e.arc(0,0,9.4,0,qt),e.fillStyle=o,e.fill(),e}function Lr(){let e=Wo(260,212);e.scale(2,2),e.translate(53,53);let t=["#bb772b","#f3ca6a","#fcf1bd","#e7952e","#f3ce76","#ffe8ad","#bb7421"];for(let[o,n,a,s]of[[0,0,1,-.25],[51,-23,.39,.2],[45,29,.2,-.2]]){e.save(),e.translate(o,n),e.rotate(s),e.scale(a,a);let r=new Path2D;r.moveTo(0,-45);for(let c=0;c<4;c++){let i=c*Math.PI*.5,l=i+Math.PI*.5;r.bezierCurveTo(7*Math.sin(i),-7*Math.cos(i),7*Math.sin(l),-7*Math.cos(l),45*Math.sin(l),-45*Math.cos(l))}e.lineJoin="round",e.lineWidth=8,e.strokeStyle="#fffcf3",e.stroke(r),e.lineWidth=2,e.strokeStyle="#c68532",e.stroke(r),e.fillStyle=an(e,-21,-26,20,28,t),e.fill(r),e.fillStyle="#fff6ca",e.fill(new Path2D("M0 0V-33L-5 -5L-33 0ZM0 0V33L5 5L33 0Z")),e.restore()}return e}function Qr(){let e=Wo(300,224),t=Ea(1874);e.scale(2,2),e.translate(55,56);for(let[o,n]of[[58,-44],[80,-16],[71,19],[50,37],[33,-49]]){e.strokeStyle="#8d723b",e.lineWidth=1.8,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(o*.53,n*.23,o,n),e.stroke();for(let a=0;a<6;a++){let s=a*qt/6;e.beginPath(),e.arc(o+Math.sin(s)*5,n+Math.cos(s)*4,3.8,0,qt),e.fillStyle=a>3?"#fff9e6":"#efd7a8",e.fill()}e.beginPath(),e.arc(o,n,3.5,0,qt),e.fillStyle="#c89445",e.fill()}for(let o=0;o<5;o++){e.rotate(qt/5),e.save();let n=new Path2D("M0 5 C-31 -17 -33 -55 0 -48 C20 -56 35 -26 0 5");e.fillStyle=an(e,-17,-43,6,-1,["#f9c4bb","#eca1a0","#db727b","#ae5d61"]),e.fill(n),e.clip(n);for(let a=0;a<45;a++){let s=t()*66-33;e.strokeStyle=t()>.5?"#ffefce66":"#8b454847",e.lineWidth=.25+.55*t(),e.beginPath(),e.moveTo(t()*6-3,2),e.quadraticCurveTo(s*.73,-27,s,-54),e.stroke()}e.restore()}for(let o=0;o<70;o++){let n=o*2.4,a=Math.sqrt(o)*1.26;e.beginPath(),e.arc(Math.cos(n)*a,Math.sin(n)*a,1.86,0,qt),e.fillStyle=["#f3d882","#ffca79","#b5743e","#f2aa51"][o%4],e.fill()}return e}async function Ar(){let e=document.querySelector("#letterhead"),t=e.content.firstElementChild.cloneNode(!0);t.setAttribute("width","942"),t.setAttribute("height","198");let o=new Image;o.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(t)),await o.decode();let n=Wo(1014,270);n.shadowColor="#ff97b772",n.shadowBlur=54,n.drawImage(o,36,36,942,198);let a=new Image;a.alt="",a.className="bud",a.draggable=!1,a.src=n.canvas.toDataURL(),await a.decode(),e.content.replaceChildren(a)}async function Ia(){let e=document.documentElement.style,t=Ar().catch(()=>{});await Promise.all(Object.entries({stock:Mr,knot:kr,gold:Lr,blossom:Qr}).map(async([o,n])=>{let a=n().canvas,s=o==="stock"?"image/jpeg":"image/png",r=await new Promise(i=>{a.toBlob(l=>i(l?URL.createObjectURL(l):a.toDataURL(s,.94)),s,.94)}),c=new Image;c.src=r,await c.decode(),e.setProperty("--paper-"+o,'url("'+r+'")')})),await t,document.querySelectorAll(".card .caption").forEach(o=>{let n=Array.from(o.textContent||"").length,a=o.parentElement.dataset.mount==="edge"?542:590;n*56>a&&(o.style.fontSize=Math.floor(a/n-3)+"px")})}var sn="M0 -36C-27 -72 -69 -53 -65 -15C-62 19 -23 50 0 65C24 50 62 19 65 -15C69 -53 27 -72 0 -36Z",Ha="M-69 29Q-69 0 -37 0H37Q69 0 69 29C69 50 58 60 36 60H-15Q-31 77 -55 75Q-43 67 -43 59Q-69 56 -69 29Z",Cr="M-9 0C-9 -5 -5 -8 0 -8C5 -8 9 -5 9 0C9 6 5 8 0 8C-5 8 -9 6 -9 0Z",Va="M38 25Q32 19 32 12C50 -18 18 -23 0 -22C-26 -23 -40 -16 -40 0Q-40 21 -6 20Q10 21 17 18Q26 25 38 25Z",Sr="M0 -17C-4 -11 -14 -3 -12 6C-8 19 8 19 12 6C14 -3 4 -11 0 -17Z",{sin:yo,cos:rn,PI:ln}=Math;function _a(e,t){let{g:o,at:n,ink:a,oval:s,heart:r,grad:c,face:i,sparkle:l,cream:f,milk:d,gold:u}=e,p="#a8634e",h="#ae4265",m=yo(t*1.63);n(81,-7,1,0,()=>{a("M0 -73C-29 -73 -29 -119 0 -119C29 -119 29 -73 0 -73Z",null,"#ffcf80",3);for(let v=0;v<14;v++){let y=2*ln*v/14,w=21.6*rn(y),g=-96+23*yo(y);s(w,g,4.7,4.7,c(w,g-4,w,g+5,[d,"#f5cfde"]),p,1.3)}l(16,-112,11,f),s(0,-64,10,13,"#ffcf79",p,2),s(0,-64,5,8,"#926049",f,1.6),n(0,-55,1,.075*m,()=>{o.translate(0,55),a("M0 -63V-31M0 60V86",null,p,6),a("M0 -63V-31M0 60V86",null,"#ffe797",3.2),n(0,66,1,.11*yo(1.63*t-.7),()=>{s(0,7,5,6,d,p,1.7),o.translate(0,29),a(Sr,c(-9,-12,9,12,["#fff1ed","#fa82a3","#ec4482"]),f,2.6),a("M-6 1L-3 -4",null,d,3)}),a(sn,d,d,7),a(sn,c(0,-52,0,66,["#ffbcce","#fb6f95","#cf3e72"]),h,2.8),n(0,0,.89,0,()=>{o.setLineDash([2.2,5.5]),a(sn,null,"#fff5db",2.2)}),a("M-54 -20Q-52 -35 -41 -38M40 -39L45 -36",null,"#fff1e5",4),i(0,-1,91,-.065+.05*m,rn(2.74*t)>.87),l(-45,12,8,f),l(46,-26,11,f),r(0,42,8,"#ffcf72")})}),l(19,-65,10,u),l(142,54,10,f),r(38,82+4*m,9,"#ff98b1")}function Da(e,t){let{g:o,at:n,ink:a,oval:s,heart:r,halo:c,grad:i,dog:l,star:f,circle:d,sparkle:u,milk:p,gold:h,pink:m,inkBlue:v,cream:y}=e,w=yo(2.2*t),g=t/4.2%1,Q=Math.pow(.5-.5*rn(2*ln*g),5);n(-45,-93+3*w,1,.12*w,()=>{c(0,0,31,"#ffd47280"),a("M5 -21C-28 -17 -25 28 12 17Q21 12 22 4C1 12 -9 -8 5 -21Z",h,y,2.6),f(o,11,-10,8,y)}),r(-117,-81+3*w,11+2*Q,"#ffa4bc"),u(-92,-104,9,y),u(-142,-65,7,h),n(-82,-15+1.7*w,1,-.035,()=>{a(Ha,p,p,8),a(Ha,i(0,0,0,60,["#98c4ed","#c5efff","#a6bcfc"]),v,2.6),a("M-58 27Q-58 19 -51 15M46 49Q55 47 57 41",null,p,3.7),s(0,5,37,5,"#415b9a30");for(let M=-1;M<=1;M++){let A=Math.max(0,yo(5.6*t-1.1*M))*(1-Q);d(o,18*M,36-5.5*A,5.1+.8*A,v)}n(0,1-2*Q,1,0,()=>{o.scale(1,.92+.08*Q),l(-1,-2,153,.1+.025*w,Q>.6,!0,-.19+.19*Q)});for(let M of[-1,1])n(24*M,5+.35*M*w,1,-.13*M,()=>{a(Cr,i(0,-8,0,8,[p,p,"#e8efff"]),"#bd8e65",1.9),a("M-2.6 7L-2.5 5M2.6 7L2.5 5",null,"#dfbf9f",1.1)})}),n(-53,86-3*Q,.92+.13*Q,.08,()=>{a(Va,p,p,7),a(Va,i(0,-25,0,24,["#fff0ed","#ffadc9"]),"#b85077",2.4),r(0,1,16+2*Q,m),f(o,24,-5,6,p),f(o,-24,4,4,p)}),u(-131,89,10,y),u(-109,72,7,h)}function qa(e,t){let{at:o,ink:n,oval:a,grad:s,dog:r,heart:c,sparkle:i,cream:l,milk:f,gold:d}=e,u=yo(t*1.45),p="#805174";o(25,94,1,-.19,()=>{for(let h of[-10,0,10])o(-73,h,1,0,()=>{let m="M0 0C16 -12 28 12 45 0S76 -1 88 -2";n(m,null,l,5.4),n(m,null,p,2.35)});a(0,0,48,48,"#ffd392",f,5),a(0,0,47,47,s(0,-48,0,48,["#fff5c4","#f29c73"]),p,2.2),a(0,0,39,39,s(0,-39,0,39,["#bd9cd7","#ffb5b2","#ffe2a5"]),p,2);for(let h=0;h<24;h++)o(0,0,1,ln*h/12,()=>a(0,43,1.55,1.55,l));r(0,7,99,.045*u,u>.86,!0,.12),c(0,26,9,"#f06085"),i(20,-23,8,l),i(-13,-25,5,l)}),i(-53,129,9,d)}var{sin:cn,PI:zr}=Math,Fa="M-30 -8L31 -18L5 17L-4 9L-14 15L-12 1Z",Za="M15 -4C41 -19 64 4 65 -21C66 -38 43 -37 49 -25Q57 -13 76 -40";function Na(e,t,o,n){let{g:a,at:s,ink:r,oval:c,heart:i,sparkle:l,halo:f,face:d,dog:u,star:p,grad:h,inkBlue:m,gold:v,pink:y,aqua:w,cream:g,milk:Q}=n,M=cn(1.9*t),A=cn(2.6*t+e),T=1-o,S="#6296c6";switch(e){case 0:{let L=(t*.24+.3)%1,C=1-Math.pow(1-Math.min(1,L*3),3),k=Math.min(1,L*10,(1-L)*8);s(0,80*T,1,0,()=>{s(0,0,1,0,()=>{a.globalAlpha*=k*C,a.setLineDash([4.5,6]),a.lineDashOffset=-t*22,r(Za,null,"#fff6ec",4.5),r(Za,null,"#ee7da1",2.3)}),d(-14,-37+2*A,130,-.105+.056*M,L<.14),s(29+54*C+3*M,-5-52*C+4*A,.56+.44*C,-.29*(1-C)+.09*M,()=>{a.globalAlpha*=k,r(Fa,Q,Q,6),r(Fa,h(-17,-14,4,16,[Q,"#bbebfc"]),m,2.4),r("M-12 1L31 -18L-4 9L-14 15Z","#79bada",m,1.9),r("M31 -18L5 17L-8 4Z",Q,m,2),i(6,4,6.7,y)}),i(-101,-42-6*M,13+1.5*A),l(-75,-73,11,g),l(39,-65,8,v),p(a,-91,-17,5,w,.3)});break}case 1:{s(34,-23+2*M+21*T,1,0,()=>{f(0,0,40,"#ffbd4099");for(let L=0;L<11;L++)s(0,0,1,L*2*zr/11+.16*t,()=>{c(0,-31,2.5,5.5+cn(3*t+L),v,"#ec9946",1)});c(0,0,23,23,h(0,-23,0,23,["#fff59c","#ffc455","#ff9661"]),"#e18c47",2.2),r("M-15 -7Q-12 -15 -4 -16",null,g,4)}),r("M-73 21L-51 -27Q-48 -35 -43 -27L-7 15L15 3L30 -13Q35 -19 40 -12L73 23Z",h(0,-28,0,21,["#a5d8fb","#749ccf"]),S,2.4),r("M-56 -14L-51 -27Q-48 -35 -43 -27L-30 -12L-42 -17L-47 -12L-51 -17Z M22 -4L30 -13Q35 -19 40 -12L50 -1L38 -6L33 0L29 -6Z",Q,S,1.8),s(0,2*A,1,0,()=>{r("M-58 35C-87 33 -78 4 -58 8C-53 -6 -32 -9 -25 10L32 10Q50 -4 60 9C83 5 81 38 60 37Z","#d5efff",S,2.3),u(-13,0,121,.055*M,!0),r("M-62 41C-79 25 -54 11 -41 22Q-21 7 -6 25C4 5 24 8 30 21C55 4 81 35 55 45Q47 51 32 49C24 61 4 61 -4 54Q-25 65 -41 51Q-56 53 -62 41Z",h(0,19,0,58,[Q,"#fbf9ff","#c4e5ff"]),S,2.5),r("M-46 31Q-39 34 -36 28M22 36Q29 39 35 32",null,"#abcef2",2.5),i(-11,37,12+M,"#ff88a4")}),l(-19,-48,10,v),l(68,-8,7,"#f8a544");break}case 2:s(-150*T,0,1,0,()=>_a(n,t));break;case 3:s(150*T,0,1,0,()=>Da(n,t));break}}function Oa(e,t,o,n){let{g:a,at:s,ink:r,oval:c,heart:i,sparkle:l,halo:f,face:d,dog:u,star:p,panel:h,circle:m,grad:v,inkBlue:y,gold:w,pink:g,aqua:Q,cream:M,milk:A,lineK:T}=n,S=Math.sin,L=Math.PI,C=1-o,k=_=>{let V=Math.max(0,Math.min(1,_));return V*V*(3-2*V)},E="#ae5069",H="#639bc2",R="#bd8e65",q=S(t*2.26),G=S(t*1.63);if(e===4){let _=t/4.6%1,V=k(_/.37)*(1-k((_-.69)/.3)),I=Math.max(0,S((_-.36)*L*13))*k((_-.31)/.08)*(1-k((_-.6)/.08)),B=-66+31*V,Z=-36+1.6*q-2*I;s(0,C*74,1,0,()=>{u(57-23*V,-18-1.7*q-I,126,-.04-.15*V,V>.9),s(B,Z,1,0,()=>{r("M-22 46Q-23 17 0 18Q23 17 22 46","#ffafbd",T,2),d(0,0,94,.04+.14*V,V>.9)});for(let me of[-1,1])c(B+18*me,-1.8-I,8,7.8,A,T,2),c(56-23*V+13*me,-1.5-I,7,6.6,A,R,1.8),s(98*me,-73-3*me*G,.95,.12*me,()=>{a.scale(-me,1),r("M-16 1Q-17 -13 0 -13Q18 -13 17 1Q16 9 10 10L13 17L3 11Q-15 14 -16 1Z",me<0?"#ffe6ef":"#ddf7ff",me<0?E:y,2),i(0,0,7+1.1*S(4*t+me),me<0?g:H)});let N=k((_-.26)/.42),ie=k((_-.22)/.16)*(1-k((_-.68)/.15));ie>0&&s(2+2*G,-48-31*N,ie*(1+.1*I),-.13*G,()=>{f(0,0,19,"#ffc1cdaf"),i(0,0,16),c(-7,-8,2.6,1.8,A),l(-25,1,7,M),l(24,-6,8,w)})});return}if(e===5){let _=(t/4.7+.16)%1,V=k((_-.045)/.19)*(1-k((_-.79)/.2)),I=S(L*k((_-.1)/.21)),B=13;c(1,60,72,5,"#b5737d28"),h(-35,B-8,89,25,6,"#6899c4",y),s(-52,23,1,-1.16+.024*G,()=>{h(-42,-7,84,16,4,v(0,-7,0,9,["#e3faff","#77c9ed"])),r("M-7 -7H7V9H-7Z","#ff91b1",E,1.8),r("M0 -9C-14 -32 -30 -21 -22 -13Q-17 -8 0 -9C12 -30 29 -23 23 -14Q18 -7 0 -9Z","#ff99b5",E,2),r("M-11 -13L-16 -15M11 -13L16 -16",null,"#fff1ef",2.3),c(0,-10,6,5,g,E,1.8)});let Z=8*V+2.4*I;d(8+1.6*G,-12-Z,100,-.08+.067*G,I>.42||S(t*2.5)>.94),h(-35,B,89,47,5,v(0,B,0,60,["#89cef5","#caf3ff","#94d4f1"])),r("M-34 20H53",null,"#76b6d8",2.4),r("M2 13H17V60H2Z","#ff9cb9",E,1.9),r("M-28 29V48Q-28 53 -23 53H-17M45 27V36",null,"#f5ffff",3.1),i(9.5,38,14,g);for(let me of[-1,1])s(9.5+22*me,B,1,-.09*me,()=>{c(0,7,8,3.6,"#35699645"),r("M-7.5 1C-7.5 -7 -2 -8 2 -7Q8 -6 7.5 2C7.5 10 -7.5 11 -7.5 1Z",v(0,-7,0,8,[A,A,"#ffebf1"]),T,2.15),r("M-2.6 7L-2.5 4.6M2.5 7L2.5 4.6",null,"#c28d98",1.15)});let N=k((_-.14)/.55),ie=k((_-.14)/.15)*(1-k((_-.68)/.22));ie>0&&(i(71-2*N,4-43*N,10.7*ie,"#ff809f"),l(65,18-37*N,6*ie,w)),i(-58,-30+4*G,11+2*V),l(-39,-51,8,w),l(69,41,8,g);return}if(e===6){s(76-155*C,-28,.984,.061+.019*G,()=>{h(-61,-82,122,164,7,"#fff5dc","#925d77");for(let V of[-1,1]){for(let I=-50;I<=50;I+=10)m(a,I,77*V,1.9,"#e9b4a0");for(let I=-70;I<=70;I+=10)m(a,56*V,I,1.9,"#e9b4a0")}a.save(),a.beginPath(),a.roundRect(-51,-72,102,144,3),a.clip(),a.fillStyle=v(0,-72,0,36,["#756fae","#ea8aaf","#ffac89","#ffe193"]),a.fillRect(-51,-72,102,144);let _=4+4*S(.68*t);f(9,_,42,"#ffdb7fff"),m(a,9,_,19,"#fff1a9"),m(a,9,_,16,"#fff9dc"),s(6*G,0,1,0,()=>{r("M-65 -33Q-42 -35 -34 -39Q-21 -40 -7 -35L-43 -31Z M18 -53Q44 -62 70 -55L45 -55Z","#ffd1cd",null),r("M-64 -9Q-41 -14 -17 -9L-52 -6Z M11 -1Q34 -7 72 -7V-4Z","#ffcca3",null)});for(let V=0;V<3;V++)s(-24+11*V+5*G,-24-6*V+q,1-.17*V,.2*q,()=>{r("M-5 -2Q-1 -2 0 1Q2 -3 5 -3",null,"#774e75",1.8)});l(-32,-55,6,M),l(27,-29,5,M),r("M-55 29V9H-46V1H-38V13H-26V8H-20V21H-14V14H-9V23H0V19H9V24H18V15H23V20H29V5H37V16H42V11H55V30Z","#b4748f",null),r("M-54 33V4H-47V19H-39V10H-30V27H-22V19H-16V27H-7V24H-1V32H16V26H24V21H32V13H42V1H55V33Z","#674f80",null),r("M-45 6V-7M-34 10V5M46 2V-13",null,"#674f80",2),r("M-49 15V17M-35 16V18M-35 22V24M-19 22V24M36 17V20M46 8V11M46 17V20",null,"#ffe09d",2.3),a.fillStyle=v(0,32,0,72,["#ee93a3","#766aaa"]),a.fillRect(-52,32,104,41);for(let V=0;V<6;V++)c(8+4*S(V*3+t*1.6),35+V*5,16-V*2+2*S(t*2+V),1.2,"#ffdfaa");r("M-52 42L-30 43M-34 53L-19 52M23 48L54 46M29 60H40",null,"#ffc6b5",1.8),a.restore(),qa(n,t)});return}if(e===7){let _=t/6%1;s(-74+139*C,-4+2*q,1,-.057+.015*G,()=>{d(0,-55,125,-.09+.07*q,_>.77&&_<.94),r("M20 102V132L29 125L38 132V102Z","#ff91ac",E,2),h(-55,-22,111,135,11,Q,y),r("M-46 -15H43Q50 -15 50 -7V89L32 107H-42Q-49 107 -49 100V-9Q-49 -15 -46 -15Z",v(0,-15,0,107,[A,"#fff3dc"]),y,2),r("M50 89L32 107V95Q32 89 38 89Z","#ffdbab",y,1.8);for(let F of[-39,-13,13,39])m(a,F,-6,3.2,y),s(F,-6,1,0,()=>r("M0 0C-6 -23 6 -22 4 -15",null,"#bb8367",3.6));for(let F of[-1,1])c(F*25,-21,8.2,7.8,A,T,2.3);let V=_*3.55;for(let F=0;F<3;F++){let U=V-F;s(-28,19+F*31,1,0,()=>{let te=k((U-.12)/.32)*(1-k((_-.93)/.07));h(-10,-10,20,20,6,"#e3f6ff",H),te>0&&s(0,0,te*(1+.18*S(L*k((U-.31)/.32))),0,()=>{i(0,1,10,g),r("M-4 -1L-1 2L5 -5",null,A,2.2)});for(let se=18;se<=36;se+=6)m(a,se,0,1.45,"#e4b9af");s(54,0,1,0,()=>{F===0?(r("M6 -4C20 -8 18 7 7 5",null,E,2.3),r("M-10 -5H9Q9 10 1 9H-2Q-10 10 -10 -5Z","#ffabc2",E,2),s(0,-7,1,.14*q,()=>r("M-4 -1Q-7 -4 -4 -7M2 -1Q-1 -4 2 -7",null,"#d19077",1.8))):F===1?(h(-12,-8,24,16,3,"#bdeaff",y),r("M-10 -6L0 1L10 -6",null,y,1.8),i(0,2,5,g)):(r("M3 -11C-15 -12 -14 13 1 10Q8 10 11 4Q-4 7 3 -11Z","#ffce67","#c68c4b",1.8),l(9,-8,6,w))});let ae=S(L*k((U-.36)/.34));ae>.01&&p(a,-12,-12,9*ae,w)})}let I=Math.min(2,Math.floor(V)),B=V-I,Z=k((B-.54)/.46),N=S(L*Z),ie=8*k(B/.44)+16*N-8*Z,me=31*(I+Z*(I<2?1:-2))-11*N-5*S(L*k(B/.25));s(-31+ie,20+me,1,.88+.13*N+.035*q,()=>{r("M-5 -14L0 0L5 -14Z","#ffdca5",y,1.8),h(-5,-59,10,46,3,"#ff9fb8",E),r("M-1 -44V-18",null,"#ffe9dd",2),r("M-5 -50H5M-5 -46H5",null,M,2),i(0,-59,8,g)}),l(-49,-105,11,M),l(52,-84,9,w)})}}function Ba(e,t,o,n){let{g:a,at:s,ink:r,oval:c,heart:i,sparkle:l,halo:f,face:d,dog:u,star:p,panel:h,circle:m,grad:v,inkBlue:y,gold:w,pink:g,aqua:Q,cream:M,milk:A,lineK:T}=n,S=Math.sin,L=Math.cos,C=1-o,k=S(t*1.9),E=S(t*2.55);if(e===11){s(-75+C*132,4*k,1,0,()=>{for(let R of[-1,1])s(R*49,R<0?-43:-32,.95,0,()=>{r("M0 -24V-43",null,M,2.5),s(0,-43,1,.12*S(4*t+R),()=>{a.scale(-R,1),r("M0 0Q7 -3 18 2L13 6L18 11Q8 8 0 11Z",R===1?Q:g,A,1.7)}),h(-11,-3,22,49,3,"#ffe9cb","#b37685"),r("M-15 -3Q-6 -13 0 -29Q8 -11 15 -3Z",R===1?"#ef83aa":"#81cddd",A,2.4),r("M-4 16V9C-4 2 4 2 4 9V16Z","#a27dab",A,1.6)});u(0,9+2*E,138,.035*k,!0,!0,-.01),s(0,-27+2*E-1.2*S(3*t),1,-.08+.055*k,()=>{f(0,-19,48,"#ffcb6b94"),r("M-25 -2L-32 -33L-14 -21L0 -45L14 -21L32 -33L25 -2Q0 5 -25 -2Z",v(0,-42,0,1,["#fffbc6","#ffdd64","#f69c48"]),"#b66644",2.8),r("M-25 -7Q0 -2 25 -7",null,M,3);for(let R of[-1,0,1])c(32*R,R===0?-45:-33,4,4,w,M,2);i(0,-16,8,g),p(a,19,-25,9+6*S(4*t),A,.33*k)});let H=[A,"#fd92af","#ffca7c","#fff2a5","#94e5d0","#80bde9",A];for(let R=0;R<H.length;R++)a.beginPath(),a.arc(0,76+2*E,63-6*R,Math.PI,2*Math.PI),a.strokeStyle=H[R],a.lineWidth=R===0||R===6?6:7,a.stroke();s(0,52,1,.19*S(2.8*t),()=>{r("M0 0V29",null,M,2.4),i(0,35,12)});for(let R of[-1,1])s(R*39,75+3*S(2*t+R),1,0,()=>{r("M-23 15C-39 12 -32 -9 -20 -9C-18 -30 11 -29 15 -11C31 -15 39 11 19 14Q0 18 -23 15Z",v(0,-11,0,16,[A,"#dcf4ff","#bfdeff"]),A,3.5),r("M-24 5Q-18 13 -8 10M15 -8Q21 -8 23 -2",null,"#9dcbec",2)});l(-27,-109,11,M),l(60,29,12,A),l(-34,111,12,Q),l(28,103,8,M)});return}if(e===12){let H=1.49*t,R=N=>.5+.5*L(H+N),q=Math.pow(R(.12),3),G=Math.pow(R(.08),55),_=Math.pow(R(0),120),V="#f6dfa7",I="#117ebc",B="#354562",Z="#120f17";s(0,2,.511,0,()=>{a.translate(-150,-150),r("M90 237C84 276 114 282 151 275C193 283 216 270 209 236Z",A,Z,6),r("M151 244V274",null,Z,6);for(let N of[-1,1])s(150+N*41,177,1,-N*.24*q,()=>{a.scale(N,1),r("M13 9C35 12 43 47 22 49L8 44L6 20Z",A,Z,5.8),r("M-8 -8Q9 -7 25 11L12 25L-6 18Z",V,Z,5.5)});r("M114 168H186Q209 201 210 242Q155 252 90 242Q90 204 114 168Z",I,Z,6),r("M133 169C133 197 167 197 167 169Z",V,Z,4.7);for(let N of[116,184])c(N,189,5.9,5.9,A,Z,3.7);d(150,103+E,229,.024*k-.025*q,G>.64,!0),s(150+k,217-10*q+G,1,-.035+.028*k+.032*q,()=>{s(0,0,.82,0,()=>{let N="M-55 -16Q-55 -25 -46 -25H-19L-13 -33H12L19 -25H46Q55 -25 55 -16V20Q55 29 46 29H-46Q-55 29 -55 20Z";h(-45,-31+3*G,20,8,3,"#ff819b",Z),r(N,v(0,-33,0,28,[A,"#bcd8ee","#edf9ff"]),Z,4.5),r("M-54 -6H54V18H-54Z","#709ac4",B,2.5),h(27,-19,18,8,2,"#fff4c4",B),m(a,-34,-15,4,"#e85775"),s(0,0,1-.055*G,0,()=>{c(0,0,24,24,"#edf7ff",B,3.6),c(0,0,18,18,v(-10,-18,13,19,["#5b8dc2","#202a49","#455892"]),Z,3.2),r("M-12 -3Q-9 -12 0 -12",null,"#9fe4fe",3.4),m(a,-6,-6,4.2,A),m(a,8,6,2.3,"#b4ecff")})});for(let N of[-1,1])s(N*49,1,1,.08*N,()=>{a.scale(N,1),r("M-13 -2C-13 -13 -4 -17 4 -15Q14 -12 17 -3Q19 12 7 15Q-11 19 -13 -2Z",A,Z,5.1)});s(29.5,-12.3,.87,0,()=>{a.globalAlpha*=_,f(0,0,41,"#fff5bbfc"),p(a,0,0,28,"#fff9ea",.18)})})}),i(69,-40+2*k,10+G,"#fa7898"),l(-69,-26,10,w),l(59,38,9,w);return}if(e===13){s(-75+C*130,2.5*k,1,0,()=>{s(0,-27,1,.032*k,()=>{f(0,0,74,"#ffd5e6cf"),c(0,0,61,61,v(-30,-57,26,61,["#fff0dc","#ffc1cc","#ef8fba"]),M,3.8),r("M-55 21C-21 74 58 35 49 -33C82 23 14 97 -43 41Q-51 33 -55 21","#c76aab4a"),r("M-51 -15Q-44 -42 -18 -51M-9 -53L-3 -54",null,"#fffbe9",3);for(let[R,q,G,_]of[[-31,-21,11,-.58],[-38,-4,5,.2],[-13,-26,4,.2],[23,-33,7,.57],[35,4,13,-.9],[20,17,6,.08],[-24,22,8,.4]])s(R,q,G,_,()=>{c(0,0,1,.73,"#e380a654"),r("M-.96 .11Q-.63 1.1 .58 .58",null,"#ffe2da",.21)});for(let R=1;R<24;R++){let q=14+R*1.6;m(a,q*L(R*2.4),q*S(R*2.4),.6+.44*(R%3),R%2?"#ffc5c9":"#fff7de")}});let H=.24*t%1;s(38-94*H,-115+37*H,1,-.31,()=>{a.globalAlpha*=S(Math.PI*H),r("M1 0L34 -2M5 5L24 4",null,M,2.3),p(a,0,0,15,A,.43)}),u(1,37+2*E,133,-.24+.045*k,!0),s(3,68+2*E,1,-.13+.055*k,()=>{r("M-12 -11Q-4 -38 4 -27L13 -12Q43 -13 31 1L21 10Q29 36 12 27L0 21Q-28 37 -21 16L-20 8Q-45 -11 -26 -11Z",v(-10,-26,6,28,["#fffdd9","#ffdf8c","#f5a565"]),M,3.2),r("M-13 21L0 14L14 21M-7 -9L-1 -20",null,M,2.3),i(0,1,8,"#f283a3");for(let R of[-1,1])s(R*19,-7,1,.47*R,()=>c(0,0,8,9,A,"#bd8e65",2))}),l(-54,-79,12,M),l(58,-8,13,A),l(45,75,11,Q),l(-39,95,14,M),l(-14,112,7,A),l(30,104,6,"#ffc8df")});return}if(e===14){let H=(1+S(t*1.79))/2,R=(1+L(t*4.3))/2,q=Math.pow(R,6)+.55*Math.pow((1+L(t*4.3-1.43))/2,8);s(74-131*C,9+1.8*k,1,0,()=>{s(-3*k,-21-16*H,1,.065*k,()=>{r("M-61 -2Q-65 -36 -52 -49Q-42 -51 -18 -38M16 -39Q43 -54 52 -47Q62 -30 59 -6",null,A,4.2),r("M-55 -23L-49 -41L-36 -35M37 -35L48 -40L53 -26",null,"#ffc0dc",3.2),d(0,0,112,0)}),s(0,10-5*H,1,.026*k,()=>{let G="#806099";r("M-63 -9Q-37 -17 0 -6Q39 -17 62 -10Q71 21 64 60Q59 83 22 77Q-4 87 -34 78Q-66 81 -67 56Q-71 18 -63 -9Z",v(-20,-12,10,84,["#f8d7f2","#c9a6e5","#968bd4"]),A,4),r("M-45 6Q-53 38 -47 72M-18 6Q-22 46 -17 77M16 7Q12 43 17 75M44 7Q42 35 49 69M-63 27Q-17 35 64 26M-64 53Q-12 63 61 52",null,"#ffeffb72",7),r("M-59 65Q-6 78 57 64M-31 14L-32 40M32 13L33 36",null,"#8862b48a",2.4),r("M-63 -11Q-32 -21 0 -10Q31 -21 62 -11C72 -8 69 10 60 9Q31 2 0 11Q-32 2 -59 10C-71 12 -71 -7 -63 -11Z",v(0,-13,0,11,["#fff6e8","#fce2f0"]),G,2.5),a.save(),a.setLineDash([4,5]),r("M-60 3Q-32 -4 0 5Q31 -5 60 2",null,"#cd89ad",2),a.restore();for(let _ of[-1,1])s(35*_,-9+1.6*k*_,1,_*.29,()=>{c(0,0,10,10.5,A,T,2.2)});s(1,40,1+.13*q,-.11,()=>{i(0,0,17,"#f486b7"),r("M-11 -4Q-10 -10 -6 -9",null,A,2.3)}),l(42,34,9,M),l(-43,48,8,A)}),s(4,-106+3*k,.85+.25*q,.15,()=>{r("M0 14C-39 -9 -10 -28 0 -10C10 -31 38 -7 0 14Z","#ff8bac",A,3),r("M-11 -6Q-11 -11 -7 -10M-26 -6L-31 -9M24 -7L30 -12",null,A,2.7)}),l(-47,-99,10,"#ffdaee"),l(54,-92,9,M)})}}var Ga=[["\u7B2C\u4E00\u6761\u6D88\u606F",250,-366],["\u8FFD\u7740\u9633\u5149",-345,287],["\u5FC3\u610F\u6302\u5760",440,5],["\u7B49\u4F60\u56DE\u590D",-440,-40],["\u8D34\u8D34",-250,-366],["\u504F\u7231\u793C\u76D2",345,287],["\u540C\u770B\u665A\u971E",440,-26],["\u5FC3\u610F\u5907\u5FD8\u5F55",-440,-40],["\u4E24\u9897\u5FC3\u7684\u5929\u5E73",-345,287],["\u4E00\u5BF9\u5934\u50CF",258,-366],["\u60F3\u5FF5\u6765\u7535",440,36],["\u5F69\u8679\u738B\u51A0",-440,-28],["\u955C\u5934\u91CC\u7684\u4F60",345,287],["\u7C89\u6708\u76F8\u4F34",-440,-26],["\u6BDB\u6BEF\u4E0B\u7684\u5FC3\u8DF3",440,-45],["\u732B\u54AA\u4E0E\u6668\u660F",-440,34]],$t=Math.sin,Tr=Math.cos;function ja(e,t,o,n){if(e<4)return Na(e,t,o,n);if(e<8)return Oa(e,t,o,n);if(e>=11&&e<15)return Ba(e,t,o,n);let{g:a,at:s,ink:r,oval:c,heart:i,sparkle:l,halo:f,face:d,dog:u,circle:p,grad:h,cream:m,milk:v,pink:y,rose:w}=n,g=$t(2.07*t),Q=$t(2.6*t),M=1-o,A="#a26646",T="#a84660",S="#476f9e";if(e===8){let L=.069*g+.21*M;s(0,0,1,0,()=>{r("M-26 56H26L15 45H-15Z",h(0,46,0,57,["#fff3b6","#efad59"]),A,2.4),r("M0 -16V46",null,A,9),r("M0 -16V46",null,"#ffdc87",4.4),d(0,-31+2*Q,80,.03*g,!0),s(0,-10,1,L,()=>{r("M-57 0Q-28 -4 0 0Q28 -4 57 0",null,A,7),r("M-57 0Q-28 -4 0 0Q28 -4 57 0",null,"#ffdc87",3.6);for(let C of[-1,1])s(C*53,0,1,-L,()=>{r("M-26 46L0 0L26 46",null,A,2),p(a,0,0,4.7,A),p(a,0,-1,3,"#ffe391"),i(0,34,16,C>0?"#7bbdec":"#f77490"),r("M-25 45H25Q18 61 0 60Q-18 60 -25 45",h(0,45,0,60,["#fff2aa","#f09c54"]),A,2.3),r("M-15 50L-8 53",null,"#fff9e3",2.5)})}),c(0,-10,8,8,"#fff3af",A,2.4),p(a,0,-10,4,"#f07e82"),l(55,-39,13),l(-58,-33,9,"#ffa8a8")})}else e===9?s(0,-3+102*M,1,0,()=>{for(let L of[-1,1])s(L*(55-3*g),-45+2*L*Q,1,-L*(.09+.043*g),()=>{let C=L>0?T:S;c(0,0,44,44,v,C,2.6),p(a,0,0,39,L>0?"#ffd1df":"#b6e5ff"),a.save(),a.beginPath(),a.arc(0,0,39,0,Math.PI*2),a.clip(),L>0?d(-1,1,75,-.1,!0):u(0,10,121,.065,!0,!0,.08),a.restore()});s(0,-45,.85+.07*Q,0,()=>{i(0,0,22,y),c(-7,-9,4,2,"#ffdae3")}),l(-109,-66,12,m),l(108,-32,10,m)}):e===10?s(66-138*M,4*Q,1,0,()=>{r("M4 14C56 53 26 87 43 104Q54 117 65 102",null,m,4);for(let L=0;L<5;L++)c(30+2*$t(L),51+L*9,9,6,null,"#eaa7cd",2.9);u(1,-28,153,-.25,!0),s(-1,3,1,-.55+.05*g,()=>{r("M-51 -17C-46 -35 34 -30 48 -11Q59 2 47 21L26 18Q19 14 22 -3Q2 -13 -27 -6L-31 9Q-35 19 -55 9Z",h(0,-25,0,14,["#ffacc1","#f3678b"]),v,3),r("M-33 -17Q0 -23 32 -10",null,"#ffd3dd",3.8),r("M-56 8L-29 12M27 17L48 21",null,T,6),c(-13,-13,8,9,v,"#be946d",2),c(11,-10,8,9,v,"#be946d",2)});for(let L=0;L<2;L++)s(33,-77,1+.43*L,.1*g,()=>{a.globalAlpha*=.56+.42*$t(5*t-1.8*L),r("M0 -13Q21 -9 19 8",null,m,3)});s(0,-107-5*Q,1,.1*g,()=>{i(0,0,17),l(-26,5,9,m)});for(let L=0;L<7;L++){let C=2+Math.pow($t(t*4-L*.77),2)*(15-3.8*Math.abs(L-3));c(-54+L*9,61,2.6,C,L%2?"#fff2c8":"#ffaac2")}}):e===15&&s(-76+151*M,0,1,0,()=>{let L="#a76d60",C=.34*g;s(0,-63,1,C,()=>{f(-34,-25,36,"#ffbc6cac");for(let k=0;k<8;k++)s(-34,-25,1,k*Math.PI/4+.22*t,()=>r("M0 -17V-22",null,"#ffe6a7",3));p(a,-34,-25,13,"#ffc263"),p(a,-37,-28,7,"#ffdf85"),r("M35 -49C8 -46 12 -9 34 -10Q50 -11 53 -27Q27 -17 35 -49","#ffe59f",m,2),l(0,-32,11,m)}),s(0,-4+Q*2,.97,-.045*g,()=>{for(let E of[-1,1])s(E*40,-33,1,E*(.21+.07*$t(t*2+E)),()=>{r("M-23 7Q-18 -22 -1 -39Q15 -29 21 14Z","#fff8ed",L,3),r("M-13 3L-1 -27L13 4Z","#ffc1bb",null,0)});r("M-53 -26Q-22 -49 1 -41Q31 -45 51 -25L60 -27L57 -17L66 -18L62 -1Q76 25 55 38L59 44L43 47L44 53Q5 68 -31 53L-44 56L-42 48Q-68 47 -66 18L-70 16L-61 3L-66 -15L-55 -12Z",h(0,-40,0,55,["#f4d9b9","#fff9ed","#fffefb"]),L,3),r("M-11 -39L-8 -19L-20 -37M3 -40L0 -23L-6 -40M13 -40L10 -22L5 -40","#d9bb9e",null,0);let k=Math.pow(Math.max(0,Tr(t*1.52)),60);for(let E of[-1,1]){let H=25*E;c(H*1.38,19,11,5,"#ffc9c0"),k>.76?s(H,3,1,0,()=>r("M-9 0Q0 6 9 0",null,"#6c4740",3)):s(H,3,1,0,()=>{a.scale(1,1-k),c(0,0,10.5,11.6,"#957969","#694641",2.5),c(-.8+1.4*g,0,5.4,10.2,"#412d39"),p(a,-3,-4,3,v),p(a,4,4,1.6,"#ffe0ce")}),s(E*47,19,1,0,()=>{a.scale(E,1),r("M0 1L24 -4M0 6L22 10",null,"#ac8974",1.5)})}r("M-6 13Q0 10 6 13Q0 24 -6 13","#f698a2",L,1.5),r("M0 18V22Q-5 30 -12 24M0 22Q6 30 12 24",null,L,1.9)}),r("M-47 45Q-16 65 48 44L30 78L-28 81Z","#f694ac",v,3),w(0,54,1.24);for(let k of[-1,1])c(23*k,68+2*$t(t*2+k),16,14,"#fffaf6",L,2.8);l(-42,82,12,m),l(33,94,7,m)})}var mn=[["#94cdeb","#447d9f",-4],["#ffce82","#bf7441",4.5],["#ffb6ca","#b24d72",-3],["#94cae3","#507ead",3.6],["#fcaec3","#c95877",5],["#edb5d9","#ae5384",-4.2],["#ffb88c","#c06660",-3.8],["#9ad8cc","#4b8c8b",4.7],["#a8c7ee","#5e7eae",3.1],["#ffadc4","#bc5a72",-4.5],["#8bd0cf","#326685",-3.6],["#c8b3f2","#9574be",4],["#9b7967","#8f6655",-3.6],["#bbbfe9","#7779aa",4.4],["#ba9bd9","#8959a0",-4.3],["#efb5bc","#9a6178",3.8]],Xe="#f47398",Pr="#78b8de",S1="#efab46",ye="M0 8C-18-3-6-13 0-6C6-13 18-3 0 8Z",fn="M0-11Q1-1 8 0Q1 1 0 11Q-1 1-8 0Q-1-1 0-11Z",xo="M3-10A10 10 0 1 0 10 4Q-4 7 3-10Z",zt="M-6 3Q0-5 6 3Q12 12 0 8Q-12 12-6 3M-11-2a2.4 3.4 0 1 0 4.8 0a2.4 3.4 0 1 0-4.8 0M-6-7a2.5 3.5 0 1 0 5 0a2.5 3.5 0 1 0-5 0M1-7a2.5 3.5 0 1 0 5 0a2.5 3.5 0 1 0-5 0M6-2a2.4 3.4 0 1 0 4.8 0a2.4 3.4 0 1 0-4.8 0",un="M-6 2V-8L7-11V4C7 10-2 11-1 6Q0 3 5 3V-6L-4-4V6C-4 12-13 11-12 6Q-11 2-6 2",Wa="M-12-3L12-10L3 11L-2 3L-6 6L-6 0ZM-6 0L10-9L-2 3",dn="M-9-6Q0-11 9-6Q16 6 2 7L-6 11L-5 6Q-14 3-9-6Z",Ua="M-10-6L-4-1L0-10L4-1L10-6L7 6H-7ZM-7 9H7",Rr="M0-2C-12-15-13 9-2 2L-6 10L0 4L5 10L2 2C15 10 12-16 0-2Z",pn="M-12 0H-8L-5-6L-1 9L3-10L6 4L9 0H12",hn="M-6 0A6 6 0 1 1 6 0A6 6 0 1 1-6 0M0-12V-9M0 9V12M-12 0H-9M9 0H12M-9-9L-7-7M7 7L9 9M-9 9L-7 7M7-7L9-9",ne="#fffbee",z1="#fff1b4";function O(e,t,o,n,a,s=0,r=0,c=a){return'<path transform="translate('+t+" "+o+") rotate("+s+") scale("+n+')" d="'+e+'" stroke="'+c+'" fill="'+(e===pn?"none":a)+'" stroke-width="'+r+'"/>'}function Ya(e,t,o){let n='<svg xmlns="http://www.w3.org/2000/svg" width="'+e+'" height="'+t+'" viewBox="0 0 '+e+" "+t+'" stroke-linecap="round" stroke-linejoin="round">'+o+"</svg>";return'url("data:image/svg+xml,'+encodeURIComponent(n)+'")'}function Er(e){let[t,o]=mn[e],n=(l,f=ne,d=2.4)=>'<path d="'+l+'" stroke="'+f+'" stroke-width="'+d+'" fill="none"/>',a=(l,f,d,u=ne)=>'<circle cx="'+l+'" cy="'+f+'" r="'+d+'" fill="'+u+'"/>',s=(l,f,d=1)=>O(fn,l,f,d,z1),[r,c]=e===6?["#a09bdc","#ffad8b"]:e===15?["#f9b797","#929fd2"]:[t,t],i='<defs><linearGradient id="stock"><stop stop-color="'+r+'"/><stop offset=".5" stop-color="'+t+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient><linearGradient id="wash" x2="1" y2="0.4"><stop stop-color="'+o+'" stop-opacity=".15"/><stop offset=".42" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="'+o+'" stop-opacity=".1"/></linearGradient></defs><rect width="236" height="67" fill="url(#stock)"/><rect width="236" height="67" fill="url(#wash)"/>';switch(e!==11&&e!==12&&(i+='<path d="M5 6H231M5 61H231" fill="none" stroke="#fffbf2" opacity=".72" stroke-dasharray="5 6" stroke-width="1.8"/>'),e){case 0:i+=O(ye,28,35,1.25,ne,-10)+'<g stroke-dasharray="5 6">'+n("M44 34C83 2 128 20 103 39C84 52 83 11 127 31Q152 44 181 26")+"</g>"+O(Wa,202,30,1.6,ne)+s(164,46,.75);break;case 1:i+=n("M-5 54L38 28L70 51L93 36L124 52L168 29L193 46L216 30L246 50","#fff8e4",3),i+=O(hn,118,28,1.32,ne,0,2.3)+s(70,23,.8)+s(194,20,.65);break;case 2:for(let l=0;l<21;l++){let f=8+11*l;l!==9&&l!==10&&l!==11&&(i+=a(f,28+12*Math.sin(l*Math.PI/10),l%2?3:4.5))}i+=O(ye,118,33,1.75,ne)+s(51,20,.73)+s(181,42,.7);break;case 3:i+=O(xo,37,32,1.56,z1,-12)+s(71,38,.8)+O(dn,121,31,1.95,ne)+s(174,25,.94)+O(ye,206,36,1.18,ne,9);for(let l of[110,120,130])i+=a(l,31,2.9,o);break;case 4:for(let l of[-1,1])i+=O(zt,118+l*83,38,1.04,ne,-l*30)+O(zt,118+l*44,24,.86,ne,-l*36);i+=O(ye,118,36,1.7,ne);break;case 5:i+='<path d="M0 33H236" stroke="#fff3fe" stroke-width="11" opacity=".42"/>';for(let l of[36,118,200])i+=O(Rr,l,32,l===118?1.94:1.33,ne);i+=s(76,33,.9)+s(160,33,.9);break;case 6:i+=n("M20 45H77M42 51H64M139 44H214M162 51H197M58 21Q66 18 71 26Q76 17 85 19M148 26Q155 23 160 31Q165 22 173 23"),i+='<path d="M99 38A19 19 0 0 1 137 38Z" fill="'+z1+'"/>'+n("M85 39H151M108 46H128")+s(33,28,.76)+s(203,23,.78);break;case 7:i+=n("M0 26H236M0 41H236","#d2f1eb",1.6);for(let l of[36,118,200])i+='<rect x="'+(l-18)+'" y="22" width="36" height="24" fill="'+ne+'" rx="3"/>'+n("M"+(l-18)+" 24l18 13 18 -13",o,2)+O(ye,l,36,.6,Xe);i+=s(77,30)+s(159,39);break;case 8:i+=n("M36 33H200M118 21V49",ne,3)+a(118,33,6,z1);for(let l of[36,200])i+=O(ye,l,33,1.73,ne);i+=s(78,25,.7)+s(158,40,.7);break;case 9:for(let l of[26,34,42])i+=n("M0 "+l+"q57 -17 118 0t118 0","#fff4ed",1.4);i+=O(un,46,29,1.43,ne,-9)+O(ye,117,33,1.5,ne,7)+O(un,190,37,1.47,ne,12);break;case 10:for(let l of[-1,1])for(let[f,d]of[4,10,6,16,9,13,5,19,11,6,3].entries()){let u=118+l*(23+f*8);i+=n("M"+u+" "+(34-d)+"v"+2*d,ne,4)}i+=O(ye,118,33,1.5,ne);break;case 11:for(let l=0;l<4;l++)i+='<path d="M0 '+(8+l*16)+'h236" stroke="'+["#ffb7cb","#ffe1a6","#a9e2dd","#c4b2ff"][l]+'" stroke-width="17"/>';i+=O(Ua,118,34,1.86,ne,0,1.45,"#ac7293");for(let l of[32,72,164,204])i+=O(fn,l,34,l===32||l===204?1.18:.8,ne);break;case 12:for(let l=0;l<15;l++)for(let f of[4,55])i+='<rect x="'+(l*16+2)+'" y="'+f+'" width="10" height="8" rx="1.6" fill="#fff8e9"/>';for(let l=0;l<5;l++)i+='<rect x="'+(l*46+5)+'" y="16" width="41" height="35" rx="2" fill="#835a48"/>'+O(l%2?ye:zt,26+46*l,33,l%2?.95:1.22,l%2?"#ffcec9":ne,(l-2)*5);break;case 13:i+=O(xo,34,33,1.32,ne)+'<g transform="translate(236 0) scale(-1 1)">'+O(xo,34,33,1.32,ne)+"</g>",i+='<path fill="'+ne+'" d="M78 20a13 13 0 0 0 0 26Z M158 20a13 13 0 0 1 0 26Z"/>'+a(118,33,17)+s(54,21,.6)+s(182,44,.6);break;case 14:i+='<path d="M0 19H236M0 45H236M25 0V67M66 0V67M107 0V67M148 0V67M189 0V67M230 0V67" stroke="#fff6ea" stroke-width="11" opacity=".25"/>',i+=O(pn,59,33,1.65,ne,0,2.2)+O(ye,118,33,1.8,ne)+O(pn,177,33,1.65,ne,0,2.2);break;case 15:i+=O(hn,31,33,1.32,ne,0,2.1)+s(72,30,.8)+O(zt,118,33,1.55,ne,-6)+s(163,37,.8)+O(xo,203,33,1.44,ne)}return Ya(236,67,i)}function Ir(e){let[,t]=mn[e],o=(c,i,l=3,f="none")=>'<path d="'+c+'" stroke="'+i+'" stroke-width="'+l+'" fill="'+f+'"/>',n=(c,i,l=1)=>O(fn,c,i,l,S1),a=(c,i,l,f,d)=>'<text x="'+i+'" y="'+l+'" font-size="'+f+'" fill="'+d+'" text-anchor="middle" font-weight="bold" font-family="Georgia,serif">'+c+"</text>",s=c=>'<g fill="none" stroke="'+t+'"><circle cx="50" cy="48" r="42" stroke-width="3"/><circle cx="50" cy="48" r="35.5" stroke-width="1.6" stroke-dasharray="3 4"/></g>'+o("M85 41C99 40 105 27 127 34M85 51C102 50 106 37 127 44M85 61C102 60 106 47 127 54",t,2.8)+c,r="";switch(e){case 0:r=s(a("09.27",50,55,22.5,t)+O(ye,50,26,.93,Xe)+n(50,72,.67));break;case 1:r=o("M68 46Q69 73 49 87","#548f82",3.8)+o("M58 78Q29 82 23 55Q46 52 58 78ZM63 69Q71 49 100 59Q90 82 63 69Z","#609886",2.3,"#9ed9c6");for(let c=0;c<6;c++)r+='<ellipse cx="66" cy="18" rx="9" ry="13" transform="rotate('+c*60+' 66 36)" fill="#fff7d6" stroke="#e29c52" stroke-width="2.6"/>';r+='<circle cx="66" cy="36" r="12.5" fill="#ffce6a" stroke="'+t+'" stroke-width="2.5"/>'+n(111,29,.9)+n(22,27,.7);break;case 2:r=O(zt,57,53,3.35,Xe,-8,.55,t)+O(ye,101,23,1.24,S1,17)+n(106,58);break;case 3:r=O(dn,49,35,2.9,"#c8e8f7",-7,1,"#70aaca")+O(dn,87,58,2.94,"#ffc2d3",12,1,"#cd6886")+O(ye,86,57,1.31,"#f1557e",10,.9,ne)+o("M34 34h1M44 33h1M54 32h1",t,5);break;case 4:r=O(zt,35,65,1.55,Pr,21)+O(zt,64,34,1.51,Xe,19)+O(ye,101,24,1.39,Xe,18)+o("M60 78Q105 73 108 46",S1,2.4);break;case 5:r=o("M64 48Q48 77 26 73L38 83Q65 75 66 50Q78 77 98 85L104 73Q81 70 71 46",t,2.3,"#f9aac5")+o("M67 40C6-23 4 84 64 52C130 86 124-22 67 40Z",t,3,"#ffaacc")+o("M29 31Q39 27 61 43M102 30Q92 27 73 44","#fff3dd",3.6)+O(ye,66,47,1.5,"#ffe2a8",0,1.3,"#bd8750")+n(116,17,.84);break;case 6:r='<g stroke-dasharray="5 6">'+o("M10 67C41 91 64 55 42 54S33 96 78 65","#b27674",3)+"</g>"+O(Wa,85,39,2.84,"#ffd2a0",-4,1,t)+o("M53 32L117 9L68 40Z","#b66462",1.8,"#fff7df")+O(ye,30,27,1.39,Xe,-13)+n(112,75,.8);break;case 7:r='<g transform="rotate(-7 66 50)">'+o("M23 23H110Q115 23 115 29V78Q115 83 109 83H23Q17 83 17 78V29Q17 23 23 23Z",t,3,"#ccede4")+o("M20 80L59 48Q66 43 73 48L112 80",t,2.5,"#e3f7ed")+o("M19 25L60 58Q66 62 72 58L113 25Z",t,2.8,"#fff8de")+O(ye,66,56,1.7,Xe,0,1.3,ne)+"</g>"+n(33,14,.85);break;case 8:r=O(ye,48,50,3.4,"#ffceda",-16,.85,"#d57b94")+O(ye,83,46,3.3,"#badff8",14,.85,t)+O(ye,64,55,1.28,"#fffef4",-2)+n(65,14,.91);break;case 9:r=O(un,56,47,3.28,t,-3)+O(ye,89,58,2.29,Xe,12,.8,"#ffefd5")+n(107,21)+n(19,36,.7);break;case 10:for(let c=0;c<15;c++){let i=[5,10,21,8,13,25,10,20,31,15,8,23,13,8,5][c];r+=o("M"+(17+7*c)+" "+(42-i/2)+"v"+i,c>4&&c<10?Xe:t,4.2)}r+=a("06:36:15",66,82,26,t)+O(ye,66,13,1,Xe);break;case 11:r=O(Ua,64,50,3.65,"#ffdd87",4,.92,"#bc864a")+O(ye,64,57,1.26,Xe)+n(17,61)+n(109,24,1.27);break;case 12:r=o("M12 32V14H32M100 14H120V32M12 64V82H32M100 82H120V64",t,4.3)+O(zt,47,57,1.86,"#c1876b",-19,.85,t)+O(zt,85,37,1.54,"#f59aa7",21,.98,"#c86b78")+n(93,65,.75);break;case 13:r=O(xo,59,48,3.46,"#ffd1da",-13,.82,t)+n(77,29,1.36)+n(103,51)+n(19,32,.6);break;case 14:r=o("M16 46Q22 0 47 32M84 32Q115 6 112 49",t,5)+o("M14 63H34L42 51L51 76L60 39L71 61H91",t,3.8)+O(ye,96,61,1.84,Xe,8)+n(66,18,.83);break;case 15:r=s(O(hn,35,38,1.15,"#ffcd86",0,2.1,S1)+O(xo,65,35,1.37,"#c1c8f4",-17,1.55,"#7c87ba")+O(ye,50,63,1.52,Xe))}return Ya(132,96,r)}function Xa(e,t,o){e.classList.add("keepsake"),e.dataset.corner=o<0?"right":"left",e.style.setProperty("--tape-art",Er(t)),e.style.setProperty("--corner-art",Ir(t)),e.style.setProperty("--tilt",mn[t][2]+"deg")}var z,ce=0,Yo=(e,t,o)=>b(e,t,o),Ka=(e,t,o,n)=>Yo(e,e+o,n)*(1-Yo(t-o,t,n)),Ja=new Map;function yn(e,t,o,n,a,s=z){let r=s.createLinearGradient(e,t,o,n);return a.forEach((c,i)=>r.addColorStop(i/(a.length-1),c)),r}function Zt(e,t,o,n,a){e.beginPath(),e.arc(t,o,n,0,W),e.fillStyle=a,e.fill()}function ts(e,t,o,n,a=1){o&&(e.fillStyle=o,e.fill(t)),n&&(e.strokeStyle=n,e.lineWidth=a,e.stroke(t))}var Hr=new Path2D("M0 -1 Q.06 -.11 .82 0 Q.06 .1 0 1 Q-.06 .11 -.82 0 Q-.07 -.1 0 -1");function Mo(e,t,o,n,a="#fffefa",s=0){e.save(),e.translate(t,o),e.rotate(s),e.scale(n,n),ts(e,Hr,a),e.restore()}function K(e,t,o,n){let a=Ja.get(e);a||(a=new Path2D(e),Ja.set(e,a)),ts(z,a,t,o,n)}function Pe(e,t,o,n,a,s,r=1){z.beginPath(),z.ellipse(e,t,o,n,0,0,W),z.fillStyle=a,z.fill(),s&&(z.strokeStyle=s,z.lineWidth=r,z.stroke())}function go(e,t,o){z.translate(e,t),z.rotate(o),z.translate(-e,-t)}function os(e){let t=(e+.21*x(e*1.74))%3.98;return 1-Ka(.64,.87,.084,t)-Ka(1.02,1.19,.067,t)*Math.max(0,P(e*.71))}function Vr(e,t,o,n){z.save(),z.translate(e,t),z.scale(o,o),z.globalAlpha*=le(n),z.lineCap="round",z.lineJoin="round"}var eo="#bd8e65",ge="#fffefd",Xo="#291d29";function _r(e,t,o,n,a,s,r,c=0,i=!1,l=0){Vr(e,t,o/1220,n);let f=ce*5.05+.55*x(ce*1.4),d=(1-.77*c)*(.31*x(f)+.068*x(2*f));if(z.rotate(a),z.translate(-610,-660),!i){for(let p of[-1,1])z.save(),go(610+p*92,947,-p*(.13+.17*x(f-.75+p*.63)+.18*s)),Pe(610+p*97,958,68,85,ge,eo,18),z.restore();for(let p of[-1,1])z.save(),z.translate(610+p*112,772),z.scale(p,1),z.rotate(-.75-.19*x(f-.64+p)-s*(p===1?1.32:.31)),Pe(0,78,49,124,ge,eo,18),z.restore();K("M461 704Q347 976 529 984Q616 996 699 981Q855 951 748 704Z",ge,eo,18)}z.save(),go(610,690,.08*x(f*.42)+r*.086-.065*s);for(let p of[-1,1])z.save(),z.translate(610+p*218,447),z.scale(p,1),z.rotate(.093+d+.063*p*x(f-.44)-.21*s-l),i&&z.scale(.73,.95),z.transform(1,.095*x(f-.95),0,1,0,0),K("M-88 -15C90 -137 165 49 282 89C484 144 379 414 159 291Q31 233 -60 94Z",yn(55,0,41,338,["#fffefa","#fffefd","#e3edff"]),eo,18),z.restore();K("M362 431Q493 284 675 317Q820 337 896 484C944 614 852 688 699 713Q508 747 377 720C260 699 275 532 362 431Z",ge,eo,18),z.save(),z.translate(r*33,12*x(ce*1.73)-14*c),go(610,535,-.1);let u=os(ce+.9);for(let p of[-1,1]){let h=610+174*p;Pe(h+p*46,625,61,29,"#ffdae2"),u<.25||s>.93?(z.save(),z.translate(h,549),K("M-33 2Q0 -37 33 2",null,"#5cb9e5",15),z.restore()):(Pe(h,550,34,44*u,"#60c4f0"),Pe(h-9,535,8,9*u,"#ffffffbc"))}z.save(),go(610,590,0),z.translate(610,590),z.scale(1,.64+.21*x(ce*4.22)+.41*s),K("M-36 0Q0 137 36 0Z","#ffc2d1",eo,11),K("M-50 -9C-46 12 -27 -6 0 0S49 2 49 -11",null,eo,12),z.restore(),z.restore(),z.restore(),z.restore()}function Dr(e,t,o,n=!1){let a=n?"#120f17":Xo;z.save(),go(150,162,e),K("M69 74Q57 49 75 30Q84 25 114 40Q157 32 188 37C212 22 227 21 231 34Q239 57 230 78C255 124 241 181 153 178C67 180 39 136 73 68Z",n?"#fff":yn(150,51,150,177,["#fff","#fffefd","#fff3f4"]),a,n?6.6:6),K("M37 119Q57 115 73 118M48 141L74 136M55 165L84 150M228 114Q246 110 264 113M226 131L258 135M222 149L243 159",null,a,5.2);let s=os(ce+.27);for(let r of[-1,1]){let c=150+46*r+t*9;n||Pe(c+14*r,142,12,5.6,"#ffc9d2"),s<.21||o>.88?(z.save(),z.translate(c,127),K("M-7 1 Q0 -8 7 1",null,a,4.5),z.restore()):Pe(c,126,6.8,9*s,a)}Pe(150+t*11,141,8.8,6,"#ffda32",a,4),go(194,65,.097*x(ce*4.45-.4)-.29*e),K("M196 59C189 21 171 11 156 29C135 60 146 86 182 67Q206 116 233 82C255 48 226 46 196 59Z","#ef1946",a,5.6),K("M183 52C172 34 161 52 178 61M211 67C228 67 216 86 207 75",null,a,4.3),Pe(194,65,16,16,"#fa214d",a,5.5),z.restore()}var Lo=window.story?.artwork==="keepsakes",Nt=Lo?Ga:[["\u70B9\u4EAE\u8DEF\u706F",284,-366],["\u51B0\u5496\u5561",440,-108],["\u82B1\u4FE1",-362,282],["\u4E0B\u4E00\u73ED\u5217\u8F66",-266,-366],["\u96E8\u4F1E",-440,-30],["\u4E00\u7897\u70ED\u9762",358,285],["\u6BDB\u7EBF\u7403",440,53],["\u6708\u4EAE\u6795\u5934",-440,-100],["\u7EB8\u8239",-356,281],["\u661F\u661F\u706F\u7B3C",440,22],["\u6696\u624B\u5957",-230,-366],["\u6469\u5929\u8F6E",-440,-28],["\u8349\u8393\u86CB\u7CD5",359,281],["\u5C0F\u70DF\u82B1",440,-60],["\u65E5\u51FA",-357,281],["\u4E00\u8D77\u9001\u82B1",-440,50]];function ns(e,t){Lo&&Xa(e,t,Nt[t][1])}var xn=e=>Nt[e][1]>420?563:Nt[e][1]<-420?697:650,as=e=>Math.abs(Nt[e][1])<420&&Nt[e][2]>0?Nt[e][1]<0?"left":"right":"edge",Ko="#396087",Jo="#f8b143",ko="#f7618d",to="#82d7ee",Ve="#fff6d7";function Ae(e,t,o,n,a){z.save(),z.translate(e,t),z.rotate(n),z.scale(o,o),a(),z.restore()}function bt(e,t,o,n=0,a=!1,s=!1){Ae(e,t,o/229,n,()=>{z.translate(-150,-103),Dr(.05*x(ce*2),.46*x(ce*.85),+a,s)})}function Tt(e,t,o,n=0,a=!1,s=!1,r=0){_r(e,t,o,1,n+.044*x(ce*1.74),a?1:.6,.44*x(ce*1.42),.66,s,r)}function wo(e,t,o,n=ko){Ae(e,t,o/20,0,()=>K("M0 16C-38 -7 -11 -29 0 -12C11 -29 38 -7 0 16",n,"#fff8f1",2))}function Ft(e,t,o,n=Jo){Mo(z,e,t,o*(.77+.23*x(3*ce+e)),n,.12*x(ce))}function bn(e,t,o){Ae(e,t,o,.06*x(ce*1.9),()=>{K("M0 3Q-3 22 1 38",null,"#439383",3),K("M0 25Q2 6 18 12Q16 24 0 25M0 31Q-19 31 -17 16Q-6 17 0 31","#72c2a2","#348f76",1.5),K("M-15 -4Q-24 -18 -8 -15Q4 -26 14 -14Q28 -10 15 7Q6 19 -9 12Q-22 7 -15 -4",ko,"#901e52",2.2),K("M-18 -4Q6 2 9 12M17 -7Q-1 1 -6 12M-11 -8C-9 -20 18 -9 3 -5Q-5 -3 -3 -10",null,"#fff0dd",2.1)})}function vn(e,t,o,n){let a=z.createRadialGradient(e,t,0,e,t,o);a.addColorStop(0,n),a.addColorStop(1,n.slice(0,7)+"00"),Zt(z,e,t,o,a)}function oo(e,t,o,n,a,s,r=Ko){z.beginPath(),z.roundRect(e,t,o,n,a),z.fillStyle=s,z.fill(),z.lineWidth=2.5,z.strokeStyle=r,z.stroke()}var qr={get g(){return z},at:Ae,ink:K,oval:Pe,heart:wo,sparkle:Ft,halo:vn,face:bt,dog:Tt,star:Mo,panel:oo,circle:Zt,rose:bn,grad:yn,inkBlue:Ko,gold:Jo,pink:ko,aqua:to,cream:Ve,milk:ge,lineK:Xo};function Fr(e,t){if(Lo)return ja(e,ce,t,qr);let o=x(ce*1.85),n=x(ce*2.27+e),a=1-t;switch(e){case 0:bt(5,-32+a*78+2*n,139,-.08+.066*o),Ae(-94,-35+a*78,1,0,()=>{vn(0,-12,46,"#ffc9719f"),K("M0 -12L0 40 M-6 36H6",null,"#705281",5),K("M-15 -25H15L10 0H-10Z",Ve,"#814e68",3),K("M-21 -24L0 -42L21 -24Z","#847da9",ge,2.6),Ft(0,-14,13,"#ffb236")}),Ft(81,-52,19,Ve);break;case 1:Tt(37-a*85,-12+n*5,226,1.25),Ae(66,72,1,.14*o,()=>{K("M3 -12L11 -42L22 -46",null,ge,7),K("M3 -12L11 -42L22 -46",null,ko,3.8),K("M-23 -17H23L17 25H-17Z","#d69261",ge,3),oo(-26,-25,52,10,4,Ve,"#9a6442"),wo(0,4,11,"#ff8298")});break;case 2:Ae(0,1,.95,.09*o,()=>{K("M-62 0L0 -38L62 0V48H-62Z","#f5b3cb","#c95981",3),bt(-4,-15,106,-.13),K("M-62 0L0 32L62 0V48H-62Z","#ffdfdf","#db6b91",3),K("M-62 47L0 14L62 47","#fff4de","#db6b91",2),wo(0,23,10),bn(49,-17,.8)});break;case 3:Ae(0,-33+a*72,1,0,()=>{Tt(5,-20,141,.02,!0),oo(-80,4,160,34,12,to,Ko);for(let s of[-61,-37,37,61])oo(s-7,9,15,13,3,ge);wo(0,19,10),Ft(93,-3,15,Ve)});break;case 4:Ae(-55+a*80,n*4,1,-.065,()=>{bt(-1,16,119,.13),K("M-65 -32Q-46 -105 5 -93Q55 -86 62 -33Q38 -51 21 -32Q-2 -52 -24 -33Q-43 -50 -65 -32",to,ge,3),K("M-24 -34Q-17 -83 5 -93Q22 -80 21 -34 M5 -94V-103",null,ge,3.5);for(let s=0;s<4;s++){let r=(ce*.6+s*.31)%1;z.globalAlpha=$a(r),Pe(-70-s*7,-86+r*132,3,8,to,ge,1.6)}});break;case 5:Tt(2,-10,144,.07,!0);for(let s=-1;s<2;s++)Ae(s*18+n*3,-42-s*s*3,1,.06,()=>K("M0 0C-15 -12 10 -12 1 -29",null,"#d48862",3.4));K("M-58 5Q0 -10 58 5Q40 65 0 55Q-40 60 -58 5","#f58977","#b55648",2.8),Pe(0,7,57,11,Ve,"#b55648",2),K("M-45 6Q-34 -3 -26 6T-8 6T11 6T32 6M-26 11Q-18 4 -10 11T12 11",null,"#e69447",3),K("M23 10L61 -33M28 11L68 -28",null,"#934b37",3),wo(0,34,11,"#fef4bc");break;case 6:bt(45-a*80,-15,133,.35+.07*o),Ae(60,58,1,n*.37,()=>{Zt(z,0,0,25,ge),Zt(z,0,0,22,ko),K("M-18 -10Q8 -4 18 10M-12 -17Q9 -9 20 0M-7 21Q-4 5 12 -13M0 22Q4 8 18 -8",null,"#ffcfdb",2.3)}),K("M64 80C48 103 106 120 109 96S76 88 94 133",null,"#ffc0d4",3);break;case 7:Ae(-68+a*90,4*n,.95,-.09,()=>{K("M30 -85C-101 -67 -75 77 5 78Q41 84 66 44C-14 71 -69 -19 30 -85",Jo,Ve,4.5),Tt(17,8,166,-.24,!0);for(let s=0;s<3;s++)Ft(-25+s*29,-43-n*6-s*18,11+s*1.5,Ve)});break;case 8:bt(-2,-20,105,.12*o),Ae(0,23,1,.1*n,()=>{K("M-71 -14L20 -6L66 -20L31 21L-27 26Z",to,Ko,2.8),K("M-71 -14L-7 -1L16 21L28 -6L66 -20M-23 -6L-2 -30L21 -6",ge,Ko,2),K("M-60 37Q-35 28 -9 37T40 37",null,"#6da6eb",5)});break;case 9:Tt(54-a*103,21+4*n,163,.48,!0),Ae(86,-66,1,.21*x(ce*2),()=>{K("M0 -61V-19",null,Ve,2),vn(0,0,51,"#ffb340eb"),oo(-21,-28,42,54,15,"#e68644",Ve),K("M-16 -27H16 M-16 26H16 M0 27V41",null,Ve,3),Mo(z,0,0,22,"#fff0ae",.07),Mo(z,0,0,15,ge,.07)});break;case 10:bt(0,-43+a*77,132,.086*n,!0);for(let s of[-1,1])Ae(s*67,-32+a*77-7*(s*o),.84,.3*s,()=>{K("M-15 14Q-37 6 -27 -5Q-24 -7 -17 -4C-27 -45 25 -38 18 12L17 21H-15Z","#fe91ac","#9d3b58",3),oo(-17,12,36,10,4,Ve,"#ae4c64"),Ft(1,-6,10,ge)});break;case 11:Ae(-75+a*124,0,1,0,()=>{Zt(z,0,0,73,ge),Zt(z,0,0,68,"#ffd6ed");for(let s=0;s<8;s++){let r=s*j/4+.31*ce,c=63*P(r),i=63*x(r);z.beginPath(),z.moveTo(0,0),z.lineTo(c,i),z.strokeStyle="#c571a7",z.lineWidth=2.5,z.stroke(),Pe(c,i,9,9,s%2?Jo:to,ge,3)}Tt(2,-1,133,.14)});break;case 12:bt(-8,-24,103,.075),oo(-48,10,98,43,9,"#ffa7c5","#a44c66");for(let s=-2;s<=2;s++)Pe(19*s,10,12,11,ge,"#d58a83",1.8);Ae(18,9,.91,0,()=>{K("M21 3C-12 -37 63 -34 36 1Q28 9 21 3",ko,"#ba304a",2),K("M15 -23L18 -34L28 -27L40 -36L40 -23","#58b780","#368366",2);for(let s of[18,26,35])Zt(z,s,-12+3*x(s),1.9,Ve)}),Ft(-49,-30,13);break;case 13:Tt(49-a*97,24+3*n,184,1.04),Ae(79,-87,1,0,()=>{K("M-41 81L0 0",null,Ve,3);for(let s=0;s<13;s++){let r=(ce*.54+s*.15)%1,c=s*2.4;z.globalAlpha=$a(r),Zr(c,r,[Ve,"#ff92bf",to][s%3])}Mo(z,0,0,18+5*n,ge)});break;case 14:Ae(0,0,1,.05*o,()=>{for(let s=0;s<12;s++)Ae(0,0,1,s*j/6+ce*.17,()=>Pe(0,-56,4,10,Jo));Zt(z,0,0,51,"#ffd282"),bt(0,-1,98,-.04,!0);for(let s=-1;s<=1;s++)Pe(31*s,35+6*s*s,27,14,"#bfdeff",ge,2)});break;case 15:Ae(-65+a*128,0,1,0,()=>{Tt(7,-42+5*n,156,-.22,!0),bt(-2,43,104,.13),bn(-39,1,.96),wo(26,-112+5*o,17),Ft(-56,-81,12,Ve)})}}function $a(e){return x(j*e)}function Zr(e,t,o){let n=P(e)*65,a=x(e)*60;z.strokeStyle=o,z.lineWidth=2.7,z.beginPath(),z.moveTo(n*.17,a*.17),z.lineTo(n*t,a*t),z.stroke(),Mo(z,n*t,a*t,6+9*t,o,e)}var vt=document.createElement("canvas");vt.className="cameo";vt.setAttribute("aria-hidden","true");var es=-1,Uo=-1;function T1(e,t,o,n){let[a,s,r]=Nt[t];(t!==es||vt.parentNode!==e)&&(e.append(vt),es=t,vt.dataset.theme=a,vt.width=504,vt.height=540,vt.style.left=440+s-168+"px",vt.style.top=366+r-180+"px",z=vt.getContext("2d"),z.translate(252,270),z.scale(1.5,1.5),z.lineJoin=z.lineCap="round",Uo=-1),!(n-Uo<.031&&Uo>=0&&n>Uo)&&(ce=n,Uo=n,z.clearRect(-168,-180,336,360),ss(t,s,r,o))}function ss(e,t,o,n){let a=Yo(.06,.96,n);if(a<=0)return;let s=o===-366,r=Math.abs(t)===440;if(z.save(),z.globalAlpha=a,s||r?(z.beginPath(),z.rect(-170,-182,340,364),z.rect(-440-t,-366-o,880,732),z.clip("evenodd")):z.scale(.69+.31*a,.69+.31*a),Fr(e,a),z.restore(),Lo){if(e===0){z.save(),z.globalAlpha=Yo(.23,.89,n);for(let c of[-43,15])Pe(c,2+(c<0?P(ce*2.6)*2:0),9,7.7,ge,Xo,2.4);z.restore()}return}if(!(e!==0&&e!==4&&e!==6)){if(z.save(),z.globalAlpha=Yo(.23,.89,n),s)for(let c of[-1,1])Pe(c*37,3+(c<0?P(ce*2.6)*2:0),9,7.74,ge,Xo,2.4);if(r){let c=Math.sign(t);for(let i of[-1,1]){let l=e===6?12:10;Pe(-3*c,34*i+2*x(ce*2+i),l,l+1,ge,Xo,2.7)}}z.restore()}}function rs(){let e=z,t=ce;ce=1.58;let o=Nt.map(([n,a,s],r)=>{let c=document.createElement("canvas");if(c.width=288,c.height=288,z=c.getContext("2d"),z.translate(144,144),Lo&&(r===2||r===3||r===6))z.scale(1.04,1.04),z.translate(-Math.sign(a)*72,r===2?11:0);else{let i=Lo&&(r===5||r===12)?1.53:1.06;z.scale(i,i),s<-350?z.translate(0,38):Math.abs(a)===440&&z.translate(-Math.sign(a)*48,9)}return z.lineJoin=z.lineCap="round",z.fillStyle="#fff5df",z.fillRect(-440-a,-366-s,880,732),ss(r,a,s,1),[n,c.toDataURL()]});return z=e,ce=t,o}function ls(e,t){let o=document.querySelector("#"+e),n=o.getContext("2d"),a=o.width/236;function s(l,f,d,u,p){let h=document.createElement("canvas");h.width=d,h.height=u;let m=h.getContext("2d");return m.translate(-l,-f),m.clip(new Path2D(p)),m.drawImage(t,0,0),()=>n.drawImage(h,l,f)}function r(l,f,d,u,p,h){n.save(),n.translate(l+u,f+p),n.rotate(d),n.translate(-l,-f),h(),n.restore()}function c(l,f,d){n.setTransform(a,0,0,a,0,0),n.clearRect(0,0,236,174),n.save(),n.translate(116,e==="tart"?141:150),n.scale(1,.115);let u=n.createRadialGradient(0,0,8,0,0,115);u.addColorStop(0,"#0607208a"),u.addColorStop(1,"#0c102a00"),n.fillStyle=u,n.fillRect(-115,-115,230,230),n.restore(),n.translate(l,f),n.scale(d,d)}function i(l,f,d){if(d<=0)return;n.save(),n.globalCompositeOperation="source-atop";let u=n.createRadialGradient(l,f,5,l,f,312);u.addColorStop(0,"#ff8bbc"),u.addColorStop(1,"#ffc8de00"),n.globalAlpha=d*.43,n.fillStyle=u,n.fillRect(l-312,f-312,624,624),n.restore()}return{g:n,layer:s,joint:r,begin:c,light:i}}function yt(e,t,o,n){return b(t,o,e)*(1-b(o,n,e))}function Nr(e){let t=e%11.97;return yt(t,2.41,2.52,2.73)+yt(t,7.32,7.51,7.85)+yt(t,8.07,8.17,8.34)}function is(e,t,o,n,a,s,r){if(r<.005)return;e.save(),e.translate(o,n),e.rotate(a);let c=-32+61*r,i=new Path2D;i.moveTo(-s,-33),i.lineTo(s,-33),i.lineTo(s,c-9),i.quadraticCurveTo(0,c+11,-s,c-9),i.closePath(),e.clip(i),e.drawImage(t,o-s-9,n-97,2*s+18,61,-s-1,c-64,2*s+2,72),e.beginPath(),e.moveTo(-s+3,c-11),e.quadraticCurveTo(0,c+7,s-3,c-12),e.strokeStyle="#4e3225",e.lineWidth=5,e.stroke(),e.restore()}function Or(e){let{g:t,layer:o,joint:n,begin:a,light:s}=ls("tart",e),r=o(0,0,419,350,"M0 0H419V242Q241 190 70 320L0 350Z"),c=o(0,160,865,540,"M0 306Q118 173 410 195L600 166L832 379L850 491Q805 531 710 616L667 700H0Z"),i=o(219,160,475,430,"M224 247Q408 160 620 197L691 500Q520 570 315 466Z"),l=o(321,68,634,530,"M418 74H942V426L891 492L822 473Q726 537 624 565L479 584L381 468L346 345Z"),f=o(548,426,538,295,"M570 590Q724 556 825 469L855 426H1086V718H686Z"),d=o(711,111,169,184,"M712 211L722 111H880V281L789 273Z");return(u,p,h,m)=>{let v=1-b(.01,.68,p),y=x(u*1.86)+.23*x(u*3.72+.2),w=m?yt(h,.57,1.04,1.66):yt(h,.01,.31,.83)*v*.38,g=yt(h,.02,.48,1.5),Q=yt(u%5.7,1.75,1.84,2.11),M=Nr(u);a(13,15,.194),n(115,304,.052*x(u*1.04)+.075*g,0,0,r),c(),n(390,567,.012*y,0,-6*y,i),n(668,561,-.238*w,54*w,-4*w,f),n(549,481,-.074+.091*v+.04*w+.016*x(u*1.41),6*w,-5*y+12*w-7*g,()=>{n(789,252,.115*Q,0,0,d),l(),is(t,e,666,416,.09,33,M),is(t,e,775,386,-.46,27,M)}),s(1134,531,(1-b(.01,.17,p))*(.68+.32*w))}}function Br(e){let{layer:t,joint:o,begin:n,light:a}=ls("peace",e),s=t(180,795,906,650,"M461 795H1086V1445H363L355 1310Q232 1303 186 1231L215 1177L376 1088Z"),r=t(470,791,595,444,"M491 791H1065V1138Q887 1077 788 1184L560 1227Z"),c=t(0,1135,394,207,"M0 1172L119 1183Q212 1210 294 1258L390 1284L361 1311L152 1339H0Z"),i=t(0,918,254,236,"M0 918H151L253 1080L113 1154H0Z"),l=t(67,797,553,510,"M93 1033L189 938L336 797H557L594 1086L494 1187Q466 1256 340 1287Q155 1214 87 1173L78 1103Z");return(f,d,u,p)=>{let h=x(f*2.19+.3)+.18*x(f*4.38),m=b(.76,1,d),v=yt(u,.08,.57,1.58)*m,y=p?yt(u,.19,.69,1.48):0,w=yt(f%6.99,2.18,2.31,2.56)+.8*v;n(12,48-800*.193,.193),s(),o(876,1215,.018*h,-1.4*h,-7*h,r),o(378,1261,.25*y,-74*y,-12*y,c),o(470,1149,.013*h+.032*v,-6*v,-3*h-7*v,()=>{o(173,1066,-.136*w,0,0,i),l()}),a(-108,1153,m*(.67+.33*y))}}function cs(e,t){let o=Or(t),n=Br(t),a=-1,s=-1;return(r,c,i,l)=>{let f=r===0&&c===-1,d=b(.085,.64,i),u=x(d*j),p=X(Math.max(0,c),r,d)/15,h=f?x(j*b(1.035,1.7,i)):0,m=r===15?x(j*b(.69,1.41,i))*9:0,v=5+640*p+13*h-m;e.style.transform="translate3d("+(v-15)+"px,"+(-17*u-14*h-5*m/9)+"px,0) rotate("+v/15+"rad)",!(r===s&&l>=a&&l-a<.031)&&(a=l,s=r,o(l,p,i,f),n(l,p,i,r===15))}}var fs=.9677419420149012,gn=Math.round(12.55*44100),wn=Math.round(1.45*44100);async function Gr(e){let t=await(await fetch(e)).arrayBuffer(),n=await new OfflineAudioContext(2,1,44100).decodeAudioData(t);if(Math.abs(n.duration-235.706)>.2)return n;for(let a=0;a<n.numberOfChannels;a++){let s=n.getChannelData(a);for(let r=0;r<wn;r++){let c=gn-wn+r,i=.5-.5*Math.cos(Math.PI*r/(wn-1));s[c+9559742]+=i*(s[c]-s[c+9559742])}}return n}function us(e,t){let o=window,n="";o.songReady.then(F=>{n=F});let a=o.getProofPage||!window.AudioContext?null:o.songReady.then(F=>F?Gr(F):null).catch(()=>null),s,r,c,i,l,f=null,d=null,u=0,p=null,h=0,m=0,v=new Float32Array(1024);function y(){let F=0;if(f&&s){let U=Math.max(0,s.currentTime-u),te=f.loopStart,ae=f.loopEnd||f.buffer.duration;if(F=U<ae?U:te+(U-te)%(ae-te),p&&g&&s.currentTime>m){p.getFloatTimeDomainData(v);let se=0;for(let Le=0;Le<v.length;Le+=4)se+=v[Le]*v[Le];let Fe=Math.min(1,Math.sqrt(se/256)*3.7);h+=(Fe-h)*(1-Math.exp(-(s.currentTime-m)/(Fe>h?.08:.31))),m=s.currentTime}}else d&&(F=d.currentTime);return{seconds:F,energy:h}}let w=!1,g=!1,Q=!1,M=!1,A=-1,T=-1,S=.44,L=0,C=(F,U,te)=>{F.setTargetAtTime(U,s.currentTime,te)};function k(){e.setAttribute("aria-pressed",String(!w)),e.title=w?"\u5F00\u542F\u58F0\u97F3\uFF08M\uFF09":"\u9759\u97F3\uFF08M\uFF09",e.setAttribute("aria-label",e.title),d&&(d.muted=w),l&&C(l.gain,w?0:1,.018)}function E(){if(s||!window.AudioContext)return;s=new AudioContext,l=s.createGain(),l.gain.value=w?0:1,l.connect(s.destination),i=s.createGain(),i.gain.value=0,i.connect(l),r=s.createGain(),r.gain.value=.24,r.connect(l),c=s.createBuffer(1,s.sampleRate*3,s.sampleRate);let F=c.getChannelData(0);for(let U=0;U<F.length;U++)F[U]=Math.random()*2-1}function H(){!g||!d||d.play().catch(F=>{g&&F.name!=="AbortError"&&t("\u914D\u4E50\u672A\u80FD\u64AD\u653E\uFF0C\u53EF\u6309 M \u91CD\u8BD5")})}function R(F,U){if(!Q||U!==L)return;if(!F||!s){if(!n){t("\u914D\u4E50\u6CA1\u6709\u52A0\u8F7D\u597D\uFF0C\u5237\u65B0\u540E\u53EF\u91CD\u8BD5");return}d=new Audio(n),d.loop=!0,d.volume=S,d.muted=w,H();return}f=s.createBufferSource(),f.buffer=F,f.loop=!0;let te=Math.abs(F.duration-235.706)<=.2;te&&(f.loopStart=gn/44100,f.loopEnd=(gn+9559742)/44100),p=s.createAnalyser(),p.fftSize=v.length,f.connect(p),f.connect(i);let ae=s.currentTime+.025;i.gain.cancelScheduledValues(s.currentTime),i.gain.setValueAtTime(0,s.currentTime),i.gain.setTargetAtTime(S,ae,.26);let se=te?.74:0;u=ae-se,m=ae,f.start(ae,se)}function q(){Q&&(g=!0,s?.resume().catch(()=>{}),H())}function G(){g=!1,d?.pause(),s?.suspend().catch(()=>{})}function _(){w=!w,k(),!w&&g&&q()}e.onclick=_,k();function V(){if(L++,Q=g=!1,p=null,h=m=u=0,f){let F=s.currentTime+.09;l.gain.cancelScheduledValues(s.currentTime),C(l.gain,0,.013),f.stop(F),f=null}if(d&&(d.pause(),d=null),s){let F=s;F.state==="running"?setTimeout(()=>F.close().catch(()=>{}),125):F.close().catch(()=>{}),s=null,r=null,i=null,l=null}A=-1,T=-1}function I(F){Q=!0,M=F,S=.44;let U=++L;try{E()}catch{s=null}q(),a&&s?a.then(te=>R(te,U)):R(null,U)}function B(F,U,te,ae){let se=s.createGain();return se.gain.setValueAtTime(1e-5,U),se.gain.exponentialRampToValueAtTime(F,U+te),se.gain.exponentialRampToValueAtTime(1e-5,U+ae),se.connect(r),se}function Z(F,U=.05,te=0,ae=2.9){let se=s.currentTime+te;for(let[Fe,Le,Ze]of[[1,1,1],[2.007,.22,.58],[3.98,.06,.25]]){let be=s.createOscillator();be.frequency.value=F*Fe,be.connect(B(U*Le,se,.016,ae*Ze)),be.start(se),be.stop(se+ae*Ze)}}function N(F,U,te,ae,se=0,Fe=.37){let Le=s.createBufferSource(),Ze=s.createBiquadFilter(),be=s.currentTime+se;Le.buffer=c,Ze.type="bandpass",Ze.Q.value=.83,Ze.frequency.setValueAtTime(F,be),Ze.frequency.exponentialRampToValueAtTime(U,be+ae),Le.connect(Ze),Ze.connect(B(te,be,ae*Fe,ae)),Le.start(be),Le.stop(be+ae)}let ie=[[0,()=>{N(240,2400,.08,1.76,0,.78),Z(659.25,.049),Z(987.77,.039,.29)}],[1.56,()=>{Z(1318.51,.042,0,2.67),Z(659.25,.034,.06,3.1),N(2050,470,.072,1.54,0,.09)}],[3.52,()=>{N(510,3700,.105,2.1),[659.25,987.77,1174.66,1318.51].forEach((F,U)=>Z(F,.041,U*.123))}],[11.9,()=>{N(1850,340,.09,2.7),Z(987.77,.037,.32)}],[15.65,()=>[1174.66,1318.51,1975.53].forEach((F,U)=>Z(F,.028,U*.25))],[18.8,()=>{N(2500,590,.068,1.4),Z(659.25,.039,.19)}],[52.3,()=>{M&&(Z(987.77,.043),Z(1318.51,.03,.43))}],[59.15,()=>{M&&N(320,1500,.086,1.73)}],[298.23,()=>N(560,2400,.07,2.74,0,.61)],[304.02,()=>{N(1080,410,.046,2.9),Z(1318.51,.041),Z(987.77,.029,.26)}],[313.98,()=>Z(659.25,.033,.04,3.4)]];function me(F,U){if(!g)return;if(s){for(let[ae,se]of ie)A<ae&&F>=ae&&F-ae<.38&&se();U>=0&&U!==T&&(N(800,3700,.052,.26,.04,.22),N(2800,740,.034,.22,.17,.24))}let te=F>=297.52?.37:F>=15.6?M?.3:.235:.44;te!==S&&(S=te,f&&C(i.gain,te,.81),d&&(d.volume=te)),A=F,T=U}return{stop:V,start:I,tick:me,play:q,pause:G,mute:_,music:y}}var kn="#9cdeff",Ln="#ffafcc",P1=re(316),Mn=Array.from({length:112},()=>[P1(),P1(),P1(),P1()]),ds=new Map,Qo=e=>e-Math.floor(e);function R1(e,t,o,n,a,s){let r=ds.get(a);if(!r){r=document.createElement("canvas"),r.width=r.height=128;let c=r.getContext("2d",{willReadFrequently:!0});c.translate(64,64);let i=c.createRadialGradient(0,0,0,0,0,64);i.addColorStop(0,"#fffffa"),i.addColorStop(.09,a),i.addColorStop(.25,a+"88"),i.addColorStop(.57,a+"25"),i.addColorStop(1,a+"00"),c.fillStyle=i,c.fillRect(-64,-64,128,128),c.fillStyle="#fffbee";for(let l=0;l<4;l++)c.beginPath(),c.moveTo(-6,0),c.quadraticCurveTo(-1,-7,0,l%2?-31:-52),c.quadraticCurveTo(1,-7,6,0),c.fill(),c.rotate(j/2);ds.set(a,r)}e.save(),e.translate(t,o),e.rotate(s),e.drawImage(r,-n,-n,n*2,n*2),e.restore()}function jr(e,t,o,n){let a=b(3.75,5.69,t)*(1-b(10.35,12.52,t));for(let s of[-1,1]){let p=function(m,v=0){let y=x(j*m),w=525-178*m+y*(92*x(5.6*m+c*.58)+31*s)+39*x(3*m+.49*c),g=8.3+5.2*P(4.7*m-.76*c);return{x:960+s*(278+u*m),y:w+v*g}},r=s<0?kn:Ln,c=o*j/4+s*.92,i=Qo(o*.5+(s<0?0:.5)),l=b(0,.045,i)*1.21*Math.exp(-4.3*i),f=a*(.75+.12*n+.12*l),u=620*b(3.87+(s>0?.33:0),6.48,t);if(u<2)continue;let h=e.createLinearGradient(960+s*278,0,960+s*(278+u),0);h.addColorStop(0,r+"00"),h.addColorStop(.25,r+"75"),h.addColorStop(.65,r),h.addColorStop(1,r+"00"),e.strokeStyle=h;for(let m=-2;m<=2;m++){e.lineWidth=m===0?2.1:1.34,e.globalAlpha=f*(m===0?.7:.43),e.beginPath();for(let v=0;v<=68;v++){let{x:y,y:w}=p(v/68,m);e.lineTo(y,w)}e.stroke()}for(let m=0;m<62;m++){let[v,y,w,g]=Mn[m],Q=Qo(v+.064*t),{x:M,y:A}=p(Q,(w-.5)*5),T=.51+.46*x(t*1.76+17*g);e.globalAlpha=f*T*x(j*Q),e.fillStyle=m%2?r:"#fff4d5",e.fillRect(M,A+13*x(16*Q+c),1+y*2,1+y*2)}for(let m=0;m<4;m++){let v=Qo(.25*m+o/16+(s<0?.16:.03)),y=1.5*x(m*2.4+s),{x:w,y:g}=p(v,y),Q=le(.5+.5*P(W*(v-Qo(o/8))))**6,M=f*x(j*v)**.9;e.globalAlpha=M,R1(e,w,g,21+20*Q+l*10,r,.15+P(c)*.15),m%2===0&&u>65&&(e.save(),e.translate(w,g),e.rotate(.18+.13*x(c+m)),e.globalAlpha=M*.92,e.strokeStyle=e.fillStyle="#fff6e7",e.lineWidth=2.1,e.lineCap="round",e.beginPath(),e.ellipse(0,0,7.1,4.6,-.55,0,W),e.fill(),e.beginPath(),e.moveTo(6,-2),e.lineTo(6,-31),e.bezierCurveTo(7,-23,21,-22,15,-11),e.stroke(),e.restore())}}}var no=new Path2D;for(let e=0;e<6;e++){let t=e*j/3,o=P(t),n=x(t);no.moveTo(0,0),no.lineTo(15*o,15*n);for(let a of[-1,1])no.moveTo(7*o,7*n),no.lineTo(11*o-a*4*n,11*n+a*4*o),no.moveTo(3*o,3*n),no.lineTo(4*o-a*2.3*n,4*n+a*2.3*o)}function Wr(e,t,o){let n=t-15.35,a=b(0,1.68,n)*(1-b(9.55,15.85,n));if(a){e.lineCap="round";for(let s=0;s<Mn.length;s++){let[r,c,i,l]=Mn[s],f=.21+.79*i*i,d=Qo(c+n*(.039+.062*f)),u=d*1170-52,p=r*2010-70+55*x(.57*n+19*l)+31*P(4.5*d+r),h=1-b(1195,1290,p)*(1-b(1800,1930,p)),m=b(136,352,Math.hypot(p-638,u-511)),v=1-(1-b(32,90,Math.abs(u-932)))*(1-b(210,320,Math.abs(p-638))),y=a*b(0,1.35,n-l*1.22)*h*m*v*(.44+.54*f)*b(0,.14,d)*(1-b(.83,1,d));if(y<.02)continue;let w=s%3?kn:Ln,g=.5+.5*P(2.35*n+32*l),Q=f*(1.03+.28*g+.16*o);e.globalAlpha=y,s%4!==1&&f>.47?(e.save(),e.translate(p,u),e.rotate(.39*n+16*l),e.scale(Q,Q*(.83+.17*x(12*c+n))),e.lineWidth=1.53,e.strokeStyle=s%3?"#dff6ff":"#ffdee8",e.stroke(no),e.restore(),R1(e,p,u,11*Q,w,n*.2)):R1(e,p,u,6+9*Q,w,n*.4)}}}function Ur(e,t,o,n,a){let{x:s,y:r,scale:c}=Ge(t);e.save(),e.translate(960+s,540+r-20*c),e.rotate(-.106),e.scale(c,c);for(let i of[-1,1]){let l=i<0?kn:Ln,f=i<0?0:j,d=W*o/16+f,u=Qo(.5*o+f/W),p=b(0,.055,u)*1.27*Math.exp(-5*u),h=x(o*j/2)*13*i,m=637+h,v=265+h;for(let y=0;y<2;y++){let w=d-.83,g=e.createLinearGradient(m*P(w),v*x(w),m*P(d),v*x(d));g.addColorStop(0,l+"00"),g.addColorStop(.65,l+"77"),g.addColorStop(1,l),e.strokeStyle=g,e.lineWidth=y?1.6:3.2,e.globalAlpha=a*(y?.43:.68),e.beginPath();for(let Q=0;Q<=52;Q++){let M=Q/52,A=d-.83*(1-M),T=y?x(M*8.8)*16*(1-M):0;e.lineTo((m+T)*P(A),(v+T)*x(A))}e.stroke()}e.globalAlpha=a*(.76+.21*n),R1(e,m*P(d),v*x(d),52+32*p+10*n,l,.2)}e.restore()}function ps(e){let t=e.getContext("2d",{willReadFrequently:!0});return(o,n,a)=>{let{seconds:s,energy:r,beat:c}=n,i=b(15.5,18.8,o)*(1-b(19.18,20.43,o))*(1-(a?.flow??0)),l=o>3.75&&o<12.52,f=s>15.35&&s<31.2&&o>13&&o<296&&!a,d=!!(i||l||f);d===e.hidden&&(e.hidden=!d),d&&(t.setTransform(.75,0,0,.75,0,0),t.clearRect(0,0,1920,1080),t.globalCompositeOperation="lighter",l&&jr(t,o,c,r),f&&Wr(t,s,r),i&&Ur(t,o,c,r,i),t.globalAlpha=1)}}var Je=e=>e*e*211e-6;function Ce(e,t){let o=document.createElement("canvas");return o.width=e,o.height=t,o.getContext("2d",{willReadFrequently:!0})}function fe(e,t,o,n,a,...s){let r=e.createLinearGradient(t,o,n,a);return s.forEach((c,i)=>r.addColorStop(i/(s.length-1),c)),r}function Ee(e,t,o,n,a,s){e.save(),e.translate(t,o),e.scale(n,a);let r=e.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,s),r.addColorStop(1,s.slice(0,7)+"00"),e.fillStyle=r,e.fillRect(-1,-1,2,2),e.restore()}var Qn=new Map;function Se(e,t,o,n){let a=typeof t=="string"?Tn(t):t;e.strokeStyle=o,e.lineWidth=n,e.stroke(a)}function Tn(e){return Qn.has(e)||Qn.set(e,new Path2D(e)),Qn.get(e)}function pe(e,t,o,n,a=1){let s=Tn(t);e.fillStyle=o,e.fill(s),n&&Se(e,s,n,a)}function hs(e,t,o,n,a,s,r){e.strokeStyle=r,e.lineWidth=s,e.beginPath(),e.moveTo(t,o),e.lineTo(n,a),e.stroke()}var Yr=[["#fff2d5","#ff9cb5","#f34b85","#9d205e","#57114c"],["#f4e8ff","#ebb3ef","#b368c0","#6b409a","#441e65"],["#fffae9","#ffddd8","#ff98b7","#bb4a8a","#842468"],["#ffdfdc","#fd8995","#eb4468","#9c275b","#641b45"]],An=new Map;function Cn(e,t,o,n){let a=t+n;if(!An.has(a)){let s=Ce(432,336);s.scale(2,2),s.translate(108,84),s.lineCap="round",s.save(),s.filter="blur(4px)",Se(s,t,"#ffaac587",n*2.85),s.restore();let r=re(t.length*91+Math.round(n*78));for(let c=0;c<4;c++){let i=c!==0;s.setLineDash(Array.from({length:36},(l,f)=>f%2?(i?4:9)+r()*(i?12:25):.06)),s.lineDashOffset=r()*60,s.save(),s.translate((r()-.5)*4,(r()-.5)*4),Se(s,t,i?"#ffc9d7ae":"#fff3dbde",n*(i?.5:.94)),s.restore()}An.set(a,s.canvas)}e.save(),e.globalAlpha=.81+.13*x(o*2.3),e.drawImage(An.get(a),-108,-84,216,168),e.restore()}var Sn=[[],[]],Co=8,Xr=Ce(324,252);function Kr(e,t){let o=Ce(324,252);o.translate(162,126),o.scale(1.5,1.5),Pn(o,0,t?1:.62,4,W*e/(2.3*Co),!0),Sn[t].push(o.canvas)}function Pn(e,t,o,n,a=-1,s=!1){let r=a>=0,[c,i,l,f,d]=Yr[t];e.save(),e.lineJoin="round";let u=o===1?Sn[1]:o===.62?Sn[0]:null;if(r&&!s&&u?.length===Co){let h=a*(2.3*Co/W)%Co,m=Math.floor(h),v=Xr;v.globalCompositeOperation="source-over",v.clearRect(0,0,324,252),v.globalAlpha=1-(h-m),v.drawImage(u[m],0,0),v.globalCompositeOperation="lighter",v.globalAlpha=h-m,v.drawImage(u[(m+1)%Co],0,0),e.drawImage(v.canvas,-108,-84,216,168)}else Jr(e,o,n,a,r,c,i,l,f,d);if(r&&!s){let h=.62+.38*o;e.scale(h,1),oi(e,a)}e.restore()}function Jr(e,t,o,n,a,s,r,c,i,l){e.save();let f=a?"#ffbed456":s+"69",d=(h,m)=>a?fe(e,0,h,8,m,"#fc98b8","#d64b83","#922859","#551541"):fe(e,0,h,8,m,r,c,i,l);function u(h,m,v,y=1.28){pe(e,h,d(m,v),f,y),a&&Cn(e,h,n+m,1.91)}let p=.62+.38*t;e.scale(p,1),u("M-68 -19Q-80 -39 -63 -43Q-54 -45 -45 -60Q-41 -71 -27 -67Q-9 -64 5 -74Q25 -77 44 -58Q53 -54 67 -56Q80 -57 77 -32L46 27L-32 35Z",-73,-23);for(let h of[-1,1])e.save(),e.scale(h,1),e.rotate(-.18*(1-t)+h*.04*x(o)),u("M-16 59Q-63 56 -76 19Q-78 0 -98 -20Q-102 -28 -83 -30Q-60 -35 -52 -55Q-40 -40 -36 -27Q-14 24 -16 59Z",-43,43),pe(e,"M-96 -22C-78 -16 -56 -29 -52 -54C-58 -40 -69 -34 -88 -30Q-104 -28 -96 -22Z",fe(e,-90,-30,-55,-42,s+"a9",r+"cc",c+"a0",s+"9e")),e.restore();e.save(),e.scale(1/p,1),e.translate(-6,-30);for(let h=9;h>=0;h--){let m=.109+h*.094;e.save(),e.scale(1,.63),e.rotate(h*2.54+o*.074),e.scale(m*(.87+.13*t),m);let v="M-69 18Q-76 -20 -52 -31Q-32 -39 -28 -47Q-16 -63 7 -56Q43 -39 55 -38Q72 -34 65 7Q41 -21 13 -22Q-38 -33 -69 18Z";pe(e,v,fe(e,-8,-12,6,-63,l,i,c,r),s+(a?"8c":"66"),1.24/m),a&&h>3&&Cn(e,v,n+h,1.24/m),pe(e,"M-51 -31Q-27 -41 -13 -50Q7 -61 36 -45Q-12 -69 -25 -49Q-39 -36 -51 -31Z",s+"82"),e.restore()}e.restore(),u("M-4 56C-74 22 -59 -10 -67 -21Q-69 -32 -55 -24Q-4 -2 42 -25Q32 21 -4 56Z",-24,22),u("M-44 38Q-22 -9 35 -34Q51 -39 56 -53Q71 -42 65 -18C59 4 59 41 8 58Z",-46,37),pe(e,"M-40 33Q-26 -12 34 -34Q54 -43 56 -53Q49 -33 30 -27Q-20 -6 -40 33Z",fe(e,-24,28,46,-45,s+"52",r+"d2",s+"a6")),e.save(),e.translate(0,(t-1)*24),u("M-79 -12Q-74 0 -45 3Q-6 4 22 37Q41 54 71 48Q53 69 19 63Q0 73 -37 58Q-54 44 -57 21Q-60 2 -79 -12Z",3,57),pe(e,"M-78 -11Q-68 0 -46 3Q-11 4 20 35Q-21 6 -49 9Q-64 9 -78 -11Z",fe(e,-79,-10,-12,10,s+"ad",r+"a2",c+"54")),e.restore(),e.restore()}var $r=e=>Math.exp(-((e-6.14)**2)*2.6)+Math.exp(-((e-14.83)**2)*2.4),ei=(e,t,o)=>.42+.23*x(e*(1.65+t*.2)+t*2.39)+.12*o,ti=Ce(240,196);function oi(e,t){e.globalCompositeOperation="lighter";let o=$r(t),n=ti;n.clearRect(0,0,240,196),n.globalCompositeOperation="lighter",ms.compact.forEach((a,s)=>{n.globalAlpha=ei(t,s,o),n.drawImage(a,0,0)}),e.drawImage(n.canvas,-80,-65,160,130),e.fillStyle="#b4ddff";for(let[a,s,r,c]of ms.air){let i=.5+.5*x(r+t*(1.77+c*2.07)),l=(t*(.18+.06*c)+r)%1,f=l*l*(.73+o),d=.47+1.5*i*i+.61*o;e.globalAlpha=(.19+.66*i)*x(l*j),e.fillRect(a+f*(a*.6+x(r+t)*24),s-f*(46+55*c),d,d)}e.globalAlpha=1,Te(e,-56,-23,10+3*x(3*t)+13*o,"#ffafd7",t*.2),Te(e,18,36,8+4*P(2*t)+16*o,"#9edfff",t*.26)}function ks(e,t,o){e.save();for(let n=0;n<t;n++){let a=o()*W,s=Math.sqrt(o());e.globalAlpha=(.23+.4*o())*(1-b(.68,1,s)),e.fillStyle=o()<.58?"#ff709c":"#ffe2bc",e.beginPath(),e.arc(74*s*P(a),59*s*x(a),.21+.28*o(),0,W),e.fill()}e.restore()}var ms=(()=>{let e=re(69),t=[],o=Array.from({length:9},()=>Ce(320,260));for(let a=0;a<1780;a++){let s=e()*W,r=e()**.5,c=P(s)*r*76,i=x(s)*r*61,l=e()*W,f=e();if(f>.84){t.push([c,i,l,f]);continue}let d=o[a%o.length],u=1+3.1*(.5+.5*x(l))**2;d.fillStyle=f<.32?"#ff488f":f<.8?"#ffcbac":"#b4ddff",d.beginPath(),d.arc(160+2*c,130+2*i,u*.45,0,W),d.fill()}for(let a of o)a.setTransform(2,0,0,2,160,130),ks(a,180,e);let n=o.map(a=>{let s=Ce(240,196);return s.drawImage(a.canvas,0,0,240,196),s.canvas});return{air:t,compact:n}})();function ni(e,t,o,n,a,s,r){e.save(),e.translate(t,o),e.rotate(n),e.scale(a*s,a),pe(e,"M0 0Q-8 -34 10 -48Q33 -67 78 -57Q63 -48 47 -21Q38 -1 0 0Z",fe(e,40,-58,35,-6,"#fed5d6","#83c9cd","#5493b2","#2f548e"),"#ffe1bc83",1.15),Se(e,"M1 1Q24 -40 78 -57M12 -15L9 -41M19 -24L23 -51M26 -30L47 -33M11 -13L36 -19","#ffebcf79",1.1),Cn(e,"M0 0Q-8 -34 10 -48Q33 -67 78 -57Q63 -48 47 -21Q38 -1 0 0ZM1 1Q24 -40 78 -57",r,1.9),e.restore()}function ai(e,t){let o=Ce(256,256),n=e*2.24,a=re(17+e);o.translate(128,128),o.rotate(x(n)*.36),o.scale(e%2?1:-1,.78+.17*P(n*.6)),Pn(o,e%4,.82+.35*P(1+n),n),Ee(o,-16,-35,114,79,e%4===1?"#aeb8ff73":"#ffa0b580");for(let s=0;s<220;s++){let r=a()*W,c=a()**.5,i=71*c*P(r),l=57*c*x(r);o.fillStyle=s%3?"#fff4df9c":"#ffabdeab",o.beginPath(),o.arc(i,l,.43+a()*1.01,0,W),o.fill()}for(let s of t){s===t[2]&&ks(o,320,a);let r=s.canvas.width/4;s.drawImage(o.canvas,e%4*r,Math.floor(e/4)*r,r,r)}}var Ke=re(36),Ls=[];for(let e=0;e<10;e++){let t=[135,132,108,89,71,62,48,38,28,26][e];for(let o=0;o<t;o++){let n=Ke(),a=((o+n*.99)/t-.5)*3580,s=[8,25,58,93,139,186,245,327,458,650][e]+(Ke()-.5)*(14+e*8),r=[16,18,22,26,31,42,52,69,103,135][e]*(.69+Ke()*.68);if(e<5&&Math.abs(a)<239+r&&s<155||e<6&&Math.abs(a)<189&&s<210)continue;let c=Math.floor(Ke()*16),i=Ke()*W;Ls.push({x:a,z:s,n:e,radius:r,v:c,phase:i})}}var si=Array.from({length:214},()=>({x:Ke()*2480-1240,y:Ke()*500,a:Ke()*W,r:Ke()})),ri=Array.from({length:32},()=>({x:Ke()*1900-950,y:Ke()*790,a:Ke()*W,r:Ke()})),Qs=[],I1;function*ii(){let e=Ce(3600,1390);e.translate(1800,220);let t=new Path2D;for(let a=-1800;a<=1800;a+=12)t.lineTo(a,Je(a));e.save(),e.shadowColor="#7ed6ff",e.shadowBlur=62,Se(e,t,"#83bbf7b0",4),e.restore();let o=()=>e.getImageData(0,0,1,1);o(),yield,t.lineTo(1800,1200),t.lineTo(-1800,1200),t.closePath(),li(e,t),o(),yield,e.save(),e.clip(t);let n=re(27);for(let a=0;a<23e3;a++){let s=n()*3450-1725,r=Je(s)+n()**2*430,c=n(),i=n()**2*3+1;e.fillStyle=c<.45?"#ebcbf169":c<.68?"#b7d9ff91":"#defef8dd",e.fillRect(s,r,i,i),(a+1)%768===0&&(o(),yield)}return e.restore(),Ee(e,-40,46,400,46,"#162755b0"),o(),yield,e.canvas}function li(e,t){e.fillStyle=fe(e,0,-8,0,280,"#fcd1db","#6999d7","#485b9f","#24386e","#1e265e","#151538"),e.fill(t),Se(e,t,"#ffefd9",2.6),Ee(e,120,-39,360,172,"#ff92964d")}function ci(e){let t=re(582+e),o=Ce(260,420);o.translate(130,0);let n=["#526c9d","#a77da9","#668da3","#ab7c88"][e];hs(o,0,0,0,331,8,fe(o,0,0,0,244,n,"#204271","#0a2049"));for(let a=0;a<7;a++){let s=72+t()*201;o.save(),o.translate(0,s),o.rotate(t()*1.1-.64),o.scale((a%2?1:-1)*(.46+t()*.41),.6+t()*.8),pe(o,"M0 0Q-3 -36 38 -51Q70 -63 96 -82Q94 -69 87 -37Q85 -29 87 -20Q61 -22 66 -12Q26 -2 0 0Z",fe(o,26,-57,50,0,n,"#374d78","#101d45")),Se(o,"M0 0Q74 -37 94 -78 M31 -17L41 -43 M58 -34L76 -34",n+"87",1.7),o.restore()}for(let a=0;a<4;a++){let s=(t()-.5)*187,r=26+t()*77;hs(o,0,194,s,r,2,"#998db895");for(let c=0;c<9;c++){let i=s+t()*19,l=r+t()*36;Ee(o,i,l,13,13,"#ffd5bd75"),o.fillStyle="#ffe2c9a0",o.beginPath(),o.arc(i,l,t()*5,0,W),o.fill()}}return o.canvas}var E1=[],fi=["#ff96b4","#a1ceff"].map(e=>{let t=Ce(128,128);return Ee(t,64,64,64,64,e+"d8"),Ee(t,64,64,27,26,"#ffedbaca"),t.canvas}),Rn=Ce(96,96);Te(Rn,48,48,34,"#ffdb99");function bs(e,t,o,n,a,s){let r=b(0,4,t),c=t<.53?310+650*b(.07,.53,t):960;for(let{x:i,z:l,n:f,radius:d,v:u,phase:p}of Ls){if(f>1!==o)continue;let h=1+l/760,m=960+(i-n*h)*s;if(Math.abs(m-960)>c+d*2.7)continue;let v=f>=7?Math.max(0,1-Math.abs(i)/490)*95:0,y=a+(Je(i)+l+v+l*(1-r)*.45)*s,w=t>it&&t<20?t-it-Math.hypot(i-58,l*1.32)/450:-1,g=w>0&&w<1.64?b(0,.46,w)*(1-b(.46,1.64,w)):0,Q=(x(t*1.6+p)+x(i*.009+t*1.33))*d*.16,M=d*(2.18+.53*x(p)+.26*g),A=Q+d*(P(p*7)*.52+Math.sign(i)*g*.16),T=y-M*s,S=d*s;if(T>1080+S*2)continue;let L=m+A*s,C=S*.011*(1+.105*g);e.setTransform(C,0,-A*s/230,C,L,T),e.drawImage(E1[u%4+(f>=7?4:0)],-130,0),e.setTransform(C,.002*Q,-.002*Q,C,L,T);let k=f<2?0:f<4?1:f<7?2:3,E=Qs[k],H=E.width/4;if(e.drawImage(E,u%4*H,Math.floor(u/4)*H,H,H,-128,-128,256,256),e.setTransform(1,0,0,1,0,0),g>.01){let R=S*2.7;if(e.globalAlpha=g*(f>6?.39:.62),e.drawImage(fi[u%2],L-R,T-R,2*R,2*R),f<7&&u%4===1){let q=1.4*(5+S*.32);e.save(),e.translate(L,T-1.45*S*w),e.rotate(p+w),e.drawImage(Rn.canvas,-q,-q,q*2,q*2),e.restore()}e.globalAlpha=1}}}var So=4.02,xt=[So+.7,5.36,5.92,6.43,6.94,7.43,7.92,8.42,8.92,9.44,10.02,10.69];function ui(e){if(e<=xt[0])return 0;if(e>=xt[11])return 11;let t=0;for(;e>xt[t+1];)t++;let o=xt[t+1]-xt[t],n=(e-xt[t])/o,a=t===0?1:2*o/(xt[t+1]-xt[t-1]),s=t===10?1:2*o/(xt[t+2]-xt[t]);return t+n+n*(1-n)*((a-1)*(1-n)+(1-s)*n)}function En(e){let n=a=>{let s=le(a/1.7);return 1.7*s*s*s*(1-s/2)};return e<1.7?n(e)/9.3:e>11-1.7?1-n(11-e)/9.3:(e-1.7/2)/9.3}function As(e){let t=En(e);return-782+710*t*(.875+.125*t)}function vs(e,t){let o=En(e+.53);return As(e+.53)+t*(.72+.28*o)*10+(e===10?31:e===11?-10:0)}function Ao(e,t,o){return{x:X(e.x,t.x,o),y:X(e.y,t.y,o)}}function zn(e,t,o,n){let a=t.x-e.x,s=t.y-e.y,r=Math.max(1,Math.hypot(a,s)),c=o*o-.25*r*r,i=n*Math.sqrt(.5*(c+Math.hypot(c,o>80?720:425)))/r;return{x:e.x+.5*a+i*s,y:e.y+.5*s-i*a}}var J=(e,t,o)=>{let n=le((o-e)/(t-e));return n*n*n*(10+n*(6*n-15))};function ys(e,t,o,n,a,s,r){let c=n-t,i=a-o,l=Math.hypot(c,i),f=s?26:20,d=s?20:15;e.save(),e.translate(t,o),e.rotate(Math.atan2(-c,i));let u=new Path2D;u.moveTo(-f,0),u.bezierCurveTo(-f,-f*1.31,f,-f*1.31,f,0),u.bezierCurveTo(f+1,l*.38,d-2,l*.7,d,l),s?u.bezierCurveTo(d,l+d*1.29,-d,l+d*1.29,-d,l):u.quadraticCurveTo(1,l+5,-d,l),u.bezierCurveTo(-d+2,l*.79,-f-3,l*.41,-f,0);let p=r?fe(e,-f,0,f,l*.07,"#90b2df","#506b9c","#354574","#273564","#2b2852","#927298"):fe(e,-f,0,f,0,"#6389bc","#354b7d","#202f5a","#1b224b","#514475");e.fillStyle=p,e.fill(u),Se(e,u,r?"#abb5dd59":"#739bd245",1.1);let h=new Path2D;h.moveTo(-f+5,0),h.quadraticCurveTo(-f+4,l*.54,-d+4,l-4),Se(e,h,"#b1cdff50",1.35),s||(e.translate(0,l),pe(e,"M-16 -8Q-1 -4 15 -9L16 0Q0 6 -16 1Z","#273865","#8397bf9c",1.3),pe(e,"M-14 -23Q-6 -17 7 -17Q-7 -14 -14 -23M-13 -12Q-6 -15 13 -14Q3 -12 -13 -12","#acc8ff60")),e.restore()}function di(e,t,o,n,a){e.save(),e.translate(t,o),e.rotate(n);let s=fe(e,-15,-13,23,12,a?"#95b9e2":"#778db9","#425c91","#304578","#6e84ae");pe(e,"M-18 7Q-20 -3 -15 -13Q-5 -8 6 -11L12 -16Q14 -16 17 -10Q22 -5 34 -2Q42 0 42 8Q17 14 -18 7Z",s,"#b1cbee",1.25),pe(e,"M-18 5Q-4 7 7 6Q21 9 42 5Q45 12 36 13Q18 15 5 13L-14 14Q-20 14 -18 5Z",fe(e,-7,4,2,15,"#fff3e2","#f4dcd4","#b2bad5")),pe(e,"M-17 -7Q-6 -6 -5 5L-17 4Z","#90bde3aa"),Se(e,"M-14 8L2 8M9 -8L15 -5M14 -5L19 -2M20 -3L24 -1","#ffecd7",1.55),e.restore()}function xs(e,t,o,n){let a=t>0,s=a?0:1,r=(e+s)%2,c=Math.floor((e+s)/2)*2-s,i=vs(c,t),l=vs(c+2,t),f=le((l-i)/n/166),d=le((r-1.065)/.935),u=d-.22*d*(1-d),p=X(i,l,b(0,1,u)),h=x(j*d)**2*(18+9*P(j*d))*f,m=(p-o)/n,v=(Je(p)-Je(o))/n+(a?4:-1),y=Math.atan(422e-6*p),w=r<.19?r+2:r,g=.44*b(.74,1.33,r)*(1-b(1.33,1.73,r))*f,Q=.16*J(1.58,1.94,w)*(1-J(1.94,2.16,w)),M=(g-Q)*b(0,.72,e)*(1-b(10.38,11,e)),A=y+M,T=M>0?35:-13,S={x:m+T*(P(y)-P(A))+14*x(A),y:v-h+T*(x(y)-x(A))-14*P(A)},L=b(0,.18,r)*(1-b(.84,1.08,r));return{x:m,y:v,angle:A,ankle:S,lift:h,side:t,load:L}}function ws(e,t,o,n,a){let{ankle:s,side:r,x:c,y:i,angle:l,lift:f}=t,d=r>0,u={x:r*X(10,20,n)+a,y:-o+r*2},p=zn(u,s,85.5,X(.86,1,n)),h=Ao(p,d?{x:85,y:-96}:{x:40,y:-91},b(.56,1,n));return e.globalAlpha=(.72+.28*t.load)*(1-.87*b(0,16,f)),e.save(),e.translate(c+7,i+1),e.rotate(l*.6),Ee(e,0,0,41+f*.39,4.4+f*.12,"#111637ec"),e.restore(),e.globalAlpha=1,d||(e.globalAlpha=1-.63*b(.66,.98,n)),di(e,s.x,s.y,l,d),e.globalAlpha=1,ys(e,h.x,h.y,s.x,s.y-4,!1,d),ys(e,u.x,u.y,h.x,h.y,!0,d),h}var gs=["M-75 8Q-45 -16 -59 -36Q-65 -52 -45 -60Q-60 -89 -7 -73Q-20 -78 -16 -90Q-3 -83 7 -83Q42 -82 37 -69Q54 -78 61 -48Q71 -30 81 -23Q70 -22 63 -27L67 -9Q59 -12 57 -18Q46 37 21 42L20 34Q15 47 0 55L1 42Q-14 56 -23 54L-21 42Q-41 45 -50 30L-42 30Q-60 29 -61 12Z","M-62 -8Q-68 -29 -39 -46Q-55 -35 -62 -8M-15 -64Q-49 -60 -42 -24Q-47 -49 -15 -64M-6 -48Q-31 -33 -20 -4Q-39 -28 -6 -48M-5 -61Q7 -34 3 -15Q15 -38 -5 -61M13 -62Q37 -47 34 -19Q41 -49 13 -62M36 -65Q45 -47 63 -40Q41 -58 36 -65M-5 44Q27 34 24 -11Q31 30 -5 44"];function pi(e,t,o){pe(e,"M-19 -9L47 -50Q63 -37 57 -15L68 -2Q70 1 60 3L56 23Q52 32 29 30L17 59L-18 59Z",fe(e,0,-10,60,14,"#814e70","#cb777d","#ffbda2","#ffe8c3")),e.save(),e.translate(4-11*o,2),pe(e,gs[0],fe(e,-63,-33,44,55,"#7490c9","#323a68","#292345","#171631","#363064"),"#e7b7d3",2.4),pe(e,gs[1],fe(e,-49,-35,72,10,"#89a9e1a0","#37477060","#7a679763","#f6a7aeab")),Se(e,"M-57 -11Q-67 -26 -42 -53Q-53 -74 -14 -71M-3 -81Q25 -88 38 -69Q62 -70 62 -35","#ffe4c3",2),pe(e,"M38 7Q29 -8 39 -14Q46 -16 50 -8L45 9Q41 15 38 7",fe(e,36,-5,48,0,"#a85d74","#ed9186","#ffc296"));for(let n=0;n<18;n++){let a=-66+n*5.25,s=-Math.sqrt(Math.max(1,4e3-(a+16)**2)),r=x(n*.5+t*3)*6+3*x(t*1.3+n),c=new Path2D;c.moveTo(s+13,a+10),c.quadraticCurveTo(s-19+r,a-6,s-14+r,a-20+x(t+n)*7),c.quadraticCurveTo(s-18+r,a-4,s+21,a+17),e.fillStyle=n%3?"#405681":"#8c8bc2",e.fill(c)}for(let n=0;n<9;n++){let a=new Path2D;a.moveTo(51,-24+n*6),a.quadraticCurveTo(40-n*8,-95+x(t*2+n)*5,-40+n*9,-67),Se(e,a,n%2?"#fee1b952":"#9d93be57",1.1)}e.restore()}function hi(e,t,o,n,a){let s=Math.atan2(o.y-t.y,o.x-t.x),r=Math.atan2(n.y-o.y,n.x-o.x),c=-x(s),i=P(s),l=-x(r),f=P(r),d=Math.max(1.2,Math.hypot(c+l,i+f)),u=(c+l)/d,p=(i+f)/d,h=new Path2D;h.moveTo(t.x+c*23,t.y+i*23),h.bezierCurveTo(t.x+c*25+i*23,t.y+i*25-c*23,o.x+u*24-p*13,o.y+p*24+u*13,o.x+u*22,o.y+p*22),h.bezierCurveTo(o.x+u*22+p*11,o.y+p*22-u*11,n.x+l*20-f*22,n.y+f*20+l*22,n.x+l*14,n.y+f*14),h.lineTo(n.x-l*14,n.y-f*14),h.bezierCurveTo(n.x-l*20-f*21,n.y-f*20+l*21,o.x-u*22+p*12,o.y-p*22-u*12,o.x-u*22,o.y-p*22),h.bezierCurveTo(o.x-u*24-p*15,o.y-p*24+u*15,t.x-c*25+i*26,t.y-i*25-c*26,t.x-c*23,t.y-i*23),h.bezierCurveTo(t.x-c*23-i*30,t.y-i*23+c*30,t.x+c*23-i*30,t.y+i*23+c*30,t.x+c*23,t.y+i*23);let m=fe(e,t.x,t.y-14,n.x,n.y,a?"#75a4dc":"#476aab","#3b609b","#36538c","#678fca");e.fillStyle=m,e.fill(h),e.save(),e.clip(h);let v=fe(e,o.x-24*u,o.y-24*p,o.x+24*u,o.y+24*p,a?"#ffc8c043":"#11265170","#a0d6ff14","#24356b23",a?"#14296067":"#abe6ff80");e.fillStyle=v,e.fill(h),e.translate(o.x,o.y),e.rotate(r-j/2),pe(e,"M-21 -6Q-6 1 16 -5Q-6 6 -21 -6M-17 4Q1 11 18 4Q7 15 -17 4","#b6dbff44"),pe(e,"M-9 14Q3 11 22 16Q4 18 -9 14","#1c316353"),e.restore(),Se(e,h,a?"#e4d2ef61":"#adceff80",1.25),e.save(),e.translate(n.x,n.y),e.rotate(r-j/2),pe(e,"M-15 -8Q0 -4 15 -8L14 2Q1 7 -14 2Z",fe(e,-15,0,15,0,"#869ed2","#4a6ca5","#30477f"),"#add5ff8c",1.15),e.restore()}var it=14.02,ao=it+1.48,Ot=ao+3.96,Bt={start:Ot+.3,full:Ot+1.98,duration:24};function Cs(e){let t=Math.max(0,e-it),o=J(0,1.46,t),n=t*t*Math.exp(-3.8*t)*x(6.8*t),a=110+x(e*1.78)*6-24*o+114*n,s=-220+x(e*1.64)*3+14*o-61*n,r=.036*x(e*1.88)-.21*o+1.42*n,c=.285+.078*o,i=1-c,l=.9*(-37*i*i-108*i*c-57*c*c),f=.9*(58*i*i+88*i*c+21*c*c),d={x:a+l*P(r)-f*x(r),y:s+l*x(r)+f*P(r)};return{x:a,y:s,tilt:r,edge:d}}function Ss(e){return{x:5.4+2*e,y:21.5+12*e}}function mi(e,t){let o=Ss(t);return{x:o.x*P(e)+o.y*x(e),y:o.y*P(e)-o.x*x(e)}}function bi(e,t,o,n,a){e.save(),e.translate(t.x,t.y),e.rotate(-o);let s=fe(e,-12,11,13,16,"#985268","#db826f","#ffbf98","#ffe0b4"),r=Tn("M-9 -4Q-12 7 -10 16Q-3 20 8 16Q12 11 8 -5Z");e.fillStyle=s,e.fill(r),e.lineCap="round";let c=Ss(n);for(let l=0;l<4;l++){let f=-8+4.8*l,d=a?b(.08+.1*(2-l),1,n):n,u=a&&l===3?c.x:f-1.5+(l-1.45)*d*(a?1.15:1.48),p=a&&l===3?c.y:20+l*.75+(a?[1.2,3.7,5.5]:[6,10,10,8])[l]*d,h=a?l===3?1.5:2.6-1.4*d:.6,m=new Path2D;m.moveTo(f,12),m.bezierCurveTo(f+h,16,u+h,p-2.8,u,p),Se(e,m,s,l===0?4.7:5.15),a&&l===3&&Se(e,m,"#ffefc882",1.12)}let i=new Path2D;i.moveTo(6,6),i.quadraticCurveTo(12,9,9+n*4.4,15+n*3),Se(e,i,s,6.3),e.restore()}function vi(e,t,o){let{t:n,step:a,drive:s,travel:r,z:c,sit:i,brace:l,reach:f,rose:d}=e,u=t?1:-1,p=t?e.nearShoulder:e.farShoulder,h=u*s,m=t?J(2.24,3.71,n)-J(4.54,5.47,n):0,v=t?J(2.51,3.92,n)-J(4.61,5.54,n):0,y=t?J(So,4.21,n)-J(4.21,4.56,n):0,w=X(u*a*.344+u*.095-.206,.26,m),g=X(h*.324+.284+u*.066+.065*Math.abs(a),1.94,v)-.081*y,Q={x:p.x+x(w)*69,y:p.y+P(w)*69},M=t?1:.91-.21*b(-.06,.87,h)*(1-i),A={x:Q.x+x(g)*69,y:Q.y+P(g)*69*M},T,S,L,C;if(t){let k=J(10.58,12.19,n),E={x:o.x+31,y:o.y-21},H=Ao(A,E,k);H.x+=17*x(j*k),H.y-=7*x(j*k);let R=J(12.78,it-.06,n),q=J(it,it+1.56,n);L=X(X(g*.77,.84,k),2.18,R)+.105*q+.018*x(n*1.7)*q;let G=J(2.78,3.87,n)-J(4.65,5.53,n);L=X(L,1.77+.085*y,G),C=.085+.15*k+.765*J(12.94,it-.035,n)+.76*G-.38*(J(4.08,4.55,n)-J(4.65,5.53,n)),L+=.074*(J(14.18,15.31,n)-J(15.38,17.14,n));let _=mi(L,C),V={x:(d.edge.x-1.35-r)/c-_.x,y:(d.edge.y+1.22-Je(r))/c-_.y};T=Ao(H,V,f),T.x+=10*x(j*f),T.y+=4.5*x(j*f),S=Ao(Q,zn(p,T,69,-.92),k)}else{let k=J(10.93,12.22,n),E={x:(-208-r)/c,y:(Je(-208)-Je(r))/c-14},H=Ao(A,E,l);H.x-=36*k*(1-l),H.y-=6*x(j*k),T=H,S=Ao(Q,zn(p,T,74,-.79),k),L=X(g*.72,-1.27,k),C=.07+.81*k}return{shoulder:p,b:S,w:T,angle:L,open:C}}function Ms(e,t,o,n){let{shoulder:a,b:s,w:r,angle:c,open:i}=vi(t,o,n);bi(e,r,c,i,o),hi(e,a,s,r,o);let l=6+12*i,f=15+4*i;return{x:r.x+l*P(c)+f*x(c),y:r.y+f*P(c)-l*x(c)}}function yi(e,t){let o=ui(e),n=En(o),a=J(10.76,12.52,e),s=J(11.61,12.29,e),r=J(12.6,it,e),c=As(o)-40*J(10.76,12.35,e),i=.72+.28*n,l=xs(o,-1,c,i),f=xs(o,1,c,i),d=b(0,1.37,o)*(1-b(9.46,11,o)),u=-P(j*(o-.04))*d,p=-P(j*(o-.19))*d,m=(2.45*(f.load-l.load)+1.22*x(j*(o+.12)))*d,v=J(4.35,5.02,e)-J(5.14,6.12,e),y=J(10.33,11.58,e)-J(11.54,12.64,e),w=J(12.22,13.68,e),g=J(14.1,16.22,e),M=.062+.037*d+.047*v+.209*y-.105*a+.161*w-.055*g+.008*x(1.56*e)+.016*u,A=.5+.5*P(W*(o-.116)),T=l.load+f.load,S=180.5-(4.1+6.3*A+3.4*(1-n)+1.5*(1-T))*d-2.6*v,L=.74*b(10.83,12.38,e)+.26*J(11.33,12.42,e),C=X(S,34,L),k=Math.max(0,e-12.3),E=-C+1.14*x(e*2.05)+3.4*x(k*10.5)*Math.exp(-4.8*k)*b(0,.1,k),H=J(9.56,12.51,e),R=.755+.245*H+.012*u,q=B=>{let Z=B*(29+21*H)+u*5.5+B*3.2*w,N=B<0?8*(J(11.49,12.02,e)-J(12.02,12.54,e)):0,ie=-111+B*3.2*u-3.9*w+3.1*g+N;return{x:m+Z*P(M)-ie*x(M),y:E+Z*x(M)+ie*P(M)}},G=.125*(J(10.31,11.33,e)-J(11.8,12.62,e)),_=J(ao+1.68,Ot+.21,e)-J(Ot+.65,Ot+2.68,e),V=-.16*(J(1.22,2.58,e)-J(2.58,3.85,e))+.151*(J(3.17,4.18,e)-J(4.4,5.19,e)),I=G-.116*J(12.08,13.64,e)+.079*g-.042*v-.086*_+V;return{t:e,p:o,f:n,travel:c,z:i,sit:a,step:u,drive:p,brace:s,reach:r,shift:m,tilt:M,hip:C,bodyY:E,turn:H,width:R,gaze:I,nearShoulder:q(1),farShoulder:q(-1),front:f,back:l,rose:t}}var tt=1.2,xi=Ce(400*tt,540*tt);function wi(e,t,o){let n=xi;n.setTransform(tt,0,0,tt,172*tt,480*tt),n.clearRect(-172,-480,400,540);let a=yi(t,o),{travel:s,z:r,sit:c,step:i,brace:l,reach:f,shift:d,tilt:u,hip:p,bodyY:h,turn:m,width:v,gaze:y,front:w,back:g}=a;n.save(),n.lineCap="round",n.lineJoin="round",Ee(n,5,-1,117+48*c,13+11*c,"#152459dd"),l>0&&(n.globalAlpha=l,Ee(n,-105,5,36,4,"#141d4ed6"),n.globalAlpha=1),ws(n,g,p,c,d),n.save(),n.translate(d,-p),n.scale(.66+.34*c,.65+.35*c),pe(n,"M-56 -11Q-66 16 -46 30Q-22 41 37 34Q63 32 67 14L56 -16Z",fe(n,-56,19,62,19,"#7185b0","#34446d","#202952","#191e44","#475583")),Se(n,"M-47 21Q-37 26 -17 27M-32 29Q-11 33 17 31","#99a9d040",1.4),n.restore();let Q=ws(n,w,p,c,d);Ms(n,a,!1,Q),n.save(),n.translate(d,h),n.rotate(u),n.save(),n.scale(v,1),pe(n,"M-47 -144Q-71 -136 -65 -114Q-77 -115 -68 -84L-66 -24L-72 -7Q-74 11 -44 17Q22 29 68 14Q76 6 67 -20Q62 -37 66 -74Q75 -110 59 -119Q52 -143 41 -145Z",fe(n,-76,-70,74,-68,"#c2efff","#72aae6","#3f66ad","#28457c","#2c4788","#6990cc","#ffb69b"),"#badcfc",2),pe(n,"M-65 -54Q-38 -21 34 -25Q-34 -32 -65 -54 M54 -62Q47 -27 -21 -15Q20 -28 54 -62 M-56 2Q15 25 58 0Q0 15 -56 2 M-51 -77Q-22 -49 31 -69Q-17 -43 -51 -77","#95c6ef80"),pe(n,"M-66 -9Q-9 16 68 -6Q14 22 -68 0M-49 -68Q-40 -50 9 -47Q-18 -48 -49 -68 M-24 -19Q35 -19 57 -40Q20 -11 -24 -19","#16274988"),n.restore(),n.save(),n.translate(11-8*m,-181),n.rotate(-.55*u+y+.014*x(t*1.8)-.017*i),n.scale(.91+.09*m,.96+.04*m),pi(n,t,.78-.6*m+.56*f),n.restore(),n.scale(v,1),pe(n,"M-62 -135Q-59 -160 -12 -154Q20 -150 43 -144Q71 -138 63 -116Q57 -90 23 -83L-2 -68Q-50 -80 -62 -135Z",fe(n,-13,-160,-29,-72,"#9bd8fe","#5b8bd1","#274483","#365691","#5983bd"),"#9acefc",2),pe(n,"M-58 -134Q-27 -157 54 -119Q0 -134 -58 -134 M-54 -115Q-38 -112 -8 -85Q-45 -100 -54 -115 M-3 -80Q29 -106 47 -107Q14 -89 -3 -80","#a5ddffab"),pe(n,"M-55 -129Q-6 -134 48 -119Q8 -120 -55 -129M-43 -96Q-6 -75 -2 -82Q-10 -72 -43 -96","#182b52aa"),Se(n,"M54 -134Q78 -124 54 -102L39 -91M66 -84L64 -49","#ffd0ac",2),n.restore();let M=Ms(n,a,!0,Q);return t>3.5&&t<5.36&&(n.save(),n.globalCompositeOperation="source-atop",n.globalAlpha=b(3.5,So,t)*(1-b(4.27,5.36,t)),Ee(n,M.x,M.y,81,63,"#77dfff86"),n.restore()),f>0&&(n.globalCompositeOperation="source-atop",n.globalAlpha=f*(.74+.26*x(2.2*t)),Ee(n,(o.edge.x-s)/r,(o.edge.y-Je(s))/r,118,118,"#ffaf8171")),n.restore(),e.drawImage(n.canvas,s-172*r,Je(s)-480*r,400*r,540*r),{x:s+M.x*r,y:Je(s)+M.y*r}}function gi(e,t,o,n,a){let s=b(Ot-.3,Bt.full,t);for(let{x:r,y:c,r:i,a:l}of si){let f=960+(r-o*(1+i*.6)+x(t*.47+l)*86)*a,d=n+(Je(r)+201-(c+t*(16+12*i))%500+24*x(t*.72+l))*a;if(f<-15||f>1935||d>1095)continue;let u=(.5+.48*x(l+t*(.5+i)))*(1-.89*s*(1-b(235,380,d)));if(e.globalAlpha=u,i>.91){let p=(5+i*9)*48/34;e.save(),e.translate(f,d),e.rotate(l+t*.22),e.drawImage(Rn.canvas,-p,-p,p*2,p*2),e.restore()}else e.fillStyle=i>.4?"#ffedd9":"#affdff",e.beginPath(),e.arc(f,d,i*2.4+.6,0,W),e.fill()}e.globalAlpha=1}function Mi(e,t,o,n,a){let s=fe(e,-26,-6,18,18,"#fff7de","#ffa4c6","#d0407d","#fa81a7");for(let{x:r,y:c,a:i,r:l}of ri){let f=960+(r-o*(.85+l)+Math.sin(t*.4+i)*76)*a,d=n+(Je(r)+249-(c+t*(25+19*l))%790+40*P(i+t*.65))*a,u=(.18+l**3*1.2)*a;e.save(),e.translate(f,d),e.rotate(t*.71+i),e.scale(u,u*(.15+.85*Math.abs(P(t+i)))),e.globalAlpha=(.22+.68*l)*b(320,500,d),pe(e,"M-21 -6 Q-16 -20 -4 -14 Q11 -18 23 -10 Q17 5 0 12 Q-8 4 -21 -6Z",s,"#ffdfcb",1.1),e.restore()}}var ki=Ce(400*tt,445*tt);function zs(e,t,o=Cs(t)){let n=ki;n.setTransform(tt,0,0,tt,100*tt,414*tt),n.clearRect(-100,-414,400,445);let{x:a,y:s,tilt:r}=o,c=new Path2D;c.moveTo(122,16),c.bezierCurveTo(117,-80,a+18,s+98,a,s),Se(n,c,fe(n,100,s,132,0,"#ffdbb1","#73bbba","#61a1cf"),7),Se(n,c,"#ffe7c7",1.3);let i=re(942);for(let l=0;l<123;l++){let f=(i()+t*.086)%1,d=1-f,u=d*d*d*122+3*d*d*f*117+3*d*f*f*(a+18)+f*f*f*a,p=d*d*d*16-3*d*d*f*80+3*d*f*f*(s+98)+f*f*f*s;n.fillStyle=l%3?"#ffffebd9":"#a9eaffc2",n.fillRect(u+i()*11-5,p,2,2)}for(let l of[-1,1]){let f=l<0?.31:.455,d=1-f,u=d*d*d*122+3*d*d*f*117+3*d*f*f*(a+18)+f*f*f*a,p=d*d*d*16-3*d*d*f*80+3*d*f*f*(s+98)+f*f*f*s,h=Math.max(0,t-it-(l<0?.22:.12)),m=l<0?.04+x(t*1.7)*.06:-.19+x(t*1.2)*.05;ni(n,u,p,m+r*.29+.18*h*Math.exp(-2.3*h)*x(8*h),l<0?.81:.98,l,t)}Ee(n,a,s,170,150,"#ff6caf9d"),n.save(),n.translate(a,s),n.rotate(r),n.scale(.9,.9),Pn(n,0,.62+.38*b(4.25,7.4,t),4,t),Te(n,40,-52,29+3*x(t*2.5)+15*Math.exp(-((t-.49)**2)*6),"#ffdc96",-.18+.05*x(t)),n.restore(),e.drawImage(n.canvas,-100,-414,400,445)}function Li(e,t,o,n){if(t<=.1||t>=5.36)return;let a=b(.1,.54,t)*(1-b(4.47,5.36,t)),s=b(3.23,So,t),r=b(3.94,4.08,t)*(1-b(4.08,4.53,t)),c=n??{x:-680,y:-66},i=o.x+6,l=o.y-22,f=b(.19,So,t);function d(v){let y=1-v;return{x:y*y*y*i+3*y*y*v*(i+467)-3*y*v*v*497+v*v*v*c.x,y:y*y*y*l+3*y*y*v*(l-96)-3*y*v*v*864+v*v*v*c.y}}let u=d(f);e.save(),e.globalCompositeOperation="lighter";let p=f-b(.19,So,t-.46);if(p>2e-4){let v=d(f-p),y=e.createLinearGradient(v.x,v.y,u.x,u.y);y.addColorStop(0,"#81cfff00"),y.addColorStop(.71,"#90d8ff88"),y.addColorStop(1,"#c2f5ffcf"),e.lineWidth=1.45,e.strokeStyle=y,e.beginPath(),e.moveTo(v.x,v.y);for(let w=48;w>0;w--){let g=w/48,Q=d(f-p*g),M=1-g;e.globalAlpha=a*M*M*Math.min(1,12*p),e.fillStyle="#97e1ff",e.lineTo(Q.x,Q.y);let A=.9+2.1*M;e.fillRect(Q.x-A/2,Q.y-A/2,A,A);let T=4+g*14;e.fillRect(Q.x+T*x(w*31.4+t*3.1),Q.y+T*P(w*43.8+t*2.2),1.6,1.6)}e.lineTo(u.x,u.y),e.stroke()}e.globalAlpha=a*(1-.57*s);let h=93-57*s+16*r;Ee(e,u.x,u.y,h,h,"#379cff9c"),Ee(e,u.x,u.y,h*.55,h*.55,"#5ddfff99"),e.globalCompositeOperation="source-over",e.globalAlpha=a;let m=(26+9*b(.2,1.1,t)-26*s+4*r)*(1-.53*b(4.21,5.14,t));Te(e,u.x,u.y,m,"#bcfaff",t*.68),e.restore()}var zo=400,Qi=Ce(914,566),Ai=[-1,1].map(e=>{let t=re(329+e),o=Array.from({length:zo+1},(c,i)=>{let l=i/zo,f=l<.55,d=f?l/.55:(l-.55)/.45,u=1-d,p=(v,y,w,g)=>u*u*u*v+3*d*u*u*y+3*d*d*u*w+d*d*d*g,h=e*(f?p(0,99,374,354):p(354,334,122,0)),m=f?p(26,-67,-137,-290):p(-290,-443,-462,-337);return{x:h,y:m,u:l,seed:t()*W,spread:t()**2,scale:t()}}),n=e<0?"#91deff":"#ff9ac3",a=e<0?"#d8efff":"#ffdeca",s=Array.from({length:zo/16},(c,i)=>{let l=Ce(136,136),f=o[i*16+8],d=136,u=136,p=0,h=0;for(let w=0;w<88;w++){let g=o[i*16+w%16],Q=t()*W,M=6+t()**2*33;l.globalAlpha=(.36+.52*t())*(1-.55*M/39),l.fillStyle=w%4?n:a,l.beginPath();let A=68+g.x-f.x+P(Q)*M,T=68+g.y-f.y+x(Q)*M;d=Math.min(A,d),p=Math.max(A,p),u=Math.min(T,u),h=Math.max(T,h),l.arc(A,T,.46+.73*t()**2,0,W),l.fill()}let m=Math.floor(d)-2,v=Math.floor(u)-2,y=Ce(Math.ceil(p)+2-m,Math.ceil(h)+2-v);return y.drawImage(l.canvas,-m,-v),{image:y.canvas,center:f,x0:m,y0:v}}),r=Ce(48,48);return Te(r,24,24,17,n),{path:o,side:e,tint:n,ink:a,dust:s,glint:r.canvas}});function Ci(e,t,o,n){if(t<=ao)return;let a=Qi;a.setTransform(1,0,0,1,457,480),a.clearRect(-457,-480,914,566);let s=t-Ot,r=b(ao,ao+.56,t),c=b(-.32,.19,s),i=le((t-ao)/(Ot-ao)),l=.22*i+.78*b(0,1,i),f=b(.42,3.15,s),d=.5+.5*x(.99*t),u=(n/8-Math.floor(n/8))*1.46-.18;a.save();for(let{path:p,side:h,tint:m,ink:v,dust:y,glint:w}of Ai){let g=Math.floor(l*zo),Q=p[g];a.globalCompositeOperation="source-over";for(let{image:M,center:A,x0:T,y0:S}of y){let{x:L,y:C,u:k,seed:E}=A,H=l-k;if(H<=0)break;let R=.41+.15*x(E+t*1.64)+.22*o;a.globalAlpha=r*b(0,.072,H)*R*(1-.25*f),a.drawImage(M,T+Math.round(L-68+3*x(E+t*.72)),S+Math.round(C-68+4*P(E+t*.61)))}a.globalCompositeOperation="lighter";for(let M=0;M<=g;M++){let{x:A,y:T,u:S,seed:L,spread:C,scale:k}=p[M],E=l-S,H=C*(7+16*b(0,.46,E)+10*f),R=(.5+.5*x(2.6*t+L))**3,q=f*Math.max(0,1-Math.abs(u-S)/.145)**2,G=r*(1-.54*f+.13*f*d+.5*q)*(.87+.31*o),_=.8+k*1.8+R*.86,V=x(1.2*t+L),I=P(.92*t+L),B=A+H*V,Z=T+H*I;if(a.fillStyle=M%3?m:v,a.globalAlpha=G*(.32+.59*R),a.fillRect(B,Z,_,_),a.globalAlpha=G*.46,a.fillRect(A+2.4*V,T+2.4*I,_*.72,_*.72),M%21===6){a.globalAlpha=G*(.37+.54*R);let N=(4+k*6+6*q)*24/17;a.save(),a.translate(B,Z),a.rotate(L+t*.34),a.drawImage(w,-N,-N,N*2,N*2),a.restore()}}if(s<.18){let M=r*(1-b(-.32,.18,s)),A=Math.max(0,g-82),T=fe(a,p[A].x,p[A].y,Q.x,Q.y,m+"00",m+"a4",v);for(let E=0;E<2;E++){let H=new Path2D;for(let R=A;R<=g;R++){let{x:q,y:G}=p[R],_=(g-R)*.093,V=E?x(_)*8:0;H.lineTo(q+h*V,G+V*P(_))}a.globalAlpha=M*(E?.48:.84),Se(a,H,T,E?1.2:2.1)}let S=p[Math.min(zo,g+1)],L=l*zo-g,C=X(Q.x,S.x,L),k=X(Q.y,S.y,L);a.globalAlpha=M,Ee(a,C,k,68,68,m+"ac"),Te(a,C,k,21+5*x(5*t+h)+9*o,v,t*.74*h)}}if(s>-.32&&s<1.65){let p=c*(1-b(.19,1.65,s));a.globalAlpha=p,Ee(a,0,-337,132,74,"#ffb9cc69"),Te(a,0,-337,42*p+2,"#ffdcab",.32*x(t*2.3)),a.globalAlpha=p*b(.04,.38,s);for(let h=0;h<38;h++){let m=b(-.02,1.58,s),v=h*2.4,y=(42+78*(h%5)/4)*m;a.fillStyle=h%2?"#ffdbb3":"#c1eaff",a.fillRect(y*P(v),-337+.81*y*x(v)+32*m*m,2.7,2.7)}}a.restore(),e.drawImage(a.canvas,-457,-480)}function*Si(){let e=[72,116,256,204].map((t,o)=>{let n=Ce(t*4,t*4);return n.filter=["blur(1.8px)","blur(1.23px)","blur(1.05px)","blur(3.8px)"][o],Qs.push(n.canvas),n});for(let t=0;t<16;t++)ai(t,e),yield;for(let t=0;t<4;t++)E1.push(ci(t));yield;for(let t=0;t<4;t++){let o=Ce(130,210);o.filter="blur(4px)",o.drawImage(E1[t],0,0,130,210);let n=Ce(260,420);n.drawImage(o.canvas,0,0,260,420),E1.push(n.canvas)}yield,zs(Ce(1,1),0),yield;for(let t=0;t<2;t++)for(let o=0;o<Co;o++)Kr(o,t),yield;I1=yield*ii()}var Ts=Si();async function Ps(e){let t=window.scheduler;for(;!I1;){let o=performance.now()+8;do if(Ts.next().done)break;while(performance.now()<o);t?.yield?await t.yield():await new Promise(n=>setTimeout(n,0))}if(e.hidden&&(To(e.getContext("2d"),0),window.createImageBitmap))try{(await createImageBitmap(e,0,0,2,2)).close()}catch{}}function To(e,t,o=0,n=t){for(;!I1&&!Ts.next().done;);e.clearRect(0,0,1920,1080);let a=b(.2,5.6,t),s=b(4.6,12,t),r=b(6,18.8,t),c=1-b(.18,4.95,t),i=.72+.38*r+.38*(1-a)-.17*c,l=390*(1-a)-196*a*(1-s)-283*c,f=504+129*a+164*r+83*c+130*(1-b(.42,2.95,t)),d=960-l*i;e.drawImage(I1,d-1800*i,f-220*i,3600*i,1390*i),bs(e,t,!1,l,f,i),e.save(),e.translate(d,f),e.scale(i,i),Ci(e,t,o,n);let u=Cs(t),p=t>.37?wi(e,t,u):null;zs(e,t,u);let h=t-it;if(h>0&&h<1.9){let m=b(0,.29,h)*(1-b(.4,1.9,h)),{x:v,y}=u.edge;e.save(),e.globalAlpha=m,Ee(e,v,y,89,73,"#ffb980ab"),Te(e,v,y,7+m*18,"#ffe9b9",.28+t*.33),e.restore()}e.restore(),bs(e,t,!0,l,f,i),e.fillStyle=fe(e,0,f-32,0,1080,"#28328c00","#544bac16","#251b6d5c"),e.fillRect(0,f-32,1920,1112-f),gi(e,t,l,f,i),Mi(e,t,l,f,i),t<5.36&&(e.save(),e.translate(d,f),e.scale(i,i),Li(e,t,u,p),e.restore())}var H1=re(181),Ro=e=>Array.from({length:e},()=>[H1(),H1(),H1(),H1()]),zi=Ro(1360),Ti=Ro(970),Pi=Ro(460),Rs=Ro(374),Vn=Ro(570),Ri=Ro(1350),Po="#9cdcff",In="#ffadc9",_n="#ffdfac",Es=0;function Is(e,t,o,n,a,s=a?-1:t-Es,r){a&&(Es=t);let c=b(19.8,21,s)*(1-b(300,302,s)),i=b(0,4.9,s)+.66*b(12,18,s)+.6*b(19.8,21,s)+1.3*b(300,316,s),l=1-b(1,4,s);e.clearRect(0,0,1920,1080),e.save(),e.translate(960,540),e.globalCompositeOperation="lighter";function f(p,h,m,v,y,w){Math.abs(p)>986||Math.abs(h)>566||v<.01||(e.globalAlpha=v*(1-.91*c*b(5,230,p)*(1-b(294,515,Math.abs(h)))),w?Te(e,p,h,3+4*m,y,.13):(e.fillStyle=y,e.fillRect(p,h,m,m)))}for(let[p,h,m,v]of zi){let y=(m+t*(.024+.025*v)+i*.142)%1,w=.46/(1.18-y),g=((p-.5)*5650+47*x(t*.16+y*2))*w,Q=((h-.5)*3540+22*P(t*.19+m))*w,M=b(0,.12,y)*(1-b(.8,1,y))*(.61+.33*x(t*(.83+h*2)+v*635));f(g,Q,(1.05+1.5*v)*w,M,h<.47?Po:"#fff1df",v>.963)}for(let[p,h,m,v]of Ti){let y=(p+(.012+m*.015)*t+.043*i)%1,w=y*17+m*W+t*.42,g=-1240+2450*y+(m-.5)*114,Q=645-1080*x(1.76*y)-183*y+(h-.5)*340*(.36+1.4*Math.abs(m-.5))+56*x(w*.54)+20*P(w*1.8);f(g,Q,.97+1.86*v*v,.42+.28*x(w*3),y<.35+m*.36?In:Po,v>.99)}let d=Kt(s);for(let[p,h,m,v]of Ri){let y=(p+(.012+.015*m)*t+.043*i)%1,w=-1240+2450*y+(m-.5)*90,g=645-1080*x(1.76*y)-183*y+44*x(13*y+Math.floor(5*m)*.83+t*.15)+(h-.5)*(54+210*v*v),Q=(.28+.14*x(t*(.8+h)+m*392))*(1-d*b(235,354,w));f(w,g,.73+.78*v,Q,y<.38+.28*m?In:Po,!1)}let u=r?{...r.view,scale:r.view.scale*(1+.87*r.flow)}:Ge(s);if(n)for(let[p,h,m,v]of Vn){let y=p*W+t*(.12+.36*m),w=(h-.5)*(12+68*m*m)+11*x(5*y-.76*t+2*m),g=(790+w)*P(y),Q=(370+w)*x(y);f(u.x+u.scale*(.994*g+.106*Q),u.y+u.scale*(.994*Q-.106*g-20),.8+v,.38*n,v<.4?In:Po,!1)}if(l||n)for(let[p,h,m,v]of Pi){let y=p*W+t*(n?.12+.36*m:.36+.24*m),w=.6+.39*x(t*(.83+h*2)+v*635);if(n){let g=(h-.5)*(6+31*m),Q=(790+g)*P(y),M=(370+g+6*x(t*.65+v*W+y*4))*x(y);f(u.x+u.scale*(.994*Q+.106*M),u.y+u.scale*(.994*M-.106*Q-20),u.scale*(1.35+2*h),n*w,P(y)>0?_n:Po,v>.984)}else{let g=180+230*h+46*x(t+y*2);f(g*P(y),-209+g*.53*x(y)+74*P(y),1.2+2.2*m*m,l*w*(.2+.8*m),_n,v>.986)}}for(let p=0;p<3;p++){let h=t+6.1+p*.19,m=h%10.8;if(m>1.5)continue;let v=790-Math.floor(h/10.8)*557%1040+146*p-850*m,y=-610+p*11+480*m,w=1+Math.min(1,m*2)*(p?210:425),g=e.createLinearGradient(v,y,v+.87*w,y-.49*w);g.addColorStop(0,"#dbf7ff"),g.addColorStop(.24,"#b6e3ff84"),g.addColorStop(1,"#71baff00"),e.globalAlpha=b(0,.24,m)*(1-b(.63,1.5,m))*(p?.44:1)*(1-c*.62),e.strokeStyle=g,e.lineWidth=1.8,e.beginPath(),e.moveTo(v,y),e.lineTo(v+.87*w,y-.49*w),e.stroke(),Te(e,v,y,p?4:7,Po,.13)}e.globalCompositeOperation="source-over",s<300&&Ei(e,t,s,o,c),s>11.02&&s<17.94&&Hi(e,s),e.restore()}function Ei(e,t,o,n,a){let s=Kt(o),r=1-b(0,1.3,o),c=Math.max(n,.26-.1*a),i=y1(o);for(let l=0;l<Rs.length;l++){let[f,d,u,p]=Rs[l],h=f*W,m=t*(.74+.39*f)+h,v,y,w,g;if(l<163){if(l>=55&&o>14)continue;let M=(u+t*(.041+.037*d))%1;w=.58/(1.14-M),v=((f-.5)*2710+114*x(m*.75))*w,y=((d-.5)*1350+760*(M-.5)+109*P(m*.92))*w;let A=b(290,520,Math.abs(v+s*322));g=b(0,.14,M)*(1-b(.85,1,M))*X(.24,1,A)*c,g*=1-s*b(190,350,v),g*=1-r*(1-A)*b(-95,43,y),g*=1-.98*a*(1-b(365,493,Math.abs(y)))*(1-b(803,938,Math.abs(v))),l>=55&&(g*=1-b(7,14,o))}else{let M=le((o-(l<264?.14+p:2.7+p*1.6))*(.19+.13*d));if(!M||M===1)continue;let A=h+.98*M,T=X(75,790+730*u,M**.91);v=P(A)*T,y=-167+.67*T*x(A)+302*M*M,w=.23+M*(.47+1.8*d),g=b(0,.27,M)*(1-b(.54,1,M))}if(g<.025||Math.abs(v)>1090||Math.abs(y)>670)continue;let Q=(18+16*p)*w;if(i>0){let M=(v/418)**2+((y+183)/279)**2,A=i*(1-b(.63,3.22,M)),T=b(15,66,Q);g*=1-A*(.53+.26*T),Q*=1-A*(.06+.115*T)}Hs(e,v,y,m,h,d,Q,g)}}var Hn=[];function Hs(e,t,o,n,a,s,r,c){let i=Math.round((n*1.53+s)*256/W)&255;if(!Hn[i]){let f=Hn[i]=document.createElement("canvas");f.width=f.height=80;let d=f.getContext("2d",{willReadFrequently:!0});d.translate(40,40),d.scale(38,38),Ii(d,W*i/256)}let l=r*40/38;e.save(),e.globalAlpha=.9*c,e.translate(t,o),e.rotate(a+x(n*.65)*1.7),e.drawImage(Hn[i],-l,-l,2*l,2*l),e.restore()}function Ii(e,t){let o=x(t)*.84,n=P(t)*.42,a=e.createLinearGradient(-.45,-.5,.2,.56);a.addColorStop(0,"#ffe0ee"),a.addColorStop(.39,o>0?"#fd719c":"#ea5393"),a.addColorStop(.79,"#af255a"),a.addColorStop(1,"#ffd0dc"),e.fillStyle=a,e.strokeStyle="#ffd4dfb3",e.lineWidth=.022,e.beginPath(),e.moveTo(-1,n),e.bezierCurveTo(-.62,-o,.18,-1.13*o,1,n+.08),e.bezierCurveTo(.66,.92*o,.26,1.08*o,-1,n),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-1,n),e.quadraticCurveTo(-.1,-.48*o,.92,n+.04),e.stroke()}function Hi(e,t){let o=Ge(t);e.save(),e.translate(o.x,o.y),e.scale(o.scale,o.scale);for(let n=0;n<16;n++){let{x:a,y:s,p:r,a:c}=et(n,t+.2,0,t);if(r<=0||r>1.19)continue;let i=et(n,11,0,t),l=b(0,.17,r)*(1-b(.65,1.09,r));e.save(),e.globalCompositeOperation="lighter",e.lineWidth=2.1,e.lineCap="round";let f=a,d=s;for(let u=1;u<=25;u++){let p=et(n,t+.2-u*.054,0,t);if(p.p<=0)break;let[h,m,v]=Vn[n*26+u];e.globalAlpha=.68*l*(1-u/26),e.strokeStyle=n%2?"#fff0cc":"#d1e5ff",e.beginPath(),e.moveTo(f,d),e.lineTo(p.x,p.y),e.stroke(),e.fillStyle=u%2?"#fff1bf":"#ffcfe0",e.fillRect(f+(h-.5)*58,d+(m-.5)*59,2+3*v,2+3*v),f=p.x,d=p.y}e.globalAlpha=l,Te(e,a,s,46,_n,t*.45+n),e.restore();for(let u=0;u<6;u++){let[p,h,m,v]=Vn[n*6+u],y=le((r-.18*p)/(.55+.34*v)),w=u?y:b(.26,.67,r),g=c+(m-.5)*3.8+w,Q=u?(245+767*h)*w**1.32:264*w,M=u?.69*b(0,.2,y)*(1-b(.52,1,y)):b(0,.14,r)*(1-b(.33,.69,r));if(M<.01)continue;let A=u?(.31+.42*v)*b(0,.5,y):1;Hs(e,X(i.x,a,A)+P(g)*Q,X(i.y,s,A)+.75*x(g)*Q+228*w*w,t+4.42*w,g,p,u?10+y*41*m:48,M)}}e.restore()}function Vs(e,t){let{t:o,lens:n,peel:a,view:s}=t;if(o<-.97||o>1.1)return;let r=b(-.97,-.35,o)*(1-b(.71,1.1,o)),c=170+1160*n*n;e.save(),e.translate(960+s.x,540+s.y),e.rotate(.4*n+.62*a);for(let l=17;l>=0;l--){let f=(l+1)/18,d=c*(.12+.92*f*f),u=d*.32+a**1.8*(1470+190*P(3.64*l)),p=.04+.14*x(18*l);e.save(),e.rotate(2.39996*l-.44*a*x(7*l)),e.translate(u,0),e.scale(d,d),e.beginPath(),e.moveTo(-.06,-.86),e.bezierCurveTo(.5,-.75,.89,-.3,.57,.34),e.bezierCurveTo(.49,.48,.48,.82,.22,1.11),e.bezierCurveTo(.33,.32,-.48+p,.12,-.06,-.86);let h=e.createLinearGradient(-.24,0,.64,.16);h.addColorStop(0,"#ffb8d3"),h.addColorStop(.13,"#923764"),h.addColorStop(.36,"#501936"),h.addColorStop(.81,"#c85483"),h.addColorStop(1,"#ffddda"),e.globalAlpha=r*.98,e.fillStyle=h,e.fill(),e.globalAlpha=r*.46,e.strokeStyle="#ffd9cc",e.lineWidth=1.6/d,e.stroke(),e.restore()}let i=1-b(0,.39,o);i>0&&(e.globalAlpha=r*i,Te(e,0,-18,28+57*t.mist,"#ffdfac",.2+n*.3)),e.restore()}var _1=e=>document.querySelector(e),D=e=>_1("#"+e),fo=e=>D(e).getContext("2d",e==="air"?{willReadFrequently:!0}:void 0),wt=D("stage"),gt=D("garden"),Wt=D("cover"),qe=D("prose"),Qt=D("steps"),kt=D("last"),uo=D("orbit"),Vo=D("tools"),ve=window.story,lo=D("echo"),Ut=D("again"),Ie=D("cards"),$n=D("line"),Dn=D("albumNav"),qn=D("pickHint"),ze=D("note"),nt=D("roseKey"),D1=Ge(Qe);nt.style.left=960+D1.x+"px";nt.style.top=540+D1.y-30*D1.scale+"px";var Mt=document.createElement("div");Mt.id="peek";Mt.hidden=!0;Mt.setAttribute("aria-hidden","true");var at=typeof window.getProofPage=="function",Vi=40,ut=document.createElement("button");ut.id="viewPhoto";ut.hidden=!0;wt.append(ut);var ct=Ra(ve,_i);function _i(e){lt=performance.now(),oe&&!ue&&(e?Et.pause():Et.play())}ut.onclick=()=>{!ue&&ee>=0&&ct.open(ee)};var Zn=320,n1=300+Bt.duration;function Ns(){return oe?ke+(n1-Zn)*b(46.3,53,ke):ke}var It=e=>20+15*e,e1=.9;function Os(e){let t=le(e),o=t+.15*t*(1-t);return o*o*(3-2*o)+.45*o*o*(1-o)*(1-o)*(6*o-3)}var Fo=e=>String(e+1).padStart(2,"0"),V1=ve?.stickers,po=V1?.length===16&&new Set(V1).size===16&&V1.every(e=>Number.isInteger(e)&&e>=0&&e<16)?V1:Array.from({length:16},(e,t)=>t),a1=1,s1=490,Nn=e=>Pt?960+a1*(xn(po[e])-637):xn(po[e]);if(D("custom")){let e=window;e.stickerMenu=rs,e.proofLetters=t=>Math.max(1,on(t).length)}var $=(e,t)=>{e.hidden!==t<=0&&(e.hidden=t<=0),t>0&&(e.style.opacity=String(t))},On=D("cosmos"),Bs=1.535,Pt=!1,Gs=1,js=0,Bn=902,Gn=35,q1=0;function Ws(e,t=!1){if(!t&&e===q1||(q1=e,!Pt&&!t))return;let o=Pt?X(1,Bs,e):1,n=Gs*o,a=Pt?-D1.x*n*e:0,s=Pt?js*e:0;wt.style.transform="translate(-50%,-50%) translate("+a+"px,"+s+"px) scale("+n+")"}function ea(){if(!ze.childElementCount)return;let e=ze.hidden;ze.hidden=!1;let t=18,o=Gn;for(;t<o;){let n=Math.ceil((t+o)/2);ze.style.fontSize=n+"px",ze.offsetHeight>Bn?o=n-1:t=n}ze.style.fontSize=t+"px",ze.hidden=e}function Us(){let e=Gs=Math.min(innerWidth/1920,innerHeight/1080);if(Pt=innerHeight>innerWidth*1.22&&innerWidth<=1024,wt.classList.toggle("stacked",Pt),wt.style.setProperty("--modeScale",String(Math.min(3.5,Math.max(1,.59/e)))),Pt){let o=Math.min(4200,innerHeight/e);a1=Math.min(1.72,o/1970),s1=540-o*.205,wt.style.setProperty("--verseY",540+o*.132+"px"),wt.style.setProperty("--verseSize",String(Math.min(2.18,o/1650))),wt.style.setProperty("--lensY",540+o*.308+"px"),wt.style.setProperty("--railY",540+o*.402+"px"),wt.style.setProperty("--guideY",540+o*.476+"px");let n=e*Bs,a=Math.max(.275*innerHeight,.355*innerWidth+7);js=a-innerHeight/2;let s=a+innerWidth*.37+10,r=innerHeight*.944;Bn=(r-s)/n,Gn=Math.round(Math.min(20,Math.max(15,.044*innerWidth))/n),ze.style.top=540+((s+r)*.5-a)/n+"px"}else a1=1,s1=490,ze.style.top="",Bn=902,Gn=e<.58?40:35;Ws(q1,!0),ea(),On.style.width=innerWidth/e+"px",On.style.height=innerHeight/e+"px",Wt.style.inset=540-innerHeight/(2*e)+"px "+(960-innerWidth/(2*e))+"px";let t=Math.max(innerWidth/1920,innerHeight/1080)/e;D("ending").style.top=376-218*(Math.min(1.32,t)-1)+"px",D("endRose").style.left=960+88*Math.min(1.32,t)+"px",D("endRose").style.top=540+29*Math.min(1.32,t)+"px",kt.style.transform="scale("+Math.min(1.32,t)+")",kt.style.transformOrigin="50% 50%",kt.style.maskImage=t>1.32?"radial-gradient(ellipse 70% 84%,black 69%,transparent 99%)":""}Us();window.addEventListener("resize",Us);var G1=!1,Oe=!1,oe=!1,ue=!1,Yt=!1,ke=0,he=0,lt=0,ee=-1,We=-1,Xt=new Set,Rt=new Set,ot=[],Me=!1,De=-1,_e=!1,co=0,ho="",j1=0,xe=null,so=Array(16).fill(0),r1=0,_o=!1,Do=0,ro=0,ta=0,dt=-1,_s,Ds,Ys,$o="",de=[],oa=[],qs=[...document.querySelectorAll("#mode button")],mo=D("universe"),na,Xs="",jn=0;try{na=Pa(mo)}catch(e){Xs=e instanceof Error&&e.message==="WebGL 2"?"WebGL 2 \u4E0D\u53EF\u7528":"\u4E09\u7EF4\u573A\u666F\u521D\u59CB\u5316\u5931\u8D25",console.warn("Canvas fallback:",e)}var t1,Gt=!1,Di;function aa(){return Di??(Di=window.gardenPic().then(ca).then(e=>{sa(),t1=xa(gt,e)}))}mo.addEventListener("webglcontextlost",()=>{jn++,aa()});var io=new Float32Array(240),F1=0,Wn=0;function sa(){let e=devicePixelRatio*Math.min(innerWidth/1920,innerHeight/1080);for(let t of[D("air"),gt]){let o=Math.max(40,Math.min(t===gt?76:60,Math.ceil(120*e)));t.width!==o*16&&(t.width=o*16,t.height=o*9,t.style.width="1920px",t.style.height="1080px"),t.getContext("2d",{willReadFrequently:!0}).setTransform(o/120,0,0,o/120,0,0)}}for(let e of[D("air"),gt])e.addEventListener("contextlost",()=>{Wn++}),e.addEventListener("contextrestored",sa);window.addEventListener("resize",()=>{t1&&sa(),ee>=0&&(dt=-1),!(!(G1&&(ue||ct.panel.open))&&!(at&&window.proofAt))&&(Yt?ir():u1())});function qi(){let e=0,t=0,o=0;for(;t<Math.min(F1,io.length)&&e<2e3;t++){let s=io[(F1-1-t)%io.length];e+=s,s>40&&o++}let n=Gt?"\u539F\u7248 \xB7 WebGL 2":"\u517C\u5BB9\u7248 \xB7 Canvas\uFF08"+(Xs||"\u4E09\u7EF4\u6E32\u67D3\u4E2D\u65AD")+"\uFF09",a=e>=350?" \xB7 "+Math.round(1e3*t/e)+" \u5E27/\u79D2 \xB7 \u8D85\u8FC7 40 \u6BEB\u79D2 "+o+" \u5E27":"";Lt(n+a+(jn?" \xB7 WebGL \u4E2D\u65AD "+jn+" \u6B21":"")+(Wn?" \xB7 \u753B\u5E03\u91CD\u7F6E "+Wn+" \u6B21":""),5e3)}var Fi=ps(D("refrain")),i1=0,jt=0;function c1(e,t,o=!1){let n=t?1-t.flow:b(13.28,18.74,e)*(1-b(19.02,20.98,e));Ws(n);let a=at?{seconds:e+.74,energy:.46}:Et.music();if(i1=a.energy,jt=((a.seconds||e+.715)-1.026)/fs,Fi(e,{...a,beat:jt},t),e>=19&&e<296){let i=jt-Math.floor(jt),l=b(0,.075,i)*1.36*Math.exp(-4.6*i),f=le(.18+.65*i1+.21*l);Un.style.setProperty("--music",String(Math.round(30*f)/30));let d=qe.firstElementChild;if(ee>=0&&d?.classList.contains("bud")){let u=.5+(.22+.26*f)*Math.cos(Math.PI*jt);d.style.setProperty("--reply",String(Math.round(u*40)/40))}}let s=t?1.95*t.focus*(1-b(-.1,1.9,t.t))+.64*b(0,17,t.t):b(.2,4.9,e)-b(12,19,e)+.64*b(300,317,e)+(e>=300?1.95*(1-b(-.1,1.9,e-300)):0);On.style.transform="translate(-50%,-50%) translate3d("+13*x(.18*he)+"px,"+10*P(.21*he)+"px,0) scale("+(1.031+.056*s)+")";let r=Gt;if(Gt=!!na?.(he,e,t),Gt&&!r&&fo("air").clearRect(0,0,1920,1080),mo.hidden===Gt&&(mo.hidden=!Gt),o?$(ze,0):t?$(ze,1-b(-_t,-1.73,t.t)):Ui(e),Gt){gt.hidden||(gt.hidden=!0);return}Is(fo("air"),he,e<0?.84:e<20?1-b(8,14,e):0,t?t.ring:g1(e)*(1-b(20,21,e)),e<0,e,t),t1||aa();let c=t?1-b(-.69,-.06,t.t):1-b(19.21,20.44,e);$(gt,t1?c:0),gt.hidden||t1(e,he,t)}var Un=document.createElement("b"),l1,Et=us(D("sound"),Lt);function Lt(e,t=2200){clearTimeout(Ds),D("status").textContent=e,t&&(Ds=setTimeout(()=>D("status").textContent="",t))}var Z1=-1;function Ks(){let e=D("clock"),t=Math.floor(ke);if(e.hidden||Z1===t)return;Z1=t;let o=n=>String(n).padStart(2,"0");e.textContent=(ue?"\u5DF2\u6682\u505C \xB7 \u8F7B\u70B9\u753B\u9762\u7EE7\u7EED  ":"")+(oe?o(Math.floor(t/60))+":"+o(t%60)+" / 05:20":"")}function bo(){let e=De>=0?Fo(De)+" \xB7 "+ve.memories[De][0]:"",t=Me?Rt.size?"\u8F7B\u89E6\u82B1\u675F\uFF0C\u53BB\u770B\u82B1\u6D77":"\u8F7B\u70B9\u7167\u7247\uFF0C\u7FFB\u5F00\u56DE\u5FC6":"\u8F7B\u70B9\u76F8\u7EB8\u56DE\u5230\u661F\u8F68",o=ho||e||(he<co?t:"");o&&qn.textContent!==o&&(qn.textContent=o),qn.classList.toggle("quiet",!o)}function st(){(ue||xe||ee<0)&&(ut.hidden=!0);let e=Oe&&!oe&&!ue&&!at&&!xe,t=e&&Me,n=e&&ee>=0&&ke>=It(ee)+e1;n&&!_e&&(co=he+4.5),_e=n,Dn.hidden=!t&&!_e,Dn.classList.toggle("detail",_e),D("seenCount").hidden=!t||!Rt.size,D("seenCount").textContent="\u5DF2\u770B "+Rt.size+" / 16",nt.hidden=!t||!Rt.size,D("endRose").hidden=!Yt,Ie.classList.toggle("picking",t),Qt.classList.toggle("free",!oe&&!at),$n.classList.toggle("active",_e),qe.classList.toggle("writing",_e&&!Xt.has(ee)),de.forEach((a,s)=>{let r=_e&&s===ee;a.classList.toggle("near",r),t||r?(a.tabIndex=0,a.setAttribute("role","button"),a.setAttribute("aria-label",r?"\u8F7B\u70B9\u76F8\u7EB8\uFF0C\u56DE\u5230\u661F\u8F68":Fo(s)+" "+ve.memories[s][0]+(Rt.has(s)?"\uFF0C\u5DF2\u770B":""))):(a.removeAttribute("role"),a.removeAttribute("tabindex"),a.removeAttribute("aria-label")),oa[s].disabled=!_e}),_e||(Mt.hidden=!0,Mt.replaceChildren()),t||Yn(-1),Dn.hidden&&(ho=""),bo(),Vo.classList.toggle("paused",ue),D("clock").hidden=!Oe||!ue&&(Yt||!oe),Z1=-1,Ks(),Ut.hidden=!Oe,D("play").hidden=!Oe,D("play").title=(ue?"\u7EE7\u7EED":"\u6682\u505C")+"\uFF08\u7A7A\u683C\uFF09",D("play").setAttribute("aria-label",D("play").title),_1("#play path").setAttribute("d",ue?"M6 4L19 12L6 20Z":"M8 5v14m8-14v14")}function Zo(e){document.body.classList.remove("idle"),clearTimeout(_s),e?Vo.classList.toggle("edge",e.clientY<72&&e.clientX>innerWidth-320):Vo.classList.remove("edge"),Oe&&!ue&&(_s=setTimeout(()=>document.body.classList.add("idle"),1600))}qs.forEach((e,t)=>e.onclick=o=>{oe=!!t,qs.forEach((n,a)=>n.setAttribute("aria-pressed",String(t===a))),o.detail&&e.blur()});async function Js(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Lt("\u53EF\u6309 F11 \u8FDB\u5165\u5168\u5C4F")}}function $s(){Ie.style.zIndex="-1",Ie.setAttribute("aria-hidden","true"),qo(de[0],.46),Ho(de[0],960,526,.21,-.05,.007,1,-.24,-.12),Ho(de[4],960,526,.108,.12,.006,1,-.85,-.29)}function W1(){Et.stop(),Ie.hidden=!1,kt.style.zIndex="",mo.style.opacity="",D("air").style.opacity="",fo("air").clearRect(0,0,1920,1080),ue=Yt=Oe=!1,ke=he=0,ee=We=-1,Xt.clear(),ho="",co=j1=0,$(ze,0),Ie.style.opacity="",ft&&nr(),ut.hidden=!0,Me=!1,xe=null,Rt.clear(),ot.length=0,so.fill(0),r1=Do=ro=ta=0,_o=!1,Wt.inert=!1,Wt.style.transform="",No(),D("cards").querySelector(".cameo")?.remove(),$(Wt,1),$(Qt,0),$(qe,0),$(kt,0),$(D("ending"),0),de.forEach((e,t)=>{$(e,0),qo(e,0),e.classList.remove("seen"),e.classList.toggle("distant",t>0)}),$(uo,0),$(D("dedication"),0),de.length&&$s(),dt=-1,st(),Zo(),Lt($o,0)}function U1(){G1&&(Oe?(ue=!ue,dt=-1,ue?Et.pause():Et.play(),Lt("")):(Oe=!0,ke=0,dt=-1,Wt.inert=!0,Lt(""),Et.start(oe)),lt=performance.now(),st(),Zo())}function Yn(e){De!==e&&(_o&&(r1=he),_o=!1,De>=0&&de[De].classList.remove("hot"),De=e,e>=0&&de[e].classList.add("hot"),bo())}function Zi(e,t){let o=document.createElement("button");o.className="point",o.disabled=!0,o.setAttribute("aria-label","\u67E5\u770B\u7B2C "+(t+1)+" \u5F20\uFF0C"+ve.memories[t][0]),o.onclick=()=>{o.blur(),N1(t)};function n(){if(o.disabled||ee===t)return;let a=document.createElement("span");a.textContent=Fo(t)+" \xB7 "+ve.memories[t][0],Mt.replaceChildren(e.firstElementChild.cloneNode(!0),a),Mt.style.left=5+640*t/15+"px",Mt.hidden=!1}o.onpointerenter=o.onfocus=n,o.onpointerleave=o.onblur=()=>{Mt.hidden=!0},$n.append(o),oa.push(o),e.onpointerenter=e.onfocus=()=>{Me&&!ue&&!xe&&Yn(t),_e&&ee===t&&(ho="\u8F7B\u70B9\u76F8\u7EB8\u56DE\u5230\u661F\u8F68",bo())},e.onpointerleave=e.onblur=()=>{De===t&&Yn(-1),_e&&ee===t&&(ho="",bo())},e.onclick=()=>{Me?N1(t):ee===t&&ia()}}function er(){xe=null,Me=!0,ee=We=-1,dt=-1,ke=Qe,co=he+5,_o=!1,r1=he,ro=0,$(qe,0),$(Qt,0),No(),Ie.querySelector(".cameo")?.remove(),de.forEach((e,t)=>{e.classList.add("distant"),e.classList.toggle("seen",Rt.has(t)),qo(e,0)}),st()}function ra(e){lt=performance.now(),dt=-1,ke=e,u1()}function N1(e,t=!1){if(oe||ue||xe||at||e===ee||!Me&&!_e)return;let o=document.activeElement;Me&&(de.includes(o)||ze.contains(o))&&o.blur(),!t&&ot[ot.length-1]!==e&&ot.push(e),Rt.add(e),Me?(Me=!1,xe={start:he,kind:"in"},ke=It(e),la(e),$(qe,0),$(Qt,0),lt=performance.now()):ra(It(e))}function ia(){_e&&(xe={start:he,kind:"out"},de.forEach((e,t)=>{t!==ee&&e.classList.add("distant")}),st(),lt=performance.now())}function Ni(){nt.hidden||!Me||ue||xe||(nt.blur(),Me=!1,ee=-3,st(),ra(300-_t))}function Oi(e){ut.hidden=!0;let t=b(296.16,300-_t,e),o=X(21,Qe,t);ee!==15&&la(15),Ie.style.opacity="",c1(o,void 0,!0),f1(o,15),$(uo,1-b(19.28,20.69,o));let n=1-b(0,.49,t);$(Qt,n),$(qe,n),n>0&&l1(15,We,12,he),t<.7?T1(de[15],po[15],1-b(.09,.7,t),he):Ie.querySelector(".cameo")?.remove()}function Bi(e){let t=da(e);ee!==-3&&(ee=-3,No(),st(),Ie.querySelector(".cameo")?.remove(),Ie.style.opacity="",$(qe,0),$(Qt,0)),c1(Qe,t,oe);let{flow:o,ring:n}=t;o<1?f1(Qe,-1,t):Ie.hidden||(Ie.hidden=!0),$(uo,n),Gt||Vs(fo("air"),t),e>=0&&(kt.style.zIndex="-1",$(kt,b(0,.24,e)),To(fo("last"),e,i1,jt));let a=String(1-b(.86,w1,e));mo.style.opacity=a,D("air").style.opacity=a}function tr(e){if(!(oe||ue||xe)){if(Me){let t=De<0?ot[ot.length-1]??(e>0?0:15):(De+e+16)%16;de[t].focus({preventScroll:!0});return}if(_e)if(e<0){if(ot.length<2)return;ot.pop(),N1(ot[ot.length-1],!0)}else Xt.has(ee)?ia():ra(It(ee)+10)}}nt.onclick=Ni;nt.onpointerenter=nt.onfocus=()=>{ho="\u8F7B\u89E6\u82B1\u675F\uFF0C\u53BB\u770B\u82B1\u6D77",bo()};nt.onpointerleave=nt.onblur=()=>{ho="",bo()};qe.onclick=()=>{_e&&!Xt.has(ee)&&tr(1)};ze.onclick=e=>{!Me||ue||xe||e.target.closest("nav")||(ft.complete?Be.length>1&&Kn(1):ft.type(1),ar())};D("endRose").onclick=W1;D("start").onclick=D("play").onclick=U1;D("full").onclick=Js;function O1(){clearTimeout(Ys),Ut.classList.contains("armed")&&(Ut.classList.remove("armed"),Lt(""))}Ut.onclick=()=>{if(Yt||Ut.classList.contains("armed")){O1(),W1();return}Ut.classList.add("armed"),Lt("\u518D\u70B9\u4E00\u6B21\u56DE\u5230\u5C01\u9762\uFF0C\u5F53\u524D\u8FDB\u5EA6\u5C06\u91CD\u7F6E",0),Ys=setTimeout(O1,3e3)};document.addEventListener("pointerdown",e=>{Ut.contains(e.target)||O1(),e.pointerType==="touch"&&!ct.panel.open&&!e.target.closest("button,.card,.ink")&&Zo()});document.addEventListener("click",e=>{ct.panel.open||ct.panel.contains(e.target)||ue&&e.detail&&!Vo.contains(e.target)&&U1()});document.addEventListener("pointermove",Zo);Vo.addEventListener("pointerleave",Zo);Vo.addEventListener("click",e=>{e.detail&&document.activeElement.blur(),Zo()});document.addEventListener("keydown",e=>{if(ct.panel.open||e.altKey||e.metaKey||e.ctrlKey)return;let t=e.code;if(t==="KeyD"&&!e.repeat&&!e.shiftKey){qi();return}if(t==="KeyG"&&!oe&&!e.repeat){ia();return}if(t==="KeyL"&&!nt.hidden&&!e.repeat){e.preventDefault(),nt.focus({preventScroll:!0});return}if(t==="Enter"&&!e.repeat&&de.includes(e.target)){e.preventDefault(),e.target.click();return}if((e.target!==Ut||!["Enter","Space"].includes(t))&&O1(),(t==="Enter"||t==="Space")&&e.target.tagName==="BUTTON"){e.repeat&&e.preventDefault();return}["KeyM","KeyF","Space","ArrowRight","ArrowLeft","Enter"].includes(t)&&(e.preventDefault(),!e.repeat&&(t==="KeyF"?Js():t==="KeyM"?Et.mute():t==="Enter"&&Me&&!ue?N1(De<0?ot[ot.length-1]??0:De):t==="Space"||t==="Enter"?U1():tr(t==="ArrowRight"?1:-1)))});document.addEventListener("visibilitychange",()=>{document.hidden&&Oe&&!ue&&U1(),lt=performance.now()});var o1,ft,or=[],Gi=typeof Intl.Segmenter=="function"?new Intl.Segmenter("zh",{granularity:"grapheme"}):null;function ji(){let e=ve.memories.map(o=>{let n=document.createElement("div");n.className="ink",n.style.visibility="hidden";let a=Xn(n,o[1]);return wt.append(n),{el:n,writer:a,size:41}}),t=e;for(;t.length;){t=t.filter(({el:o,size:n})=>n>18&&o.offsetHeight>650);for(let o of t)o.el.style.fontSize=--o.size+"px"}for(let{el:o,writer:n}of e)o.remove(),or.push({nodes:Array.from(o.childNodes),size:o.style.fontSize,writer:n})}function Xn(e,t,o=""){let n=[],a=0;e.replaceChildren(),e.classList.toggle("letter",!!o),o||e.append(D("letterhead").content.firstElementChild.cloneNode(!0));let s=Gi;function r(f,d){let u=s?Array.from(s.segment(d),p=>p.segment):Array.from(d);for(let p of u){let h=document.createElement("span");h.textContent=p,f.append(h),n.push({node:h,cost:/[，、：]/.test(p)?2:/[。？！\n]/.test(p)?3:1})}}if(o?t.replace(/\r\n?/g,`
`).split(`
`).forEach((d,u)=>{let p=document.createElement("div");d?!u&&d.length<=14&&/[：:]$/.test(d)&&(p.className="salute"):p.className="space",e.append(p),n.length&&(n[n.length-1].cost+=d?1:3),nn(p,d,r)}):r(e,t),o.trim()){let f=document.createElement("div");f.className="sign",e.append(f),r(f,o)}let c=0;n.forEach(f=>{f.begin=c,c+=f.cost}),n.forEach(f=>f.begin/=c),e.hidden=!1,e.style.fontSize="",o&&e===ze&&ea();function i(f){let d=a;for(;d<n.length&&n[d].begin<f;)d++;if(d!==a){a&&n[a-1].node.classList.remove("tip");for(let u=a;u<d;u++)n[u].node.style.visibility="visible";d>0&&d<n.length&&n[d-1].node.classList.add("tip"),a=d}}function l(){if(a){for(let{node:f}of n)f.style.visibility="",f.classList.remove("tip");a=0}}return{type:i,rewind:l,length:n.length,get complete(){return a===n.length}}}var Be=[],Io=0,B1=0;function Wi(){let e=on(ve.letter);if(e.length<2){ft=Xn(ze,ve.letter,ve.signature||" ");return}let t=document.createElement("div"),o=document.createElement("nav");t.className="sheets",e.forEach((n,a)=>{let s=document.createElement("section"),r=Xn(s,n,a===e.length-1&&ve.signature||" "),c=ve.letter.split(/\r?\n/);for(let i of s.querySelectorAll("div:not(.salute,.sign,.space)")){let l=c.findIndex(f=>f.startsWith(i.textContent));l>=0&&i.classList.add("paragraph"),l===ve.emphasis&&i.classList.add("emphasis")}s.className="leaf",t.append(s),Be.push({el:s,writer:r})}),o.innerHTML='<button id="readAll"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h20v14H2zM2 6l10 8 10-8"/></svg>\u8BFB\u6574\u5C01\u4FE1</button><div><button id="letterBack" aria-label="\u4E0A\u4E00\u9875">'+ct.arrow+'</button><output id="leafNumber"></output><button id="letterNext" aria-label="\u4E0B\u4E00\u9875">'+ct.arrow+"</button></div>",ze.append(t,o),D("readAll").onclick=()=>ct.open(),D("letterBack").onclick=()=>Kn(-1),D("letterNext").onclick=()=>Kn(1),nr(),ea()}function Y1(e){Io=e;for(let[t,o]of Be.entries())o.el.classList.toggle("current",t===e),o.el.setAttribute("aria-hidden",String(e!==t));ft=Be[e].writer,D("leafNumber").textContent=Fo(e)+" / "+String(Be.length).padStart(2,"0"),D("letterBack").disabled=e===0,D("letterNext").disabled=e===Be.length-1}function Kn(e){oe||!Me||ue||xe||Io+e<0||Io+e>=Be.length||(Y1(Io+e),B1=Qe-16.3+j1,e<0&&ft.type(1))}function nr(){if(!Be.length){ft.rewind();return}for(let e of Be)e.writer.rewind();B1=0,Y1(0)}function Ui(e){let t=Kt(e)*(Pt?b(.65,.965,q1):1);if($(ze,t),!t)return;let o=oe?ke-16.3:Math.min(Qe,e)-16.3+j1,n=oe?30:Math.min(23,Math.max(6,ft.length*.15)),a=le((o-B1)/n);if(Be.length){let s=(!oe&&Me||oe&&ke>=17.8&&ke<55)&&!ue&&!xe&&!at,r=ze.querySelector("nav");if(r.inert===s&&(r.inert=!s),D("letterNext").hidden!==oe&&(D("letterNext").hidden=D("letterBack").hidden=oe),oe){let c=le((o-.75)/38.5)*Be.length,i=Math.min(Be.length-1,Math.floor(c));i!==Io&&Y1(i),a=le((c-i)*4.3)}else a=le((o-B1)/Math.min(18,ft.length*.113))}ft.type(at?1:a),ar()}function ar(){let e=!ft.complete||Io+1<Be.length;ze.classList.toggle("writing",Me&&!ue&&!xe&&e)}function Ho(e,t,o,n,a,s,r,c=0,i=0){$(e,s),!(s<=0)&&(e.style.zIndex=String(r),e.style.transform="translate3d("+t+"px,"+o+"px,0) perspective(1800px) rotate("+a+"rad) rotateY("+c+"rad) rotateX("+i+"rad) scale("+n+")")}function Yi(e,t){let o=x(t),n=790*P(t),a=370*o,s=.057*x(e*11.3+Do*6)+.028*x(t*3+Do*4);return[960+n*.994+a*.106,520+a*.994-n*.106,.18+.037*o,s,Math.round(10+o*8)]}var sr=e=>-.033+.016*x(e*3);function qo(e,t){let o=e.firstElementChild.firstElementChild.style;o.opacity=t<=0||t>=1?"0":String(x(j*t)),o.transform="translate3d("+(t-.5)*155+"%,0,0)"}function Fn(e,t){let o=t?0:W/64,n=t?22:2.3,a=(ro-o)*-Math.expm1(-n*e);Do=(Do+o*e+a/n)%W,ro-=a,t&&ro<8e-5&&(ro=0)}function f1(e,t=0,o){let n=Math.max(0,he-r1);r1=he;let a=De>=0;if((o||oe&&!at&&e>Qe&&e<21)&&Fn(n,!0),!o&&(Me&&!xe||oe&&!at&&e===Qe)){if(a&&_o)return;Fn(n,a)}Ie.hasAttribute("aria-hidden")&&(Ie.style.zIndex="",Ie.removeAttribute("aria-hidden"),qo(de[0],0));let s=o?.view??Ge(e),r=960+s.x,c=540+s.y,i=Os((e-Qe)/(21-Qe)),l=1-b(19.28,20.69,e),f=1-Math.exp(-16*n);de.forEach((d,u)=>{let p=et(u,e,Do),{a:h,p:m}=p;if(m<=.265||u!==t&&l<=0){$(d,0);return}let[v,y,w,g,Q]=Yi(u,h),M=u===De?1:0;(u!==t||!xe)&&(so[u]+=(M-so[u])*f),Math.abs(M-so[u])<.001&&(so[u]=M);let A=so[u]*(1-i),T=w*s.scale*(1+.31*A),S=1-(1-l)*.33,L=r+s.scale*(p.x-9*A*P(h)),C=c+s.scale*(p.y-10*A*x(h)),k=b(.222,.763,m),E=.21+.79*b(.235,.94,m),H=b(.265,.52,m),R=x(u*2.42+.63),q=-.41*P(h)*k*(1-A)+(R<0?-1.29:1.29)*(1-k),G=-.44*(1-k)+.074*x(j*b(.51,.93,m)),_=(.36*R-.18)*(1-k)+.049*R*x(j*b(.35,.94,m)),V=u===De?40:A>.01?29:Q;if(o){let I=.5+.5*x(h),B=b(-2.42+.19*(1-I),-.99+.16*(1-I),o.t),Z=1+B*(.71+.46*I),N=L-r,ie=C-c;Ho(d,r+Z*(N-.16*B*ie),c+Z*(ie+.16*B*N),T*(1+B*.51),g+.13*B*P(h),1-b(.1,.96,B),V,q+B*.24*P(h),-.11*B)}else if(u!==t)Ho(d,r+(L-r)*S,c+(C-c)*S,T*E*S,g+_,H*l,V,q,G);else{let I=x(j*i);qo(d,i);let B=Nn(u)-r-s.scale*(v-960),Z=s1-c-s.scale*(y-540),N=Math.tanh(B/210),me=(16+42*Math.min(1,Math.hypot(B,Z)/500))*(.34+.66*Math.tanh((-Z+80)/150)),F=i-.27*i*(1-i),U=I*(1.23-.53*i);Ho(d,X(L,Nn(u),i)+N*I*30,X(C,s1,i)-me*I,X(T*E,a1,F),X(g+_,sr(u),i)-N*.073*U,H,i>0?35:V,q*(1-i)-N*.25*U,G-.11*U)}}),_o=Me&&!xe&&a&&!ro&&so.every((d,u)=>d===(u===De?1:0))}var Eo;function No(){Eo?.remove(),Eo=null,lo.childNodes.length&&lo.replaceChildren(),lo.hidden=!0}function Xi(e){if(No(),lo.style.fontSize=qe.style.fontSize,lo.append(...qe.childNodes),e){let t=de[ee].querySelector(".cameo");if(!t)return;Eo=t.cloneNode(!1),Eo.className="departing",Eo.getContext("2d").drawImage(t,0,0),de[ee].append(Eo)}}function Ki(e){if(lo.childNodes.length){if(e>=e1){oe&&We>=0&&de[We].classList.add("distant"),No();return}$(lo,1-b(0,.46,e))}}function la(e){ee>=0&&Xi(!0),ut.hidden=!0,ve.memories[e][2]&&(ut.innerHTML=ct.glass+(ve.memories[e][4]===4?"\u5206\u680F\u7EC6\u770B":"\u67E5\u770B\u539F\u56FE")),We=ee,ee=e,st(),de[e].classList.remove("distant");let t=or[e];o1=t.writer,o1.rewind(),qe.style.fontSize=t.size,qe.replaceChildren(...t.nodes),xe||$(Qt,1),Xt.has(e)&&o1.type(1),D("count").textContent=Fo(e)+" / 16",oa.forEach((o,n)=>{o.classList.toggle("on",oe||at?n<=e:Rt.has(n)),o.setAttribute("aria-current",String(n===e))}),!xe&&(!oe||e!==0)&&de.forEach((o,n)=>{n!==We&&n!==e&&(o.hidden=!0)})}function rr(e){let t=(1-b(.41,1.35,e))*50;qe.firstElementChild.style.clipPath="inset(-12px "+t+"%)"}function Ji(){let{kind:e,start:t}=xe,o=e==="out",n=le((he-t)/(o?.84:1.1)),a=o?1-n:n,s=X(Qe,21,a);c1(s),f1(s,ee),$(uo,1-b(19.28,20.69,s));let r=b(.47,.91,a),c=o?ke-It(ee):a;r>0&&l1(ee,We,c,he),$(Qt,r),a>.35?T1(de[ee],po[ee],b(.35,1,a)*b(.3,1.56,c),he):o&&Ie.querySelector(".cameo")?.remove(),!o&&a>.62&&rr(a),$(qe,b(.62,.99,a)),!(n<1)&&(xe=null,o?er():(ke=It(ee)+1,dt=-1,st()))}function Fs(e,t,o){let n=x(j*o),a=Nn(e),s=t?o:o+.29*o*(1-o),r=1-(t?.145:.115)*s+(t?.042:0)*n;Ho(de[e],a+(t?-(a+335):103)*s,s1+(t?-37:23)*s-(t?43:13)*n,r*a1,sr(e)+(t?-.164:.074)*s-(t?.038:0)*n,1-b(t?.77:.54,1,s),t?40:10,(t?.52:-.236)*s+(t?.146:0)*n,-(t?.156:.06)*n)}function $i(e){let t=Math.floor((e-20)/15),o=It(t),n=e-o;t!==ee&&la(t);let a=We===-1&&t===0&&oe;if(dt<o+1)if(Ki(n),a)$(uo,1-b(0,1,n)),f1(Math.min(e,21));else{let i=Os(n/e1);We>=0&&Fs(We,t>We,i),qo(de[t],i),Fs(t,t<We,1-i)}let s=oe?1-b(258.78,260,e):1;s<1&&(Ie.style.opacity=String(s)),(dt<o+1.35||s<1)&&($(Qt,a?b(.28,1.05,n):s),$(qe,b(.38,e1,n)*s),rr(n));let r=!ue&&!!ve.memories[t][2]&&n>=1&&(!oe||n<14.92)&&s>.9;ut.hidden===r&&(ut.hidden=!r);let c=Xt.has(t)?1:le((n-1)/Math.min(9,Math.max(2,o1.length*.39)));o1.type(c),c===1&&!Xt.has(t)&&(Xt.add(t),st()),!_e&&!oe&&!at&&e>=o+e1&&st()}function u1(){if(xe){Ji();return}let e=Ns();if(Oe&&oe&&e>=296.16&&e<300-_t){Oi(e);return}if(Oe&&e>=300-_t&&e<300+w1){Bi(e-300);return}let t=oe&&e>=Qe&&e<300,o=Oe?t?Math.max(Qe,e-Vi):e:-1;if(c1(!oe&&o>=20&&o<21?21:o),!(o<0)){if(!Wt.hidden){$(de[4],0);let n=b(0,.57,o);$(Wt,1-n),Wt.style.transform="translateY("+25*n+"px)"}if(o<20)$(D("dedication"),b(6,7.3,o)*(1-b(11,12,o))),$(uo,b(14.8,16.6,o)),o>=11.74&&f1(o,o<Qe||Me?-1:0);else if(o<300){let n=Math.floor((o-20)/15);(ee<0||o!==dt)&&($i(o),dt=o),T1(de[n],po[n],b(.3,1.56,o-20-15*n),he),l1(n,We,o-20-15*n,he)}else{if(ee!==-3){No(),ee=-3,st();for(let c of[...de,Qt,gt,qe,uo])$(c,0)}let n=o-300;kt.style.zIndex="";let a=n<1.83?String(b(w1,1.83,n)):"";mo.style.opacity=a,D("air").style.opacity=a,$(gt,0),$(kt,b(0,.35,n)),To(fo("last"),n,i1,jt);let s=D("ending"),r=b(Bt.start,Bt.full,n);$(s,r),s.style.transform="translateY("+10*(1-r)+"px)",s.style.setProperty("--stroke",String(b(Bt.start+.8,Bt.full+.48,n)))}}}function ir(){c1(n1),To(fo("last"),Bt.duration+he-ta,i1,jt)}function Jn(e){let t=Math.max(0,(e-lt)/1e3);if(Yt){ue||document.hidden?lt=e:t>=.015&&(io[F1++%io.length]=t*1e3,he+=t,lt=e,ir()),requestAnimationFrame(Jn);return}if(lt=e,G1&&!ue&&!Yt&&!document.hidden&&!ct.panel.open&&!D("custom")?.open){if(t>0&&(io[F1++%io.length]=t*1e3),he+=t,Me&&!xe&&(j1+=t),Oe&&!xe&&!Me){let o=oe?Zn:ee>=0?It(ee+1)-1e-5:ke<20?Qe:n1,n=ke+t;ke=o-n<1e-9?o:n,!oe&&ke===Qe&&er()}u1(),co>0&&he>=co&&(co=0,bo()),Oe&&(Et.tick(Me||xe?20:Ns(),ee),oe&&Z1!==Math.floor(ke)&&Ks()),ke===(oe?Zn:n1)&&(Yt=!0,ta=he,st())}requestAnimationFrame(Jn)}async function ca(e){let t=new Image;return t.src=e,await t.decode(),t}async function el(e,t){let o=String(e+1).padStart(2,"0");for(let n of t[2]?[t[2]]:["jpg","jpeg","png","webp"].map(a=>"photos/"+o+"."+a))try{let a=await ca(n);a.alt=t[0];let s=de[e].firstChild,r=a.naturalWidth/a.naturalHeight;if(s.style.backgroundImage="none",t[3]&&t[3]!=="contain")a.style.objectPosition=t[3];else if(t[3]==="contain"||r<1.22||r>1.85){let c=document.createElement("canvas");c.width=120,c.height=80;let i=c.getContext("2d"),l=Math.max(168,128*r),f=l/r;i.filter="blur(8px)",i.drawImage(a,(120-l)/2,(80-f)/2,l,f),i.fillStyle="rgba(245,222,209,.18)",i.fillRect(0,0,120,80),s.style.background="center/cover url("+c.toDataURL()+")",a.style.objectFit="contain"}if(a.naturalWidth>1480||a.naturalHeight>1480){let c=Math.min(1450/a.naturalWidth,1100/a.naturalHeight),i=document.createElement("canvas");i.width=Math.round(c*a.naturalWidth),i.height=Math.round(c*a.naturalHeight);let l=i.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(a,0,0,i.width,i.height);let f=await new Promise(d=>i.toBlob(d,"image/jpeg",.94));f&&(a.src=URL.createObjectURL(f),await a.decode()),i.width=0}return s.append(a),!0}catch{}return!1}function Zs(e){W1();let t=Math.max(1,Be.length);e>=2&&e<2+t?(Be.length&&Y1(e-2),e=2):e>=2+t&&(e-=t-1),Lt(""),e!==0&&(Oe=!0,ke=e===1?7.8:e===2?Qe:e<19?It(e-3)+11:n1,he=ke,D("cards").style.zIndex="",D("cards").removeAttribute("aria-hidden")),u1()}async function tl(){if(W1(),!ve||!Array.isArray(ve.memories)||ve.memories.length!==16)throw Error("\u8BF7\u68C0\u67E5\u300C\u6545\u4E8B.js\u300D\uFF0C\u9700\u8981 16 \u7EC4\u7167\u7247\u914D\u6587\u3002");document.title=ve.title||"\u7C89\u84DD\u661F\u6CB3",D("ending").textContent=ve.ending,D("dedication").textContent="\u9001\u7ED9"+ve.name,ve.memories.forEach((l,f)=>{let d=document.createElement("div");d.className=f?"card distant":"card",d.dataset.mount=as(po[f]),ns(d,po[f]),d.innerHTML='<div class="pic"><i class="sheen"></i></div><div class="caption"></div><i class="tape"></i><i class="rim"></i>',l[4]===4&&(d.firstChild.dataset.number=Fo(f)),d.firstChild.style.backgroundPosition=(f%4*102+1)/308*100+"% "+(Math.floor(f/4)*102+1)/308*100+"%",d.children[1].textContent=l[0],D("cards").append(d),de.push(d),d.hidden=!0,Zi(d,f)}),$n.append(Un,Mt);let e=Ia(),t=na?null:aa(),o=at?null:Ps(kt),[n]=await Promise.all(["cats","sky","album"].map(l=>ca(window.inlineAssets?.[l]||"assets/"+l+".png")));l1=cs(Un,n),l1(0,-1,0,0);let a=[],s=0;async function r(){for(;s<ve.memories.length;){let l=s++,f=ve.memories[l];a[l]=window.demoOnly&&!f[2]?!1:await el(l,f)}}await Promise.all([r(),r()]);let c=a.flatMap((l,f)=>l?[]:[f+1]);c.length>0&&c.length<16&&($o="\u4EE5\u4E0B\u7167\u7247\u4F7F\u7528\u793A\u4F8B\u56FE\uFF1A"+c.join("\u3001")),c.length===16&&ve.memories.some(l=>l[2])&&($o="\u672A\u627E\u5230\u6307\u5B9A\u7167\u7247\uFF0C\u5F53\u524D\u4E3A\u793A\u4F8B\u76F8\u518C"),$o&&Lt($o,0),await Promise.all([e,t,o]),window.revealCover(),await window.songReady,await document.fonts.ready,ji(),Wi(),$(ze,0),$s();let i=window;if(i.getProofPage){_1("#start span").textContent="\u8F7B\u89E6\u73AB\u7470",D("start").disabled=!1,i.proofAt=Zs,Zs(i.getProofPage());return}u1(),_1("#start span").textContent="\u8F7B\u89E6\u73AB\u7470",D("start").disabled=!1,D("customize")&&(D("customize").disabled=!1),G1=!0,lt=performance.now(),requestAnimationFrame(Jn)}tl().catch(e=>{window.loadFailed(e)});})();
