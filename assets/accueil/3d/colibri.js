// Colibri Kolya, entièrement dessiné en vectoriel : chaque plume est une forme animée.
window.Colibri=T=>{
const U=(x,y)=>[(x-141.7)/242,(78.3-y)/242],mix=(a,b,k)=>a+(b-a)*k,bird=new T.Group(),col=h=>new T.Color(h);
const SEG=22;
// plumes : [xBase,yBase, xPointe,yPointe, largeur, courbure, clair, foncé]
const fan=(list,order,pivot)=>{const n=list.length,V=(SEG+1)*6,pos=new Float32Array(n*V*3),c=new Float32Array(n*V*3),ix=[];
 list.forEach((f,j)=>{const A=col(f[6]),B=col(f[7]);for(let i=0;i<=SEG;i++){const o=(j*(SEG+1)+i)*6;
   [A,A,A,A,B,B].forEach((k,m)=>{c[(o+m)*3]=k.r;c[(o+m)*3+1]=k.g;c[(o+m)*3+2]=k.b});
   if(i<SEG)for(const m of[0,2,4])ix.push(o+m,o+m+1,o+m+6,o+m+1,o+m+7,o+m+6)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(c,3));g.setIndex(ix);
 const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,depthTest:false,depthWrite:false,transparent:true}));m.frustumCulled=false;m.renderOrder=order;bird.add(m);
 const P=U(...pivot),L=list.map(f=>{const b=U(f[0],f[1]),t=U(f[2],f[3]);return{b,l:Math.hypot(t[0]-b[0],t[1]-b[1]),a:Math.atan2(t[1]-b[1],t[0]-b[0]),w:f[4]/242,k:f[5]}});
 let mid=0;L.forEach(f=>{if(f.a<0)f.a+=Math.PI*2;mid+=f.a/L.length});
 // ph : phase, amp : amplitude, sp : variation d'ouverture, lag : souplesse
 return(ph,amp,sp,lag)=>{L.forEach((f,j)=>{const open=1+sp*Math.cos(ph-.5),base=mid+(f.a-mid)*open,root=Math.sin(ph)*amp,cr=Math.cos(root),sr=Math.sin(root),bx=f.b[0]-P[0],by=f.b[1]-P[1];
   let x=P[0]+bx*cr-by*sr,y=P[1]+bx*sr+by*cr;const ds=f.l*(1-.16*Math.abs(Math.sin(ph))*(amp>.2?1:0))/SEG;
   for(let i=0;i<=SEG;i++){const s=i/SEG,an=base+Math.sin(ph-lag*s)*amp+f.k*(s-.4);if(i){x+=Math.cos(an)*ds;y+=Math.sin(an)*ds}
    const h=f.w*Math.pow(Math.min(1,s/.5+.12),.8)*(s>.56?Math.pow(Math.max(0,1-Math.pow((s-.56)/.44,2.1)),.72):1),nx=-Math.sin(an),ny=Math.cos(an),r=0,o=(j*(SEG+1)+i)*18;
    [-h*.92,-r,-r,r,r,h*1.06].forEach((d,m)=>{pos[o+m*3]=x+nx*d;pos[o+m*3+1]=y+ny*d;pos[o+m*3+2]=0})}});g.attributes.position.needsUpdate=true}};
