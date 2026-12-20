const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Drive-DWrMl_UZ.js","./index-CE3DtI9h.js","./index-CCabg5Id.css","./weather-fuuaMGzB.js","./drive-BYG7Sdz9.js","./Effects-Bq5FslaL.js"])))=>i.map(i=>d[i]);
import{r as u,j as r,c as yr,a as Se,q as We,g as gr,b as Ut,d as Le,u as vr,_ as Wt,e as N,p as br}from"./index-CE3DtI9h.js";import{e as Ft,u as wr,a as Mr,c as jr,b as Sr,i as Er,E as Pr,B as Ar,d as _r,T as zr,f as Pe,g as T,V as A,D as Ae,h as Fe,P as Ht,O as Nt,R as Vt,I as Cr,F as dt,j as Je,k as we,W as Rr,l as tt,S as Xt,m as _e,U as ft,n as ht,M as Lr,o as he,L as Or,p as Oe,q as se,C as k,A as Te,r as Tr,t as Xe,w as W,Q as He,s as $t,v as Ke,x as Me,y as Gr,z as Yt,G as qt,H as y,J as Ir,K as kr,N as Br,X as Dr}from"./weather-fuuaMGzB.js";function mt(e,t){let s;return(...c)=>{window.clearTimeout(s),s=window.setTimeout(()=>e(...c),t)}}function Ur({debounce:e,scroll:t,polyfill:s,offsetSize:c}={debounce:0,scroll:!1,offsetSize:!1}){const a=s||(typeof window>"u"?class{}:window.ResizeObserver);if(!a)throw new Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");const[l,f]=u.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),n=u.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:l,orientationHandler:null}),d=e?typeof e=="number"?e:e.scroll:null,o=e?typeof e=="number"?e:e.resize:null,h=u.useRef(!1);u.useEffect(()=>(h.current=!0,()=>void(h.current=!1)));const[m,i,p]=u.useMemo(()=>{const v=()=>{if(!n.current.element)return;const{left:_,top:w,width:E,height:V,bottom:O,right:F,x:H,y:b}=n.current.element.getBoundingClientRect(),j={left:_,top:w,width:E,height:V,bottom:O,right:F,x:H,y:b};n.current.element instanceof HTMLElement&&c&&(j.height=n.current.element.offsetHeight,j.width=n.current.element.offsetWidth),Object.freeze(j),h.current&&!Nr(n.current.lastBounds,j)&&f(n.current.lastBounds=j)};return[v,o?mt(v,o):v,d?mt(v,d):v]},[f,c,d,o]);function x(){n.current.scrollContainers&&(n.current.scrollContainers.forEach(v=>v.removeEventListener("scroll",p,!0)),n.current.scrollContainers=null),n.current.resizeObserver&&(n.current.resizeObserver.disconnect(),n.current.resizeObserver=null),n.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",n.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",n.current.orientationHandler))}function g(){n.current.element&&(n.current.resizeObserver=new a(p),n.current.resizeObserver.observe(n.current.element),t&&n.current.scrollContainers&&n.current.scrollContainers.forEach(v=>v.addEventListener("scroll",p,{capture:!0,passive:!0})),n.current.orientationHandler=()=>{p()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",n.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",n.current.orientationHandler))}const M=v=>{!v||v===n.current.element||(x(),n.current.element=v,n.current.scrollContainers=Zt(v),g())};return Fr(p,!!t),Wr(i),u.useEffect(()=>{x(),g()},[t,p,i]),u.useEffect(()=>x,[]),[M,l,m]}function Wr(e){u.useEffect(()=>{const t=e;return window.addEventListener("resize",t),()=>void window.removeEventListener("resize",t)},[e])}function Fr(e,t){u.useEffect(()=>{if(t){const s=e;return window.addEventListener("scroll",s,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",s,!0)}},[e,t])}function Zt(e){const t=[];if(!e||e===document.body)return t;const{overflow:s,overflowX:c,overflowY:a}=window.getComputedStyle(e);return[s,c,a].some(l=>l==="auto"||l==="scroll")&&t.push(e),[...t,...Zt(e.parentElement)]}const Hr=["x","y","top","bottom","left","right","width","height"],Nr=(e,t)=>Hr.every(s=>e[s]===t[s]);var Vr=Object.defineProperty,Xr=Object.defineProperties,$r=Object.getOwnPropertyDescriptors,pt=Object.getOwnPropertySymbols,Yr=Object.prototype.hasOwnProperty,qr=Object.prototype.propertyIsEnumerable,xt=(e,t,s)=>t in e?Vr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s,yt=(e,t)=>{for(var s in t||(t={}))Yr.call(t,s)&&xt(e,s,t[s]);if(pt)for(var s of pt(t))qr.call(t,s)&&xt(e,s,t[s]);return e},Zr=(e,t)=>Xr(e,$r(t)),gt,vt;typeof window<"u"&&((gt=window.document)!=null&&gt.createElement||((vt=window.navigator)==null?void 0:vt.product)==="ReactNative")?u.useLayoutEffect:u.useEffect;function Qt(e,t,s){if(!e)return;if(s(e)===!0)return e;let c=e.child;for(;c;){const a=Qt(c,t,s);if(a)return a;c=c.sibling}}function Jt(e){try{return Object.defineProperties(e,{_currentRenderer:{get(){return null},set(){}},_currentRenderer2:{get(){return null},set(){}}})}catch{return e}}const bt=console.error;console.error=function(){const e=[...arguments].join("");if(e!=null&&e.startsWith("Warning:")&&e.includes("useContext")){console.error=bt;return}return bt.apply(this,arguments)};const rt=Jt(u.createContext(null));class Kt extends u.Component{render(){return u.createElement(rt.Provider,{value:this._reactInternals},this.props.children)}}function Qr(){const e=u.useContext(rt);if(e===null)throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");const t=u.useId();return u.useMemo(()=>{for(const c of[e,e==null?void 0:e.alternate]){if(!c)continue;const a=Qt(c,!1,l=>{let f=l.memoizedState;for(;f;){if(f.memoizedState===t)return!0;f=f.next}});if(a)return a}},[e,t])}function Jr(){const e=Qr(),[t]=u.useState(()=>new Map);t.clear();let s=e;for(;s;){if(s.type&&typeof s.type=="object"){const a=s.type._context===void 0&&s.type.Provider===s.type?s.type:s.type._context;a&&a!==rt&&!t.has(a)&&t.set(a,u.useContext(Jt(a)))}s=s.return}return t}function Kr(){const e=Jr();return u.useMemo(()=>Array.from(e.keys()).reduce((t,s)=>c=>u.createElement(t,null,u.createElement(s.Provider,Zr(yt({},c),{value:e.get(s)}))),t=>u.createElement(Kt,yt({},t))),[e])}const es=u.forwardRef(function({children:t,fallback:s,resize:c,style:a,gl:l,events:f=Sr,eventSource:n,eventPrefix:d,shadows:o,linear:h,flat:m,legacy:i,orthographic:p,frameloop:x,dpr:g,performance:M,raycaster:v,camera:_,scene:w,onPointerMissed:E,onCreated:V,...O},F){u.useMemo(()=>Ft(zr),[]);const H=Kr(),[b,j]=Ur({scroll:!0,debounce:{scroll:50,resize:0},...c}),P=u.useRef(null),ne=u.useRef(null);u.useImperativeHandle(F,()=>P.current);const oe=wr(E),[R,I]=u.useState(!1),[K,z]=u.useState(!1);if(R)throw R;if(K)throw K;const Z=u.useRef(null);Mr(()=>{const $=P.current;j.width>0&&j.height>0&&$&&(Z.current||(Z.current=jr($)),Z.current.configure({gl:l,events:f,shadows:o,linear:h,flat:m,legacy:i,orthographic:p,frameloop:x,dpr:g,performance:M,raycaster:v,camera:_,scene:w,size:j,onPointerMissed:(...S)=>oe.current==null?void 0:oe.current(...S),onCreated:S=>{S.events.connect==null||S.events.connect(n?Er(n)?n.current:n:ne.current),d&&S.setEvents({compute:(Q,G)=>{const Y=Q[d+"X"],C=Q[d+"Y"];G.pointer.set(Y/G.size.width*2-1,-(C/G.size.height)*2+1),G.raycaster.setFromCamera(G.pointer,G.camera)}}),V==null||V(S)}}),Z.current.render(r.jsx(H,{children:r.jsx(Pr,{set:z,children:r.jsx(u.Suspense,{fallback:r.jsx(Ar,{set:I}),children:t??null})})})))}),u.useEffect(()=>{const $=P.current;if($)return()=>_r($)},[]);const X=n?"none":"auto";return r.jsx("div",{ref:ne,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:X,...a},...O,children:r.jsx("div",{ref:b,style:{width:"100%",height:"100%"},children:r.jsx("canvas",{ref:P,style:{display:"block"},children:s})})})}),ts=u.forwardRef(function(t,s){return r.jsx(Kt,{children:r.jsx(es,{...t,ref:s})})});function Ee(){return Ee=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var c in s)({}).hasOwnProperty.call(s,c)&&(e[c]=s[c])}return e},Ee.apply(null,arguments)}const Ge=new A,st=new A,rs=new A,wt=new Fe;function ss(e,t,s){const c=Ge.setFromMatrixPosition(e.matrixWorld);c.project(t);const a=s.width/2,l=s.height/2;return[c.x*a+a,-(c.y*l)+l]}function ns(e,t){const s=Ge.setFromMatrixPosition(e.matrixWorld),c=st.setFromMatrixPosition(t.matrixWorld),a=s.sub(c),l=t.getWorldDirection(rs);return a.angleTo(l)>Math.PI/2}function os(e,t,s,c){const a=Ge.setFromMatrixPosition(e.matrixWorld),l=a.clone();l.project(t),wt.set(l.x,l.y),s.setFromCamera(wt,t);const f=s.intersectObjects(c,!0);if(f.length){const n=f[0].distance;return a.distanceTo(s.ray.origin)<n}return!0}function is(e,t){if(t instanceof Nt)return t.zoom;if(t instanceof Ht){const s=Ge.setFromMatrixPosition(e.matrixWorld),c=st.setFromMatrixPosition(t.matrixWorld),a=t.fov*Math.PI/180,l=s.distanceTo(c);return 1/(2*Math.tan(a/2)*l)}else return 1}function as(e,t,s){if(t instanceof Ht||t instanceof Nt){const c=Ge.setFromMatrixPosition(e.matrixWorld),a=st.setFromMatrixPosition(t.matrixWorld),l=c.distanceTo(a),f=(s[1]-s[0])/(t.far-t.near),n=s[1]-f*t.far;return Math.round(f*l+n)}}const et=e=>Math.abs(e)<1e-10?0:e;function er(e,t,s=""){let c="matrix3d(";for(let a=0;a!==16;a++)c+=et(t[a]*e.elements[a])+(a!==15?",":")");return s+c}const cs=(e=>t=>er(t,e))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),ls=(e=>(t,s)=>er(t,e(s),"translate(-50%,-50%)"))(e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1]);function us(e){return e&&typeof e=="object"&&"current"in e}const ds=u.forwardRef(({children:e,eps:t=.001,style:s,className:c,prepend:a,center:l,fullscreen:f,portal:n,distanceFactor:d,sprite:o=!1,transform:h=!1,occlude:m,onOcclude:i,castShadow:p,receiveShadow:x,material:g,geometry:M,zIndexRange:v=[16777271,0],calculatePosition:_=ss,as:w="div",wrapperClass:E,pointerEvents:V="auto",...O},F)=>{const{gl:H,camera:b,scene:j,size:P,raycaster:ne,events:oe,viewport:R}=Pe(),[I]=u.useState(()=>document.createElement(w)),K=u.useRef(),z=u.useRef(null),Z=u.useRef(0),X=u.useRef([0,0]),$=u.useRef(null),S=u.useRef(null),Q=(n==null?void 0:n.current)||oe.connected||H.domElement.parentNode,G=u.useRef(null),Y=u.useRef(!1),C=u.useMemo(()=>m&&m!=="blending"||Array.isArray(m)&&m.length&&us(m[0]),[m]);u.useLayoutEffect(()=>{const q=H.domElement;m&&m==="blending"?(q.style.zIndex=`${Math.floor(v[0]/2)}`,q.style.position="absolute",q.style.pointerEvents="none"):(q.style.zIndex=null,q.style.position=null,q.style.pointerEvents=null)},[m]),u.useLayoutEffect(()=>{if(z.current){const q=K.current=yr(I);if(j.updateMatrixWorld(),h)I.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{const L=_(z.current,b,P);I.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${L[0]}px,${L[1]}px,0);transform-origin:0 0;`}return Q&&(a?Q.prepend(I):Q.appendChild(I)),()=>{Q&&Q.removeChild(I),q.unmount()}}},[Q,h]),u.useLayoutEffect(()=>{E&&(I.className=E)},[E]);const J=u.useMemo(()=>h?{position:"absolute",top:0,left:0,width:P.width,height:P.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:l?"translate3d(-50%,-50%,0)":"none",...f&&{top:-P.height/2,left:-P.width/2,width:P.width,height:P.height},...s},[s,l,f,P,h]),Ne=u.useMemo(()=>({position:"absolute",pointerEvents:V}),[V]);u.useLayoutEffect(()=>{if(Y.current=!1,h){var q;(q=K.current)==null||q.render(u.createElement("div",{ref:$,style:J},u.createElement("div",{ref:S,style:Ne},u.createElement("div",{ref:F,className:c,style:s,children:e}))))}else{var L;(L=K.current)==null||L.render(u.createElement("div",{ref:F,style:J,className:c,children:e}))}});const me=u.useRef(!0);T(q=>{if(z.current){b.updateMatrixWorld(),z.current.updateWorldMatrix(!0,!1);const L=h?X.current:_(z.current,b,P);if(h||Math.abs(Z.current-b.zoom)>t||Math.abs(X.current[0]-L[0])>t||Math.abs(X.current[1]-L[1])>t){const ce=ns(z.current,b);let ie=!1;C&&(Array.isArray(m)?ie=m.map(le=>le.current):m!=="blending"&&(ie=[j]));const Ce=me.current;if(ie){const le=os(z.current,b,ne,ie);me.current=le&&!ce}else me.current=!ce;Ce!==me.current&&(i?i(!me.current):I.style.display=me.current?"block":"none");const Ie=Math.floor(v[0]/2),ur=m?C?[v[0],Ie]:[Ie-1,0]:v;if(I.style.zIndex=`${as(z.current,b,ur)}`,h){const[le,lt]=[P.width/2,P.height/2],Ve=b.projectionMatrix.elements[5]*lt,{isOrthographicCamera:ut,top:dr,left:fr,bottom:hr,right:mr}=b,pr=cs(b.matrixWorldInverse),xr=ut?`scale(${Ve})translate(${et(-(mr+fr)/2)}px,${et((dr+hr)/2)}px)`:`translateZ(${Ve}px)`;let ue=z.current.matrixWorld;o&&(ue=b.matrixWorldInverse.clone().transpose().copyPosition(ue).scale(z.current.scale),ue.elements[3]=ue.elements[7]=ue.elements[11]=0,ue.elements[15]=1),I.style.width=P.width+"px",I.style.height=P.height+"px",I.style.perspective=ut?"":`${Ve}px`,$.current&&S.current&&($.current.style.transform=`${xr}${pr}translate(${le}px,${lt}px)`,S.current.style.transform=ls(ue,1/((d||10)/400)))}else{const le=d===void 0?1:is(z.current,b)*d;I.style.transform=`translate3d(${L[0]}px,${L[1]}px,0) scale(${le})`}X.current=L,Z.current=b.zoom}}if(!C&&G.current&&!Y.current)if(h){if($.current){const L=$.current.children[0];if(L!=null&&L.clientWidth&&L!=null&&L.clientHeight){const{isOrthographicCamera:ce}=b;if(ce||M)O.scale&&(Array.isArray(O.scale)?O.scale instanceof A?G.current.scale.copy(O.scale.clone().divideScalar(1)):G.current.scale.set(1/O.scale[0],1/O.scale[1],1/O.scale[2]):G.current.scale.setScalar(1/O.scale));else{const ie=(d||10)/400,Ce=L.clientWidth*ie,Ie=L.clientHeight*ie;G.current.scale.set(Ce,Ie,1)}Y.current=!0}}}else{const L=I.children[0];if(L!=null&&L.clientWidth&&L!=null&&L.clientHeight){const ce=1/R.factor,ie=L.clientWidth*ce,Ce=L.clientHeight*ce;G.current.scale.set(ie,Ce,1),Y.current=!0}G.current.lookAt(q.camera.position)}});const ct=u.useMemo(()=>({vertexShader:h?void 0:`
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
      `}),[h]);return u.createElement("group",Ee({},O,{ref:z}),m&&!C&&u.createElement("mesh",{castShadow:p,receiveShadow:x,ref:G},M||u.createElement("planeGeometry",null),g||u.createElement("shaderMaterial",{side:Ae,vertexShader:ct.vertexShader,fragmentShader:ct.fragmentShader})))}),tr=parseInt(Vt.replace(/\D+/g,"")),rr=tr>=125?"uv1":"uv2",Mt=new tt,ke=new A;class nt extends Cr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],s=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],c=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(c),this.setAttribute("position",new dt(t,3)),this.setAttribute("uv",new dt(s,2))}applyMatrix4(t){const s=this.attributes.instanceStart,c=this.attributes.instanceEnd;return s!==void 0&&(s.applyMatrix4(t),c.applyMatrix4(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let s;t instanceof Float32Array?s=t:Array.isArray(t)&&(s=new Float32Array(t));const c=new Je(s,6,1);return this.setAttribute("instanceStart",new we(c,3,0)),this.setAttribute("instanceEnd",new we(c,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t,s=3){let c;t instanceof Float32Array?c=t:Array.isArray(t)&&(c=new Float32Array(t));const a=new Je(c,s*2,1);return this.setAttribute("instanceColorStart",new we(a,s,0)),this.setAttribute("instanceColorEnd",new we(a,s,s)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Rr(t.geometry)),this}fromLineSegments(t){const s=t.geometry;return this.setPositions(s.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tt);const t=this.attributes.instanceStart,s=this.attributes.instanceEnd;t!==void 0&&s!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Mt.setFromBufferAttribute(s),this.boundingBox.union(Mt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,s=this.attributes.instanceEnd;if(t!==void 0&&s!==void 0){const c=this.boundingSphere.center;this.boundingBox.getCenter(c);let a=0;for(let l=0,f=t.count;l<f;l++)ke.fromBufferAttribute(t,l),a=Math.max(a,c.distanceToSquared(ke)),ke.fromBufferAttribute(s,l),a=Math.max(a,c.distanceToSquared(ke));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}}class sr extends nt{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const s=t.length-3,c=new Float32Array(2*s);for(let a=0;a<s;a+=3)c[2*a]=t[a],c[2*a+1]=t[a+1],c[2*a+2]=t[a+2],c[2*a+3]=t[a+3],c[2*a+4]=t[a+4],c[2*a+5]=t[a+5];return super.setPositions(c),this}setColors(t,s=3){const c=t.length-s,a=new Float32Array(2*c);if(s===3)for(let l=0;l<c;l+=s)a[2*l]=t[l],a[2*l+1]=t[l+1],a[2*l+2]=t[l+2],a[2*l+3]=t[l+3],a[2*l+4]=t[l+4],a[2*l+5]=t[l+5];else for(let l=0;l<c;l+=s)a[2*l]=t[l],a[2*l+1]=t[l+1],a[2*l+2]=t[l+2],a[2*l+3]=t[l+3],a[2*l+4]=t[l+4],a[2*l+5]=t[l+5],a[2*l+6]=t[l+6],a[2*l+7]=t[l+7];return super.setColors(a,s),this}fromLine(t){const s=t.geometry;return this.setPositions(s.attributes.position.array),this}}class ot extends _e{constructor(t){super({type:"LineMaterial",uniforms:ft.clone(ft.merge([ht.common,ht.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Fe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
					#include <${tr>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(s){this.uniforms.diffuse.value=s}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(s){s===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(s){this.uniforms.linewidth.value=s}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(s){!!s!="USE_DASH"in this.defines&&(this.needsUpdate=!0),s===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(s){this.uniforms.dashScale.value=s}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(s){this.uniforms.dashSize.value=s}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(s){this.uniforms.dashOffset.value=s}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(s){this.uniforms.gapSize.value=s}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(s){this.uniforms.opacity.value=s}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(s){this.uniforms.resolution.value.copy(s)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(s){!!s!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),s===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(t)}}const $e=new he,jt=new A,St=new A,B=new he,D=new he,ee=new he,Ye=new A,qe=new Oe,U=new Or,Et=new A,Be=new tt,De=new Xt,te=new he;let re,fe;function Pt(e,t,s){return te.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),te.multiplyScalar(1/te.w),te.x=fe/s.width,te.y=fe/s.height,te.applyMatrix4(e.projectionMatrixInverse),te.multiplyScalar(1/te.w),Math.abs(Math.max(te.x,te.y))}function fs(e,t){const s=e.matrixWorld,c=e.geometry,a=c.attributes.instanceStart,l=c.attributes.instanceEnd,f=Math.min(c.instanceCount,a.count);for(let n=0,d=f;n<d;n++){U.start.fromBufferAttribute(a,n),U.end.fromBufferAttribute(l,n),U.applyMatrix4(s);const o=new A,h=new A;re.distanceSqToSegment(U.start,U.end,h,o),h.distanceTo(o)<fe*.5&&t.push({point:h,pointOnLine:o,distance:re.origin.distanceTo(h),object:e,face:null,faceIndex:n,uv:null,[rr]:null})}}function hs(e,t,s){const c=t.projectionMatrix,l=e.material.resolution,f=e.matrixWorld,n=e.geometry,d=n.attributes.instanceStart,o=n.attributes.instanceEnd,h=Math.min(n.instanceCount,d.count),m=-t.near;re.at(1,ee),ee.w=1,ee.applyMatrix4(t.matrixWorldInverse),ee.applyMatrix4(c),ee.multiplyScalar(1/ee.w),ee.x*=l.x/2,ee.y*=l.y/2,ee.z=0,Ye.copy(ee),qe.multiplyMatrices(t.matrixWorldInverse,f);for(let i=0,p=h;i<p;i++){if(B.fromBufferAttribute(d,i),D.fromBufferAttribute(o,i),B.w=1,D.w=1,B.applyMatrix4(qe),D.applyMatrix4(qe),B.z>m&&D.z>m)continue;if(B.z>m){const w=B.z-D.z,E=(B.z-m)/w;B.lerp(D,E)}else if(D.z>m){const w=D.z-B.z,E=(D.z-m)/w;D.lerp(B,E)}B.applyMatrix4(c),D.applyMatrix4(c),B.multiplyScalar(1/B.w),D.multiplyScalar(1/D.w),B.x*=l.x/2,B.y*=l.y/2,D.x*=l.x/2,D.y*=l.y/2,U.start.copy(B),U.start.z=0,U.end.copy(D),U.end.z=0;const g=U.closestPointToPointParameter(Ye,!0);U.at(g,Et);const M=se.lerp(B.z,D.z,g),v=M>=-1&&M<=1,_=Ye.distanceTo(Et)<fe*.5;if(v&&_){U.start.fromBufferAttribute(d,i),U.end.fromBufferAttribute(o,i),U.start.applyMatrix4(f),U.end.applyMatrix4(f);const w=new A,E=new A;re.distanceSqToSegment(U.start,U.end,E,w),s.push({point:E,pointOnLine:w,distance:re.origin.distanceTo(E),object:e,face:null,faceIndex:i,uv:null,[rr]:null})}}}class nr extends Lr{constructor(t=new nt,s=new ot({color:Math.random()*16777215})){super(t,s),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,s=t.attributes.instanceStart,c=t.attributes.instanceEnd,a=new Float32Array(2*s.count);for(let f=0,n=0,d=s.count;f<d;f++,n+=2)jt.fromBufferAttribute(s,f),St.fromBufferAttribute(c,f),a[n]=n===0?0:a[n-1],a[n+1]=a[n]+jt.distanceTo(St);const l=new Je(a,2,1);return t.setAttribute("instanceDistanceStart",new we(l,1,0)),t.setAttribute("instanceDistanceEnd",new we(l,1,1)),this}raycast(t,s){const c=this.material.worldUnits,a=t.camera;a===null&&!c&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const l=t.params.Line2!==void 0&&t.params.Line2.threshold||0;re=t.ray;const f=this.matrixWorld,n=this.geometry,d=this.material;fe=d.linewidth+l,n.boundingSphere===null&&n.computeBoundingSphere(),De.copy(n.boundingSphere).applyMatrix4(f);let o;if(c)o=fe*.5;else{const m=Math.max(a.near,De.distanceToPoint(re.origin));o=Pt(a,m,d.resolution)}if(De.radius+=o,re.intersectsSphere(De)===!1)return;n.boundingBox===null&&n.computeBoundingBox(),Be.copy(n.boundingBox).applyMatrix4(f);let h;if(c)h=fe*.5;else{const m=Math.max(a.near,Be.distanceToPoint(re.origin));h=Pt(a,m,d.resolution)}Be.expandByScalar(h),re.intersectsBox(Be)!==!1&&(c?fs(this,s):hs(this,a,s))}onBeforeRender(t){const s=this.material.uniforms;s&&s.resolution&&(t.getViewport($e),this.material.uniforms.resolution.value.set($e.z,$e.w))}}class ms extends nr{constructor(t=new sr,s=new ot({color:Math.random()*16777215})){super(t,s),this.isLine2=!0,this.type="Line2"}}const ps=u.forwardRef(function({points:t,color:s=16777215,vertexColors:c,linewidth:a,lineWidth:l,segments:f,dashed:n,...d},o){var h,m;const i=Pe(v=>v.size),p=u.useMemo(()=>f?new nr:new ms,[f]),[x]=u.useState(()=>new ot),g=(c==null||(h=c[0])==null?void 0:h.length)===4?4:3,M=u.useMemo(()=>{const v=f?new nt:new sr,_=t.map(w=>{const E=Array.isArray(w);return w instanceof A||w instanceof he?[w.x,w.y,w.z]:w instanceof Fe?[w.x,w.y,0]:E&&w.length===3?[w[0],w[1],w[2]]:E&&w.length===2?[w[0],w[1],0]:w});if(v.setPositions(_.flat()),c){s=16777215;const w=c.map(E=>E instanceof k?E.toArray():E);v.setColors(w.flat(),g)}return v},[t,f,c,g]);return u.useLayoutEffect(()=>{p.computeLineDistances()},[t,p]),u.useLayoutEffect(()=>{n?x.defines.USE_DASH="":delete x.defines.USE_DASH,x.needsUpdate=!0},[n,x]),u.useEffect(()=>()=>{M.dispose(),x.dispose()},[M]),u.createElement("primitive",Ee({object:p,ref:o},d),u.createElement("primitive",{object:M,attach:"geometry"}),u.createElement("primitive",Ee({object:x,attach:"material",color:s,vertexColors:!!c,resolution:[i.width,i.height],linewidth:(m=a??l)!==null&&m!==void 0?m:1,dashed:n,transparent:g===4},d)))}),xs=()=>parseInt(Vt.replace(/\D+/g,"")),or=xs(),it=u.forwardRef(({children:e,enabled:t=!0,speed:s=1,rotationIntensity:c=1,floatIntensity:a=1,floatingRange:l=[-.1,.1],autoInvalidate:f=!1,...n},d)=>{const o=u.useRef(null);u.useImperativeHandle(d,()=>o.current,[]);const h=u.useRef(Math.random()*1e4);return T(m=>{var i,p;if(!t||s===0)return;f&&m.invalidate();const x=h.current+m.clock.elapsedTime;o.current.rotation.x=Math.cos(x/4*s)/8*c,o.current.rotation.y=Math.sin(x/4*s)/8*c,o.current.rotation.z=Math.sin(x/4*s)/20*c;let g=Math.sin(x/4*s)/10;g=se.mapLinear(g,-.1,.1,(i=l==null?void 0:l[0])!==null&&i!==void 0?i:-.1,(p=l==null?void 0:l[1])!==null&&p!==void 0?p:.1),o.current.position.y=g*a,o.current.updateMatrix()}),u.createElement("group",n,u.createElement("group",{ref:o,matrixAutoUpdate:!1},e))});class ys extends _e{constructor(){super({uniforms:{time:{value:0},fade:{value:1}},vertexShader:`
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
	      #include <${or>=154?"colorspace_fragment":"encodings_fragment"}>
      }`})}}const gs=e=>new A().setFromSpherical(new Tr(e,Math.acos(1-Math.random()*2),Math.random()*2*Math.PI)),vs=u.forwardRef(({radius:e=100,depth:t=50,count:s=5e3,saturation:c=0,factor:a=4,fade:l=!1,speed:f=1},n)=>{const d=u.useRef(),[o,h,m]=u.useMemo(()=>{const p=[],x=[],g=Array.from({length:s},()=>(.5+.5*Math.random())*a),M=new k;let v=e+t;const _=t/s;for(let w=0;w<s;w++)v-=_*Math.random(),p.push(...gs(v).toArray()),M.setHSL(w/s,c,.9),x.push(M.r,M.g,M.b);return[new Float32Array(p),new Float32Array(x),new Float32Array(g)]},[s,t,a,e,c]);T(p=>d.current&&(d.current.uniforms.time.value=p.clock.elapsedTime*f));const[i]=u.useState(()=>new ys);return u.createElement("points",{ref:n},u.createElement("bufferGeometry",null,u.createElement("bufferAttribute",{attach:"attributes-position",args:[o,3]}),u.createElement("bufferAttribute",{attach:"attributes-color",args:[h,3]}),u.createElement("bufferAttribute",{attach:"attributes-size",args:[m,1]})),u.createElement("primitive",{ref:d,object:i,attach:"material",blending:Te,"uniforms-fade-value":l,depthWrite:!1,transparent:!0,vertexColors:!0}))});class bs extends _e{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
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
          #include <${or>=154?"colorspace_fragment":"encodings_fragment"}>
        }
      `})}get time(){return this.uniforms.time.value}set time(t){this.uniforms.time.value=t}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(t){this.uniforms.pixelRatio.value=t}}const ir=e=>e&&e.constructor===Float32Array,ws=e=>[e.r,e.g,e.b],ar=e=>e instanceof Fe||e instanceof A||e instanceof he,cr=e=>Array.isArray(e)?e:ar(e)?e.toArray():[e,e,e];function Re(e,t,s){return u.useMemo(()=>{if(t!==void 0){if(ir(t))return t;if(t instanceof k){const c=Array.from({length:e*3},()=>ws(t)).flat();return Float32Array.from(c)}else if(ar(t)||Array.isArray(t)){const c=Array.from({length:e*3},()=>cr(t)).flat();return Float32Array.from(c)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},s)},[t])}const At=u.forwardRef(({noise:e=1,count:t=100,speed:s=1,opacity:c=1,scale:a=1,size:l,color:f,children:n,...d},o)=>{u.useMemo(()=>Ft({SparklesImplMaterial:bs}),[]);const h=u.useRef(null),m=Pe(w=>w.viewport.dpr),i=cr(a),p=u.useMemo(()=>Float32Array.from(Array.from({length:t},()=>i.map(se.randFloatSpread)).flat()),[t,...i]),x=Re(t,l,Math.random),g=Re(t,c),M=Re(t,s),v=Re(t*3,e),_=Re(f===void 0?t*3:t,ir(f)?f:new k(f),()=>1);return T(w=>{h.current&&h.current.material&&(h.current.material.time=w.clock.elapsedTime)}),u.useImperativeHandle(o,()=>h.current,[]),u.createElement("points",Ee({key:`particle-${t}-${JSON.stringify(a)}`},d,{ref:h}),u.createElement("bufferGeometry",null,u.createElement("bufferAttribute",{attach:"attributes-position",args:[p,3]}),u.createElement("bufferAttribute",{attach:"attributes-size",args:[x,1]}),u.createElement("bufferAttribute",{attach:"attributes-opacity",args:[g,1]}),u.createElement("bufferAttribute",{attach:"attributes-speed",args:[M,1]}),u.createElement("bufferAttribute",{attach:"attributes-color",args:[_,3]}),u.createElement("bufferAttribute",{attach:"attributes-noise",args:[v,3]})),n||u.createElement("sparklesImplMaterial",{transparent:!0,pixelRatio:m,depthWrite:!1}))});function at(e){let t=e;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function lr(){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),s=t.createRadialGradient(32,32,2,32,32,30);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.55,"rgba(255,255,255,.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,64,64);const c=new Yt(e);return c.colorSpace=qt,c}const _t=new Oe,zt=new A,Ct=new A,Ms=new k,js=new k("#5b6b82"),Ze=new k("#eaf6ff");function Ss(){const e=u.useRef(),t=u.useRef([]),{count:s,drops:c,rippleData:a}=u.useMemo(()=>{const f=We.get(),n=f.mobile?1e3:2500,d=Math.round(n*f.particleMultiplier),o=at(60606),h=Array.from({length:d},()=>({x:(o()-.5)*17,y:o()*11-2,z:(o()-.5)*12-1,v:11+o()*4})),m=Array.from({length:40},()=>{const i=o()*Math.PI*2,p=Math.sqrt(o())*2.35;return{x:Math.cos(i)*p,z:Math.sin(i)*p,phase:o(),speed:.7+o()*.7}});return W.counts.rain=d,{count:d,drops:h,rippleData:m}},[]),l=u.useMemo(()=>new He().setFromEuler(new $t(0,0,se.degToRad(5))),[]);return u.useEffect(()=>()=>{var f,n;(f=e.current)==null||f.geometry.dispose(),(n=e.current)==null||n.material.dispose(),t.current.forEach(d=>{d==null||d.geometry.dispose(),d==null||d.material.dispose()})},[]),T((f,n)=>{const d=y.rainAmt,o=d>.01;if(W.counts.rainActive=o?s:0,e.current&&(e.current.visible=o,e.current.material.opacity=d*.78,o)){const h=Math.tan(se.degToRad(5));for(let m=0;m<s;m++){const i=c[m];i.y-=i.v*n,i.x-=i.v*h*n,i.y<-.6&&(i.y=9+Math.random()*1.5,i.x=(Math.random()-.5)*17),zt.set(i.x,i.y,i.z),Ct.set(1,.8+i.v/22,1),_t.compose(zt,l,Ct),e.current.setMatrixAt(m,_t)}e.current.instanceMatrix.needsUpdate=!0}a.forEach((h,m)=>{const i=t.current[m];if(!i||(i.visible=o,!o))return;const p=(performance.now()/1e3*h.speed+h.phase)%1,x=.25+p*1.5;i.scale.set(x,x,1),i.material.opacity=d*.5*(1-p)})}),r.jsxs("group",{children:[r.jsxs("instancedMesh",{ref:e,args:[void 0,void 0,s],frustumCulled:!1,visible:!1,children:[r.jsx("boxGeometry",{args:[.013,.46,.013]}),r.jsx("meshBasicMaterial",{color:"#bcd9f5",transparent:!0,opacity:0,depthWrite:!1})]}),a.map((f,n)=>r.jsxs("mesh",{ref:d=>{t.current[n]=d},position:[f.x,-.47,f.z],rotation:[-Math.PI/2,0,0],visible:!1,children:[r.jsx("ringGeometry",{args:[.09,.105,24]}),r.jsx("meshBasicMaterial",{color:"#dff4ff",transparent:!0,opacity:0,depthWrite:!1,side:Ae})]},n))]})}function Es(){const e=u.useRef(),{count:t,flakes:s,geo:c,mat:a}=u.useMemo(()=>{const l=We.get(),f=l.mobile?900:2200,n=Math.round(f*l.particleMultiplier),d=at(70707),o=Array.from({length:n},()=>({x:(d()-.5)*17,y:d()*11-2,z:(d()-.5)*12-1,v:.55+d()*.75,sway:.4+d()*.9,phase:d()*Math.PI*2,size:14+d()*30})),h=new Float32Array(n*3),m=new Float32Array(n);o.forEach((x,g)=>{h.set([x.x,x.y,x.z],g*3),m[g]=x.size});const i=new Ke;i.setAttribute("position",new Me(h,3)),i.setAttribute("aSize",new Me(m,1));const p=new _e({transparent:!0,depthWrite:!1,uniforms:{uTex:{value:lr()},uOpacity:{value:0}},vertexShader:`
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
        }`});return W.counts.snow=n,{count:n,flakes:o,geo:i,mat:p}},[]);return u.useEffect(()=>()=>{c.dispose(),a.uniforms.uTex.value.dispose(),a.dispose()},[c,a]),T(({clock:l},f)=>{const n=y.snowAmt,d=n>.01;if(W.counts.snowActive=d?t:0,!e.current||(e.current.visible=d,a.uniforms.uOpacity.value=n*.95,!d))return;const o=l.elapsedTime,h=c.attributes.position;for(let m=0;m<t;m++){const i=s[m];i.y-=i.v*f,i.y<-.6&&(i.y=9+Math.random(),i.x=(Math.random()-.5)*17),h.setXYZ(m,i.x+Math.sin(o*i.sway+i.phase)*.35,i.y,i.z+Math.cos(o*i.sway*.8+i.phase)*.25)}h.needsUpdate=!0}),r.jsx("points",{ref:e,geometry:c,material:a,frustumCulled:!1,visible:!1})}function Ps(){const e=u.useRef(),t=u.useRef(),s=u.useRef(),c=u.useRef(),{starGeo:a,starMat:l,flyGeo:f,flyMat:n,flyData:d,tex:o}=u.useMemo(()=>{const h=We.get(),m=Math.round(1500*Math.max(.45,h.particleMultiplier)),i=at(80808),p=new Float32Array(m*3),x=new Float32Array(m),g=new Float32Array(m);for(let H=0;H<m;H++){const b=i()*Math.PI*2,j=.08+i()*.92,P=Math.sqrt(1-j*j)*40;p.set([Math.cos(b)*P,j*40,Math.sin(b)*P-6],H*3),x[H]=i()*Math.PI*2,g[H]=22+i()*42}const M=new Ke;M.setAttribute("position",new Me(p,3)),M.setAttribute("aPhase",new Me(x,1)),M.setAttribute("aSize",new Me(g,1));const v=lr(),_=new _e({transparent:!0,depthWrite:!1,blending:Te,fog:!1,uniforms:{uTex:{value:v},uOpacity:{value:0},uTime:{value:0}},vertexShader:`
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
        }`}),w=60,E=Array.from({length:w},()=>({x:(i()-.5)*9,y:i()*3.2-.2,z:(i()-.5)*7,phase:i()*Math.PI*2,speed:.25+i()*.5})),V=new Float32Array(w*3),O=new Ke;O.setAttribute("position",new Me(V,3));const F=new Gr({map:v,color:"#ffe9b0",size:.11,transparent:!0,opacity:0,depthWrite:!1,blending:Te,sizeAttenuation:!0});return W.counts.stars=m,W.counts.fireflies=w,{starGeo:M,starMat:_,flyGeo:O,flyMat:F,flyData:E,tex:v}},[]);return u.useEffect(()=>()=>{a.dispose(),l.dispose(),f.dispose(),n.dispose(),o.dispose()},[a,l,f,n,o]),T(({clock:h})=>{const m=h.elapsedTime;l.uniforms.uTime.value=m,l.uniforms.uOpacity.value=y.stars,e.current&&(e.current.visible=y.stars>.02);const i=y.moon;if(t.current&&(t.current.visible=i>.02,t.current.material.opacity=i),s.current){s.current.visible=i>.02,s.current.material.opacity=i*.55;const x=4.6+Math.sin(m*.5)*.2;s.current.scale.set(x,x,1)}const p=y.fireflies;if(n.opacity=p*(.65+Math.sin(m*2.3)*.25),c.current&&(c.current.visible=p>.02,c.current.visible)){const x=f.attributes.position;d.forEach((g,M)=>{x.setXYZ(M,g.x+Math.sin(m*g.speed+g.phase)*.7,g.y+Math.sin(m*g.speed*1.6+g.phase*2)*.35,g.z+Math.cos(m*g.speed*.8+g.phase)*.6)}),x.needsUpdate=!0}W.counts.starsActive=y.stars>.02?W.counts.stars:0,W.counts.firefliesActive=p>.02?60:0}),r.jsxs("group",{children:[r.jsx("points",{ref:e,geometry:a,material:l,frustumCulled:!1,visible:!1}),r.jsxs("mesh",{ref:t,position:[-9.5,7.2,-15],visible:!1,children:[r.jsx("circleGeometry",{args:[.85,40]}),r.jsx("meshBasicMaterial",{color:"#e8f1ff",transparent:!0,opacity:0,fog:!1})]}),r.jsx("sprite",{ref:s,position:[-9.5,7.2,-15.4],visible:!1,children:r.jsx("spriteMaterial",{map:o,color:"#bcd6ff",transparent:!0,opacity:0,depthWrite:!1,fog:!1})}),r.jsx("points",{ref:c,geometry:f,material:n,frustumCulled:!1,visible:!1})]})}function As(){const e=u.useRef(),t=u.useRef();return T(({clock:s})=>{e.current&&(e.current.intensity=y.rim),t.current&&(t.current.visible=y.rim>.05,t.current.material.opacity=y.rim*.028*(.85+Math.sin(s.elapsedTime*.4)*.15))}),r.jsxs("group",{children:[r.jsx("directionalLight",{ref:e,position:[-5,2.2,-6],intensity:0,color:"#fb7185"}),r.jsxs("mesh",{ref:t,position:[4.4,2.2,-4.6],rotation:[.5,0,1.05],visible:!1,children:[r.jsx("coneGeometry",{args:[2.4,13,24,1,!0]}),r.jsx("meshBasicMaterial",{color:"#ff9a66",transparent:!0,opacity:0,blending:Te,depthWrite:!1,side:Ae,fog:!1})]})]})}function _s(){u.useEffect(()=>{let e=null,t=null,s=!0;const c=()=>{s&&(e=setTimeout(a,5e3+Math.random()*6e3))},a=()=>{if(s){if(Se.get().weather==="rain"&&!document.hidden){y.lightningCount+=1;const l=gr.timeline();Ut()?l.to(y,{flash:.35,duration:.12}).to(y,{flash:0,duration:.5}):(y.shake=.015,l.to(y,{flash:1,duration:.05}).to(y,{flash:.16,duration:.07}).to(y,{flash:.72,duration:.06}).to(y,{flash:0,duration:.32}),t=setTimeout(()=>{var f,n;return(n=(f=Le).thunder)==null?void 0:n.call(f)},350+Math.random()*600))}c()}};return c(),()=>{s=!1,clearTimeout(e),clearTimeout(t)}},[])}function Ue({scorpio:e}){const{scene:t,gl:s}=Pe(),c=u.useRef(null),a=u.useRef(!0);return _s(),u.useEffect(()=>{const l=Se.get().weather;a.current?(a.current=!1,Xe(l,e,{duration:0})):Xe(l,e)},[e]),u.useEffect(()=>Se.subscribe(l=>{l.weather!==Ue._last&&(Ue._last=l.weather,Xe(l.weather,e))}),[e]),T((l,f)=>{var o,h,m;if(!c.current){const i=p=>t.getObjectByName(p);c.current={hemi:i("wx-hemi"),sun:i("wx-sun"),accent:i("wx-accent"),point:i("wx-point"),sky:i("wx-sky"),sunGlow:i("wx-sun-glow"),godRays:i("wx-god-rays"),sparkles:i("wx-sparkles"),sparkles2:i("wx-sparkles-2"),constel:i("wx-constel"),constelStars:i("wx-constel-stars")}}const n=c.current;if(y.shake=Math.max(0,y.shake-f*.06),t.fog&&(t.fog.color.copy(y.fog),t.fog.near=y.fogNear,t.fog.far=y.fogFar),n.hemi&&(n.hemi.color.copy(y.hemiSky),n.hemi.groundColor.copy(y.hemiGround),n.hemi.intensity=y.hemi+y.flash*2.5),n.sun&&(n.sun.position.set(y.sunX,y.sunY,y.sunZ),n.sun.color.copy(y.sun),n.sun.intensity=y.sunI+y.flash*1.6),n.accent&&(n.accent.color.copy(y.accent),n.accent.intensity=y.accentI),n.point&&n.point.color.copy(y.accent),(h=(o=n.sky)==null?void 0:o.material)!=null&&h.uniforms){const i=n.sky.material.uniforms;i.top.value.copy(y.skyTop),i.mid.value.copy(y.skyMid),i.horizon.value.copy(y.horizon),i.sunCol.value.copy(y.sunCol),i.sunDir.value.set(y.sunX,y.sunY,y.sunZ).normalize(),i.flash&&(i.flash.value=y.flash)}if(n.sunGlow){const i=Math.hypot(y.sunX,y.sunY,y.sunZ)||1;n.sunGlow.position.set(y.sunX/i*15,y.sunY/i*15,y.sunZ/i*15-3),n.sunGlow.material.color.copy(y.sunGlowColor),n.sunGlow.material.opacity=y.sunGlow+y.flash*.4}n.godRays&&n.godRays.traverse(i=>{i.material&&(i.material.userData.base==null&&(i.material.userData.base=i.material.opacity),i.material.opacity=i.material.userData.base*y.godRay,i.material.color.copy(y.sunCol))});for(const i of[n.sparkles,n.sparkles2])i!=null&&i.material&&(i.material.userData.base==null&&(i.material.userData.base=i.material.opacity),i.material.opacity=i.material.userData.base*y.particle);if((m=n.constel)!=null&&m.material){const i=e?.88+Math.sin(performance.now()/1e3*2.4)*.12:1;n.constel.material.opacity=y.constel*i,n.constel.material.color.copy(y.constelColor)}n.constelStars&&n.constelStars.children.forEach((i,p)=>{i.material&&(i.material.opacity=Math.min(1,.25+y.constel*.85),p!==4&&i.material.color.copy(y.constelColor).lerp(Ze,.55))});for(const i of W.grassMats)i.mat&&(i.mat.color.copy(i.base).lerp(Ze,y.snow*.92),i.mat.emissive&&(i.mat.emissive.copy(Ze),i.mat.emissiveIntensity=y.snow*.22),i.mat.roughness=se.lerp(i.rough,.35,y.wet));for(const i of W.cloudSprites)i.mat&&(i.mat.opacity=Math.min(.85,i.opacity*y.cloud),i.mat.color.copy(i.base).lerp(js,y.cloudDark*.75));s.toneMappingExposure=y.exposure+y.flash*.25;const d=Ms.copy(y.tint).convertLinearToSRGB();document.documentElement.style.setProperty("--tint",`rgba(${Math.round(d.r*255)},${Math.round(d.g*255)},${Math.round(d.b*255)},${y.tintA.toFixed(3)})`)}),r.jsxs("group",{children:[r.jsx(Ss,{}),r.jsx(Es,{}),r.jsx(Ps,{}),r.jsx(As,{})]})}Ue._last=null;const zs=u.lazy(()=>Wt(()=>import("./Drive-DWrMl_UZ.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)),Rt={ghibli:{fog:"#0d1b3e",hemiSky:"#cfe8ff",hemiGround:"#24402e",sun:"#ffe0ae",accent:"#5eead4",sparkle:"#ffe9b0",constel:.35,cloudLit:"#d7e5f7",cloudMid:"#93aed6",cloudShade:"#4d6288",leaf:["#2e7d4f","#3a9a63","#57b877","#1f6b43","#7cc98f"],grass:"#3d9957",water:"#2b7fb8"},scorpio:{fog:"#22060f",hemiSky:"#ffb4a2",hemiGround:"#33101c",sun:"#ff8f66",accent:"#fb7185",sparkle:"#ffb199",constel:1,cloudLit:"#eda98d",cloudMid:"#7a3a4c",cloudShade:"#3a1826",leaf:["#8a4a5e","#a55a70","#c2707f","#6e3549","#d18a94"],grass:"#7a5560",water:"#7a2b3f"}};function pe(e,t,s=1){const c=document.createElement("canvas");c.width=c.height=e,t(c.getContext("2d"),e);const a=new Yt(c);return a.wrapS=a.wrapT=Dr,a.repeat.set(s,s),a.colorSpace=qt,a.anisotropy=4,a}function ae(e){let t=e;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Cs(){const e=ae(12345),t=pe(512,(n,d)=>{n.fillStyle="#2f7d47",n.fillRect(0,0,d,d);for(let o=0;o<9e3;o++){const h=e()*d,m=e()*d,i=4+e()*9;n.strokeStyle=["#3d9957","#57b877","#256b3c","#7cc98f","#2e8b57"][o%5],n.globalAlpha=.5+e()*.5,n.lineWidth=1.4,n.beginPath(),n.moveTo(h,m),n.lineTo(h+(e()-.5)*4,m-i),n.stroke()}n.globalAlpha=1;for(let o=0;o<260;o++)n.fillStyle=e()>.5?"#8fd6a0":"#1f5c34",n.beginPath(),n.arc(e()*d,e()*d,1+e()*2.4,0,7),n.fill()},5),s=pe(256,(n,d)=>{n.fillStyle="#5a4130",n.fillRect(0,0,d,d);for(let o=0;o<130;o++){const h=e()*d;n.strokeStyle=["#3e2b1f","#6e5138","#7d5f42","#2f2016"][o%4],n.lineWidth=1+e()*4,n.globalAlpha=.55+e()*.45,n.beginPath(),n.moveTo(h,-10),n.bezierCurveTo(h+(e()-.5)*22,d*.33,h+(e()-.5)*22,d*.66,h+(e()-.5)*14,d+10),n.stroke()}n.globalAlpha=.8;for(let o=0;o<14;o++){const h=e()*d,m=e()*d;n.strokeStyle="#33241a",n.lineWidth=2,n.beginPath(),n.ellipse(h,m,3+e()*4,5+e()*7,0,0,7),n.stroke()}n.globalAlpha=1},2),c=pe(512,(n,d)=>{n.fillStyle="#6f6156",n.fillRect(0,0,d,d);for(let o=0;o<2400;o++)n.fillStyle=["#7d6f61","#5d5045","#8a7a68","#4e4238","#96836c"][o%5],n.globalAlpha=.35+e()*.5,n.beginPath(),n.ellipse(e()*d,e()*d,4+e()*26,3+e()*14,e()*3,0,7),n.fill();n.globalAlpha=.5,n.strokeStyle="#3d332a";for(let o=0;o<46;o++){let h=e()*d,m=e()*d;n.lineWidth=.8+e()*1.4,n.beginPath(),n.moveTo(h,m);for(let i=0;i<5;i++)h+=(e()-.5)*60,m+=e()*44,n.lineTo(h,m);n.stroke()}n.globalAlpha=1},3),a=pe(256,(n,d)=>{n.clearRect(0,0,d,d);for(let o=0;o<46;o++){const h=e()*Math.PI*2,m=Math.pow(e(),1.6)*d*.3,i=d/2+Math.cos(h)*m*1.25,p=d/2+Math.sin(h)*m*.72,x=d*(.09+e()*.17),g=n.createRadialGradient(i,p-x*.25,0,i,p,x);g.addColorStop(0,"rgba(255,255,255,0.55)"),g.addColorStop(.55,"rgba(255,255,255,0.28)"),g.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=g,n.beginPath(),n.arc(i,p,x,0,7),n.fill()}});a.wrapS=a.wrapT=Br;const l=pe(256,(n,d)=>{n.fillStyle="#1d5f8a",n.fillRect(0,0,d,d);for(let o=0;o<320;o++){n.strokeStyle=e()>.6?"#bfe8ff":"#3d94c4",n.globalAlpha=.12+e()*.4,n.lineWidth=1+e()*2;const h=e()*d,m=e()*d,i=8+e()*42;n.beginPath(),n.moveTo(h,m),n.quadraticCurveTo(h+i/2,m-3-e()*4,h+i,m),n.stroke()}n.globalAlpha=1},2),f=pe(256,(n,d)=>{n.fillStyle="#ffffff",n.fillRect(0,0,d,d);for(let o=0;o<2600;o++){const h=e()*d,m=e()*d,i=e()*Math.PI;n.save(),n.translate(h,m),n.rotate(i),n.fillStyle=["#d9e8d2","#b9d3ae","#eef6e6","#9dbf95"][o%4],n.globalAlpha=.5+e()*.5,n.beginPath(),n.ellipse(0,0,2+e()*4.5,1.2+e()*2,0,0,7),n.fill(),n.restore()}n.globalAlpha=1},2);return{grass:t,bark:s,rock:c,cloudPuff:a,water:l,leaf:f}}let Qe=null;function ze(){return Qe||(Qe=Cs()),Qe}const xe={rootX:0,rootY:0,rootRotY:0,squashY:1,squashXZ:1,hipZ:0,bodyX:0,bodyZ:0,chest:1,armLx:0,armLz:-.18,foreLz:-.08,armRx:0,armRz:.18,foreRz:.08,headX:0,headY:0,headZ:0};function Rs({scorpio:e,scrollRef:t}){const s=u.useRef(),c=u.useRef(),a=u.useRef(),l=u.useRef(),f=u.useRef(),n=u.useRef(),d=u.useRef(),o=u.useRef(),h=u.useRef(),m=u.useRef(),i=u.useRef(),p="#f0bd93",x="#2b211c",g=u.useRef({...xe}),M=u.useRef({next:1.6,until:0}),v=u.useRef(9+Math.random()*6),_=u.useRef(!1),w=u.useRef(null),E=u.useMemo(()=>new A,[]);T(({clock:b,pointer:j,camera:P,size:ne},oe)=>{const R=b.elapsedTime,I=Math.min(.05,oe),K=Ut();!_.current&&R>1.4&&(_.current=!0,N.play("wave"));const z=N.tick();!z&&!K&&!document.hidden&&((t==null?void 0:t.current)??0)<.25&&R>v.current&&(N.random(),v.current=R+8+Math.random()*7),z&&(v.current=Math.max(v.current,R+8));const Z={...xe,rootX:Math.sin(R*.45)*.04,rootY:Math.sin(R*1.6)*.035,rootRotY:Math.sin(R*.5)*.1,bodyZ:Math.sin(R*.45)*.025,chest:1+Math.sin(R*Math.PI*2*.25)*.01,armLz:-.18+Math.sin(R*1.6)*.05,armRz:.18+Math.sin(R*1.6+.6)*.05,headY:j.x*.61,headX:-j.y*.26,headZ:Math.sin(R*.8)*.04};let X=Z;if(z){const C=br(z.name,N.elapsed(),R,{beatPhase:N.beatPhase()});if(K)for(const J of Object.keys(C))typeof C[J]=="number"&&J in xe&&(C[J]=xe[J]+(C[J]-xe[J])*.3);X={...Z,...C},"headY"in C||(X.headY=Z.headY*.6),"headX"in C||(X.headX=Z.headX*.6)}N.getState().talking&&(X.headX+=Math.sin(R*14)*.045);const $=1-Math.exp(-I*13),S=g.current;for(const C of Object.keys(xe)){if(C==="rootRotY"&&(z==null?void 0:z.name)==="spin"){S[C]=X[C];continue}S[C]+=(X[C]-S[C])*$}(!z||z.name!=="spin")&&(S.rootRotY%=Math.PI*2),s.current.position.set(S.rootX,.02+S.rootY,.35),s.current.rotation.y=S.rootRotY,s.current.scale.set(S.squashXZ,S.squashY,S.squashXZ),c.current.rotation.set(S.bodyX,0,S.hipZ+S.bodyZ),a.current.scale.setScalar(S.chest),f.current.rotation.set(S.armLx,0,S.armLz),l.current.rotation.set(S.armRx,0,S.armRz),d.current.rotation.z=S.foreLz,n.current.rotation.z=S.foreRz,o.current.rotation.set(S.headX,S.headY,S.headZ),R>M.current.next&&(M.current.until=R+.13,M.current.next=R+2+Math.random()*3);const Q=R<M.current.until?.12:1;h.current&&(h.current.scale.y+=(Q-h.current.scale.y)*.55),m.current&&(m.current.scale.y+=(Q-m.current.scale.y)*.55);const G=(z==null?void 0:z.name)==="jump",Y=G?N.elapsed():99;if(i.current){const C=G&&Y>.82&&Y<1.25?(Y-.82)/.43:0;i.current.visible=C>0&&!K,C>0&&(i.current.scale.setScalar(.5+C*1.5),i.current.children.forEach((J,Ne)=>{J.material.opacity=.5*(1-C),J.position.y=.05+C*(.12+Ne%3*.05)}))}N.jumpNudge=G&&Y>.82&&Y<1.05&&!K?Math.sin((Y-.82)/.23*Math.PI)*.05:0,o.current.getWorldPosition(E),E.y+=.62,E.project(P),N.headScreen.x=(E.x+1)/2*ne.width,N.headScreen.y=(1-E.y)/2*ne.height,N.headScreen.visible=E.z<1&&((t==null?void 0:t.current)??0)<.3});const V=b=>{var j,P;w.current={x:b.clientX??((j=b.nativeEvent)==null?void 0:j.clientX)??0,y:b.clientY??((P=b.nativeEvent)==null?void 0:P.clientY)??0,t:performance.now()}},O=b=>{var oe,R;const j=w.current;if(w.current=null,!j)return;const P=b.clientX??((oe=b.nativeEvent)==null?void 0:oe.clientX)??0,ne=b.clientY??((R=b.nativeEvent)==null?void 0:R.clientY)??0;Math.hypot(P-j.x,ne-j.y)>7||performance.now()-j.t>450||(b.stopPropagation(),N.random(),N.speak())},F={castShadow:!0},H=({side:b,armRef:j,foreRef:P})=>r.jsxs("group",{ref:j,position:[b*.38,1.34,0],children:[r.jsxs("mesh",{...F,position:[0,-.2,0],children:[r.jsx("capsuleGeometry",{args:[.115,.26,6,14]}),r.jsx("meshStandardMaterial",{color:"#171a21",roughness:.65})]}),r.jsxs("group",{ref:P,position:[0,-.44,0],children:[r.jsxs("mesh",{...F,position:[0,-.13,0],children:[r.jsx("capsuleGeometry",{args:[.1,.18,6,14]}),r.jsx("meshStandardMaterial",{color:"#171a21",roughness:.65})]}),r.jsxs("mesh",{position:[0,-.32,0],children:[r.jsx("sphereGeometry",{args:[.105,16,16]}),r.jsx("meshStandardMaterial",{color:p,roughness:.6})]})]})]});return r.jsxs("group",{ref:s,position:[0,.02,.35],children:[r.jsxs("mesh",{position:[0,1.15,0],onPointerDown:V,onPointerUp:O,children:[r.jsx("sphereGeometry",{args:[.85,12,12]}),r.jsx("meshBasicMaterial",{transparent:!0,opacity:0,depthWrite:!1})]}),[-.17,.17].map(b=>r.jsxs("group",{position:[b,0,0],children:[r.jsxs("mesh",{...F,position:[0,.42,0],children:[r.jsx("capsuleGeometry",{args:[.145,.42,6,14]}),r.jsx("meshStandardMaterial",{color:"#454e5e",roughness:.9})]}),r.jsxs("mesh",{...F,position:[0,.07,.07],rotation:[Math.PI/2.25,0,0],children:[r.jsx("capsuleGeometry",{args:[.115,.16,6,14]}),r.jsx("meshPhysicalMaterial",{color:"#f8fafc",roughness:.35,clearcoat:.5})]}),r.jsxs("mesh",{position:[0,.115,.02],children:[r.jsx("boxGeometry",{args:[.2,.05,.3]}),r.jsx("meshStandardMaterial",{color:e?"#fb7185":"#14b8a6",roughness:.5})]})]},b)),r.jsx("group",{ref:c,position:[0,.72,0],children:r.jsxs("group",{position:[0,-.72,0],children:[r.jsxs("group",{ref:a,position:[0,1.08,0],children:[r.jsxs("mesh",{...F,children:[r.jsx("capsuleGeometry",{args:[.36,.42,8,20]}),r.jsx("meshPhysicalMaterial",{color:"#171a21",roughness:.55,sheen:.25,sheenColor:"#7d8aa5"})]}),r.jsxs("mesh",{position:[0,0,.24],scale:[.58,1.02,.5],children:[r.jsx("sphereGeometry",{args:[.35,24,24]}),r.jsx("meshStandardMaterial",{color:"#f8fafc",roughness:.85})]}),r.jsxs("mesh",{position:[0,.3,.3],children:[r.jsx("boxGeometry",{args:[.36,.07,.1]}),r.jsx("meshStandardMaterial",{color:e?"#fb7185":"#5eead4",emissive:e?"#fb7185":"#5eead4",emissiveIntensity:.35,roughness:.4})]})]}),r.jsx(H,{side:-1,armRef:f,foreRef:d}),r.jsx(H,{side:1,armRef:l,foreRef:n}),r.jsxs("group",{ref:o,position:[0,1.86,0],children:[r.jsxs("mesh",{...F,scale:[1,.96,.94],children:[r.jsx("sphereGeometry",{args:[.44,32,32]}),r.jsx("meshPhysicalMaterial",{color:p,roughness:.55,sheen:.4,sheenColor:"#ffd9b0"})]}),[-.43,.43].map(b=>r.jsxs("mesh",{position:[b,-.02,0],scale:[.45,.7,.6],children:[r.jsx("sphereGeometry",{args:[.13,14,14]}),r.jsx("meshStandardMaterial",{color:p,roughness:.65})]},b)),r.jsxs("mesh",{position:[-.46,-.17,.02],rotation:[0,Math.PI/2.4,0],children:[r.jsx("torusGeometry",{args:[.055,.016,10,24]}),r.jsx("meshStandardMaterial",{color:"#f5c451",metalness:.95,roughness:.18})]}),r.jsxs("mesh",{position:[0,.13,-.07],scale:[1.04,.92,1.02],children:[r.jsx("sphereGeometry",{args:[.455,32,32]}),r.jsx("meshPhysicalMaterial",{color:x,roughness:.75,sheen:.8,sheenColor:"#8a6a4f"})]}),[-.3,-.15,.15,.3].map((b,j)=>r.jsxs("mesh",{position:[b,.3-Math.abs(b)*.22,.33],scale:[1,.75,.7],children:[r.jsx("sphereGeometry",{args:[.15-j%2*.02,18,18]}),r.jsx("meshStandardMaterial",{color:x,roughness:.8})]},b)),[-.42,.42].map(b=>r.jsxs("mesh",{position:[b,.02,.08],children:[r.jsx("capsuleGeometry",{args:[.09,.3,6,12]}),r.jsx("meshStandardMaterial",{color:x,roughness:.8})]},b)),[-.155,.155].map(b=>r.jsxs("group",{children:[r.jsxs("group",{ref:b<0?h:m,position:[b,.02,.4],children:[r.jsxs("mesh",{scale:[.75,1.25,.4],children:[r.jsx("sphereGeometry",{args:[.052,16,16]}),r.jsx("meshStandardMaterial",{color:"#241a14",roughness:.25})]}),r.jsxs("mesh",{position:[.018,.033,.035],children:[r.jsx("sphereGeometry",{args:[.016,10,10]}),r.jsx("meshBasicMaterial",{color:"#ffffff"})]})]}),r.jsxs("mesh",{position:[b,.16,.4],rotation:[0,0,b<0?.12:-.12],children:[r.jsx("boxGeometry",{args:[.14,.032,.03]}),r.jsx("meshStandardMaterial",{color:x,roughness:.8})]}),r.jsxs("mesh",{position:[b*1.85,-.12,.36],scale:[1,.55,.3],children:[r.jsx("sphereGeometry",{args:[.075,14,14]}),r.jsx("meshStandardMaterial",{color:"#f49b8a",transparent:!0,opacity:.55,roughness:1})]})]},b)),r.jsxs("mesh",{position:[0,-.07,.43],scale:[.7,.9,.6],children:[r.jsx("sphereGeometry",{args:[.035,12,12]}),r.jsx("meshStandardMaterial",{color:"#e0a878",roughness:.7})]}),r.jsxs("mesh",{position:[0,-.14,.4],rotation:[.15,0,Math.PI],children:[r.jsx("torusGeometry",{args:[.085,.016,8,24,Math.PI*.85]}),r.jsx("meshStandardMaterial",{color:"#8a4b38",roughness:.6})]}),r.jsxs("mesh",{position:[0,-.33,.3],scale:[1,.7,.55],children:[r.jsx("sphereGeometry",{args:[.11,16,16]}),r.jsx("meshStandardMaterial",{color:x,transparent:!0,opacity:.75,roughness:.9})]})]})]})}),r.jsx("group",{ref:i,position:[0,.02,.1],visible:!1,children:Array.from({length:10},(b,j)=>{const P=j/10*Math.PI*2;return r.jsxs("mesh",{position:[Math.cos(P)*.42,.05,Math.sin(P)*.42],children:[r.jsx("sphereGeometry",{args:[.11,10,10]}),r.jsx("meshStandardMaterial",{color:"#e8dcc8",transparent:!0,opacity:0,roughness:1,depthWrite:!1})]},j)})})]})}function be({position:e,scale:t=1,pal:s,seed:c=1,swayPhase:a=0}){const l=ze(),f=u.useRef(),{branches:n,leaves:d}=u.useMemo(()=>{const o=ae(c*977+13),h=[],m=[],i=(x,g,M,v,_)=>{const w=x.clone().add(g.clone().multiplyScalar(M));if(h.push({from:x,to:w,rad:v}),_===0){m.push(w);return}const E=_===3?3:2;for(let V=0;V<E;V++){const O=g.clone();O.x+=(o()-.5)*.95,O.z+=(o()-.5)*.95,O.y+=o()*.35,O.normalize(),i(w,O,M*(.62+o()*.18),v*.62,_-1)}_<=2&&m.push(w)};i(new A(0,0,0),new A((o()-.5)*.16,1,(o()-.5)*.16).normalize(),.62,.085,3);const p=[];return m.forEach(x=>{const g=5+Math.floor(o()*4);for(let M=0;M<g;M++)p.push({p:[x.x+(o()-.5)*.42,x.y+(o()-.5)*.3+.08,x.z+(o()-.5)*.42],s:.13+o()*.15,c:Math.floor(o()*5),rot:[o()*3,o()*3,o()*3],squash:.68+o()*.3})}),{branches:h,leaves:p}},[c]);return T(({clock:o,pointer:h})=>{const m=o.elapsedTime;f.current.rotation.z=Math.sin(m*.9+a)*.022+h.x*.018,f.current.rotation.x=Math.cos(m*.7+a)*.016-h.y*.012}),r.jsxs("group",{position:e,scale:t,children:[n.map((o,h)=>{const m=o.from.clone().add(o.to).multiplyScalar(.5),i=o.to.clone().sub(o.from),p=i.length(),x=new He().setFromUnitVectors(new A(0,1,0),i.normalize());return r.jsxs("mesh",{position:m,quaternion:x,castShadow:!0,children:[r.jsx("cylinderGeometry",{args:[o.rad*.68,o.rad,p,7]}),r.jsx("meshStandardMaterial",{map:l.bark,bumpMap:l.bark,bumpScale:.6,color:"#a8846a",roughness:1})]},h)}),r.jsx("group",{ref:f,position:[0,.55,0],children:r.jsx("group",{position:[0,-.55,0],children:d.map((o,h)=>r.jsxs("mesh",{position:o.p,rotation:o.rot,scale:[1.15,o.squash,1.15],castShadow:!0,children:[r.jsx("icosahedronGeometry",{args:[o.s,1]}),r.jsx("meshStandardMaterial",{map:l.leaf,bumpMap:l.leaf,bumpScale:.25,color:s.leaf[o.c],roughness:.92,flatShading:!0})]},h))})})]})}function Ls({pal:e,scorpio:t}){const s=u.useRef();u.useRef();const c=850,a=90;u.useMemo(()=>{},[]);const l=u.useMemo(()=>{const o=ae(4242);return Array.from({length:c},()=>{const h=o()*Math.PI*2,m=Math.sqrt(o())*2.45;return{x:Math.cos(h)*m,z:Math.sin(h)*m,s:.6+o()*1.1,rot:o()*Math.PI,lean:(o()-.5)*.5,c:o()}})},[]),f=u.useMemo(()=>{const o=ae(777);return Array.from({length:a},()=>{const h=o()*Math.PI*2,m=.7+Math.sqrt(o())*1.8;return{x:Math.cos(h)*m,z:Math.sin(h)*m,s:.7+o()*.8,c:Math.floor(o()*4)}})},[]);T(({clock:o})=>{if(!s.current)return;const h=o.elapsedTime,m=new Oe,i=new He,p=new $t,x=new A,g=new A;for(let M=0;M<c;M++){const v=l[M],_=Math.sin(h*1.8+v.x*2.2+v.z*1.7)*.16;p.set(v.lean+_,v.rot,_*.6),i.setFromEuler(p),x.set(v.x,.1,v.z),g.set(v.s,v.s,v.s),m.compose(x,i,g),s.current.setMatrixAt(M,m)}s.current.instanceMatrix.needsUpdate=!0});const n=o=>{if(!o||o.userData.done)return;o.userData.done=!0;const h=new Oe,m=["#fda4af","#fde68a","#ffffff","#c4b5fd"];f.forEach((i,p)=>{h.makeScale(i.s,i.s,i.s).setPosition(i.x,.13,i.z),o.setMatrixAt(p,h),o.setColorAt(p,new k(t?"#fda4af":m[i.c]))}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)},d=o=>{if(!o||o.userData.colored)return;o.userData.colored=!0;const h=new k(e.grass),m=new k("#8fd6a0");l.forEach((i,p)=>o.setColorAt(p,h.clone().lerp(m,i.c*.8))),o.instanceColor&&(o.instanceColor.needsUpdate=!0)};return r.jsxs("group",{children:[r.jsxs("instancedMesh",{ref:o=>{s.current=o,d(o)},args:[void 0,void 0,c],frustumCulled:!1,children:[r.jsx("coneGeometry",{args:[.016,.17,4]}),r.jsx("meshStandardMaterial",{roughness:.9})]},`b-${t}`),r.jsxs("instancedMesh",{ref:n,args:[void 0,void 0,a],frustumCulled:!1,children:[r.jsx("sphereGeometry",{args:[.025,8,8]}),r.jsx("meshStandardMaterial",{roughness:.6,emissive:"#ffffff",emissiveIntensity:.12})]},`f-${t}`)]})}function Os({pal:e}){const t=ze(),s=u.useRef(),c=u.useRef([]);return T(({clock:a})=>{const l=a.elapsedTime;t.water.offset.set(l*.014,l*.008),c.current.forEach((f,n)=>{if(!f)return;const d=(l*.32+n/3)%1;f.scale.setScalar(.25+d*1.5),f.material.opacity=.4*(1-d)})}),r.jsxs("group",{position:[-1.35,.075,1.15],children:[r.jsxs("mesh",{rotation:[-Math.PI/2,0,0],receiveShadow:!0,children:[r.jsx("circleGeometry",{args:[.62,36]}),r.jsx("meshPhysicalMaterial",{ref:s,map:t.water,color:e.water,roughness:.06,metalness:.1,clearcoat:1,clearcoatRoughness:.05,ior:1.33,specularIntensity:1.2,envMapIntensity:1.4,transparent:!0,opacity:.94})]}),[0,1,2].map(a=>r.jsxs("mesh",{ref:l=>c.current[a]=l,rotation:[-Math.PI/2,0,0],position:[.08,.012,-.05],children:[r.jsx("ringGeometry",{args:[.3,.325,40]}),r.jsx("meshBasicMaterial",{color:"#dff4ff",transparent:!0,opacity:.3,depthWrite:!1})]},a)),[[-.28,.18,.13],[.3,.24,.1],[.12,-.34,.085]].map(([a,l,f],n)=>r.jsxs("mesh",{rotation:[-Math.PI/2,0,n*1.3],position:[a,.014,l],children:[r.jsx("circleGeometry",{args:[f,18,.5,5.4]}),r.jsx("meshStandardMaterial",{color:"#2e8b57",roughness:.7,side:Ae})]},n)),r.jsxs("mesh",{position:[-.28,.05,.18],children:[r.jsx("sphereGeometry",{args:[.045,10,10]}),r.jsx("meshStandardMaterial",{color:"#f9a8d4",emissive:"#f9a8d4",emissiveIntensity:.3,roughness:.5})]})]})}function Ts({pal:e,scorpio:t}){const s=ze(),c=u.useRef();u.useEffect(()=>{if(!c.current)return;const f={mat:c.current,base:new k(t?"#c99aa6":"#a5d6b0"),rough:.95};return W.grassMats.push(f),()=>{W.grassMats=W.grassMats.filter(n=>n!==f)}},[t]);const a=u.useMemo(()=>[[-3.4,-.7,-1.4,.5],[3.6,-.3,-1.8,.65],[-2.9,.9,-2.6,.35],[3.1,1.3,-2.9,.4],[.4,-2.1,-2.2,.45]],[]),l=u.useMemo(()=>{const f=new kr(2.3,2.9,26,7),n=f.attributes.position,d=ae(99),o=new Map;for(let h=0;h<n.count;h++){const m=n.getY(h),i=`${n.getX(h).toFixed(2)},${m.toFixed(2)},${n.getZ(h).toFixed(2)}`;o.has(i)||o.set(i,(d()-.5)*.34*(1-Math.abs(m)/1.6));const p=o.get(i),x=n.getX(h),g=n.getZ(h),M=Math.hypot(x,g)||1;n.setX(h,x+x/M*p),n.setZ(h,g+g/M*p)}return f.computeVertexNormals(),f},[]);return r.jsxs("group",{position:[0,-.55,0],children:[r.jsxs("mesh",{position:[0,-.12,0],receiveShadow:!0,children:[r.jsx("cylinderGeometry",{args:[2.65,2.35,.34,48]}),r.jsx("meshStandardMaterial",{ref:c,map:s.grass,bumpMap:s.grass,bumpScale:.35,color:t?"#c99aa6":"#a5d6b0",roughness:.95})]}),r.jsxs("mesh",{position:[0,-.34,0],children:[r.jsx("cylinderGeometry",{args:[2.38,2.1,.22,48]}),r.jsx("meshStandardMaterial",{map:s.rock,color:"#8a6f57",roughness:1})]}),r.jsx("mesh",{geometry:l,position:[0,-1.9,0],rotation:[Math.PI,0,.4],children:r.jsx("meshStandardMaterial",{map:s.rock,bumpMap:s.rock,bumpScale:.9,color:t?"#b08a98":"#c9b49a",roughness:1,flatShading:!0})}),r.jsxs("mesh",{position:[.55,-2.95,.3],rotation:[Math.PI,0,-.3],children:[r.jsx("coneGeometry",{args:[.75,1.7,11]}),r.jsx("meshStandardMaterial",{map:s.rock,color:"#a08a74",roughness:1,flatShading:!0})]}),r.jsx(Ls,{pal:e,scorpio:t}),r.jsx(Os,{pal:e}),r.jsxs("group",{position:[0,.05,-1.55],children:[[-.85,.85].map(f=>r.jsxs("mesh",{position:[f,.95,0],castShadow:!0,children:[r.jsx("cylinderGeometry",{args:[.085,.11,1.9,14]}),r.jsx("meshPhysicalMaterial",{map:s.bark,color:"#d64545",roughness:.42,clearcoat:.55})]},f)),r.jsxs("mesh",{position:[0,2,0],castShadow:!0,children:[r.jsx("boxGeometry",{args:[2.45,.15,.2]}),r.jsx("meshPhysicalMaterial",{map:s.bark,color:"#d64545",roughness:.42,clearcoat:.55})]}),r.jsxs("mesh",{position:[0,2.1,0],children:[r.jsx("boxGeometry",{args:[2.55,.06,.26]}),r.jsx("meshStandardMaterial",{color:"#7c2d2d",roughness:.6})]}),r.jsxs("mesh",{position:[0,1.62,0],children:[r.jsx("boxGeometry",{args:[1.95,.11,.15]}),r.jsx("meshPhysicalMaterial",{map:s.bark,color:"#b83838",roughness:.45,clearcoat:.5})]}),r.jsxs("mesh",{position:[0,1.8,0],children:[r.jsx("boxGeometry",{args:[.12,.32,.12]}),r.jsx("meshStandardMaterial",{color:"#a52f2f",roughness:.5})]})]}),r.jsx(be,{position:[-1.6,.05,-.55],scale:1.25,pal:e,seed:3,swayPhase:0}),r.jsx(be,{position:[1.75,.05,-.9],scale:1.05,pal:e,seed:7,swayPhase:1.4}),r.jsx(be,{position:[-2.1,.05,.5],scale:.85,pal:e,seed:11,swayPhase:2.6}),r.jsx(be,{position:[2.2,.05,.3],scale:.72,pal:e,seed:17,swayPhase:4}),r.jsx(be,{position:[.95,.05,-1.85],scale:.9,pal:e,seed:23,swayPhase:5.2}),[-1.15,1.15].map((f,n)=>r.jsxs("group",{position:[f,.05,1.4],ref:d=>{je.groups[n]=d},children:[r.jsxs("mesh",{position:[0,.05,0],castShadow:!0,children:[r.jsx("cylinderGeometry",{args:[.14,.17,.1,10]}),r.jsx("meshStandardMaterial",{map:s.rock,color:"#9aa3ad",roughness:1})]}),r.jsxs("mesh",{position:[0,.32,0],castShadow:!0,children:[r.jsx("cylinderGeometry",{args:[.045,.055,.46,10]}),r.jsx("meshStandardMaterial",{map:s.rock,color:"#8b95a1",roughness:1})]}),r.jsxs("mesh",{position:[0,.66,0],children:[r.jsx("boxGeometry",{args:[.24,.22,.24]}),r.jsx("meshStandardMaterial",{ref:d=>{je.mats[n]=d},color:"#ffd9a0",emissive:"#ffb45e",emissiveIntensity:2.4,roughness:.4})]}),r.jsxs("mesh",{position:[0,.83,0],castShadow:!0,children:[r.jsx("coneGeometry",{args:[.24,.14,4]}),r.jsx("meshStandardMaterial",{map:s.rock,color:"#7d8794",roughness:1,flatShading:!0})]}),r.jsx("pointLight",{ref:d=>{je.lights[n]=d},position:[0,.68,0],intensity:2.6,distance:3.4,color:"#ffb45e"})]},f)),[0,1,2,3].map(f=>r.jsxs("mesh",{position:[(f-1.5)*.14+.35,.065,.95+f*.4],rotation:[0,f*.7,0],scale:[1,.32,.82],receiveShadow:!0,castShadow:!0,children:[r.jsx("dodecahedronGeometry",{args:[.3-f*.025,1]}),r.jsx("meshStandardMaterial",{map:s.rock,color:"#aeb6bf",roughness:1,flatShading:!0})]},f)),[[-2.25,-1.15,.3],[2.35,-1.5,.38],[1.95,1.55,.24]].map(([f,n,d],o)=>r.jsxs("mesh",{position:[f,.12,n],rotation:[o*1.2,o*2.1,.3],castShadow:!0,receiveShadow:!0,children:[r.jsx("dodecahedronGeometry",{args:[d,1]}),r.jsx("meshStandardMaterial",{map:s.rock,bumpMap:s.rock,bumpScale:.5,color:"#a89a89",roughness:1,flatShading:!0})]},o)),a.map(([f,n,d,o],h)=>r.jsx(it,{speed:1.4,rotationIntensity:.5,floatIntensity:.9,children:r.jsxs("mesh",{position:[f,n,d],rotation:[h,h*1.7,.4],children:[r.jsx("dodecahedronGeometry",{args:[o,1]}),r.jsx("meshStandardMaterial",{map:s.rock,bumpMap:s.rock,bumpScale:.7,color:"#b3a08d",roughness:1,flatShading:!0})]})},h))]})}function ye({position:e,scale:t,pal:s,seed:c,speed:a}){const l=ze(),f=u.useRef(),n=u.useMemo(()=>{const o=ae(c*331+7);return Array.from({length:22},(h,m)=>{const i=m/21,p=(i-.5)*2.6+(o()-.5)*.7,g=Math.sin(i*Math.PI)*.55*(.5+o()*.7)+(o()-.5)*.34,M=(o()-.5)*.9,v=.5+Math.sin(i*Math.PI)*.72+o()*.4,_=se.clamp(.5+g*.85+(o()-.5)*.35,0,1);return{p:[p,g,M],s:v,shade:_,o:.15+o()*.24,rot:o()*Math.PI}})},[c]),d=u.useMemo(()=>{const o=new k(s.cloudLit),h=new k(s.cloudMid),m=new k(s.cloudShade);return n.map(i=>i.shade>.5?h.clone().lerp(o,(i.shade-.5)*2):m.clone().lerp(h,i.shade*2))},[s,n]);return u.useEffect(()=>{if(!f.current)return;const o=[];return f.current.children.forEach((h,m)=>{const i={mat:h.material,base:d[m].clone(),opacity:n[m].o};o.push(i),W.cloudSprites.push(i)}),()=>{W.cloudSprites=W.cloudSprites.filter(h=>!o.includes(h))}},[d,n]),T(({clock:o,pointer:h})=>{const m=o.elapsedTime;f.current.position.x=e[0]+Math.sin(m*a+c)*.85+h.x*.35,f.current.position.y=e[1]+Math.sin(m*a*1.7+c*2)*.14-h.y*.1}),r.jsx("group",{ref:f,position:e,scale:t,children:n.map((o,h)=>r.jsx("sprite",{position:o.p,scale:[o.s*1.65,o.s*1.02,1],children:r.jsx("spriteMaterial",{map:l.cloudPuff,color:d[h],transparent:!0,opacity:o.o,depthWrite:!1,rotation:o.rot})},h))})}function Gs({pal:e}){return r.jsxs("group",{children:[r.jsx(ye,{position:[-5.6,3.8,-5.5],scale:.95,pal:e,seed:2,speed:.045}),r.jsx(ye,{position:[5.8,4.2,-6],scale:1.05,pal:e,seed:5,speed:.038}),r.jsx(ye,{position:[-6.4,1.1,-3.6],scale:.75,pal:e,seed:8,speed:.055}),r.jsx(ye,{position:[6.5,1.4,-3.8],scale:.85,pal:e,seed:11,speed:.05}),r.jsx(ye,{position:[.4,5.6,-8],scale:1.25,pal:e,seed:14,speed:.03}),r.jsx(ye,{position:[-3.4,4.6,-6.4],scale:.9,pal:e,seed:17,speed:.042})]})}function Is({scorpio:e}){const t=u.useRef(),s=u.useMemo(()=>{const a=ae(2024);return Array.from({length:7},(l,f)=>({off:f*.55,y:(a()-.5)*.7,z:(a()-.5)*1.4,flap:6+a()*3,s:.7+a()*.6}))},[]);T(({clock:a})=>{const l=a.elapsedTime;t.current.children.forEach((f,n)=>{const d=s[n],o=(l*.55+d.off*2.4)%26-13;f.position.set(o,4.4+d.y+Math.sin(l*.8+n)*.22,-7.5+d.z);const h=Math.sin(l*d.flap+n*1.7)*.65;f.children[0].rotation.z=h,f.children[1].rotation.z=-h})});const c=e?"#2a0a14":"#16233f";return r.jsx("group",{ref:t,children:s.map((a,l)=>r.jsx("group",{scale:a.s,children:[-1,1].map(f=>r.jsxs("mesh",{position:[f*.14,0,0],children:[r.jsx("boxGeometry",{args:[.3,.018,.09]}),r.jsx("meshBasicMaterial",{color:c})]},f))},l))})}const Lt=[{color:"#38bdf8",r:3.45,s:.2,ring:!1,label:"Social Media App"},{color:"#f472b6",r:3.95,s:.17,ring:!0,label:"Music App"},{color:"#fbbf24",r:3.25,s:.15,ring:!1,label:"Shopping App"},{color:"#a78bfa",r:4.3,s:.18,ring:!0,label:"Solar System"}];function ks({def:e,angle:t,pal:s,hovered:c,setHovered:a,index:l}){const f=u.useRef(),n=u.useRef(),d=u.useRef();return T(({clock:o})=>{const h=o.elapsedTime,m=c===l?1.55:1,i=se.lerp(f.current.scale.x,m,.14);if(f.current.scale.setScalar(i),f.current.material.emissiveIntensity=se.lerp(f.current.material.emissiveIntensity,c===l?1.5:.5,.14),f.current.rotation.y=h*(c===l?2.4:.7),n.current){const p=c===l?.42:0;n.current.position.y+=(p-n.current.position.y)*.12}d.current&&(d.current.rotation.z=h*.9)}),r.jsx(it,{speed:2,floatIntensity:1.1,rotationIntensity:.25,children:r.jsx("group",{position:[Math.cos(t)*e.r,Math.sin(l*2.1)*.55,Math.sin(t)*e.r],children:r.jsxs("group",{ref:n,children:[r.jsxs("mesh",{ref:f,onPointerOver:o=>{o.stopPropagation(),a(l),document.body.style.cursor="pointer"},onPointerOut:()=>{a(-1),document.body.style.cursor=""},children:[r.jsx("sphereGeometry",{args:[e.s,32,32]}),r.jsx("meshPhysicalMaterial",{color:e.color,emissive:e.color,emissiveIntensity:.5,roughness:.12,metalness:.15,clearcoat:1,clearcoatRoughness:.12})]}),e.ring&&r.jsxs("mesh",{ref:d,rotation:[Math.PI/2.4,.4,0],children:[r.jsx("torusGeometry",{args:[e.s*1.65,.022,8,56]}),r.jsx("meshStandardMaterial",{color:s.accent,emissive:s.accent,emissiveIntensity:.8,roughness:.3})]}),c===l&&r.jsx(ds,{center:!0,position:[0,e.s+.34,0],style:{pointerEvents:"none"},zIndexRange:[20,0],children:r.jsx("div",{className:"orb-label",children:e.label})})]})})})}function Bs({pal:e}){const t=u.useRef(),[s,c]=u.useState(-1);return T(({clock:a})=>{s===-1&&(t.current.rotation.y=a.elapsedTime*.11)}),r.jsxs("group",{ref:t,position:[0,.7,0],rotation:[.1,0,-.06],children:[Lt.map((a,l)=>r.jsx(ks,{def:a,index:l,angle:l/Lt.length*Math.PI*2+.6,pal:e,hovered:s,setHovered:c},l)),r.jsxs("mesh",{rotation:[Math.PI/2,0,0],children:[r.jsx("torusGeometry",{args:[3.95,.008,6,140]}),r.jsx("meshBasicMaterial",{color:e.accent,transparent:!0,opacity:.3})]})]})}const Ot=[[-3.4,3.9,-7],[-3,3.55,-7],[-2.65,3.15,-7],[-2.2,2.8,-7],[-1.6,2.55,-7],[-.9,2.45,-7],[-.2,2.6,-7],[.45,2.95,-7],[.95,3.45,-7],[1.2,4,-7],[1.05,4.55,-7],[.7,4.85,-7],[1.35,4.95,-7]];function Ds({pal:e,scorpio:t}){return r.jsxs("group",{children:[r.jsx(ps,{name:"wx-constel",points:Ot,color:t?"#fda4af":"#93c5fd",lineWidth:1.4,transparent:!0,opacity:.4}),r.jsx("group",{name:"wx-constel-stars",children:Ot.map((s,c)=>r.jsxs("mesh",{position:s,children:[r.jsx("sphereGeometry",{args:[c===4?.085:.055,12,12]}),r.jsx("meshBasicMaterial",{color:c===4?"#fbbf24":"#e0f2fe",transparent:!0,opacity:t?1:.65})]},c))})]})}function Us({scorpio:e}){const t=ze(),s=u.useRef();return T(({clock:c})=>{const a=5.2+Math.sin(c.elapsedTime*.6)*.35;s.current.scale.set(a,a,1)}),r.jsx("sprite",{ref:s,name:"wx-sun-glow",position:[7.5,5.2,-11],children:r.jsx("spriteMaterial",{map:t.cloudPuff,color:e?"#ff7a59":"#ffdf9e",transparent:!0,opacity:e?.85:.65,depthWrite:!1})})}function Ws({scorpio:e}){const t=u.useMemo(()=>new _e({side:Ir,depthWrite:!1,fog:!1,uniforms:{top:{value:y.skyTop.clone()},mid:{value:y.skyMid.clone()},horizon:{value:y.horizon.clone()},sunDir:{value:new A(.55,.38,-.75).normalize()},sunCol:{value:y.sunCol.clone()},flash:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}),[]);return r.jsx("mesh",{name:"wx-sky",material:t,renderOrder:-10,children:r.jsx("sphereGeometry",{args:[46,32,20]})})}function Fs({pal:e,scorpio:t}){const s=ze(),c=u.useMemo(()=>{const l=ae(2024);return Array.from({length:11},(f,n)=>{const d=n/11*Math.PI*2+l()*.35,o=26+l()*8;return{p:[Math.cos(d)*o,-9+l()*1.6,Math.sin(d)*o-8],s:5+l()*5,h:6.5+l()*6,rot:l()*3}})},[]),a=u.useMemo(()=>[[-11.5,2.2,-12,.7],[12.5,3,-13,.85],[-14,-.4,-9,.5],[14.5,.8,-10,.6],[0,5.4,-17,1]],[]);return r.jsxs("group",{children:[c.map((l,f)=>r.jsxs("mesh",{position:l.p,rotation:[0,l.rot,0],children:[r.jsx("coneGeometry",{args:[l.s,l.h,7,3]}),r.jsx("meshStandardMaterial",{map:s.rock,color:t?"#8a5a6a":"#7e9cbd",roughness:1,flatShading:!0,transparent:!0,opacity:.62})]},f)),a.map(([l,f,n,d],o)=>r.jsx(it,{speed:1.1,floatIntensity:.7,rotationIntensity:.2,children:r.jsxs("group",{position:[l,f,n],scale:d,children:[r.jsxs("mesh",{position:[0,.32,0],children:[r.jsx("cylinderGeometry",{args:[1.05,.85,.3,22]}),r.jsx("meshStandardMaterial",{map:s.grass,color:t?"#b98a97":"#8fc49c",roughness:.95})]}),r.jsxs("mesh",{position:[0,-.65,0],rotation:[Math.PI,0,o],children:[r.jsx("coneGeometry",{args:[.85,1.6,9]}),r.jsx("meshStandardMaterial",{map:s.rock,color:"#a08a74",roughness:1,flatShading:!0})]}),r.jsx(be,{position:[.25,.45,-.15],scale:.62,pal:e,seed:31+o*4,swayPhase:o*1.7})]})},o))]})}function Hs({scorpio:e}){const t=u.useRef();return T(({clock:s})=>{t.current&&(t.current.rotation.z=Math.sin(s.elapsedTime*.07)*.03)}),r.jsx("group",{ref:t,name:"wx-god-rays",position:[4.6,3.4,-5.5],rotation:[.22,0,.62],children:[0,1,2].map(s=>r.jsxs("mesh",{position:[(s-1)*1.7,0,-s*.8],rotation:[Math.PI,0,0],children:[r.jsx("coneGeometry",{args:[.85+s*.35,11,20,1,!0]}),r.jsx("meshBasicMaterial",{color:e?"#ff9a66":"#ffe3ae",transparent:!0,opacity:.02-s*.005,blending:Te,depthWrite:!1,side:Ae,fog:!1})]},s))})}const je={mats:[],lights:[],groups:[]},Tt=new k("#fb7185"),Gt=new k("#5eead4"),Ns=new k("#ffb45e"),ge=new k,It=new Oe,kt=new He,Bt=new A,Dt=new A,de=28;function Vs(){const e=u.useRef(),t=u.useRef([]),s=u.useRef(new Array(de).fill(0)),c=u.useRef(0),a=u.useRef(Array.from({length:10},()=>({t:99}))),l=u.useRef(0);return u.useEffect(()=>Le.onBeat(f=>{c.current=Math.min(1.2,f);const n=a.current[l.current%a.current.length];l.current+=1,n.t=0}),[]),u.useEffect(()=>{if(e.current){for(let f=0;f<de;f++)ge.copy(Tt).lerp(Gt,f/(de-1)),e.current.setColorAt(f,ge);e.current.instanceColor&&(e.current.instanceColor.needsUpdate=!0)}},[]),T((f,n)=>{const d=Se.get().musicOn,{bass:o,mid:h}=Le.bands;if(c.current=Math.max(0,c.current-n*3.2),je.mats.forEach((m,i)=>{if(!m)return;m.emissiveIntensity=(d?1.1+o*2.5+c.current*.8:2.4)*y.lamp,ge.copy(Ns),d&&ge.lerp(Tt.clone().lerp(Gt,Math.min(1,h*1.6)),.75),m.emissive.copy(ge);const p=je.lights[i];p&&(p.intensity=(d?1.4+o*4.5:2.6)*y.lamp,p.color.copy(ge));const x=je.groups[i];if(x){const g=1+c.current*.1;x.scale.set(g,g,g)}}),e.current&&(e.current.visible=d,d)){const m=Le.freqBins(de);for(let i=0;i<de;i++){s.current[i]+=(m[i]-s.current[i])*.25;const p=.12+s.current[i]*1.5,x=i/de*Math.PI*2;Bt.set(Math.cos(x)*3.35,-.55+p/2,Math.sin(x)*3.35),kt.setFromAxisAngle(new A(0,1,0),-x),Dt.set(1,p,1),It.compose(Bt,kt,Dt),e.current.setMatrixAt(i,It)}e.current.instanceMatrix.needsUpdate=!0}a.current.forEach((m,i)=>{const p=t.current[i];if(!p)return;m.t+=n;const x=m.t/1;if(!d||x>=1){p.visible=!1;return}p.visible=!0;const g=.6+x*5.4;p.scale.set(g,g,1),p.material.opacity=.55*(1-x)})}),r.jsxs("group",{children:[r.jsxs("instancedMesh",{ref:e,args:[void 0,void 0,de],frustumCulled:!1,children:[r.jsx("boxGeometry",{args:[.14,1,.14]}),r.jsx("meshBasicMaterial",{toneMapped:!1,transparent:!0,opacity:.92})]}),Array.from({length:10}).map((f,n)=>r.jsxs("mesh",{ref:d=>{t.current[n]=d},position:[0,-.44,0],rotation:[-Math.PI/2,0,0],visible:!1,children:[r.jsx("ringGeometry",{args:[.92,1,48]}),r.jsx("meshBasicMaterial",{color:"#5eead4",transparent:!0,opacity:0,side:Ae,depthWrite:!1,toneMapped:!1})]},n))]})}const ve=[{p:[0,1.5,8.6],l:[0,.9,0]},{p:[4.6,2.3,6.4],l:[0,.7,0]},{p:[-4.8,2.7,6.2],l:[0,.8,0]},{p:[0,3.6,7.4],l:[0,.4,0]},{p:[0,1.3,10.2],l:[0,1,0]}];function Xs({scrollRef:e,mouseRef:t}){const{camera:s,size:c}=Pe(),a=u.useRef(new A(0,.9,0)),l=u.useMemo(()=>new A,[]),f=u.useMemo(()=>new A,[]),n=u.useMemo(()=>new A,[]),d=u.useMemo(()=>new A,[]),o=u.useRef(0);return u.useEffect(()=>Le.onBeat(h=>{o.current=Math.min(1,h)}),[]),T((h,m)=>{if(Se.get().mode==="drive")return;o.current=Math.max(0,o.current-m*3.4);const i=46+o.current*1.2;Math.abs(s.fov-i)>.01&&(s.fov+=(i-s.fov)*.35,s.updateProjectionMatrix());const p=se.clamp(e.current,0,1)*(ve.length-1),x=Math.min(Math.floor(p),ve.length-2),g=p-x,M=g*g*(3-2*g);l.set(...ve[x].p).lerp(n.set(...ve[x+1].p),M),f.set(...ve[x].l).lerp(d.set(...ve[x+1].l),M);const v=c.width/c.height,_=v<.75?1.72:v<1.15?1.3:1;l.multiplyScalar(_),l.x+=t.current.x*.55,l.y+=t.current.y*.35,s.position.lerp(l,.045),y.shake>5e-4&&(s.position.x+=(Math.random()-.5)*y.shake*2,s.position.y+=(Math.random()-.5)*y.shake*2),N.jumpNudge&&(s.position.y-=N.jumpNudge),a.current.lerp(f,.05),s.lookAt(a.current)}),null}function $s({scorpio:e,scrollRef:t,mouseRef:s,dragRef:c}){const a=e?Rt.scorpio:Rt.ghibli,l=u.useRef(),{size:f}=Pe(),n=vr(d=>d.mode)==="drive";return T(({clock:d})=>{if(Se.get().mode==="drive"){c.current.current+=(0-c.current.current)*.08,c.current.target=c.current.current,l.current.rotation.y=c.current.current,l.current.position.x+=(0-l.current.position.x)*.08,l.current.position.y+=(0-l.current.position.y)*.08;return}t.current<.04&&!c.current.dragging&&(c.current.target+=.0016),c.current.current+=(c.current.target-c.current.current)*.06,l.current.rotation.y=c.current.current;const h=Math.max(0,1-t.current*4),m=f.width>900,i=m?1.65*h:0,p=(m?.3:2)*h+Math.sin(d.elapsedTime*.7)*.09;l.current.position.x+=(i-l.current.position.x)*.05,l.current.position.y+=(p-l.current.position.y)*.05}),r.jsxs(r.Fragment,{children:[r.jsx("fog",{attach:"fog",args:[a.fog,10,32]}),r.jsx("hemisphereLight",{name:"wx-hemi",args:[a.hemiSky,a.hemiGround,1.05]}),r.jsx("directionalLight",{name:"wx-sun",position:[6,8,4],intensity:2.65,color:a.sun,castShadow:!0,"shadow-mapSize":f.width>900?[2048,2048]:[1024,1024],"shadow-radius":5,"shadow-camera-left":-5,"shadow-camera-right":5,"shadow-camera-top":5,"shadow-camera-bottom":-5,"shadow-camera-far":22,"shadow-bias":-4e-4}),r.jsx("directionalLight",{name:"wx-accent",position:[-6,3,-4],intensity:.55,color:a.accent}),r.jsx("pointLight",{name:"wx-point",position:[0,2.4,3.4],intensity:7,distance:9,color:a.accent}),r.jsx(vs,{radius:42,depth:26,count:2600,factor:4.2,saturation:.5,fade:!0,speed:.7}),r.jsx(At,{name:"wx-sparkles",count:150,scale:[13,7,9],position:[0,1.6,-1],size:3.4,speed:.35,color:a.sparkle,opacity:.8}),r.jsx(At,{name:"wx-sparkles-2",count:70,scale:[9,4,7],position:[0,.6,.5],size:5.5,speed:.22,color:a.accent,opacity:.55}),r.jsx(Ws,{scorpio:e}),r.jsx(Fs,{pal:a,scorpio:e}),r.jsx(Hs,{scorpio:e}),r.jsx(Us,{scorpio:e}),r.jsx(Ds,{pal:a,scorpio:e}),r.jsx(Gs,{pal:a}),r.jsx(Is,{scorpio:e}),r.jsxs("group",{ref:l,children:[r.jsx(Ts,{pal:a,scorpio:e}),r.jsx(Vs,{}),r.jsx(Ue,{scorpio:e}),r.jsx("group",{position:[0,-.5,0],children:r.jsx(Rs,{scorpio:e,scrollRef:t})}),r.jsx(Bs,{pal:a}),n&&r.jsx(u.Suspense,{fallback:null,children:r.jsx(zs,{})})]}),r.jsx(Xs,{scrollRef:t,mouseRef:s})]})}const Ys=u.lazy(()=>Wt(()=>import("./Effects-Bq5FslaL.js"),__vite__mapDeps([5,1,2,3]),import.meta.url));function Qs({scorpio:e,scrollRef:t,mouseRef:s,dragRef:c}){const a=typeof window<"u"?window.innerWidth/window.innerHeight:1.6,l=a<.75?1.72:a<1.15?1.3:1;return r.jsx(ts,{shadows:"soft",dpr:[1,We.get().dprCap],camera:{position:[0,1.5*l,8.6*l],fov:46,near:.1,far:90},gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},onCreated:({gl:f})=>{f.toneMapping=4,f.toneMappingExposure=1.14},children:r.jsxs(u.Suspense,{fallback:null,children:[r.jsx($s,{scorpio:e,scrollRef:t,mouseRef:s,dragRef:c}),r.jsx(Ys,{})]})})}export{Qs as default};
