const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Drive-BayqIgx3.js","./index-BkmGJkvX.js","./index-D4CMQWKt.css","./weather-DUJ5Ex9n.js","./drive-BYG7Sdz9.js","./Effects-CW2Dvqmu.js"])))=>i.map(i=>d[i]);
import{r as l,j as r,c as gr,a as pe,q as _e,g as vr,b as Ft,d as Ie,u as br,_ as Ht,e as V,p as wr}from"./index-BkmGJkvX.js";import{e as Nt,u as Mr,a as jr,c as Sr,b as Er,i as Pr,E as Ar,B as _r,d as Cr,T as zr,f as xe,g as O,V as E,D as ze,h as Ne,P as Vt,O as Xt,R as $t,I as Rr,F as ht,j as Ke,k as Ee,W as Lr,l as rt,S as Yt,m as Re,U as pt,n as mt,M as Or,o as ye,L as Tr,p as me,q as ne,C as k,A as Ge,r as Ir,t as $e,w as H,Q as ke,s as nt,v as et,x as Pe,y as Gr,z as qt,G as Zt,H as y,J as kr,K as Dr,N as Br,X as Ur}from"./weather-DUJ5Ex9n.js";function xt(e,t){let n;return(...a)=>{window.clearTimeout(n),n=window.setTimeout(()=>e(...a),t)}}function Wr({debounce:e,scroll:t,polyfill:n,offsetSize:a}={debounce:0,scroll:!1,offsetSize:!1}){const i=n||(typeof window>"u"?class{}:window.ResizeObserver);if(!i)throw new Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");const[c,h]=l.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),s=l.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:c,orientationHandler:null}),d=e?typeof e=="number"?e:e.scroll:null,p=e?typeof e=="number"?e:e.resize:null,f=l.useRef(!1);l.useEffect(()=>(f.current=!0,()=>void(f.current=!1)));const[u,o,m]=l.useMemo(()=>{const g=()=>{if(!s.current.element)return;const{left:j,top:b,width:S,height:N,bottom:I,right:D,x:T,y:w}=s.current.element.getBoundingClientRect(),P={left:j,top:b,width:S,height:N,bottom:I,right:D,x:T,y:w};s.current.element instanceof HTMLElement&&a&&(P.height=s.current.element.offsetHeight,P.width=s.current.element.offsetWidth),Object.freeze(P),f.current&&!Vr(s.current.lastBounds,P)&&h(s.current.lastBounds=P)};return[g,p?xt(g,p):g,d?xt(g,d):g]},[h,a,d,p]);function x(){s.current.scrollContainers&&(s.current.scrollContainers.forEach(g=>g.removeEventListener("scroll",m,!0)),s.current.scrollContainers=null),s.current.resizeObserver&&(s.current.resizeObserver.disconnect(),s.current.resizeObserver=null),s.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",s.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",s.current.orientationHandler))}function v(){s.current.element&&(s.current.resizeObserver=new i(m),s.current.resizeObserver.observe(s.current.element),t&&s.current.scrollContainers&&s.current.scrollContainers.forEach(g=>g.addEventListener("scroll",m,{capture:!0,passive:!0})),s.current.orientationHandler=()=>{m()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",s.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",s.current.orientationHandler))}const M=g=>{!g||g===s.current.element||(x(),s.current.element=g,s.current.scrollContainers=Qt(g),v())};return Hr(m,!!t),Fr(o),l.useEffect(()=>{x(),v()},[t,m,o]),l.useEffect(()=>x,[]),[M,c,u]}function Fr(e){l.useEffect(()=>{const t=e;return window.addEventListener("resize",t),()=>void window.removeEventListener("resize",t)},[e])}function Hr(e,t){l.useEffect(()=>{if(t){const n=e;return window.addEventListener("scroll",n,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",n,!0)}},[e,t])}function Qt(e){const t=[];if(!e||e===document.body)return t;const{overflow:n,overflowX:a,overflowY:i}=window.getComputedStyle(e);return[n,a,i].some(c=>c==="auto"||c==="scroll")&&t.push(e),[...t,...Qt(e.parentElement)]}const Nr=["x","y","top","bottom","left","right","width","height"],Vr=(e,t)=>Nr.every(n=>e[n]===t[n]);var Xr=Object.defineProperty,$r=Object.defineProperties,Yr=Object.getOwnPropertyDescriptors,yt=Object.getOwnPropertySymbols,qr=Object.prototype.hasOwnProperty,Zr=Object.prototype.propertyIsEnumerable,gt=(e,t,n)=>t in e?Xr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,vt=(e,t)=>{for(var n in t||(t={}))qr.call(t,n)&&gt(e,n,t[n]);if(yt)for(var n of yt(t))Zr.call(t,n)&&gt(e,n,t[n]);return e},Qr=(e,t)=>$r(e,Yr(t)),bt,wt;typeof window<"u"&&((bt=window.document)!=null&&bt.createElement||((wt=window.navigator)==null?void 0:wt.product)==="ReactNative")?l.useLayoutEffect:l.useEffect;function Jt(e,t,n){if(!e)return;if(n(e)===!0)return e;let a=e.child;for(;a;){const i=Jt(a,t,n);if(i)return i;a=a.sibling}}function Kt(e){try{return Object.defineProperties(e,{_currentRenderer:{get(){return null},set(){}},_currentRenderer2:{get(){return null},set(){}}})}catch{return e}}const Mt=console.error;console.error=function(){const e=[...arguments].join("");if(e!=null&&e.startsWith("Warning:")&&e.includes("useContext")){console.error=Mt;return}return Mt.apply(this,arguments)};const st=Kt(l.createContext(null));class er extends l.Component{render(){return l.createElement(st.Provider,{value:this._reactInternals},this.props.children)}}function Jr(){const e=l.useContext(st);if(e===null)throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");const t=l.useId();return l.useMemo(()=>{for(const a of[e,e==null?void 0:e.alternate]){if(!a)continue;const i=Jt(a,!1,c=>{let h=c.memoizedState;for(;h;){if(h.memoizedState===t)return!0;h=h.next}});if(i)return i}},[e,t])}function Kr(){const e=Jr(),[t]=l.useState(()=>new Map);t.clear();let n=e;for(;n;){if(n.type&&typeof n.type=="object"){const i=n.type._context===void 0&&n.type.Provider===n.type?n.type:n.type._context;i&&i!==st&&!t.has(i)&&t.set(i,l.useContext(Kt(i)))}n=n.return}return t}function en(){const e=Kr();return l.useMemo(()=>Array.from(e.keys()).reduce((t,n)=>a=>l.createElement(t,null,l.createElement(n.Provider,Qr(vt({},a),{value:e.get(n)}))),t=>l.createElement(er,vt({},t))),[e])}const tn=l.forwardRef(function({children:t,fallback:n,resize:a,style:i,gl:c,events:h=Er,eventSource:s,eventPrefix:d,shadows:p,linear:f,flat:u,legacy:o,orthographic:m,frameloop:x,dpr:v,performance:M,raycaster:g,camera:j,scene:b,onPointerMissed:S,onCreated:N,...I},D){l.useMemo(()=>Nt(zr),[]);const T=en(),[w,P]=Wr({scroll:!0,debounce:{scroll:50,resize:0},...a}),_=l.useRef(null),se=l.useRef(null);l.useImperativeHandle(D,()=>_.current);const oe=Mr(S),[R,B]=l.useState(!1),[K,C]=l.useState(!1);if(R)throw R;if(K)throw K;const Z=l.useRef(null);jr(()=>{const $=_.current;P.width>0&&P.height>0&&$&&(Z.current||(Z.current=Sr($)),Z.current.configure({gl:c,events:h,shadows:p,linear:f,flat:u,legacy:o,orthographic:m,frameloop:x,dpr:v,performance:M,raycaster:g,camera:j,scene:b,size:P,onPointerMissed:(...A)=>oe.current==null?void 0:oe.current(...A),onCreated:A=>{A.events.connect==null||A.events.connect(s?Pr(s)?s.current:s:se.current),d&&A.setEvents({compute:(Q,G)=>{const Y=Q[d+"X"],z=Q[d+"Y"];G.pointer.set(Y/G.size.width*2-1,-(z/G.size.height)*2+1),G.raycaster.setFromCamera(G.pointer,G.camera)}}),N==null||N(A)}}),Z.current.render(r.jsx(T,{children:r.jsx(Ar,{set:C,children:r.jsx(l.Suspense,{fallback:r.jsx(_r,{set:B}),children:t??null})})})))}),l.useEffect(()=>{const $=_.current;if($)return()=>Cr($)},[]);const X=s?"none":"auto";return r.jsx("div",{ref:se,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:X,...i},...I,children:r.jsx("div",{ref:w,style:{width:"100%",height:"100%"},children:r.jsx("canvas",{ref:_,style:{display:"block"},children:n})})})}),rn=l.forwardRef(function(t,n){return r.jsx(er,{children:r.jsx(tn,{...t,ref:n})})});function Ce(){return Ce=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ce.apply(null,arguments)}const De=new E,ot=new E,nn=new E,jt=new Ne;function sn(e,t,n){const a=De.setFromMatrixPosition(e.matrixWorld);a.project(t);const i=n.width/2,c=n.height/2;return[a.x*i+i,-(a.y*c)+c]}function on(e,t){const n=De.setFromMatrixPosition(e.matrixWorld),a=ot.setFromMatrixPosition(t.matrixWorld),i=n.sub(a),c=t.getWorldDirection(nn);return i.angleTo(c)>Math.PI/2}function an(e,t,n,a){const i=De.setFromMatrixPosition(e.matrixWorld),c=i.clone();c.project(t),jt.set(c.x,c.y),n.setFromCamera(jt,t);const h=n.intersectObjects(a,!0);if(h.length){const s=h[0].distance;return i.distanceTo(n.ray.origin)<s}return!0}function cn(e,t){if(t instanceof Xt)return t.zoom;if(t instanceof Vt){const n=De.setFromMatrixPosition(e.matrixWorld),a=ot.setFromMatrixPosition(t.matrixWorld),i=t.fov*Math.PI/180,c=n.distanceTo(a);return 1/(2*Math.tan(i/2)*c)}else return 1}function ln(e,t,n){if(t instanceof Vt||t instanceof Xt){const a=De.setFromMatrixPosition(e.matrixWorld),i=ot.setFromMatrixPosition(t.matrixWorld),c=a.distanceTo(i),h=(n[1]-n[0])/(t.far-t.near),s=n[1]-h*t.far;return Math.round(h*c+s)}}const tt=e=>Math.abs(e)<1e-10?0:e;function tr(e,t,n=""){let a="matrix3d(";for(let i=0;i!==16;i++)a+=tt(t[i]*e.elements[i])+(i!==15?",":")");return n+a}const un=(e=>t=>tr(t,e))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),dn=(e=>(t,n)=>tr(t,e(n),"translate(-50%,-50%)"))(e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1]);function fn(e){return e&&typeof e=="object"&&"current"in e}const hn=l.forwardRef(({children:e,eps:t=.001,style:n,className:a,prepend:i,center:c,fullscreen:h,portal:s,distanceFactor:d,sprite:p=!1,transform:f=!1,occlude:u,onOcclude:o,castShadow:m,receiveShadow:x,material:v,geometry:M,zIndexRange:g=[16777271,0],calculatePosition:j=sn,as:b="div",wrapperClass:S,pointerEvents:N="auto",...I},D)=>{const{gl:T,camera:w,scene:P,size:_,raycaster:se,events:oe,viewport:R}=xe(),[B]=l.useState(()=>document.createElement(b)),K=l.useRef(),C=l.useRef(null),Z=l.useRef(0),X=l.useRef([0,0]),$=l.useRef(null),A=l.useRef(null),Q=(s==null?void 0:s.current)||oe.connected||T.domElement.parentNode,G=l.useRef(null),Y=l.useRef(!1),z=l.useMemo(()=>u&&u!=="blending"||Array.isArray(u)&&u.length&&fn(u[0]),[u]);l.useLayoutEffect(()=>{const q=T.domElement;u&&u==="blending"?(q.style.zIndex=`${Math.floor(g[0]/2)}`,q.style.position="absolute",q.style.pointerEvents="none"):(q.style.zIndex=null,q.style.position=null,q.style.pointerEvents=null)},[u]),l.useLayoutEffect(()=>{if(C.current){const q=K.current=gr(B);if(P.updateMatrixWorld(),f)B.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{const L=j(C.current,w,_);B.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${L[0]}px,${L[1]}px,0);transform-origin:0 0;`}return Q&&(i?Q.prepend(B):Q.appendChild(B)),()=>{Q&&Q.removeChild(B),q.unmount()}}},[Q,f]),l.useLayoutEffect(()=>{S&&(B.className=S)},[S]);const J=l.useMemo(()=>f?{position:"absolute",top:0,left:0,width:_.width,height:_.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:c?"translate3d(-50%,-50%,0)":"none",...h&&{top:-_.height/2,left:-_.width/2,width:_.width,height:_.height},...n},[n,c,h,_,f]),Ve=l.useMemo(()=>({position:"absolute",pointerEvents:N}),[N]);l.useLayoutEffect(()=>{if(Y.current=!1,f){var q;(q=K.current)==null||q.render(l.createElement("div",{ref:$,style:J},l.createElement("div",{ref:A,style:Ve},l.createElement("div",{ref:D,className:a,style:n,children:e}))))}else{var L;(L=K.current)==null||L.render(l.createElement("div",{ref:D,style:J,className:a,children:e}))}});const ge=l.useRef(!0);O(q=>{if(C.current){w.updateMatrixWorld(),C.current.updateWorldMatrix(!0,!1);const L=f?X.current:j(C.current,w,_);if(f||Math.abs(Z.current-w.zoom)>t||Math.abs(X.current[0]-L[0])>t||Math.abs(X.current[1]-L[1])>t){const le=on(C.current,w);let ie=!1;z&&(Array.isArray(u)?ie=u.map(ue=>ue.current):u!=="blending"&&(ie=[P]));const Oe=ge.current;if(ie){const ue=an(C.current,w,se,ie);ge.current=ue&&!le}else ge.current=!le;Oe!==ge.current&&(o?o(!ge.current):B.style.display=ge.current?"block":"none");const Be=Math.floor(g[0]/2),dr=u?z?[g[0],Be]:[Be-1,0]:g;if(B.style.zIndex=`${ln(C.current,w,dr)}`,f){const[ue,dt]=[_.width/2,_.height/2],Xe=w.projectionMatrix.elements[5]*dt,{isOrthographicCamera:ft,top:fr,left:hr,bottom:pr,right:mr}=w,xr=un(w.matrixWorldInverse),yr=ft?`scale(${Xe})translate(${tt(-(mr+hr)/2)}px,${tt((fr+pr)/2)}px)`:`translateZ(${Xe}px)`;let de=C.current.matrixWorld;p&&(de=w.matrixWorldInverse.clone().transpose().copyPosition(de).scale(C.current.scale),de.elements[3]=de.elements[7]=de.elements[11]=0,de.elements[15]=1),B.style.width=_.width+"px",B.style.height=_.height+"px",B.style.perspective=ft?"":`${Xe}px`,$.current&&A.current&&($.current.style.transform=`${yr}${xr}translate(${ue}px,${dt}px)`,A.current.style.transform=dn(de,1/((d||10)/400)))}else{const ue=d===void 0?1:cn(C.current,w)*d;B.style.transform=`translate3d(${L[0]}px,${L[1]}px,0) scale(${ue})`}X.current=L,Z.current=w.zoom}}if(!z&&G.current&&!Y.current)if(f){if($.current){const L=$.current.children[0];if(L!=null&&L.clientWidth&&L!=null&&L.clientHeight){const{isOrthographicCamera:le}=w;if(le||M)I.scale&&(Array.isArray(I.scale)?I.scale instanceof E?G.current.scale.copy(I.scale.clone().divideScalar(1)):G.current.scale.set(1/I.scale[0],1/I.scale[1],1/I.scale[2]):G.current.scale.setScalar(1/I.scale));else{const ie=(d||10)/400,Oe=L.clientWidth*ie,Be=L.clientHeight*ie;G.current.scale.set(Oe,Be,1)}Y.current=!0}}}else{const L=B.children[0];if(L!=null&&L.clientWidth&&L!=null&&L.clientHeight){const le=1/R.factor,ie=L.clientWidth*le,Oe=L.clientHeight*le;G.current.scale.set(ie,Oe,1),Y.current=!0}G.current.lookAt(q.camera.position)}});const ut=l.useMemo(()=>({vertexShader:f?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[f]);return l.createElement("group",Ce({},I,{ref:C}),u&&!z&&l.createElement("mesh",{castShadow:m,receiveShadow:x,ref:G},M||l.createElement("planeGeometry",null),v||l.createElement("shaderMaterial",{side:ze,vertexShader:ut.vertexShader,fragmentShader:ut.fragmentShader})))}),rr=parseInt($t.replace(/\D+/g,"")),nr=rr>=125?"uv1":"uv2",St=new rt,Ue=new E;class it extends Rr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new ht(t,3)),this.setAttribute("uv",new ht(n,2))}applyMatrix4(t){const n=this.attributes.instanceStart,a=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(t),a.applyMatrix4(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let n;t instanceof Float32Array?n=t:Array.isArray(t)&&(n=new Float32Array(t));const a=new Ke(n,6,1);return this.setAttribute("instanceStart",new Ee(a,3,0)),this.setAttribute("instanceEnd",new Ee(a,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t,n=3){let a;t instanceof Float32Array?a=t:Array.isArray(t)&&(a=new Float32Array(t));const i=new Ke(a,n*2,1);return this.setAttribute("instanceColorStart",new Ee(i,n,0)),this.setAttribute("instanceColorEnd",new Ee(i,n,n)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Lr(t.geometry)),this}fromLineSegments(t){const n=t.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rt);const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;t!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(t),St.setFromBufferAttribute(n),this.boundingBox.union(St))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(t!==void 0&&n!==void 0){const a=this.boundingSphere.center;this.boundingBox.getCenter(a);let i=0;for(let c=0,h=t.count;c<h;c++)Ue.fromBufferAttribute(t,c),i=Math.max(i,a.distanceToSquared(Ue)),Ue.fromBufferAttribute(n,c),i=Math.max(i,a.distanceToSquared(Ue));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}}class sr extends it{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const n=t.length-3,a=new Float32Array(2*n);for(let i=0;i<n;i+=3)a[2*i]=t[i],a[2*i+1]=t[i+1],a[2*i+2]=t[i+2],a[2*i+3]=t[i+3],a[2*i+4]=t[i+4],a[2*i+5]=t[i+5];return super.setPositions(a),this}setColors(t,n=3){const a=t.length-n,i=new Float32Array(2*a);if(n===3)for(let c=0;c<a;c+=n)i[2*c]=t[c],i[2*c+1]=t[c+1],i[2*c+2]=t[c+2],i[2*c+3]=t[c+3],i[2*c+4]=t[c+4],i[2*c+5]=t[c+5];else for(let c=0;c<a;c+=n)i[2*c]=t[c],i[2*c+1]=t[c+1],i[2*c+2]=t[c+2],i[2*c+3]=t[c+3],i[2*c+4]=t[c+4],i[2*c+5]=t[c+5],i[2*c+6]=t[c+6],i[2*c+7]=t[c+7];return super.setColors(i,n),this}fromLine(t){const n=t.geometry;return this.setPositions(n.attributes.position.array),this}}class at extends Re{constructor(t){super({type:"LineMaterial",uniforms:pt.clone(pt.merge([mt.common,mt.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ne(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${rr>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(n){this.uniforms.diffuse.value=n}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(n){n===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(n){this.uniforms.linewidth.value=n}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(n){!!n!="USE_DASH"in this.defines&&(this.needsUpdate=!0),n===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(n){this.uniforms.dashScale.value=n}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(n){this.uniforms.dashSize.value=n}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(n){this.uniforms.dashOffset.value=n}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(n){this.uniforms.gapSize.value=n}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(n){this.uniforms.opacity.value=n}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(n){this.uniforms.resolution.value.copy(n)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(n){!!n!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),n===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(t)}}const Ye=new ye,Et=new E,Pt=new E,U=new ye,W=new ye,ee=new ye,qe=new E,Ze=new me,F=new Tr,At=new E,We=new rt,Fe=new Yt,te=new ye;let re,he;function _t(e,t,n){return te.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),te.multiplyScalar(1/te.w),te.x=he/n.width,te.y=he/n.height,te.applyMatrix4(e.projectionMatrixInverse),te.multiplyScalar(1/te.w),Math.abs(Math.max(te.x,te.y))}function pn(e,t){const n=e.matrixWorld,a=e.geometry,i=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,i.count);for(let s=0,d=h;s<d;s++){F.start.fromBufferAttribute(i,s),F.end.fromBufferAttribute(c,s),F.applyMatrix4(n);const p=new E,f=new E;re.distanceSqToSegment(F.start,F.end,f,p),f.distanceTo(p)<he*.5&&t.push({point:f,pointOnLine:p,distance:re.origin.distanceTo(f),object:e,face:null,faceIndex:s,uv:null,[nr]:null})}}function mn(e,t,n){const a=t.projectionMatrix,c=e.material.resolution,h=e.matrixWorld,s=e.geometry,d=s.attributes.instanceStart,p=s.attributes.instanceEnd,f=Math.min(s.instanceCount,d.count),u=-t.near;re.at(1,ee),ee.w=1,ee.applyMatrix4(t.matrixWorldInverse),ee.applyMatrix4(a),ee.multiplyScalar(1/ee.w),ee.x*=c.x/2,ee.y*=c.y/2,ee.z=0,qe.copy(ee),Ze.multiplyMatrices(t.matrixWorldInverse,h);for(let o=0,m=f;o<m;o++){if(U.fromBufferAttribute(d,o),W.fromBufferAttribute(p,o),U.w=1,W.w=1,U.applyMatrix4(Ze),W.applyMatrix4(Ze),U.z>u&&W.z>u)continue;if(U.z>u){const b=U.z-W.z,S=(U.z-u)/b;U.lerp(W,S)}else if(W.z>u){const b=W.z-U.z,S=(W.z-u)/b;W.lerp(U,S)}U.applyMatrix4(a),W.applyMatrix4(a),U.multiplyScalar(1/U.w),W.multiplyScalar(1/W.w),U.x*=c.x/2,U.y*=c.y/2,W.x*=c.x/2,W.y*=c.y/2,F.start.copy(U),F.start.z=0,F.end.copy(W),F.end.z=0;const v=F.closestPointToPointParameter(qe,!0);F.at(v,At);const M=ne.lerp(U.z,W.z,v),g=M>=-1&&M<=1,j=qe.distanceTo(At)<he*.5;if(g&&j){F.start.fromBufferAttribute(d,o),F.end.fromBufferAttribute(p,o),F.start.applyMatrix4(h),F.end.applyMatrix4(h);const b=new E,S=new E;re.distanceSqToSegment(F.start,F.end,S,b),n.push({point:S,pointOnLine:b,distance:re.origin.distanceTo(S),object:e,face:null,faceIndex:o,uv:null,[nr]:null})}}}class or extends Or{constructor(t=new it,n=new at({color:Math.random()*16777215})){super(t,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,n=t.attributes.instanceStart,a=t.attributes.instanceEnd,i=new Float32Array(2*n.count);for(let h=0,s=0,d=n.count;h<d;h++,s+=2)Et.fromBufferAttribute(n,h),Pt.fromBufferAttribute(a,h),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Et.distanceTo(Pt);const c=new Ke(i,2,1);return t.setAttribute("instanceDistanceStart",new Ee(c,1,0)),t.setAttribute("instanceDistanceEnd",new Ee(c,1,1)),this}raycast(t,n){const a=this.material.worldUnits,i=t.camera;i===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const c=t.params.Line2!==void 0&&t.params.Line2.threshold||0;re=t.ray;const h=this.matrixWorld,s=this.geometry,d=this.material;he=d.linewidth+c,s.boundingSphere===null&&s.computeBoundingSphere(),Fe.copy(s.boundingSphere).applyMatrix4(h);let p;if(a)p=he*.5;else{const u=Math.max(i.near,Fe.distanceToPoint(re.origin));p=_t(i,u,d.resolution)}if(Fe.radius+=p,re.intersectsSphere(Fe)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),We.copy(s.boundingBox).applyMatrix4(h);let f;if(a)f=he*.5;else{const u=Math.max(i.near,We.distanceToPoint(re.origin));f=_t(i,u,d.resolution)}We.expandByScalar(f),re.intersectsBox(We)!==!1&&(a?pn(this,n):mn(this,i,n))}onBeforeRender(t){const n=this.material.uniforms;n&&n.resolution&&(t.getViewport(Ye),this.material.uniforms.resolution.value.set(Ye.z,Ye.w))}}class xn extends or{constructor(t=new sr,n=new at({color:Math.random()*16777215})){super(t,n),this.isLine2=!0,this.type="Line2"}}const yn=l.forwardRef(function({points:t,color:n=16777215,vertexColors:a,linewidth:i,lineWidth:c,segments:h,dashed:s,...d},p){var f,u;const o=xe(g=>g.size),m=l.useMemo(()=>h?new or:new xn,[h]),[x]=l.useState(()=>new at),v=(a==null||(f=a[0])==null?void 0:f.length)===4?4:3,M=l.useMemo(()=>{const g=h?new it:new sr,j=t.map(b=>{const S=Array.isArray(b);return b instanceof E||b instanceof ye?[b.x,b.y,b.z]:b instanceof Ne?[b.x,b.y,0]:S&&b.length===3?[b[0],b[1],b[2]]:S&&b.length===2?[b[0],b[1],0]:b});if(g.setPositions(j.flat()),a){n=16777215;const b=a.map(S=>S instanceof k?S.toArray():S);g.setColors(b.flat(),v)}return g},[t,h,a,v]);return l.useLayoutEffect(()=>{m.computeLineDistances()},[t,m]),l.useLayoutEffect(()=>{s?x.defines.USE_DASH="":delete x.defines.USE_DASH,x.needsUpdate=!0},[s,x]),l.useEffect(()=>()=>{M.dispose(),x.dispose()},[M]),l.createElement("primitive",Ce({object:m,ref:p},d),l.createElement("primitive",{object:M,attach:"geometry"}),l.createElement("primitive",Ce({object:x,attach:"material",color:n,vertexColors:!!a,resolution:[o.width,o.height],linewidth:(u=i??c)!==null&&u!==void 0?u:1,dashed:s,transparent:v===4},d)))}),gn=()=>parseInt($t.replace(/\D+/g,"")),ir=gn(),ct=l.forwardRef(({children:e,enabled:t=!0,speed:n=1,rotationIntensity:a=1,floatIntensity:i=1,floatingRange:c=[-.1,.1],autoInvalidate:h=!1,...s},d)=>{const p=l.useRef(null);l.useImperativeHandle(d,()=>p.current,[]);const f=l.useRef(Math.random()*1e4);return O(u=>{var o,m;if(!t||n===0)return;h&&u.invalidate();const x=f.current+u.clock.elapsedTime;p.current.rotation.x=Math.cos(x/4*n)/8*a,p.current.rotation.y=Math.sin(x/4*n)/8*a,p.current.rotation.z=Math.sin(x/4*n)/20*a;let v=Math.sin(x/4*n)/10;v=ne.mapLinear(v,-.1,.1,(o=c==null?void 0:c[0])!==null&&o!==void 0?o:-.1,(m=c==null?void 0:c[1])!==null&&m!==void 0?m:.1),p.current.position.y=v*i,p.current.updateMatrix()}),l.createElement("group",s,l.createElement("group",{ref:p,matrixAutoUpdate:!1},e))});class vn extends Re{constructor(){super({uniforms:{time:{value:0},fade:{value:1}},vertexShader:`
      uniform float time;
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 0.5);
        gl_PointSize = size * (30.0 / -mvPosition.z) * (3.0 + sin(time + 100.0));
        gl_Position = projectionMatrix * mvPosition;
      }`,fragmentShader:`
      uniform sampler2D pointTexture;
      uniform float fade;
      varying vec3 vColor;
      void main() {
        float opacity = 1.0;
        if (fade == 1.0) {
          float d = distance(gl_PointCoord, vec2(0.5, 0.5));
          opacity = 1.0 / (1.0 + exp(16.0 * (d - 0.25)));
        }
        gl_FragColor = vec4(vColor, opacity);

        #include <tonemapping_fragment>
	      #include <${ir>=154?"colorspace_fragment":"encodings_fragment"}>
      }`})}}const bn=e=>new E().setFromSpherical(new Ir(e,Math.acos(1-Math.random()*2),Math.random()*2*Math.PI)),wn=l.forwardRef(({radius:e=100,depth:t=50,count:n=5e3,saturation:a=0,factor:i=4,fade:c=!1,speed:h=1},s)=>{const d=l.useRef(),[p,f,u]=l.useMemo(()=>{const m=[],x=[],v=Array.from({length:n},()=>(.5+.5*Math.random())*i),M=new k;let g=e+t;const j=t/n;for(let b=0;b<n;b++)g-=j*Math.random(),m.push(...bn(g).toArray()),M.setHSL(b/n,a,.9),x.push(M.r,M.g,M.b);return[new Float32Array(m),new Float32Array(x),new Float32Array(v)]},[n,t,i,e,a]);O(m=>d.current&&(d.current.uniforms.time.value=m.clock.elapsedTime*h));const[o]=l.useState(()=>new vn);return l.createElement("points",{ref:s},l.createElement("bufferGeometry",null,l.createElement("bufferAttribute",{attach:"attributes-position",args:[p,3]}),l.createElement("bufferAttribute",{attach:"attributes-color",args:[f,3]}),l.createElement("bufferAttribute",{attach:"attributes-size",args:[u,1]})),l.createElement("primitive",{ref:d,object:o,attach:"material",blending:Ge,"uniforms-fade-value":c,depthWrite:!1,transparent:!0,vertexColors:!0}))});class Mn extends Re{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${ir>=154?"colorspace_fragment":"encodings_fragment"}>
        }
      `})}get time(){return this.uniforms.time.value}set time(t){this.uniforms.time.value=t}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(t){this.uniforms.pixelRatio.value=t}}const ar=e=>e&&e.constructor===Float32Array,jn=e=>[e.r,e.g,e.b],cr=e=>e instanceof Ne||e instanceof E||e instanceof ye,lr=e=>Array.isArray(e)?e:cr(e)?e.toArray():[e,e,e];function Te(e,t,n){return l.useMemo(()=>{if(t!==void 0){if(ar(t))return t;if(t instanceof k){const a=Array.from({length:e*3},()=>jn(t)).flat();return Float32Array.from(a)}else if(cr(t)||Array.isArray(t)){const a=Array.from({length:e*3},()=>lr(t)).flat();return Float32Array.from(a)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},n)},[t])}const Ct=l.forwardRef(({noise:e=1,count:t=100,speed:n=1,opacity:a=1,scale:i=1,size:c,color:h,children:s,...d},p)=>{l.useMemo(()=>Nt({SparklesImplMaterial:Mn}),[]);const f=l.useRef(null),u=xe(b=>b.viewport.dpr),o=lr(i),m=l.useMemo(()=>Float32Array.from(Array.from({length:t},()=>o.map(ne.randFloatSpread)).flat()),[t,...o]),x=Te(t,c,Math.random),v=Te(t,a),M=Te(t,n),g=Te(t*3,e),j=Te(h===void 0?t*3:t,ar(h)?h:new k(h),()=>1);return O(b=>{f.current&&f.current.material&&(f.current.material.time=b.clock.elapsedTime)}),l.useImperativeHandle(p,()=>f.current,[]),l.createElement("points",Ce({key:`particle-${t}-${JSON.stringify(i)}`},d,{ref:f}),l.createElement("bufferGeometry",null,l.createElement("bufferAttribute",{attach:"attributes-position",args:[m,3]}),l.createElement("bufferAttribute",{attach:"attributes-size",args:[x,1]}),l.createElement("bufferAttribute",{attach:"attributes-opacity",args:[v,1]}),l.createElement("bufferAttribute",{attach:"attributes-speed",args:[M,1]}),l.createElement("bufferAttribute",{attach:"attributes-color",args:[j,3]}),l.createElement("bufferAttribute",{attach:"attributes-noise",args:[g,3]})),s||l.createElement("sparklesImplMaterial",{transparent:!0,pixelRatio:u,depthWrite:!1}))});function lt(e){let t=e;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function ur(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.55,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);const a=new qt(e);return a.colorSpace=Zt,a}const zt=new me,Rt=new E,Lt=new E,Sn=new k,En=new k("#5b6b82"),Qe=new k("#eaf6ff");function Pn(){const e=l.useRef(),t=l.useRef([]),{count:n,drops:a,rippleData:i}=l.useMemo(()=>{const h=_e.get(),s=h.mobile?1e3:2500,d=Math.round(s*h.particleMultiplier),p=lt(60606),f=Array.from({length:d},()=>({x:(p()-.5)*17,y:p()*11-2,z:(p()-.5)*12-1,v:11+p()*4})),u=Array.from({length:40},()=>{const o=p()*Math.PI*2,m=Math.sqrt(p())*2.35;return{x:Math.cos(o)*m,z:Math.sin(o)*m,phase:p(),speed:.7+p()*.7}});return H.counts.rain=d,{count:d,drops:f,rippleData:u}},[]),c=l.useMemo(()=>new ke().setFromEuler(new nt(0,0,ne.degToRad(5))),[]);return l.useEffect(()=>()=>{var h,s;(h=e.current)==null||h.geometry.dispose(),(s=e.current)==null||s.material.dispose(),t.current.forEach(d=>{d==null||d.geometry.dispose(),d==null||d.material.dispose()})},[]),O((h,s)=>{const d=y.rainAmt,p=d>.01;if(H.counts.rainActive=p?n:0,e.current&&(e.current.visible=p,e.current.material.opacity=d*.78,p)){const f=Math.tan(ne.degToRad(5));for(let u=0;u<n;u++){const o=a[u];o.y-=o.v*s,o.x-=o.v*f*s,o.y<-.6&&(o.y=9+Math.random()*1.5,o.x=(Math.random()-.5)*17),Rt.set(o.x,o.y,o.z),Lt.set(1,.8+o.v/22,1),zt.compose(Rt,c,Lt),e.current.setMatrixAt(u,zt)}e.current.instanceMatrix.needsUpdate=!0}i.forEach((f,u)=>{const o=t.current[u];if(!o||(o.visible=p,!p))return;const m=(performance.now()/1e3*f.speed+f.phase)%1,x=.25+m*1.5;o.scale.set(x,x,1),o.material.opacity=d*.5*(1-m)})}),r.jsxs("group",{children:[r.jsxs("instancedMesh",{ref:e,args:[void 0,void 0,n],frustumCulled:!1,visible:!1,children:[r.jsx("boxGeometry",{args:[.013,.46,.013]}),r.jsx("meshBasicMaterial",{color:"#bcd9f5",transparent:!0,opacity:0,depthWrite:!1})]}),i.map((h,s)=>r.jsxs("mesh",{ref:d=>{t.current[s]=d},position:[h.x,-.47,h.z],rotation:[-Math.PI/2,0,0],visible:!1,children:[r.jsx("ringGeometry",{args:[.09,.105,24]}),r.jsx("meshBasicMaterial",{color:"#dff4ff",transparent:!0,opacity:0,depthWrite:!1,side:ze})]},s))]})}function An(){const e=l.useRef(),{count:t,flakes:n,geo:a,mat:i}=l.useMemo(()=>{const c=_e.get(),h=c.mobile?900:2200,s=Math.round(h*c.particleMultiplier),d=lt(70707),p=Array.from({length:s},()=>({x:(d()-.5)*17,y:d()*11-2,z:(d()-.5)*12-1,v:.55+d()*.75,sway:.4+d()*.9,phase:d()*Math.PI*2,size:14+d()*30})),f=new Float32Array(s*3),u=new Float32Array(s);p.forEach((x,v)=>{f.set([x.x,x.y,x.z],v*3),u[v]=x.size});const o=new et;o.setAttribute("position",new Pe(f,3)),o.setAttribute("aSize",new Pe(u,1));const m=new Re({transparent:!0,depthWrite:!1,uniforms:{uTex:{value:ur()},uOpacity:{value:0}},vertexShader:`
        attribute float aSize; varying float vA;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize / max(1.0, -mv.z);
          vA = smoothstep(16.0, 7.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; uniform float uOpacity; varying float vA;
        void main(){
          vec4 t = texture2D(uTex, gl_PointCoord);
          gl_FragColor = vec4(vec3(0.96, 0.98, 1.0), t.a * uOpacity * vA);
        }`});return H.counts.snow=s,{count:s,flakes:p,geo:o,mat:m}},[]);return l.useEffect(()=>()=>{a.dispose(),i.uniforms.uTex.value.dispose(),i.dispose()},[a,i]),O(({clock:c},h)=>{const s=y.snowAmt,d=s>.01;if(H.counts.snowActive=d?t:0,!e.current||(e.current.visible=d,i.uniforms.uOpacity.value=s*.95,!d))return;const p=c.elapsedTime,f=a.attributes.position;for(let u=0;u<t;u++){const o=n[u];o.y-=o.v*h,o.y<-.6&&(o.y=9+Math.random(),o.x=(Math.random()-.5)*17),f.setXYZ(u,o.x+Math.sin(p*o.sway+o.phase)*.35,o.y,o.z+Math.cos(p*o.sway*.8+o.phase)*.25)}f.needsUpdate=!0}),r.jsx("points",{ref:e,geometry:a,material:i,frustumCulled:!1,visible:!1})}function _n(){const e=l.useRef(),t=l.useRef(),n=l.useRef(),a=l.useRef(),{starGeo:i,starMat:c,flyGeo:h,flyMat:s,flyData:d,tex:p}=l.useMemo(()=>{const f=_e.get(),u=Math.round(1500*Math.max(.45,f.particleMultiplier)),o=lt(80808),m=new Float32Array(u*3),x=new Float32Array(u),v=new Float32Array(u);for(let T=0;T<u;T++){const w=o()*Math.PI*2,P=.08+o()*.92,_=Math.sqrt(1-P*P)*40;m.set([Math.cos(w)*_,P*40,Math.sin(w)*_-6],T*3),x[T]=o()*Math.PI*2,v[T]=22+o()*42}const M=new et;M.setAttribute("position",new Pe(m,3)),M.setAttribute("aPhase",new Pe(x,1)),M.setAttribute("aSize",new Pe(v,1));const g=ur(),j=new Re({transparent:!0,depthWrite:!1,blending:Ge,fog:!1,uniforms:{uTex:{value:g},uOpacity:{value:0},uTime:{value:0}},vertexShader:`
        attribute float aPhase; attribute float aSize;
        uniform float uTime; varying float vTw;
        void main(){
          vTw = 0.62 + 0.38 * sin(uTime * (1.4 + fract(aPhase) * 2.2) + aPhase);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize / max(6.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; uniform float uOpacity; varying float vTw;
        void main(){
          vec4 t = texture2D(uTex, gl_PointCoord);
          gl_FragColor = vec4(vec3(0.88, 0.94, 1.0), t.a * uOpacity * vTw);
        }`}),b=60,S=Array.from({length:b},()=>({x:(o()-.5)*9,y:o()*3.2-.2,z:(o()-.5)*7,phase:o()*Math.PI*2,speed:.25+o()*.5})),N=new Float32Array(b*3),I=new et;I.setAttribute("position",new Pe(N,3));const D=new Gr({map:g,color:"#ffe9b0",size:.11,transparent:!0,opacity:0,depthWrite:!1,blending:Ge,sizeAttenuation:!0});return H.counts.stars=u,H.counts.fireflies=b,{starGeo:M,starMat:j,flyGeo:I,flyMat:D,flyData:S,tex:g}},[]);return l.useEffect(()=>()=>{i.dispose(),c.dispose(),h.dispose(),s.dispose(),p.dispose()},[i,c,h,s,p]),O(({clock:f})=>{const u=f.elapsedTime;c.uniforms.uTime.value=u,c.uniforms.uOpacity.value=y.stars,e.current&&(e.current.visible=y.stars>.02);const o=y.moon;if(t.current&&(t.current.visible=o>.02,t.current.material.opacity=o),n.current){n.current.visible=o>.02,n.current.material.opacity=o*.55;const x=4.6+Math.sin(u*.5)*.2;n.current.scale.set(x,x,1)}const m=y.fireflies;if(s.opacity=m*(.65+Math.sin(u*2.3)*.25),a.current&&(a.current.visible=m>.02,a.current.visible)){const x=h.attributes.position;d.forEach((v,M)=>{x.setXYZ(M,v.x+Math.sin(u*v.speed+v.phase)*.7,v.y+Math.sin(u*v.speed*1.6+v.phase*2)*.35,v.z+Math.cos(u*v.speed*.8+v.phase)*.6)}),x.needsUpdate=!0}H.counts.starsActive=y.stars>.02?H.counts.stars:0,H.counts.firefliesActive=m>.02?60:0}),r.jsxs("group",{children:[r.jsx("points",{ref:e,geometry:i,material:c,frustumCulled:!1,visible:!1}),r.jsxs("mesh",{ref:t,position:[-9.5,7.2,-15],visible:!1,children:[r.jsx("circleGeometry",{args:[.85,40]}),r.jsx("meshBasicMaterial",{color:"#e8f1ff",transparent:!0,opacity:0,fog:!1})]}),r.jsx("sprite",{ref:n,position:[-9.5,7.2,-15.4],visible:!1,children:r.jsx("spriteMaterial",{map:p,color:"#bcd6ff",transparent:!0,opacity:0,depthWrite:!1,fog:!1})}),r.jsx("points",{ref:a,geometry:h,material:s,frustumCulled:!1,visible:!1})]})}function Cn(){const e=l.useRef(),t=l.useRef();return O(({clock:n})=>{e.current&&(e.current.intensity=y.rim),t.current&&(t.current.visible=y.rim>.05,t.current.material.opacity=y.rim*.028*(.85+Math.sin(n.elapsedTime*.4)*.15))}),r.jsxs("group",{children:[r.jsx("directionalLight",{ref:e,position:[-5,2.2,-6],intensity:0,color:"#fb7185"}),r.jsxs("mesh",{ref:t,position:[4.4,2.2,-4.6],rotation:[.5,0,1.05],visible:!1,children:[r.jsx("coneGeometry",{args:[2.4,13,24,1,!0]}),r.jsx("meshBasicMaterial",{color:"#ff9a66",transparent:!0,opacity:0,blending:Ge,depthWrite:!1,side:ze,fog:!1})]})]})}function zn(){l.useEffect(()=>{let e=null,t=null,n=!0;const a=()=>{n&&(e=setTimeout(i,5e3+Math.random()*6e3))},i=()=>{if(n){if(pe.get().weather==="rain"&&!document.hidden){y.lightningCount+=1;const c=vr.timeline();Ft()?c.to(y,{flash:.35,duration:.12}).to(y,{flash:0,duration:.5}):(y.shake=.015,c.to(y,{flash:1,duration:.05}).to(y,{flash:.16,duration:.07}).to(y,{flash:.72,duration:.06}).to(y,{flash:0,duration:.32}),t=setTimeout(()=>{var h,s;return(s=(h=Ie).thunder)==null?void 0:s.call(h)},350+Math.random()*600))}a()}};return a(),()=>{n=!1,clearTimeout(e),clearTimeout(t)}},[])}function He({scorpio:e}){const{scene:t,gl:n}=xe(),a=l.useRef(null),i=l.useRef(!0);return zn(),l.useEffect(()=>{const c=pe.get().weather;i.current?(i.current=!1,$e(c,e,{duration:0})):$e(c,e)},[e]),l.useEffect(()=>pe.subscribe(c=>{c.weather!==He._last&&(He._last=c.weather,$e(c.weather,e))}),[e]),O((c,h)=>{var p,f,u;if(!a.current){const o=m=>t.getObjectByName(m);a.current={hemi:o("wx-hemi"),sun:o("wx-sun"),accent:o("wx-accent"),point:o("wx-point"),sky:o("wx-sky"),sunGlow:o("wx-sun-glow"),godRays:o("wx-god-rays"),sparkles:o("wx-sparkles"),sparkles2:o("wx-sparkles-2"),constel:o("wx-constel"),constelStars:o("wx-constel-stars")}}const s=a.current;if(y.shake=Math.max(0,y.shake-h*.06),t.fog&&(t.fog.color.copy(y.fog),t.fog.near=y.fogNear,t.fog.far=y.fogFar),s.hemi&&(s.hemi.color.copy(y.hemiSky),s.hemi.groundColor.copy(y.hemiGround),s.hemi.intensity=y.hemi+y.flash*2.5),s.sun&&(s.sun.position.set(y.sunX,y.sunY,y.sunZ),s.sun.color.copy(y.sun),s.sun.intensity=y.sunI+y.flash*1.6),s.accent&&(s.accent.color.copy(y.accent),s.accent.intensity=y.accentI),s.point&&s.point.color.copy(y.accent),(f=(p=s.sky)==null?void 0:p.material)!=null&&f.uniforms){const o=s.sky.material.uniforms;o.top.value.copy(y.skyTop),o.mid.value.copy(y.skyMid),o.horizon.value.copy(y.horizon),o.sunCol.value.copy(y.sunCol),o.sunDir.value.set(y.sunX,y.sunY,y.sunZ).normalize(),o.flash&&(o.flash.value=y.flash)}if(s.sunGlow){const o=Math.hypot(y.sunX,y.sunY,y.sunZ)||1;s.sunGlow.position.set(y.sunX/o*15,y.sunY/o*15,y.sunZ/o*15-3),s.sunGlow.material.color.copy(y.sunGlowColor),s.sunGlow.material.opacity=y.sunGlow+y.flash*.4}s.godRays&&s.godRays.traverse(o=>{o.material&&(o.material.userData.base==null&&(o.material.userData.base=o.material.opacity),o.material.opacity=o.material.userData.base*y.godRay,o.material.color.copy(y.sunCol))});for(const o of[s.sparkles,s.sparkles2])o!=null&&o.material&&(o.material.userData.base==null&&(o.material.userData.base=o.material.opacity),o.material.opacity=o.material.userData.base*y.particle);if((u=s.constel)!=null&&u.material){const o=e?.88+Math.sin(performance.now()/1e3*2.4)*.12:1;s.constel.material.opacity=y.constel*o,s.constel.material.color.copy(y.constelColor)}s.constelStars&&s.constelStars.children.forEach((o,m)=>{o.material&&(o.material.opacity=Math.min(1,.25+y.constel*.85),m!==4&&o.material.color.copy(y.constelColor).lerp(Qe,.55))});for(const o of H.grassMats)o.mat&&(o.mat.color.copy(o.base).lerp(Qe,y.snow*.92),o.mat.emissive&&(o.mat.emissive.copy(Qe),o.mat.emissiveIntensity=y.snow*.22),o.mat.roughness=ne.lerp(o.rough,.35,y.wet));for(const o of H.cloudSprites)o.mat&&(o.mat.opacity=Math.min(.85,o.opacity*y.cloud),o.mat.color.copy(o.base).lerp(En,y.cloudDark*.75));n.toneMappingExposure=y.exposure+y.flash*.25;const d=Sn.copy(y.tint).convertLinearToSRGB();document.documentElement.style.setProperty("--tint",`rgba(${Math.round(d.r*255)},${Math.round(d.g*255)},${Math.round(d.b*255)},${y.tintA.toFixed(3)})`)}),r.jsxs("group",{children:[r.jsx(Pn,{}),r.jsx(An,{}),r.jsx(_n,{}),r.jsx(Cn,{})]})}He._last=null;const Rn=l.lazy(()=>Ht(()=>import("./Drive-BayqIgx3.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)),ae=_e.get().lite,Ot={ghibli:{fog:"#0d1b3e",hemiSky:"#cfe8ff",hemiGround:"#24402e",sun:"#ffe0ae",accent:"#5eead4",sparkle:"#ffe9b0",constel:.35,cloudLit:"#d7e5f7",cloudMid:"#93aed6",cloudShade:"#4d6288",leaf:["#2e7d4f","#3a9a63","#57b877","#1f6b43","#7cc98f"],grass:"#3d9957",water:"#2b7fb8"},scorpio:{fog:"#22060f",hemiSky:"#ffb4a2",hemiGround:"#33101c",sun:"#ff8f66",accent:"#fb7185",sparkle:"#ffb199",constel:1,cloudLit:"#eda98d",cloudMid:"#7a3a4c",cloudShade:"#3a1826",leaf:["#8a4a5e","#a55a70","#c2707f","#6e3549","#d18a94"],grass:"#7a5560",water:"#7a2b3f"}};function ve(e,t,n=1){const a=document.createElement("canvas");a.width=a.height=e,t(a.getContext("2d"),e);const i=new qt(a);return i.wrapS=i.wrapT=Ur,i.repeat.set(n,n),i.colorSpace=Zt,i.anisotropy=4,i}function ce(e){let t=e;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Ln(){const e=ce(12345),t=ve(512,(s,d)=>{s.fillStyle="#2f7d47",s.fillRect(0,0,d,d);for(let p=0;p<9e3;p++){const f=e()*d,u=e()*d,o=4+e()*9;s.strokeStyle=["#3d9957","#57b877","#256b3c","#7cc98f","#2e8b57"][p%5],s.globalAlpha=.5+e()*.5,s.lineWidth=1.4,s.beginPath(),s.moveTo(f,u),s.lineTo(f+(e()-.5)*4,u-o),s.stroke()}s.globalAlpha=1;for(let p=0;p<260;p++)s.fillStyle=e()>.5?"#8fd6a0":"#1f5c34",s.beginPath(),s.arc(e()*d,e()*d,1+e()*2.4,0,7),s.fill()},5),n=ve(256,(s,d)=>{s.fillStyle="#5a4130",s.fillRect(0,0,d,d);for(let p=0;p<130;p++){const f=e()*d;s.strokeStyle=["#3e2b1f","#6e5138","#7d5f42","#2f2016"][p%4],s.lineWidth=1+e()*4,s.globalAlpha=.55+e()*.45,s.beginPath(),s.moveTo(f,-10),s.bezierCurveTo(f+(e()-.5)*22,d*.33,f+(e()-.5)*22,d*.66,f+(e()-.5)*14,d+10),s.stroke()}s.globalAlpha=.8;for(let p=0;p<14;p++){const f=e()*d,u=e()*d;s.strokeStyle="#33241a",s.lineWidth=2,s.beginPath(),s.ellipse(f,u,3+e()*4,5+e()*7,0,0,7),s.stroke()}s.globalAlpha=1},2),a=ve(512,(s,d)=>{s.fillStyle="#6f6156",s.fillRect(0,0,d,d);for(let p=0;p<2400;p++)s.fillStyle=["#7d6f61","#5d5045","#8a7a68","#4e4238","#96836c"][p%5],s.globalAlpha=.35+e()*.5,s.beginPath(),s.ellipse(e()*d,e()*d,4+e()*26,3+e()*14,e()*3,0,7),s.fill();s.globalAlpha=.5,s.strokeStyle="#3d332a";for(let p=0;p<46;p++){let f=e()*d,u=e()*d;s.lineWidth=.8+e()*1.4,s.beginPath(),s.moveTo(f,u);for(let o=0;o<5;o++)f+=(e()-.5)*60,u+=e()*44,s.lineTo(f,u);s.stroke()}s.globalAlpha=1},3),i=ve(256,(s,d)=>{s.clearRect(0,0,d,d);for(let p=0;p<46;p++){const f=e()*Math.PI*2,u=Math.pow(e(),1.6)*d*.3,o=d/2+Math.cos(f)*u*1.25,m=d/2+Math.sin(f)*u*.72,x=d*(.09+e()*.17),v=s.createRadialGradient(o,m-x*.25,0,o,m,x);v.addColorStop(0,"rgba(255,255,255,0.55)"),v.addColorStop(.55,"rgba(255,255,255,0.28)"),v.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=v,s.beginPath(),s.arc(o,m,x,0,7),s.fill()}});i.wrapS=i.wrapT=Br;const c=ve(256,(s,d)=>{s.fillStyle="#1d5f8a",s.fillRect(0,0,d,d);for(let p=0;p<320;p++){s.strokeStyle=e()>.6?"#bfe8ff":"#3d94c4",s.globalAlpha=.12+e()*.4,s.lineWidth=1+e()*2;const f=e()*d,u=e()*d,o=8+e()*42;s.beginPath(),s.moveTo(f,u),s.quadraticCurveTo(f+o/2,u-3-e()*4,f+o,u),s.stroke()}s.globalAlpha=1},2),h=ve(256,(s,d)=>{s.fillStyle="#ffffff",s.fillRect(0,0,d,d);for(let p=0;p<2600;p++){const f=e()*d,u=e()*d,o=e()*Math.PI;s.save(),s.translate(f,u),s.rotate(o),s.fillStyle=["#d9e8d2","#b9d3ae","#eef6e6","#9dbf95"][p%4],s.globalAlpha=.5+e()*.5,s.beginPath(),s.ellipse(0,0,2+e()*4.5,1.2+e()*2,0,0,7),s.fill(),s.restore()}s.globalAlpha=1},2);return{grass:t,bark:n,rock:a,cloudPuff:i,water:c,leaf:h}}let Je=null;function Le(){return Je||(Je=Ln()),Je}const be={rootX:0,rootY:0,rootRotY:0,squashY:1,squashXZ:1,hipZ:0,bodyX:0,bodyZ:0,chest:1,armLx:0,armLz:-.18,foreLz:-.08,armRx:0,armRz:.18,foreRz:.08,headX:0,headY:0,headZ:0};function On({scorpio:e,scrollRef:t}){const n=l.useRef(),a=l.useRef(),i=l.useRef(),c=l.useRef(),h=l.useRef(),s=l.useRef(),d=l.useRef(),p=l.useRef(),f=l.useRef(),u=l.useRef(),o=l.useRef(),m="#f0bd93",x="#2b211c",v=l.useRef({...be}),M=l.useRef({next:1.6,until:0}),g=l.useRef(9+Math.random()*6),j=l.useRef(!1),b=l.useRef(null),S=l.useMemo(()=>new E,[]);O(({clock:w,pointer:P,camera:_,size:se},oe)=>{const R=w.elapsedTime,B=Math.min(.05,oe),K=Ft();!j.current&&R>1.4&&(j.current=!0,V.play("wave"));const C=V.tick();!C&&!K&&!document.hidden&&((t==null?void 0:t.current)??0)<.25&&R>g.current&&(V.random(),g.current=R+8+Math.random()*7),C&&(g.current=Math.max(g.current,R+8));const Z={...be,rootX:Math.sin(R*.45)*.04,rootY:Math.sin(R*1.6)*.035,rootRotY:Math.sin(R*.5)*.1,bodyZ:Math.sin(R*.45)*.025,chest:1+Math.sin(R*Math.PI*2*.25)*.01,armLz:-.18+Math.sin(R*1.6)*.05,armRz:.18+Math.sin(R*1.6+.6)*.05,headY:P.x*.61,headX:-P.y*.26,headZ:Math.sin(R*.8)*.04};let X=Z;if(C){const z=wr(C.name,V.elapsed(),R,{beatPhase:V.beatPhase()});if(K)for(const J of Object.keys(z))typeof z[J]=="number"&&J in be&&(z[J]=be[J]+(z[J]-be[J])*.3);X={...Z,...z},"headY"in z||(X.headY=Z.headY*.6),"headX"in z||(X.headX=Z.headX*.6)}V.getState().talking&&(X.headX+=Math.sin(R*14)*.045);const $=1-Math.exp(-B*13),A=v.current;for(const z of Object.keys(be)){if(z==="rootRotY"&&(C==null?void 0:C.name)==="spin"){A[z]=X[z];continue}A[z]+=(X[z]-A[z])*$}(!C||C.name!=="spin")&&(A.rootRotY%=Math.PI*2),n.current.position.set(A.rootX,.02+A.rootY,.35),n.current.rotation.y=A.rootRotY,n.current.scale.set(A.squashXZ,A.squashY,A.squashXZ),a.current.rotation.set(A.bodyX,0,A.hipZ+A.bodyZ),i.current.scale.setScalar(A.chest),h.current.rotation.set(A.armLx,0,A.armLz),c.current.rotation.set(A.armRx,0,A.armRz),d.current.rotation.z=A.foreLz,s.current.rotation.z=A.foreRz,p.current.rotation.set(A.headX,A.headY,A.headZ),R>M.current.next&&(M.current.until=R+.13,M.current.next=R+2+Math.random()*3);const Q=R<M.current.until?.12:1;f.current&&(f.current.scale.y+=(Q-f.current.scale.y)*.55),u.current&&(u.current.scale.y+=(Q-u.current.scale.y)*.55);const G=(C==null?void 0:C.name)==="jump",Y=G?V.elapsed():99;if(o.current){const z=G&&Y>.82&&Y<1.25?(Y-.82)/.43:0;o.current.visible=z>0&&!K,z>0&&(o.current.scale.setScalar(.5+z*1.5),o.current.children.forEach((J,Ve)=>{J.material.opacity=.5*(1-z),J.position.y=.05+z*(.12+Ve%3*.05)}))}V.jumpNudge=G&&Y>.82&&Y<1.05&&!K?Math.sin((Y-.82)/.23*Math.PI)*.05:0,p.current.getWorldPosition(S),S.y+=.62,S.project(_),V.headScreen.x=(S.x+1)/2*se.width,V.headScreen.y=(1-S.y)/2*se.height,V.headScreen.visible=S.z<1&&((t==null?void 0:t.current)??0)<.3});const N=w=>{var P,_;b.current={x:w.clientX??((P=w.nativeEvent)==null?void 0:P.clientX)??0,y:w.clientY??((_=w.nativeEvent)==null?void 0:_.clientY)??0,t:performance.now()}},I=w=>{var oe,R;const P=b.current;if(b.current=null,!P)return;const _=w.clientX??((oe=w.nativeEvent)==null?void 0:oe.clientX)??0,se=w.clientY??((R=w.nativeEvent)==null?void 0:R.clientY)??0;Math.hypot(_-P.x,se-P.y)>7||performance.now()-P.t>450||(w.stopPropagation(),V.random(),V.speak())},D={castShadow:!0},T=({side:w,armRef:P,foreRef:_})=>r.jsxs("group",{ref:P,position:[w*.38,1.34,0],children:[r.jsxs("mesh",{...D,position:[0,-.2,0],children:[r.jsx("capsuleGeometry",{args:[.115,.26,6,14]}),r.jsx("meshStandardMaterial",{color:"#171a21",roughness:.65})]}),r.jsxs("group",{ref:_,position:[0,-.44,0],children:[r.jsxs("mesh",{...D,position:[0,-.13,0],children:[r.jsx("capsuleGeometry",{args:[.1,.18,6,14]}),r.jsx("meshStandardMaterial",{color:"#171a21",roughness:.65})]}),r.jsxs("mesh",{position:[0,-.32,0],children:[r.jsx("sphereGeometry",{args:[.105,16,16]}),r.jsx("meshStandardMaterial",{color:m,roughness:.6})]})]})]});return r.jsxs("group",{ref:n,position:[0,.02,.35],children:[r.jsxs("mesh",{position:[0,1.15,0],onPointerDown:N,onPointerUp:I,children:[r.jsx("sphereGeometry",{args:[.85,12,12]}),r.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1})]}),[-.17,.17].map(w=>r.jsxs("group",{position:[w,0,0],children:[r.jsxs("mesh",{...D,position:[0,.42,0],children:[r.jsx("capsuleGeometry",{args:[.145,.42,6,14]}),r.jsx("meshStandardMaterial",{color:"#454e5e",roughness:.9})]}),r.jsxs("mesh",{...D,position:[0,.07,.07],rotation:[Math.PI/2.25,0,0],children:[r.jsx("capsuleGeometry",{args:[.115,.16,6,14]}),r.jsx("meshPhysicalMaterial",{color:"#f8fafc",roughness:.35,clearcoat:.5})]}),r.jsxs("mesh",{position:[0,.115,.02],children:[r.jsx("boxGeometry",{args:[.2,.05,.3]}),r.jsx("meshStandardMaterial",{color:e?"#fb7185":"#14b8a6",roughness:.5})]})]},w)),r.jsx("group",{ref:a,position:[0,.72,0],children:r.jsxs("group",{position:[0,-.72,0],children:[r.jsxs("group",{ref:i,position:[0,1.08,0],children:[r.jsxs("mesh",{...D,children:[r.jsx("capsuleGeometry",{args:[.36,.42,8,20]}),r.jsx("meshPhysicalMaterial",{color:"#171a21",roughness:.55,sheen:.25,sheenColor:"#7d8aa5"})]}),r.jsxs("mesh",{position:[0,0,.24],scale:[.58,1.02,.5],children:[r.jsx("sphereGeometry",{args:[.35,24,24]}),r.jsx("meshStandardMaterial",{color:"#f8fafc",roughness:.85})]}),r.jsxs("mesh",{position:[0,.3,.3],children:[r.jsx("boxGeometry",{args:[.36,.07,.1]}),r.jsx("meshStandardMaterial",{color:e?"#fb7185":"#5eead4",emissive:e?"#fb7185":"#5eead4",emissiveIntensity:.35,roughness:.4})]})]}),r.jsx(T,{side:-1,armRef:h,foreRef:d}),r.jsx(T,{side:1,armRef:c,foreRef:s}),r.jsxs("group",{ref:p,position:[0,1.86,0],children:[r.jsxs("mesh",{...D,scale:[1,.96,.94],children:[r.jsx("sphereGeometry",{args:[.44,32,32]}),r.jsx("meshPhysicalMaterial",{color:m,roughness:.55,sheen:.4,sheenColor:"#ffd9b0"})]}),[-.43,.43].map(w=>r.jsxs("mesh",{position:[w,-.02,0],scale:[.45,.7,.6],children:[r.jsx("sphereGeometry",{args:[.13,14,14]}),r.jsx("meshStandardMaterial",{color:m,roughness:.65})]},w)),r.jsxs("mesh",{position:[-.46,-.17,.02],rotation:[0,Math.PI/2.4,0],children:[r.jsx("torusGeometry",{args:[.055,.016,10,24]}),r.jsx("meshStandardMaterial",{color:"#f5c451",metalness:.95,roughness:.18})]}),r.jsxs("mesh",{position:[0,.13,-.07],scale:[1.04,.92,1.02],children:[r.jsx("sphereGeometry",{args:[.455,32,32]}),r.jsx("meshPhysicalMaterial",{color:x,roughness:.75,sheen:.8,sheenColor:"#8a6a4f"})]}),[-.3,-.15,.15,.3].map((w,P)=>r.jsxs("mesh",{position:[w,.3-Math.abs(w)*.22,.33],scale:[1,.75,.7],children:[r.jsx("sphereGeometry",{args:[.15-P%2*.02,18,18]}),r.jsx("meshStandardMaterial",{color:x,roughness:.8})]},w)),[-.42,.42].map(w=>r.jsxs("mesh",{position:[w,.02,.08],children:[r.jsx("capsuleGeometry",{args:[.09,.3,6,12]}),r.jsx("meshStandardMaterial",{color:x,roughness:.8})]},w)),[-.155,.155].map(w=>r.jsxs("group",{children:[r.jsxs("group",{ref:w<0?f:u,position:[w,.02,.4],children:[r.jsxs("mesh",{scale:[.75,1.25,.4],children:[r.jsx("sphereGeometry",{args:[.052,16,16]}),r.jsx("meshStandardMaterial",{color:"#241a14",roughness:.25})]}),r.jsxs("mesh",{position:[.018,.033,.035],children:[r.jsx("sphereGeometry",{args:[.016,10,10]}),r.jsx("meshBasicMaterial",{color:"#ffffff"})]})]}),r.jsxs("mesh",{position:[w,.16,.4],rotation:[0,0,w<0?.12:-.12],children:[r.jsx("boxGeometry",{args:[.14,.032,.03]}),r.jsx("meshStandardMaterial",{color:x,roughness:.8})]}),r.jsxs("mesh",{position:[w*1.85,-.12,.36],scale:[1,.55,.3],children:[r.jsx("sphereGeometry",{args:[.075,14,14]}),r.jsx("meshStandardMaterial",{color:"#f49b8a",transparent:!0,opacity:.55,roughness:1})]})]},w)),r.jsxs("mesh",{position:[0,-.07,.43],scale:[.7,.9,.6],children:[r.jsx("sphereGeometry",{args:[.035,12,12]}),r.jsx("meshStandardMaterial",{color:"#e0a878",roughness:.7})]}),r.jsxs("mesh",{position:[0,-.14,.4],rotation:[.15,0,Math.PI],children:[r.jsx("torusGeometry",{args:[.085,.016,8,24,Math.PI*.85]}),r.jsx("meshStandardMaterial",{color:"#8a4b38",roughness:.6})]}),r.jsxs("mesh",{position:[0,-.33,.3],scale:[1,.7,.55],children:[r.jsx("sphereGeometry",{args:[.11,16,16]}),r.jsx("meshStandardMaterial",{color:x,transparent:!0,opacity:.75,roughness:.9})]})]})]})}),r.jsx("group",{ref:o,position:[0,.02,.1],visible:!1,children:Array.from({length:10},(w,P)=>{const _=P/10*Math.PI*2;return r.jsxs("mesh",{position:[Math.cos(_)*.42,.05,Math.sin(_)*.42],children:[r.jsx("sphereGeometry",{args:[.11,10,10]}),r.jsx("meshStandardMaterial",{color:"#e8dcc8",transparent:!0,opacity:0,roughness:1,depthWrite:!1})]},P)})})]})}function Se({position:e,scale:t=1,pal:n,seed:a=1,swayPhase:i=0}){const c=Le(),h=l.useRef(),{branches:s,leaves:d}=l.useMemo(()=>{const u=ce(a*977+13),o=[],m=[],x=(M,g,j,b,S)=>{const N=M.clone().add(g.clone().multiplyScalar(j));if(o.push({from:M,to:N,rad:b}),S===0){m.push(N);return}const I=S===3?3:2;for(let D=0;D<I;D++){const T=g.clone();T.x+=(u()-.5)*.95,T.z+=(u()-.5)*.95,T.y+=u()*.35,T.normalize(),x(N,T,j*(.62+u()*.18),b*.62,S-1)}S<=2&&m.push(N)};x(new E(0,0,0),new E((u()-.5)*.16,1,(u()-.5)*.16).normalize(),.62,.085,3);const v=[];return m.forEach(M=>{const g=5+Math.floor(u()*4);for(let j=0;j<g;j++)v.push({p:[M.x+(u()-.5)*.42,M.y+(u()-.5)*.3+.08,M.z+(u()-.5)*.42],s:.13+u()*.15,c:Math.floor(u()*5),rot:[u()*3,u()*3,u()*3],squash:.68+u()*.3})}),{branches:o,leaves:v}},[a]);O(({clock:u,pointer:o})=>{const m=u.elapsedTime;h.current.rotation.z=Math.sin(m*.9+i)*.022+o.x*.018,h.current.rotation.x=Math.cos(m*.7+i)*.016-o.y*.012});const p=u=>{if(!u||u.userData.done)return;u.userData.done=!0;const o=new me,m=new ke,x=new E,v=new E,M=new E(0,1,0);s.forEach((g,j)=>{const b=g.to.clone().sub(g.from),S=b.length();m.setFromUnitVectors(M,b.normalize()),x.copy(g.from).add(g.to).multiplyScalar(.5),v.set(g.rad,S,g.rad),o.compose(x,m,v),u.setMatrixAt(j,o)}),u.instanceMatrix.needsUpdate=!0},f=u=>{if(!u||u.userData.done)return;u.userData.done=!0;const o=new me,m=new ke,x=new nt,v=new E,M=new E;d.forEach((g,j)=>{x.set(g.rot[0],g.rot[1],g.rot[2]),m.setFromEuler(x),v.set(g.p[0],g.p[1],g.p[2]),M.set(1.15*g.s,g.squash*g.s,1.15*g.s),o.compose(v,m,M),u.setMatrixAt(j,o),u.setColorAt(j,new k(n.leaf[g.c]))}),u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)};return r.jsxs("group",{position:e,scale:t,children:[r.jsxs("instancedMesh",{ref:p,args:[void 0,void 0,s.length],castShadow:!0,frustumCulled:!1,children:[r.jsx("cylinderGeometry",{args:[.68,1,1,7]}),r.jsx("meshStandardMaterial",{map:c.bark,bumpMap:c.bark,bumpScale:.6,color:"#a8846a",roughness:1})]}),r.jsx("group",{ref:h,position:[0,.55,0],children:r.jsx("group",{position:[0,-.55,0],children:r.jsxs("instancedMesh",{ref:f,args:[void 0,void 0,d.length],castShadow:!0,frustumCulled:!1,children:[r.jsx("icosahedronGeometry",{args:[1,1]}),r.jsx("meshStandardMaterial",{map:c.leaf,bumpMap:c.leaf,bumpScale:.25,roughness:.92,flatShading:!0})]},n.leaf[0])})})]})}function Tn({pal:e,scorpio:t}){const n=l.useRef();l.useRef();const a=ae?320:850,i=ae?40:90;l.useMemo(()=>{},[]);const c=l.useMemo(()=>{const f=ce(4242);return Array.from({length:a},()=>{const u=f()*Math.PI*2,o=Math.sqrt(f())*2.45;return{x:Math.cos(u)*o,z:Math.sin(u)*o,s:.6+f()*1.1,rot:f()*Math.PI,lean:(f()-.5)*.5,c:f()}})},[]),h=l.useMemo(()=>{const f=ce(777);return Array.from({length:i},()=>{const u=f()*Math.PI*2,o=.7+Math.sqrt(f())*1.8;return{x:Math.cos(u)*o,z:Math.sin(u)*o,s:.7+f()*.8,c:Math.floor(f()*4)}})},[]),s=l.useMemo(()=>({m:new me,q:new ke,e:new nt,v:new E,sc:new E}),[]);O(({clock:f})=>{if(!n.current)return;const u=f.elapsedTime,{m:o,q:m,e:x,v,sc:M}=s;for(let g=0;g<a;g++){const j=c[g],b=Math.sin(u*1.8+j.x*2.2+j.z*1.7)*.16;x.set(j.lean+b,j.rot,b*.6),m.setFromEuler(x),v.set(j.x,.1,j.z),M.set(j.s,j.s,j.s),o.compose(v,m,M),n.current.setMatrixAt(g,o)}n.current.instanceMatrix.needsUpdate=!0});const d=f=>{if(!f||f.userData.done)return;f.userData.done=!0;const u=new me,o=["#fda4af","#fde68a","#ffffff","#c4b5fd"];h.forEach((m,x)=>{u.makeScale(m.s,m.s,m.s).setPosition(m.x,.13,m.z),f.setMatrixAt(x,u),f.setColorAt(x,new k(t?"#fda4af":o[m.c]))}),f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)},p=f=>{if(!f||f.userData.colored)return;f.userData.colored=!0;const u=new k(e.grass),o=new k("#8fd6a0");c.forEach((m,x)=>f.setColorAt(x,u.clone().lerp(o,m.c*.8))),f.instanceColor&&(f.instanceColor.needsUpdate=!0)};return r.jsxs("group",{children:[r.jsxs("instancedMesh",{ref:f=>{n.current=f,p(f)},args:[void 0,void 0,a],frustumCulled:!1,children:[r.jsx("coneGeometry",{args:[.016,.17,4]}),r.jsx("meshStandardMaterial",{roughness:.9})]},`b-${t}`),r.jsxs("instancedMesh",{ref:d,args:[void 0,void 0,i],frustumCulled:!1,children:[r.jsx("sphereGeometry",{args:[.025,8,8]}),r.jsx("meshStandardMaterial",{roughness:.6,emissive:"#ffffff",emissiveIntensity:.12})]},`f-${t}`)]})}function In({pal:e}){const t=Le(),n=l.useRef(),a=l.useRef([]);return O(({clock:i})=>{const c=i.elapsedTime;t.water.offset.set(c*.014,c*.008),a.current.forEach((h,s)=>{if(!h)return;const d=(c*.32+s/3)%1;h.scale.setScalar(.25+d*1.5),h.material.opacity=.4*(1-d)})}),r.jsxs("group",{position:[-1.35,.075,1.15],children:[r.jsxs("mesh",{rotation:[-Math.PI/2,0,0],receiveShadow:!0,children:[r.jsx("circleGeometry",{args:[.62,36]}),r.jsx("meshPhysicalMaterial",{ref:n,map:t.water,color:e.water,roughness:.06,metalness:.1,clearcoat:1,clearcoatRoughness:.05,ior:1.33,specularIntensity:1.2,envMapIntensity:1.4,transparent:!0,opacity:.94})]}),[0,1,2].map(i=>r.jsxs("mesh",{ref:c=>a.current[i]=c,rotation:[-Math.PI/2,0,0],position:[.08,.012,-.05],children:[r.jsx("ringGeometry",{args:[.3,.325,40]}),r.jsx("meshBasicMaterial",{color:"#dff4ff",transparent:!0,opacity:.3,depthWrite:!1})]},i)),[[-.28,.18,.13],[.3,.24,.1],[.12,-.34,.085]].map(([i,c,h],s)=>r.jsxs("mesh",{rotation:[-Math.PI/2,0,s*1.3],position:[i,.014,c],children:[r.jsx("circleGeometry",{args:[h,18,.5,5.4]}),r.jsx("meshStandardMaterial",{color:"#2e8b57",roughness:.7,side:ze})]},s)),r.jsxs("mesh",{position:[-.28,.05,.18],children:[r.jsx("sphereGeometry",{args:[.045,10,10]}),r.jsx("meshStandardMaterial",{color:"#f9a8d4",emissive:"#f9a8d4",emissiveIntensity:.3,roughness:.5})]})]})}function Gn({pal:e,scorpio:t}){const n=Le(),a=l.useRef();l.useEffect(()=>{if(!a.current)return;const h={mat:a.current,base:new k(t?"#c99aa6":"#a5d6b0"),rough:.95};return H.grassMats.push(h),()=>{H.grassMats=H.grassMats.filter(s=>s!==h)}},[t]);const i=l.useMemo(()=>[[-3.4,-.7,-1.4,.5],[3.6,-.3,-1.8,.65],[-2.9,.9,-2.6,.35],[3.1,1.3,-2.9,.4],[.4,-2.1,-2.2,.45]],[]),c=l.useMemo(()=>{const h=new Dr(2.3,2.9,26,7),s=h.attributes.position,d=ce(99),p=new Map;for(let f=0;f<s.count;f++){const u=s.getY(f),o=`${s.getX(f).toFixed(2)},${u.toFixed(2)},${s.getZ(f).toFixed(2)}`;p.has(o)||p.set(o,(d()-.5)*.34*(1-Math.abs(u)/1.6));const m=p.get(o),x=s.getX(f),v=s.getZ(f),M=Math.hypot(x,v)||1;s.setX(f,x+x/M*m),s.setZ(f,v+v/M*m)}return h.computeVertexNormals(),h},[]);return r.jsxs("group",{position:[0,-.55,0],children:[r.jsxs("mesh",{position:[0,-.12,0],receiveShadow:!0,children:[r.jsx("cylinderGeometry",{args:[2.65,2.35,.34,48]}),r.jsx("meshStandardMaterial",{ref:a,map:n.grass,bumpMap:n.grass,bumpScale:.35,color:t?"#c99aa6":"#a5d6b0",roughness:.95})]}),r.jsxs("mesh",{position:[0,-.34,0],children:[r.jsx("cylinderGeometry",{args:[2.38,2.1,.22,48]}),r.jsx("meshStandardMaterial",{map:n.rock,color:"#8a6f57",roughness:1})]}),r.jsx("mesh",{geometry:c,position:[0,-1.9,0],rotation:[Math.PI,0,.4],children:r.jsx("meshStandardMaterial",{map:n.rock,bumpMap:n.rock,bumpScale:.9,color:t?"#b08a98":"#c9b49a",roughness:1,flatShading:!0})}),r.jsxs("mesh",{position:[.55,-2.95,.3],rotation:[Math.PI,0,-.3],children:[r.jsx("coneGeometry",{args:[.75,1.7,11]}),r.jsx("meshStandardMaterial",{map:n.rock,color:"#a08a74",roughness:1,flatShading:!0})]}),r.jsx(Tn,{pal:e,scorpio:t}),r.jsx(In,{pal:e}),r.jsxs("group",{position:[0,.05,-1.55],children:[[-.85,.85].map(h=>r.jsxs("mesh",{position:[h,.95,0],castShadow:!0,children:[r.jsx("cylinderGeometry",{args:[.085,.11,1.9,14]}),r.jsx("meshPhysicalMaterial",{map:n.bark,color:"#d64545",roughness:.42,clearcoat:.55})]},h)),r.jsxs("mesh",{position:[0,2,0],castShadow:!0,children:[r.jsx("boxGeometry",{args:[2.45,.15,.2]}),r.jsx("meshPhysicalMaterial",{map:n.bark,color:"#d64545",roughness:.42,clearcoat:.55})]}),r.jsxs("mesh",{position:[0,2.1,0],children:[r.jsx("boxGeometry",{args:[2.55,.06,.26]}),r.jsx("meshStandardMaterial",{color:"#7c2d2d",roughness:.6})]}),r.jsxs("mesh",{position:[0,1.62,0],children:[r.jsx("boxGeometry",{args:[1.95,.11,.15]}),r.jsx("meshPhysicalMaterial",{map:n.bark,color:"#b83838",roughness:.45,clearcoat:.5})]}),r.jsxs("mesh",{position:[0,1.8,0],children:[r.jsx("boxGeometry",{args:[.12,.32,.12]}),r.jsx("meshStandardMaterial",{color:"#a52f2f",roughness:.5})]})]}),r.jsx(Se,{position:[-1.6,.05,-.55],scale:1.25,pal:e,seed:3,swayPhase:0}),r.jsx(Se,{position:[1.75,.05,-.9],scale:1.05,pal:e,seed:7,swayPhase:1.4}),r.jsx(Se,{position:[-2.1,.05,.5],scale:.85,pal:e,seed:11,swayPhase:2.6}),r.jsx(Se,{position:[2.2,.05,.3],scale:.72,pal:e,seed:17,swayPhase:4}),r.jsx(Se,{position:[.95,.05,-1.85],scale:.9,pal:e,seed:23,swayPhase:5.2}),[-1.15,1.15].map((h,s)=>r.jsxs("group",{position:[h,.05,1.4],ref:d=>{Ae.groups[s]=d},children:[r.jsxs("mesh",{position:[0,.05,0],castShadow:!0,children:[r.jsx("cylinderGeometry",{args:[.14,.17,.1,10]}),r.jsx("meshStandardMaterial",{map:n.rock,color:"#9aa3ad",roughness:1})]}),r.jsxs("mesh",{position:[0,.32,0],castShadow:!0,children:[r.jsx("cylinderGeometry",{args:[.045,.055,.46,10]}),r.jsx("meshStandardMaterial",{map:n.rock,color:"#8b95a1",roughness:1})]}),r.jsxs("mesh",{position:[0,.66,0],children:[r.jsx("boxGeometry",{args:[.24,.22,.24]}),r.jsx("meshStandardMaterial",{ref:d=>{Ae.mats[s]=d},color:"#ffd9a0",emissive:"#ffb45e",emissiveIntensity:2.4,roughness:.4})]}),r.jsxs("mesh",{position:[0,.83,0],castShadow:!0,children:[r.jsx("coneGeometry",{args:[.24,.14,4]}),r.jsx("meshStandardMaterial",{map:n.rock,color:"#7d8794",roughness:1,flatShading:!0})]}),r.jsx("pointLight",{ref:d=>{Ae.lights[s]=d},position:[0,.68,0],intensity:2.6,distance:3.4,color:"#ffb45e"})]},h)),[0,1,2,3].map(h=>r.jsxs("mesh",{position:[(h-1.5)*.14+.35,.065,.95+h*.4],rotation:[0,h*.7,0],scale:[1,.32,.82],receiveShadow:!0,castShadow:!0,children:[r.jsx("dodecahedronGeometry",{args:[.3-h*.025,1]}),r.jsx("meshStandardMaterial",{map:n.rock,color:"#aeb6bf",roughness:1,flatShading:!0})]},h)),[[-2.25,-1.15,.3],[2.35,-1.5,.38],[1.95,1.55,.24]].map(([h,s,d],p)=>r.jsxs("mesh",{position:[h,.12,s],rotation:[p*1.2,p*2.1,.3],castShadow:!0,receiveShadow:!0,children:[r.jsx("dodecahedronGeometry",{args:[d,1]}),r.jsx("meshStandardMaterial",{map:n.rock,bumpMap:n.rock,bumpScale:.5,color:"#a89a89",roughness:1,flatShading:!0})]},p)),i.map(([h,s,d,p],f)=>r.jsx(ct,{speed:1.4,rotationIntensity:.5,floatIntensity:.9,children:r.jsxs("mesh",{position:[h,s,d],rotation:[f,f*1.7,.4],children:[r.jsx("dodecahedronGeometry",{args:[p,1]}),r.jsx("meshStandardMaterial",{map:n.rock,bumpMap:n.rock,bumpScale:.7,color:"#b3a08d",roughness:1,flatShading:!0})]})},f))]})}function we({position:e,scale:t,pal:n,seed:a,speed:i}){const c=Le(),h=l.useRef(),s=l.useMemo(()=>{const p=ce(a*331+7),f=ae?10:22;return Array.from({length:f},(u,o)=>{const m=o/(f-1),x=(m-.5)*2.6+(p()-.5)*.7,M=Math.sin(m*Math.PI)*.55*(.5+p()*.7)+(p()-.5)*.34,g=(p()-.5)*.9,j=.5+Math.sin(m*Math.PI)*.72+p()*.4,b=ne.clamp(.5+M*.85+(p()-.5)*.35,0,1);return{p:[x,M,g],s:j,shade:b,o:.15+p()*.24,rot:p()*Math.PI}})},[a]),d=l.useMemo(()=>{const p=new k(n.cloudLit),f=new k(n.cloudMid),u=new k(n.cloudShade);return s.map(o=>o.shade>.5?f.clone().lerp(p,(o.shade-.5)*2):u.clone().lerp(f,o.shade*2))},[n,s]);return l.useEffect(()=>{if(!h.current)return;const p=[];return h.current.children.forEach((f,u)=>{const o={mat:f.material,base:d[u].clone(),opacity:s[u].o};p.push(o),H.cloudSprites.push(o)}),()=>{H.cloudSprites=H.cloudSprites.filter(f=>!p.includes(f))}},[d,s]),O(({clock:p,pointer:f})=>{const u=p.elapsedTime;h.current.position.x=e[0]+Math.sin(u*i+a)*.85+f.x*.35,h.current.position.y=e[1]+Math.sin(u*i*1.7+a*2)*.14-f.y*.1}),r.jsx("group",{ref:h,position:e,scale:t,children:s.map((p,f)=>r.jsx("sprite",{position:p.p,scale:[p.s*1.65,p.s*1.02,1],children:r.jsx("spriteMaterial",{map:c.cloudPuff,color:d[f],transparent:!0,opacity:p.o,depthWrite:!1,rotation:p.rot})},f))})}function kn({pal:e}){return r.jsxs("group",{children:[r.jsx(we,{position:[-5.6,3.8,-5.5],scale:.95,pal:e,seed:2,speed:.045}),r.jsx(we,{position:[5.8,4.2,-6],scale:1.05,pal:e,seed:5,speed:.038}),r.jsx(we,{position:[-6.4,1.1,-3.6],scale:.75,pal:e,seed:8,speed:.055}),r.jsx(we,{position:[6.5,1.4,-3.8],scale:.85,pal:e,seed:11,speed:.05}),!ae&&r.jsx(we,{position:[.4,5.6,-8],scale:1.25,pal:e,seed:14,speed:.03}),!ae&&r.jsx(we,{position:[-3.4,4.6,-6.4],scale:.9,pal:e,seed:17,speed:.042})]})}function Dn({scorpio:e}){const t=l.useRef(),n=l.useMemo(()=>{const i=ce(2024);return Array.from({length:7},(c,h)=>({off:h*.55,y:(i()-.5)*.7,z:(i()-.5)*1.4,flap:6+i()*3,s:.7+i()*.6}))},[]);O(({clock:i})=>{const c=i.elapsedTime;t.current.children.forEach((h,s)=>{const d=n[s],p=(c*.55+d.off*2.4)%26-13;h.position.set(p,4.4+d.y+Math.sin(c*.8+s)*.22,-7.5+d.z);const f=Math.sin(c*d.flap+s*1.7)*.65;h.children[0].rotation.z=f,h.children[1].rotation.z=-f})});const a=e?"#2a0a14":"#16233f";return r.jsx("group",{ref:t,children:n.map((i,c)=>r.jsx("group",{scale:i.s,children:[-1,1].map(h=>r.jsxs("mesh",{position:[h*.14,0,0],children:[r.jsx("boxGeometry",{args:[.3,.018,.09]}),r.jsx("meshBasicMaterial",{color:a})]},h))},c))})}const Tt=[{color:"#38bdf8",r:3.45,s:.2,ring:!1,label:"Social Media App"},{color:"#f472b6",r:3.95,s:.17,ring:!0,label:"Music App"},{color:"#fbbf24",r:3.25,s:.15,ring:!1,label:"Shopping App"},{color:"#a78bfa",r:4.3,s:.18,ring:!0,label:"Solar System"}];function Bn({def:e,angle:t,pal:n,hovered:a,setHovered:i,index:c}){const h=l.useRef(),s=l.useRef(),d=l.useRef();return O(({clock:p})=>{const f=p.elapsedTime,u=a===c?1.55:1,o=ne.lerp(h.current.scale.x,u,.14);if(h.current.scale.setScalar(o),h.current.material.emissiveIntensity=ne.lerp(h.current.material.emissiveIntensity,a===c?1.5:.5,.14),h.current.rotation.y=f*(a===c?2.4:.7),s.current){const m=a===c?.42:0;s.current.position.y+=(m-s.current.position.y)*.12}d.current&&(d.current.rotation.z=f*.9)}),r.jsx(ct,{speed:2,floatIntensity:1.1,rotationIntensity:.25,children:r.jsx("group",{position:[Math.cos(t)*e.r,Math.sin(c*2.1)*.55,Math.sin(t)*e.r],children:r.jsxs("group",{ref:s,children:[r.jsxs("mesh",{ref:h,onPointerOver:p=>{p.stopPropagation(),i(c),document.body.style.cursor="pointer"},onPointerOut:()=>{i(-1),document.body.style.cursor=""},children:[r.jsx("sphereGeometry",{args:[e.s,32,32]}),r.jsx("meshPhysicalMaterial",{color:e.color,emissive:e.color,emissiveIntensity:.5,roughness:.12,metalness:.15,clearcoat:1,clearcoatRoughness:.12})]}),e.ring&&r.jsxs("mesh",{ref:d,rotation:[Math.PI/2.4,.4,0],children:[r.jsx("torusGeometry",{args:[e.s*1.65,.022,8,56]}),r.jsx("meshStandardMaterial",{color:n.accent,emissive:n.accent,emissiveIntensity:.8,roughness:.3})]}),a===c&&r.jsx(hn,{center:!0,position:[0,e.s+.34,0],style:{pointerEvents:"none"},zIndexRange:[20,0],children:r.jsx("div",{className:"orb-label",children:e.label})})]})})})}function Un({pal:e}){const t=l.useRef(),[n,a]=l.useState(-1);return O(({clock:i})=>{n===-1&&(t.current.rotation.y=i.elapsedTime*.11)}),r.jsxs("group",{ref:t,position:[0,.7,0],rotation:[.1,0,-.06],children:[Tt.map((i,c)=>r.jsx(Bn,{def:i,index:c,angle:c/Tt.length*Math.PI*2+.6,pal:e,hovered:n,setHovered:a},c)),r.jsxs("mesh",{rotation:[Math.PI/2,0,0],children:[r.jsx("torusGeometry",{args:[3.95,.008,6,140]}),r.jsx("meshBasicMaterial",{color:e.accent,transparent:!0,opacity:.3})]})]})}const It=[[-3.4,3.9,-7],[-3,3.55,-7],[-2.65,3.15,-7],[-2.2,2.8,-7],[-1.6,2.55,-7],[-.9,2.45,-7],[-.2,2.6,-7],[.45,2.95,-7],[.95,3.45,-7],[1.2,4,-7],[1.05,4.55,-7],[.7,4.85,-7],[1.35,4.95,-7]];function Wn({pal:e,scorpio:t}){return r.jsxs("group",{children:[r.jsx(yn,{name:"wx-constel",points:It,color:t?"#fda4af":"#93c5fd",lineWidth:1.4,transparent:!0,opacity:.4}),r.jsx("group",{name:"wx-constel-stars",children:It.map((n,a)=>r.jsxs("mesh",{position:n,children:[r.jsx("sphereGeometry",{args:[a===4?.085:.055,12,12]}),r.jsx("meshBasicMaterial",{color:a===4?"#fbbf24":"#e0f2fe",transparent:!0,opacity:t?1:.65})]},a))})]})}function Fn({scorpio:e}){const t=Le(),n=l.useRef();return O(({clock:a})=>{const i=5.2+Math.sin(a.elapsedTime*.6)*.35;n.current.scale.set(i,i,1)}),r.jsx("sprite",{ref:n,name:"wx-sun-glow",position:[7.5,5.2,-11],children:r.jsx("spriteMaterial",{map:t.cloudPuff,color:e?"#ff7a59":"#ffdf9e",transparent:!0,opacity:e?.85:.65,depthWrite:!1})})}function Hn({scorpio:e}){const t=l.useMemo(()=>new Re({side:kr,depthWrite:!1,fog:!1,uniforms:{top:{value:y.skyTop.clone()},mid:{value:y.skyMid.clone()},horizon:{value:y.horizon.clone()},sunDir:{value:new E(.55,.38,-.75).normalize()},sunCol:{value:y.sunCol.clone()},flash:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      varying vec3 vDir; uniform vec3 top; uniform vec3 mid; uniform vec3 horizon;
      uniform vec3 sunDir; uniform vec3 sunCol; uniform float flash;
      void main(){
        float h = clamp(vDir.y, -1.0, 1.0);
        vec3 col = h > 0.18 ? mix(mid, top, smoothstep(0.18, 0.85, h))
                            : mix(horizon, mid, smoothstep(-0.12, 0.18, h));
        float s = max(dot(normalize(vDir), sunDir), 0.0);
        col += sunCol * (pow(s, 90.0) * 0.85 + pow(s, 7.0) * 0.28);
        col += vec3(0.75, 0.85, 1.0) * flash * 0.55;
        gl_FragColor = vec4(col, 1.0);
      }`}),[]);return r.jsx("mesh",{name:"wx-sky",material:t,renderOrder:-10,children:r.jsx("sphereGeometry",{args:[46,32,20]})})}function Nn({pal:e,scorpio:t}){const n=Le(),a=l.useMemo(()=>{const c=ce(2024);return Array.from({length:11},(h,s)=>{const d=s/11*Math.PI*2+c()*.35,p=26+c()*8;return{p:[Math.cos(d)*p,-9+c()*1.6,Math.sin(d)*p-8],s:5+c()*5,h:6.5+c()*6,rot:c()*3}})},[]),i=l.useMemo(()=>[[-11.5,2.2,-12,.7],[12.5,3,-13,.85],[-14,-.4,-9,.5],[14.5,.8,-10,.6],[0,5.4,-17,1]],[]);return r.jsxs("group",{children:[a.map((c,h)=>r.jsxs("mesh",{position:c.p,rotation:[0,c.rot,0],children:[r.jsx("coneGeometry",{args:[c.s,c.h,7,3]}),r.jsx("meshStandardMaterial",{map:n.rock,color:t?"#8a5a6a":"#7e9cbd",roughness:1,flatShading:!0,transparent:!0,opacity:.62})]},h)),i.map(([c,h,s,d],p)=>r.jsx(ct,{speed:1.1,floatIntensity:.7,rotationIntensity:.2,children:r.jsxs("group",{position:[c,h,s],scale:d,children:[r.jsxs("mesh",{position:[0,.32,0],children:[r.jsx("cylinderGeometry",{args:[1.05,.85,.3,22]}),r.jsx("meshStandardMaterial",{map:n.grass,color:t?"#b98a97":"#8fc49c",roughness:.95})]}),r.jsxs("mesh",{position:[0,-.65,0],rotation:[Math.PI,0,p],children:[r.jsx("coneGeometry",{args:[.85,1.6,9]}),r.jsx("meshStandardMaterial",{map:n.rock,color:"#a08a74",roughness:1,flatShading:!0})]}),r.jsx(Se,{position:[.25,.45,-.15],scale:.62,pal:e,seed:31+p*4,swayPhase:p*1.7})]})},p))]})}function Vn({scorpio:e}){const t=l.useRef();return O(({clock:n})=>{t.current&&(t.current.rotation.z=Math.sin(n.elapsedTime*.07)*.03)}),r.jsx("group",{ref:t,name:"wx-god-rays",position:[4.6,3.4,-5.5],rotation:[.22,0,.62],children:[0,1,2].map(n=>r.jsxs("mesh",{position:[(n-1)*1.7,0,-n*.8],rotation:[Math.PI,0,0],children:[r.jsx("coneGeometry",{args:[.85+n*.35,11,20,1,!0]}),r.jsx("meshBasicMaterial",{color:e?"#ff9a66":"#ffe3ae",transparent:!0,opacity:.02-n*.005,blending:Ge,depthWrite:!1,side:ze,fog:!1})]},n))})}const Ae={mats:[],lights:[],groups:[]},Gt=new k("#fb7185"),kt=new k("#5eead4"),Xn=new k("#ffb45e"),Me=new k,Dt=new me,Bt=new ke,Ut=new E,Wt=new E,fe=28;function $n(){const e=l.useRef(),t=l.useRef([]),n=l.useRef(new Array(fe).fill(0)),a=l.useRef(0),i=l.useRef(Array.from({length:10},()=>({t:99}))),c=l.useRef(0);return l.useEffect(()=>Ie.onBeat(h=>{a.current=Math.min(1.2,h);const s=i.current[c.current%i.current.length];c.current+=1,s.t=0}),[]),l.useEffect(()=>{if(e.current){for(let h=0;h<fe;h++)Me.copy(Gt).lerp(kt,h/(fe-1)),e.current.setColorAt(h,Me);e.current.instanceColor&&(e.current.instanceColor.needsUpdate=!0)}},[]),O((h,s)=>{const d=pe.get().musicOn,{bass:p,mid:f}=Ie.bands;if(a.current=Math.max(0,a.current-s*3.2),Ae.mats.forEach((u,o)=>{if(!u)return;u.emissiveIntensity=(d?1.1+p*2.5+a.current*.8:2.4)*y.lamp,Me.copy(Xn),d&&Me.lerp(Gt.clone().lerp(kt,Math.min(1,f*1.6)),.75),u.emissive.copy(Me);const m=Ae.lights[o];m&&(m.intensity=(d?1.4+p*4.5:2.6)*y.lamp,m.color.copy(Me));const x=Ae.groups[o];if(x){const v=1+a.current*.1;x.scale.set(v,v,v)}}),e.current&&(e.current.visible=d,d)){const u=Ie.freqBins(fe);for(let o=0;o<fe;o++){n.current[o]+=(u[o]-n.current[o])*.25;const m=.12+n.current[o]*1.5,x=o/fe*Math.PI*2;Ut.set(Math.cos(x)*3.35,-.55+m/2,Math.sin(x)*3.35),Bt.setFromAxisAngle(new E(0,1,0),-x),Wt.set(1,m,1),Dt.compose(Ut,Bt,Wt),e.current.setMatrixAt(o,Dt)}e.current.instanceMatrix.needsUpdate=!0}i.current.forEach((u,o)=>{const m=t.current[o];if(!m)return;u.t+=s;const x=u.t/1;if(!d||x>=1){m.visible=!1;return}m.visible=!0;const v=.6+x*5.4;m.scale.set(v,v,1),m.material.opacity=.55*(1-x)})}),r.jsxs("group",{children:[r.jsxs("instancedMesh",{ref:e,args:[void 0,void 0,fe],frustumCulled:!1,children:[r.jsx("boxGeometry",{args:[.14,1,.14]}),r.jsx("meshBasicMaterial",{toneMapped:!1,transparent:!0,opacity:.92})]}),Array.from({length:10}).map((h,s)=>r.jsxs("mesh",{ref:d=>{t.current[s]=d},position:[0,-.44,0],rotation:[-Math.PI/2,0,0],visible:!1,children:[r.jsx("ringGeometry",{args:[.92,1,48]}),r.jsx("meshBasicMaterial",{color:"#5eead4",transparent:!0,opacity:0,side:ze,depthWrite:!1,toneMapped:!1})]},s))]})}const je=[{p:[0,1.5,8.6],l:[0,.9,0]},{p:[4.6,2.3,6.4],l:[0,.7,0]},{p:[-4.8,2.7,6.2],l:[0,.8,0]},{p:[0,3.6,7.4],l:[0,.4,0]},{p:[0,1.3,10.2],l:[0,1,0]}];function Yn({scrollRef:e,mouseRef:t}){const{camera:n,size:a}=xe(),i=l.useRef(new E(0,.9,0)),c=l.useMemo(()=>new E,[]),h=l.useMemo(()=>new E,[]),s=l.useMemo(()=>new E,[]),d=l.useMemo(()=>new E,[]),p=l.useRef(0);return l.useEffect(()=>Ie.onBeat(f=>{p.current=Math.min(1,f)}),[]),O((f,u)=>{if(pe.get().mode==="drive")return;p.current=Math.max(0,p.current-u*3.4);const o=46+p.current*1.2;Math.abs(n.fov-o)>.01&&(n.fov+=(o-n.fov)*.35,n.updateProjectionMatrix());const m=ne.clamp(e.current,0,1)*(je.length-1),x=Math.min(Math.floor(m),je.length-2),v=m-x,M=v*v*(3-2*v);c.set(...je[x].p).lerp(s.set(...je[x+1].p),M),h.set(...je[x].l).lerp(d.set(...je[x+1].l),M);const g=a.width/a.height,j=g<.75?1.72:g<1.15?1.3:1;c.multiplyScalar(j),c.x+=t.current.x*.55,c.y+=t.current.y*.35,n.position.lerp(c,.045),y.shake>5e-4&&(n.position.x+=(Math.random()-.5)*y.shake*2,n.position.y+=(Math.random()-.5)*y.shake*2),V.jumpNudge&&(n.position.y-=V.jumpNudge),i.current.lerp(h,.05),n.lookAt(i.current)}),null}function qn({scorpio:e,scrollRef:t,mouseRef:n,dragRef:a}){const i=e?Ot.scorpio:Ot.ghibli,c=l.useRef(),{size:h}=xe(),s=br(d=>d.mode)==="drive";return O(({clock:d})=>{if(pe.get().mode==="drive"){a.current.current+=(0-a.current.current)*.08,a.current.target=a.current.current,c.current.rotation.y=a.current.current,c.current.position.x+=(0-c.current.position.x)*.08,c.current.position.y+=(0-c.current.position.y)*.08;return}t.current<.04&&!a.current.dragging&&(a.current.target+=.0016),a.current.current+=(a.current.target-a.current.current)*.06,c.current.rotation.y=a.current.current;const f=Math.max(0,1-t.current*4),u=h.width>900,o=u?1.65*f:0,m=(u?.3:2)*f+Math.sin(d.elapsedTime*.7)*.09;c.current.position.x+=(o-c.current.position.x)*.05,c.current.position.y+=(m-c.current.position.y)*.05}),r.jsxs(r.Fragment,{children:[r.jsx("fog",{attach:"fog",args:[i.fog,10,32]}),r.jsx("hemisphereLight",{name:"wx-hemi",args:[i.hemiSky,i.hemiGround,1.05]}),r.jsx("directionalLight",{name:"wx-sun",position:[6,8,4],intensity:2.65,color:i.sun,castShadow:!0,"shadow-mapSize":h.width>900?[2048,2048]:[512,512],"shadow-radius":5,"shadow-camera-left":-5,"shadow-camera-right":5,"shadow-camera-top":5,"shadow-camera-bottom":-5,"shadow-camera-far":22,"shadow-bias":-4e-4}),r.jsx("directionalLight",{name:"wx-accent",position:[-6,3,-4],intensity:.55,color:i.accent}),r.jsx("pointLight",{name:"wx-point",position:[0,2.4,3.4],intensity:7,distance:9,color:i.accent}),r.jsx(wn,{radius:42,depth:26,count:ae?900:2600,factor:4.2,saturation:.5,fade:!0,speed:.7}),r.jsx(Ct,{name:"wx-sparkles",count:ae?50:150,scale:[13,7,9],position:[0,1.6,-1],size:3.4,speed:.35,color:i.sparkle,opacity:.8}),r.jsx(Ct,{name:"wx-sparkles-2",count:ae?25:70,scale:[9,4,7],position:[0,.6,.5],size:5.5,speed:.22,color:i.accent,opacity:.55}),r.jsx(Hn,{scorpio:e}),r.jsx(Nn,{pal:i,scorpio:e}),r.jsx(Vn,{scorpio:e}),r.jsx(Fn,{scorpio:e}),r.jsx(Wn,{pal:i,scorpio:e}),r.jsx(kn,{pal:i}),r.jsx(Dn,{scorpio:e}),r.jsxs("group",{ref:c,children:[r.jsx(Gn,{pal:i,scorpio:e}),r.jsx($n,{}),r.jsx(He,{scorpio:e}),r.jsx("group",{position:[0,-.5,0],children:r.jsx(On,{scorpio:e,scrollRef:t})}),r.jsx(Un,{pal:i}),s&&r.jsx(l.Suspense,{fallback:null,children:r.jsx(Rn,{})})]}),r.jsx(Yn,{scrollRef:t,mouseRef:n})]})}const Zn=l.lazy(()=>Ht(()=>import("./Effects-CW2Dvqmu.js"),__vite__mapDeps([5,1,2,3]),import.meta.url));function Qn(){const e=xe(t=>t.invalidate);return l.useEffect(()=>{let t=0;const n=setInterval(()=>{document.hidden||(t+=1,window.scrollY>window.innerHeight*3&&pe.get().mode==="explore"&&t%3!==0)||e()},33);return()=>clearInterval(n)},[e]),null}function es({scorpio:e,scrollRef:t,mouseRef:n,dragRef:a}){const i=typeof window<"u"?window.innerWidth/window.innerHeight:1.6,c=i<.75?1.72:i<1.15?1.3:1,h=_e.get().lite;return r.jsx(rn,{shadows:h?!1:"soft",frameloop:h?"demand":"always",dpr:[1,_e.get().dprCap],camera:{position:[0,1.5*c,8.6*c],fov:46,near:.1,far:90},gl:{antialias:!0,alpha:!0,stencil:!1,powerPreference:"high-performance"},onCreated:({gl:s})=>{s.toneMapping=4,s.toneMappingExposure=1.14,window.__glInfo=()=>{var d;return{...s.info.render,programs:(d=s.info.programs)==null?void 0:d.length}}},children:r.jsxs(l.Suspense,{fallback:null,children:[h&&r.jsx(Qn,{}),r.jsx(qn,{scorpio:e,scrollRef:t,mouseRef:n,dragRef:a}),r.jsx(Zn,{})]})})}export{es as default};