// aile arrière
const back=fan([[143,80,86,52,8,.1,'#1d8a66','#0d5a44'],[142,77,80,38,8.5,.1,'#27996f','#126b50'],[142,74,75,20,8.5,.08,'#1b9470','#0f6a50'],[142,71,74,2,8,.06,'#74c795','#3a9f74']],1,[142,78]);
// queue
const tail=fan([[121,154,141,208,7,-.18,'#1f9a72','#0e5a44'],[119,155,122,230,8,-.05,'#23956d','#0f5c46'],[117,156,110,222,7.5,.05,'#a6d655','#6f9f36'],[114,157,98,240,8,.1,'#9ccc4c','#6c9c34'],[111,158,83,219,7.5,.2,'#b2d968','#7fae42']],2,[115,150]);
// corps
const K=8,X0=78,Y0=22,cw=176,ch=166,cv=document.createElement('canvas');cv.width=cw*K;cv.height=ch*K;const c=cv.getContext('2d');c.scale(K,K);c.translate(-X0,-Y0);
const fill=(d,f)=>{const p=new Path2D(d);c.fillStyle=f;c.fill(p);return p};
const dark=fill('M203 37C192 39 180 43 174 52C168 60 166 64 160 70L141 78L130 104C118 120 112 134 108 148C104 160 97 171 90.5 183C99 176 109 168 119 162.5C124 160 128 157 133 154C152 143 172 128 178 105C182 92 181.5 84 184 75C187 62 194 53 204 46C207 43 210 41 212 39Z','#14553f');
fill('M126 108C117 120 111 134 106 150C114 139 125 125 139 112Z','#86b552');
const belly=fill('M166 64C168 72 172 76.500 178 79C179 92 175 105 166 115.500C151 133 128 143 103.500 157.500C107 146 113 135 122 126C141 108 160 90 166 64Z','#7cc46a');
c.save();c.clip(belly);fill('M166 64C163 88 146 108 124 126C112 138 106 148 100 160L146 142C168 120 178 100 171 72Z','#4fa865');c.restore();
const gorge=new Path2D('M179 46C171 53 168 60 166 65C168 72 172 77 178 79.500C182 80 183 78 184 75C187 62 194 53 204 46C197 41 187 42 179 46Z');c.fillStyle='#1a6b50';c.fill(gorge);
const crown=fill('M136.500 76C144 64 150 46 161 37C172 27 192 26 204.500 37C194 38.500 184 41 179 46C170 53 168 62 160 71C154 77 148 79.500 142 81Z','#8cc145');
// bec
fill('M200 38.200C214 34 236 30.600 250.500 33.100C251.500 33.400 251.300 34.100 250 34.300C234 36.500 216 39 204 46C200 44 199 41 200 38.200Z','#0f4535');
// oeil
const dot=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill()};dot(185,43,6.5,'#fbfdf4');dot(185.4,43,4.3,'#0b0d0b');dot(186.9,41.4,1.35,'#fff');
const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const a=U(X0,Y0),b=U(X0+cw,Y0+ch),pg=new T.PlaneGeometry(b[0]-a[0],a[1]-b[1]);pg.translate((a[0]+b[0])/2,(a[1]+b[1])/2,0);
const bm=new T.Mesh(pg,new T.MeshBasicMaterial({map:tx,transparent:true,depthTest:false,depthWrite:false}));bm.renderOrder=3;bird.add(bm);
// aile avant : rémiges puis couvertures
const front=fan([[150,90,124,118,9,-.1,'#1f7d5c','#0d503d'],[150,89,102,119,10,-.05,'#1a7556','#0c4a38'],[150,88,77,107,10.5,0,'#228563','#0e5441'],[150,87,52,89,10.5,.04,'#1c7a5a','#0d4f3d'],[150,86,31,69,10.5,.06,'#5cc095','#2c8e67'],[150,85,14,50,10.5,.07,'#229570','#0f6049'],[150,83,0,31,10,.08,'#33b88b','#178461'],
 [152,91,117,104,7,0,'#23906a','#11644c'],[152,90,100,95,7.5,.03,'#2a9c74','#136b51'],[152,88,92,82,7.5,.05,'#37ae82','#197b5c'],[152,86,90,68,7.5,.06,'#46bd8f','#1f8a67'],
 [154,90,128,96,5.5,0,'#6cc46c','#348f56'],[154,88,118,86,6,.03,'#83d070','#419c58'],[154,86,119,76,6,.05,'#a0dc72','#58ab55']],4,[152,86]);
const upd=(t,amp=1)=>{const p=t*27;back(p-.5,.42*amp,.1,1.1);front(p,.5*amp,.12,1.25);tail(t*3,.05,.12,.8)};upd(0);
return{bird,upd}};
