var EH="1.3.32";function RH(J,Q,$){return Math.max(J,Math.min(Q,$))}function $G(J,Q,$){return(1-$)*J+$*Q}function ZG(J,Q,$,Z){return $G(J,Q,1-Math.exp(-$*Z))}function qH(J,Q){return(J%Q+Q)%Q}var KG=0.05,WG=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(J){if(!this.isRunning)return;let Q=!1;if(this.duration&&this.easing){this.currentTime+=J;let $=RH(0,this.currentTime/this.duration,1);Q=$>=1;let Z=Q?1:this.easing($);this.value=this.from+(this.to-this.from)*Z}else if(this.lerp){if(this.value=ZG(this.value,this.to,this.lerp*60,J),Math.abs(this.to-this.value)<KG)this.value=this.to,Q=!0}else this.value=this.to,Q=!0;if(Q)this.stop();this.onUpdate?.(this.value,Q)}stop(){this.isRunning=!1}fromTo(J,Q,{lerp:$,duration:Z,easing:K,onStart:W,onUpdate:H}){this.from=this.value=J,this.to=Q,this.lerp=$,this.duration=Z,this.easing=K,this.currentTime=0,this.isRunning=!0,W?.(),this.onUpdate=H}};function HG(J,Q){let $;return function(...Z){clearTimeout($),$=setTimeout(()=>{$=void 0,J.apply(this,Z)},Q)}}var UG=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(J,Q,{autoResize:$=!0,debounce:Z=250}={}){if(this.wrapper=J,this.content=Q,$){if(this.debouncedResize=HG(this.resize,Z),this.wrapper instanceof Window)window.addEventListener("resize",this.debouncedResize);else this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper);this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)}this.resize()}destroy(){if(this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize)window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{if(this.wrapper instanceof Window)this.width=window.innerWidth,this.height=window.innerHeight;else this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight};onContentResize=()=>{if(this.wrapper instanceof Window)this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth;else this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},MH=class{events={};emit(J,...Q){let $=this.events[J]||[];for(let Z=0,K=$.length;Z<K;Z++)$[Z]?.(...Q)}on(J,Q){if(this.events[J])this.events[J].push(Q);else this.events[J]=[Q];return()=>{this.events[J]=this.events[J]?.filter(($)=>Q!==$)}}off(J,Q){this.events[J]=this.events[J]?.filter(($)=>Q!==$)}destroy(){this.events={}}},FH=40,YG=0.875,XG=new Set(["button","checkbox","image","reset","submit"]);function GG(J,Q){if(!(J instanceof HTMLElement))return!1;if(J.matches("button, summary")||J instanceof HTMLInputElement&&XG.has(J.type))return Q===" ";return J.isContentEditable||J.matches("input, textarea, select, video, audio, embed, object")||J.localName.includes("-")&&!J.shadowRoot}function NG({key:J,shiftKey:Q},$,Z,K){if(Q&&J!==" ")return;let W=$*YG;if(J==="ArrowUp")return{deltaX:0,deltaY:-40};if(J==="ArrowDown")return{deltaX:0,deltaY:FH};if(J==="ArrowLeft")return{deltaX:-40,deltaY:0};if(J==="ArrowRight")return{deltaX:FH,deltaY:0};if(J==="PageUp")return{deltaX:0,deltaY:-W};if(J==="PageDown")return{deltaX:0,deltaY:W};if(J===" ")return{deltaX:0,deltaY:Q?-W:W};if(J==="Home")return{deltaX:0,deltaY:-Z};if(J==="End")return{deltaX:0,deltaY:K-Z}}var EG=16.666666666666668,k8={passive:!1};function DH(J,Q){if(J===1)return EG;if(J===2)return Q;return 1}var qG=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new MH;constructor(J,Q={wheelMultiplier:1,touchMultiplier:1}){this.element=J,this.options=Q,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,k8),this.element.addEventListener("touchstart",this.onTouchStart,k8),this.element.addEventListener("touchmove",this.onTouchMove,k8),this.element.addEventListener("touchend",this.onTouchEnd,k8)}on(J,Q){return this.emitter.on(J,Q)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,k8),this.element.removeEventListener("touchstart",this.onTouchStart,k8),this.element.removeEventListener("touchmove",this.onTouchMove,k8),this.element.removeEventListener("touchend",this.onTouchEnd,k8)}onTouchStart=(J)=>{let{clientX:Q,clientY:$}=J.targetTouches?J.targetTouches[0]:J;this.touchStart.x=Q,this.touchStart.y=$,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:J})};onTouchMove=(J)=>{let{clientX:Q,clientY:$}=J.targetTouches?J.targetTouches[0]:J,Z=-(Q-this.touchStart.x)*this.options.touchMultiplier,K=-($-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=Q,this.touchStart.y=$,this.lastDelta={x:Z,y:K},this.emitter.emit("scroll",{deltaX:Z,deltaY:K,event:J})};onTouchEnd=(J)=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:J})};onWheel=(J)=>{let{deltaMode:Q}=J,{deltaX:$,deltaY:Z}=J,K=DH(Q,this.window.width),W=DH(Q,this.window.height);$*=K,Z*=W,$*=this.options.wheelMultiplier,Z*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:$,deltaY:Z,event:J})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},OH=(J)=>Math.min(1,1.001-2**(-10*J)),C6=new WeakMap,LH=class J{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new WG;emitter=new MH;dimensions;virtualScroll;static get(Q){return C6.get(Q)}constructor({wrapper:Q=window,content:$=document.documentElement,eventsTarget:Z=Q,smoothWheel:K=!0,syncTouch:W=!1,syncTouchLerp:H=0.075,touchInertiaExponent:U=1.7,duration:Y,easing:X,lerp:G=0.1,infinite:E=!1,orientation:N="vertical",gestureOrientation:q=N==="horizontal"?"both":"vertical",touchMultiplier:F=1,wheelMultiplier:M=1,autoResize:D=!0,prevent:O,virtualScroll:B,overscroll:L=!0,autoRaf:V=!1,anchors:z=!1,autoToggle:C=!1,allowNestedScroll:R=!1,__experimental__naiveDimensions:I=!1,naiveDimensions:k=I,stopInertiaOnNavigate:v=!1,respectReducedMotion:w=!0,smoothKeyboard:h=!1}={}){if(window.lenisVersion=EH,!window.lenis)window.lenis={};if(window.lenis.version=EH,N==="horizontal")window.lenis.horizontal=!0;if(W===!0)window.lenis.touch=!0;if(this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),!Q||Q===document.documentElement)Q=window;if(typeof Y==="number"&&typeof X!=="function")X=OH;else if(typeof X==="function"&&typeof Y!=="number")Y=1;if(this.options={wrapper:Q,content:$,eventsTarget:Z,smoothWheel:K,syncTouch:W,syncTouchLerp:H,touchInertiaExponent:U,duration:Y,easing:X,lerp:G,infinite:E,gestureOrientation:q,orientation:N,touchMultiplier:F,wheelMultiplier:M,autoResize:D,prevent:O,virtualScroll:B,overscroll:L,autoRaf:V,anchors:z,autoToggle:C,allowNestedScroll:R,naiveDimensions:k,stopInertiaOnNavigate:v,respectReducedMotion:w,smoothKeyboard:h},this.dimensions=new UG(Q,$,{autoResize:D}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.addEventListener("click",this.onClick);if(this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new qG(Z,{touchMultiplier:F,wheelMultiplier:M}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard)window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0});if(this.options.autoToggle)this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd);C6.set(this.rootElement,this)}destroy(){for(let Q of this.nestedInstances)Q.destroy();if(this.nestedInstances.clear(),C6.get(this.rootElement)===this)C6.delete(this.rootElement);if(this.emitter.destroy(),this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.removeEventListener("click",this.onClick);if(this.options.smoothKeyboard)window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0});if(this.options.autoToggle)this.rootElement.removeEventListener("transitionend",this.onTransitionEnd);if(this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId)cancelAnimationFrame(this._rafId)}on(Q,$){return this.emitter.on(Q,$)}off(Q,$){return this.emitter.off(Q,$)}onScrollEnd=(Q)=>{if(!(Q instanceof CustomEvent)){if(this.isScrolling==="smooth"||this.isScrolling===!1)Q.stopPropagation()}};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let Q=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[Q]}checkOverflow(){if(["hidden","clip"].includes(this.overflow))this.internalStop();else this.internalStart()}onTransitionEnd=(Q)=>{if(Q.propertyName?.includes("overflow")&&Q.target===this.rootElement)this.checkOverflow()};setScroll(Q){if(this.isHorizontal)this.options.wrapper.scrollTo({left:Q,behavior:"instant"});else this.options.wrapper.scrollTo({top:Q,behavior:"instant"})}onClick=(Q)=>{let $=Q.composedPath().flatMap((K)=>{if(!(K instanceof HTMLAnchorElement&&K.href))return[];try{return[new URL(K.href)]}catch{return[]}}),Z=new URL(window.location.href);if(this.options.anchors){let K=$.find((W)=>Z.host===W.host&&Z.pathname===W.pathname&&W.hash);if(K){let W=typeof this.options.anchors==="object"&&this.options.anchors?this.options.anchors:void 0,{hash:H}=K,U=document.getElementById(H.slice(1))?H:H.replace(/(?:%[\da-f]{2})+/gi,(Y)=>{try{return decodeURIComponent(Y)}catch{return Y}});this.scrollTo(U,W);return}}if(this.options.stopInertiaOnNavigate){if($.some((K)=>Z.host===K.host&&Z.pathname!==K.pathname)){this.internalReset();return}}};onPointerDown=(Q)=>{if(Q.button===1)this.internalReset()};onPress=(Q)=>{if(Q.target instanceof Node)this._pressedNode=new WeakRef(Q.target)};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=(Q)=>{if(Q.defaultPrevented||Q.isComposing||Q.ctrlKey||Q.altKey||Q.metaKey)return;let $=Q.composedPath();if(GG($[0],Q.key))return;let Z=this._pressedNode?.deref();if($[0]===document.body&&Z?.isConnected){$=[];for(let W=Z;W;W=W.parentNode??W.host??null)$.push(W)}if(!$.includes(this.rootElement))return;if(this.prefersReducedMotion)return;let K=NG(Q,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?qH(this.targetScroll,this.limit):this.targetScroll,this.limit);if(!K)return;this.onVirtualScroll({...K,event:Q},$)};isTouchOnSelectionHandle(Q){let $=window.getSelection();if(!$||$.isCollapsed||$.rangeCount===0)return!1;let Z=Q.targetTouches[0]??Q.changedTouches[0];if(!Z)return!1;let K=$.getRangeAt(0).getClientRects();if(K.length===0)return!1;let W=K[0],H=K[K.length-1],U=40,Y=Math.hypot(Z.clientX-W.left,Z.clientY-W.top)<=U,X=Math.hypot(Z.clientX-H.right,Z.clientY-H.bottom)<=U;return Y||X}onVirtualScroll=(Q,$=Q.event.composedPath())=>{if(typeof this.options.virtualScroll==="function"&&this.options.virtualScroll(Q)===!1)return;let{deltaX:Z,deltaY:K,event:W}=Q;if(this.emitter.emit("virtual-scroll",{deltaX:Z,deltaY:K,event:W}),W.ctrlKey)return;if(W.lenisStopPropagation)return;let H=W.type.includes("touch"),U=W.type.includes("wheel"),Y=W.type==="keydown";if(H&&this.isIos){if(W.type==="touchstart")this._isDraggingSelection=this.isTouchOnSelectionHandle(W);if(this._isDraggingSelection){if(W.type==="touchend")this._isDraggingSelection=!1;return}}this.isTouching=W.type==="touchstart"||W.type==="touchmove";let X=Z===0&&K===0;if(this.options.syncTouch&&H&&W.type==="touchstart"&&X&&!this.isStopped&&!this.isLocked){this.internalReset();return}let G=this.options.gestureOrientation==="vertical"&&K===0||this.options.gestureOrientation==="horizontal"&&Z===0,E=this.options.allowNestedScroll==="smooth";if(X)return;if(G&&!E)return;let N=Math.abs(Z)>=Math.abs(K)?"horizontal":"vertical";if(this._adopter&&N!==(this.isHorizontal?"horizontal":"vertical"))return;let q=$.slice(0,$.indexOf(this.rootElement)),F=this.options.prevent,M=(C)=>typeof F==="function"&&F?.(C)||C.hasAttribute?.("data-lenis-prevent")||N==="vertical"&&C.hasAttribute?.("data-lenis-prevent-vertical")||N==="horizontal"&&C.hasAttribute?.("data-lenis-prevent-horizontal")||H&&C.hasAttribute?.("data-lenis-prevent-touch")||U&&C.hasAttribute?.("data-lenis-prevent-wheel")||Y&&C.hasAttribute?.("data-lenis-prevent-keyboard"),D=q.find((C)=>C instanceof HTMLElement&&(M(C)||(this.options.allowNestedScroll||Y)&&this.hasNestedScroll(C,{deltaX:Z,deltaY:K})));if(D){if(E&&(U&&this.options.smoothWheel||H&&this.options.syncTouch)&&!q.slice(q.indexOf(D)).some((C)=>C instanceof HTMLElement&&M(C))&&this.isNestedAdoptable(D))this.adoptNestedScroller(D,Q);return}if(G)return;let O=this.options.syncTouch&&H||this.options.smoothWheel&&U||Y,B=!O&&W.type==="touchmove"&&!W.cancelable;if(this.isStopped||this.isLocked&&!B){if(W.cancelable)W.preventDefault();return}if(!O){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),W.lenisStopPropagation=!0;return}let L=K;if(this.options.gestureOrientation==="both")L=Math.abs(K)>Math.abs(Z)?K:Z;else if(this.options.gestureOrientation==="horizontal")L=Z;if(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?L:K)>0||this.animatedScroll===this.limit&&(this._adopter?L:K)<0))W.lenisStopPropagation=!0;if(W.cancelable)W.preventDefault();let V=H&&this.options.syncTouch,z=H&&W.type==="touchend";if(z)L=Math.sign(L)*Math.abs(this.velocity)**this.options.touchInertiaExponent;this.scrollTo(this.targetScroll+L,{programmatic:!1,...V?{lerp:z?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let Q=this.animatedScroll;if(this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-Q,this.direction=Math.sign(this.animatedScroll-Q),!this.isStopped)this.isScrolling="native";this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout);this._resetVelocityTimeout=setTimeout(()=>{if(this._resetVelocityTimeout=null,this.isScrolling==="smooth")return;if(this.isScrolling===!1&&this.velocity===0)return;this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(!this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}internalStart(){if(!this.isStopped)return;this.internalReset(),this.isStopped=!1,this.emit()}stop(){if(this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}internalStop(){if(this.isStopped)return;this.internalReset(),this.isStopped=!0,this.emit()}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=(Q)=>{let $=this.time||Q;if(this.time=Q,this.animate.advance((Q-$)*0.001),this.nestedInstances.size>0){for(let Z of this.nestedInstances)Z.time=$,Z.raf(Q);if(++this._nestedSweepFrame>=60)this._nestedSweepFrame=0,this.sweepNestedInstances()}if(this.options.autoRaf)this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null};get isAnimating(){if(this.animate.isRunning)return!0;for(let Q of this.nestedInstances)if(Q.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();if(!this.options.autoRaf||this._rafId!==null)return;this._rafId=requestAnimationFrame((Q)=>{this.time=Q-16.666666666666668,this.raf(Q)})}scrollTo(Q,{offset:$=0,immediate:Z=!1,lock:K=!1,programmatic:W=!0,lerp:H=W?this.options.lerp:void 0,duration:U=W?this.options.duration:void 0,easing:Y=W?this.options.easing:void 0,onStart:X,onComplete:G,force:E=!1,userData:N}={}){if(this.prefersReducedMotion)if(W)Z=!0;else H=1,U=void 0,Y=void 0;if((this.isStopped||this._isLocked)&&!E)return;let q=Q,F=$;if(typeof q==="string"&&["top","left","start","#"].includes(q))q=0;else if(typeof q==="string"&&["bottom","right","end"].includes(q))q=this.limit;else{let M=null;if(typeof q==="string"){if(M=q.startsWith("#")?document.getElementById(q.slice(1)):document.querySelector(q),!M)if(q==="#top")q=0;else console.warn("Lenis: Target not found",q)}else if(q instanceof Element)M=q;if(M){if(this.options.wrapper!==window){let z=this.rootElement.getBoundingClientRect();F-=this.isHorizontal?z.left:z.top}let D=M.getBoundingClientRect(),O=getComputedStyle(M),B=this.isHorizontal?Number.parseFloat(O.scrollMarginLeft):Number.parseFloat(O.scrollMarginTop),L=getComputedStyle(this.rootElement),V=this.isHorizontal?Number.parseFloat(L.scrollPaddingLeft):Number.parseFloat(L.scrollPaddingTop);q=(this.isHorizontal?D.left:D.top)+this.animatedScroll-(Number.isNaN(B)?0:B)-(Number.isNaN(V)?0:V)}}if(typeof q!=="number")return;if(q+=F,this.options.infinite){if(W){this.targetScroll=this.animatedScroll=this.scroll;let M=q-this.animatedScroll;if(M>this.limit/2)q-=this.limit;else if(M<-this.limit/2)q+=this.limit}}else q=RH(0,q,this.limit);if(q===this.targetScroll){X?.(this),G?.(this);return}if(this.userData=N??{},Z){this.animatedScroll=this.targetScroll=q,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),G?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}if(!W)this.targetScroll=q;if(typeof U==="number"&&typeof Y!=="function")Y=OH;else if(typeof Y==="function"&&typeof U!=="number")U=1;this.animate.fromTo(this.animatedScroll,q,{duration:U,easing:Y,lerp:H,onStart:()=>{if(K)this.isLocked=!0;this.isScrolling="smooth",X?.(this)},onUpdate:(M,D)=>{if(this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=M-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=M,this.setScroll(this.scroll),W)this.targetScroll=M;if(!D)this.emit();if(D)this.internalReset(),this.emit(),G?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent()}}),this.startRaf()}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let Q of this.nestedInstances)if(!Q.rootElement.isConnected)this.nestedInstances.delete(Q),Q.destroy()}isNestedAdoptable(Q){if(C6.has(Q))return!1;if(Q instanceof HTMLInputElement||Q instanceof HTMLTextAreaElement||Q instanceof HTMLSelectElement||Q.isContentEditable)return!1;return!0}adoptNestedScroller(Q,$){let Z=getComputedStyle(Q),K=["auto","overlay","scroll"].includes(Z.overflowX)&&Q.scrollWidth>Q.clientWidth,W=["auto","overlay","scroll"].includes(Z.overflowY)&&Q.scrollHeight>Q.clientHeight,H=K&&!W?"horizontal":"vertical",U=window.lenis?.horizontal,Y=new J({wrapper:Q,content:Q.firstElementChild??Q,eventsTarget:Q,orientation:H,gestureOrientation:H,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});if(Y._adopter=this,window.lenis)window.lenis.horizontal=U;if(this.nestedInstances.add(Y),$.event.type.includes("touch"))Y.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,Y.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,Y.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,Y.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y;Y.onVirtualScroll($)}hasNestedScroll(Q,{deltaX:$,deltaY:Z}){let K=Date.now();if(!Q._lenis)Q._lenis={};let W=Q._lenis,H,U,Y,X,G,E,N,q,F,M;if(K-(W.time??0)>2000){W.time=Date.now();let R=window.getComputedStyle(Q);if(W.computedStyle=R,H=["auto","overlay","scroll"].includes(R.overflowX),U=["auto","overlay","scroll"].includes(R.overflowY),G=["auto"].includes(R.overscrollBehaviorX),E=["auto"].includes(R.overscrollBehaviorY),W.hasOverflowX=H,W.hasOverflowY=U,!(H||U))return!1;N=Q.scrollWidth,q=Q.scrollHeight,F=Q.clientWidth,M=Q.clientHeight,Y=N>F,X=q>M,W.isScrollableX=Y,W.isScrollableY=X,W.scrollWidth=N,W.scrollHeight=q,W.clientWidth=F,W.clientHeight=M,W.hasOverscrollBehaviorX=G,W.hasOverscrollBehaviorY=E}else Y=W.isScrollableX,X=W.isScrollableY,H=W.hasOverflowX,U=W.hasOverflowY,N=W.scrollWidth,q=W.scrollHeight,F=W.clientWidth,M=W.clientHeight,G=W.hasOverscrollBehaviorX,E=W.hasOverscrollBehaviorY;if(!(H&&Y||U&&X))return!1;let D=Math.abs($)>=Math.abs(Z)?"horizontal":"vertical",O,B,L,V,z,C;if(D==="horizontal")O=Math.round(Q.scrollLeft),B=N-F,L=$,V=H,z=Y,C=G;else if(D==="vertical")O=Math.round(Q.scrollTop),B=q-M,L=Z,V=U,z=X,C=E;else return!1;if(!C&&(O>=B||O<=0))return!0;return(L>0?O<B:O>0)&&V&&z}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){if(this.options.naiveDimensions){if(this.isHorizontal)return this.rootElement.scrollWidth-this.rootElement.clientWidth;return this.rootElement.scrollHeight-this.rootElement.clientHeight}return this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let Q=this.options.wrapper;return this.isHorizontal?Q.scrollX??Q.scrollLeft:Q.scrollY??Q.scrollTop}get scroll(){return this.options.infinite?qH(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(Q){if(this._isScrolling!==Q)this._isScrolling=Q,this.updateClassName()}get isStopped(){return this._isStopped}set isStopped(Q){if(this._isStopped!==Q)this._isStopped=Q,this.updateClassName()}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(Q){if(this._isLocked!==Q)this._isLocked=Q,this.updateClassName()}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let Q="lenis";if(this.options.autoToggle)Q+=" lenis-autoToggle";if(this.isStopped)Q+=" lenis-stopped";if(this.isLocked)Q+=" lenis-locked";if(this.isScrolling)Q+=" lenis-scrolling";if(this.isScrolling==="smooth")Q+=" lenis-smooth";return Q}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach((Q)=>{this.rootElement.classList.add(Q)})}cleanUpClassName(){for(let Q of Array.from(this.rootElement.classList))if(Q==="lenis"||Q.startsWith("lenis-"))this.rootElement.classList.remove(Q)}};var JU="188";var QU=0,TZ=1,$U=2;var h6=1,ZU=2,v8=3,W6=0,Q9=1,yJ=2,N7=0,g6=1,p6=2,SZ=3,wZ=4,KU=5;var H6=100,WU=101,HU=102,UU=103,YU=104,XU=200,GU=201,NU=202,EU=203,qU=204,FU=205,DU=206,OU=207,RU=208,MU=209,LU=210,VU=211,BU=212,IU=213,PU=214,zU=0,CU=1,_U=2,jZ=3,AU=4,kU=5,TU=6,SU=7,wU=0,jU=1,vU=2,J8=0,vZ=1,yZ=2,fZ=3,bZ=4,xZ=5,m6=6,hZ=7;var E7=301,y8=302,d6=303,u6=304,U6=1000,K$=1001,yU=1002,L9=1003,W$=1004;var gZ=1005;var k9=1006,fU=1007;var f8=1008;var l9=1009,bU=1010,xU=1011,l6=1012,pZ=1013,b8=1014,T9=1015,S9=1016,mZ=1017,dZ=1018,q7=1020,hU=35902,gU=35899,pU=1021,mU=1022,O8=1023,F7=1026,R8=1027,dU=1028,uZ=1029,D7=1030,lZ=1031;var cZ=1033,H$=33776,U$=33777,Y$=33778,X$=33779,nZ=35840,sZ=35841,iZ=35842,oZ=35843,aZ=36196,rZ=37492,tZ=37496,eZ=37488,JK=37489,G$=37490,QK=37491,$K=37808,ZK=37809,KK=37810,WK=37811,HK=37812,UK=37813,YK=37814,XK=37815,GK=37816,NK=37817,EK=37818,qK=37819,FK=37820,DK=37821,OK=36492,RK=36494,MK=36495,LK=36283,VK=36284,N$=36285,BK=36286;var IK=0,uU=1,M8="",x8="srgb",PK="srgb-linear",zK="linear",RJ="srgb";var lU=512,cU=513,nU=514,CK=515,sU=516,iU=517,_K=518,AK=519;var kK="300 es",TK=2000;function FG(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var DG={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")DG.Float16Array=Float16Array;function OG(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function Q6(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function oU(){let J=Q6("canvas");return J.style.display="block",J}var VH={},$6=null;function SK(...J){let Q="THREE."+J.shift();if($6)$6("log",Q,...J);else console.log(Q,...J)}function aU(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function d0(...J){J=aU(J);let Q="THREE."+J.shift();if($6)$6("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function m0(...J){J=aU(J);let Q="THREE."+J.shift();if($6)$6("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function A9(...J){let Q=J.join(" ");if(Q in VH)return;VH[Q]=!0,d0(...J)}function rU(J,Q,$){return new Promise(function(Z,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,$);break;default:Z()}}setTimeout(W,$)})}var tU={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class L8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let Z=$[J];if(Z!==void 0){let K=Z.indexOf(Q);if(K!==-1)Z.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let Z=$.slice(0);for(let K=0,W=Z.length;K<W;K++)Z[K].call(this,J);J.target=null}}}var eJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],BH=1234567,w6=Math.PI/180,Y7=180/Math.PI;function O7(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0;return(eJ[J&255]+eJ[J>>8&255]+eJ[J>>16&255]+eJ[J>>24&255]+"-"+eJ[Q&255]+eJ[Q>>8&255]+"-"+eJ[Q>>16&15|64]+eJ[Q>>24&255]+"-"+eJ[$&63|128]+eJ[$>>8&255]+"-"+eJ[$>>16&255]+eJ[$>>24&255]+eJ[Z&255]+eJ[Z>>8&255]+eJ[Z>>16&255]+eJ[Z>>24&255]).toLowerCase()}function t0(J,Q,$){return Math.max(Q,Math.min($,J))}function wK(J,Q){return(J%Q+Q)%Q}function RG(J,Q,$,Z,K){return Z+(J-Q)*(K-Z)/($-Q)}function MG(J,Q,$){if(J!==Q)return($-J)/(Q-J);else return 0}function j6(J,Q,$){return(1-$)*J+$*Q}function LG(J,Q,$,Z){return j6(J,Q,1-Math.exp(-$*Z))}function VG(J,Q=1){return Q-Math.abs(wK(J,Q*2)-Q)}function BG(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*(3-2*J)}function IG(J,Q,$){if(J<=Q)return 0;if(J>=$)return 1;return J=(J-Q)/($-Q),J*J*J*(J*(J*6-15)+10)}function PG(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function zG(J,Q){return J+Math.random()*(Q-J)}function CG(J){return J*(0.5-Math.random())}function _G(J){if(J!==void 0)BH=J;let Q=BH+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function AG(J){return J*w6}function kG(J){return J*Y7}function TG(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function SG(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function c6(J){return Math.pow(2,Math.floor(Math.log2(J)))}function wG(J,Q,$,Z,K){let{cos:W,sin:H}=Math,U=W($/2),Y=H($/2),X=W((Q+Z)/2),G=H((Q+Z)/2),E=W((Q-Z)/2),N=H((Q-Z)/2),q=W((Z-Q)/2),F=H((Z-Q)/2);switch(K){case"XYX":J.set(U*G,Y*E,Y*N,U*X);break;case"YZY":J.set(Y*N,U*G,Y*E,U*X);break;case"ZXZ":J.set(Y*E,Y*N,U*G,U*X);break;case"XZX":J.set(U*G,Y*F,Y*q,U*X);break;case"YXY":J.set(Y*q,U*G,Y*F,U*X);break;case"ZYZ":J.set(Y*F,Y*q,U*G,U*X);break;default:d0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function jK(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eU(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=jK(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function JY(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=jK(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}var n6={DEG2RAD:w6,RAD2DEG:Y7,generateUUID:O7,clamp:t0,euclideanModulo:wK,mapLinear:RG,inverseLerp:MG,lerp:j6,damp:LG,pingpong:VG,smoothstep:BG,smootherstep:IG,randInt:PG,randFloat:zG,randFloatSpread:CG,seededRandom:_G,degToRad:AG,radToDeg:kG,isPowerOfTwo:TG,ceilPowerOfTwo:SG,floorPowerOfTwo:c6,setQuaternionFromProperEuler:wG,normalize:JY,denormalize:eU};class Z0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6],this.y=Z[1]*Q+Z[4]*$+Z[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=t0(this.x,J.x,Q.x),this.y=t0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=t0(this.x,J,Q),this.y=t0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(t0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(t0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*$-W*Z+J.x,this.y=K*Z+W*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class V9{constructor(J=0,Q=0,$=0,Z=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=Z}static slerpFlat(J,Q,$,Z,K,W,H){let U=$[Z+0],Y=$[Z+1],X=$[Z+2],G=$[Z+3],E=K[W+0],N=K[W+1],q=K[W+2],F=K[W+3];if(G!==F||U!==E||Y!==N||X!==q){let M=U*E+Y*N+X*q+G*F;if(M<0)E=-E,N=-N,q=-q,F=-F,M=-M;let D=1-H;if(M<0.9995){let O=Math.acos(M),B=Math.sin(O);D=Math.sin(D*O)/B,H=Math.sin(H*O)/B,U=U*D+E*H,Y=Y*D+N*H,X=X*D+q*H,G=G*D+F*H}else{U=U*D+E*H,Y=Y*D+N*H,X=X*D+q*H,G=G*D+F*H;let O=1/Math.sqrt(U*U+Y*Y+X*X+G*G);U*=O,Y*=O,X*=O,G*=O}}J[Q]=U,J[Q+1]=Y,J[Q+2]=X,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,$,Z,K,W){let H=$[Z],U=$[Z+1],Y=$[Z+2],X=$[Z+3],G=K[W],E=K[W+1],N=K[W+2],q=K[W+3];return J[Q]=H*q+X*G+U*N-Y*E,J[Q+1]=U*q+X*E+Y*G-H*N,J[Q+2]=Y*q+X*N+H*E-U*G,J[Q+3]=X*q-H*G-U*E-Y*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,Z){return this._x=J,this._y=Q,this._z=$,this._w=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:Z,_z:K,_order:W}=J,H=Math.cos,U=Math.sin,Y=H($/2),X=H(Z/2),G=H(K/2),E=U($/2),N=U(Z/2),q=U(K/2);switch(W){case"XYZ":this._x=E*X*G+Y*N*q,this._y=Y*N*G-E*X*q,this._z=Y*X*q+E*N*G,this._w=Y*X*G-E*N*q;break;case"YXZ":this._x=E*X*G+Y*N*q,this._y=Y*N*G-E*X*q,this._z=Y*X*q-E*N*G,this._w=Y*X*G+E*N*q;break;case"ZXY":this._x=E*X*G-Y*N*q,this._y=Y*N*G+E*X*q,this._z=Y*X*q+E*N*G,this._w=Y*X*G-E*N*q;break;case"ZYX":this._x=E*X*G-Y*N*q,this._y=Y*N*G+E*X*q,this._z=Y*X*q-E*N*G,this._w=Y*X*G+E*N*q;break;case"YZX":this._x=E*X*G+Y*N*q,this._y=Y*N*G+E*X*q,this._z=Y*X*q-E*N*G,this._w=Y*X*G-E*N*q;break;case"XZY":this._x=E*X*G-Y*N*q,this._y=Y*N*G-E*X*q,this._z=Y*X*q+E*N*G,this._w=Y*X*G+E*N*q;break;default:d0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,Z=Math.sin($);return this._x=J.x*Z,this._y=J.y*Z,this._z=J.z*Z,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],Z=Q[4],K=Q[8],W=Q[1],H=Q[5],U=Q[9],Y=Q[2],X=Q[6],G=Q[10],E=$+H+G;if(E>0){let N=0.5/Math.sqrt(E+1);this._w=0.25/N,this._x=(X-U)*N,this._y=(K-Y)*N,this._z=(W-Z)*N}else if($>H&&$>G){let N=2*Math.sqrt(1+$-H-G);this._w=(X-U)/N,this._x=0.25*N,this._y=(Z+W)/N,this._z=(K+Y)/N}else if(H>G){let N=2*Math.sqrt(1+H-$-G);this._w=(K-Y)/N,this._x=(Z+W)/N,this._y=0.25*N,this._z=(U+X)/N}else{let N=2*Math.sqrt(1+G-$-H);this._w=(W-Z)/N,this._x=(K+Y)/N,this._y=(U+X)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(t0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let Z=Math.min(1,Q/$);return this.slerp(J,Z),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,H=Q._x,U=Q._y,Y=Q._z,X=Q._w;return this._x=$*X+W*H+Z*Y-K*U,this._y=Z*X+W*U+K*H-$*Y,this._z=K*X+W*Y+$*U-Z*H,this._w=W*X-$*H-Z*U-K*Y,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:Z,_z:K,_w:W}=J,H=this.dot(J);if(H<0)$=-$,Z=-Z,K=-K,W=-W,H=-H;let U=1-Q;if(H<0.9995){let Y=Math.acos(H),X=Math.sin(Y);U=Math.sin(U*Y)/X,Q=Math.sin(Q*Y)/X,this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this._onChangeCallback()}else this._x=this._x*U+$*Q,this._y=this._y*U+Z*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),Z=Math.sqrt(1-$),K=Math.sqrt($);return this.set(Z*Math.sin(J),Z*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(IH.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(IH.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*$+K[6]*Z,this.y=K[1]*Q+K[4]*$+K[7]*Z,this.z=K[2]*Q+K[5]*$+K[8]*Z,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*$+K[11]*Z+K[15]);return this.x=(K[0]*Q+K[4]*$+K[8]*Z+K[12])*W,this.y=(K[1]*Q+K[5]*$+K[9]*Z+K[13])*W,this.z=(K[2]*Q+K[6]*$+K[10]*Z+K[14])*W,this}applyQuaternion(J){let Q=this.x,$=this.y,Z=this.z,K=J.x,W=J.y,H=J.z,U=J.w,Y=2*(W*Z-H*$),X=2*(H*Q-K*Z),G=2*(K*$-W*Q);return this.x=Q+U*Y+W*G-H*X,this.y=$+U*X+H*Y-K*G,this.z=Z+U*G+K*X-W*Y,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,Z=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*Z,this.y=K[1]*Q+K[5]*$+K[9]*Z,this.z=K[2]*Q+K[6]*$+K[10]*Z,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=t0(this.x,J.x,Q.x),this.y=t0(this.y,J.y,Q.y),this.z=t0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=t0(this.x,J,Q),this.y=t0(this.y,J,Q),this.z=t0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(t0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:Z,z:K}=J,W=Q.x,H=Q.y,U=Q.z;return this.x=Z*U-K*H,this.y=K*W-$*U,this.z=$*H-Z*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return $Z.copy(this).projectOnVector(J),this.sub($Z)}reflect(J){return this.sub($Z.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(t0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,Z=this.z-J.z;return Q*Q+$*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let Z=Math.sin(Q)*J;return this.x=Z*Math.sin($),this.y=Math.cos(Q)*J,this.z=Z*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),Z=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=Z,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var $Z=new j,IH=new V9;class o0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,Z,K,W,H,U,Y){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,H,U,Y)}set(J,Q,$,Z,K,W,H,U,Y){let X=this.elements;return X[0]=J,X[1]=Z,X[2]=H,X[3]=Q,X[4]=K,X[5]=U,X[6]=$,X[7]=W,X[8]=Y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],H=$[3],U=$[6],Y=$[1],X=$[4],G=$[7],E=$[2],N=$[5],q=$[8],F=Z[0],M=Z[3],D=Z[6],O=Z[1],B=Z[4],L=Z[7],V=Z[2],z=Z[5],C=Z[8];return K[0]=W*F+H*O+U*V,K[3]=W*M+H*B+U*z,K[6]=W*D+H*L+U*C,K[1]=Y*F+X*O+G*V,K[4]=Y*M+X*B+G*z,K[7]=Y*D+X*L+G*C,K[2]=E*F+N*O+q*V,K[5]=E*M+N*B+q*z,K[8]=E*D+N*L+q*C,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],H=J[5],U=J[6],Y=J[7],X=J[8];return Q*W*X-Q*H*Y-$*K*X+$*H*U+Z*K*Y-Z*W*U}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],H=J[5],U=J[6],Y=J[7],X=J[8],G=X*W-H*Y,E=H*U-X*K,N=Y*K-W*U,q=Q*G+$*E+Z*N;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/q;return J[0]=G*F,J[1]=(Z*Y-X*$)*F,J[2]=(H*$-Z*W)*F,J[3]=E*F,J[4]=(X*Q-Z*U)*F,J[5]=(Z*K-H*Q)*F,J[6]=N*F,J[7]=($*U-Y*Q)*F,J[8]=(W*Q-$*K)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,Z,K,W,H){let U=Math.cos(K),Y=Math.sin(K);return this.set($*U,$*Y,-$*(U*W+Y*H)+W+J,-Z*Y,Z*U,-Z*(-Y*W+U*H)+H+Q,0,0,1),this}scale(J,Q){return A9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ZZ.makeScale(J,Q)),this}rotate(J){return A9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ZZ.makeRotation(-J)),this}translate(J,Q){return A9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ZZ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<9;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var ZZ=new o0,PH=new o0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),zH=new o0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function jG(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,H){if(this.enabled===!1||W===H||!W||!H)return K;if(this.spaces[W].transfer==="srgb")K.r=D8(K.r),K.g=D8(K.g),K.b=D8(K.b);if(this.spaces[W].primaries!==this.spaces[H].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")K.r=J6(K.r),K.g=J6(K.g),K.b=J6(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,H){return K.copy(this.spaces[H].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],Z=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:Z,transfer:"linear",toXYZ:PH,fromXYZ:zH,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:Z,transfer:"srgb",toXYZ:PH,fromXYZ:zH,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var HJ=jG();function D8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function J6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var p7;class vK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(p7===void 0)p7=Q6("canvas");p7.width=J.width,p7.height=J.height;let Z=p7.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=p7}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=Q6("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let Z=$.getImageData(0,0,J.width,J.height),K=Z.data;for(let W=0;W<K.length;W++)K[W]=D8(K[W]/255)*255;return $.putImageData(Z,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(D8(Q[$]/255)*255);else Q[$]=D8(Q[$]);return{data:Q,width:J.width,height:J.height}}else return d0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var vG=0;class s6{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vG++}),this.uuid=O7(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},Z=this.data;if(Z!==null){let K;if(Array.isArray(Z)){K=[];for(let W=0,H=Z.length;W<H;W++)if(Z[W].isDataTexture)K.push(KZ(Z[W].image));else K.push(KZ(Z[W]))}else K=KZ(Z);$.url=K}if(!Q)J.images[this.uuid]=$;return $}}function KZ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return vK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return d0("Texture: Unable to serialize Texture."),{}}var yG=0,WZ=new j;class nJ extends L8{constructor(J=nJ.DEFAULT_IMAGE,Q=nJ.DEFAULT_MAPPING,$=1001,Z=1001,K=1006,W=1008,H=1023,U=1009,Y=nJ.DEFAULT_ANISOTROPY,X=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:yG++}),this.uuid=O7(),this.name="",this.source=new s6(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=Z,this.magFilter=K,this.minFilter=W,this.anisotropy=Y,this.format=H,this.internalFormat=null,this.type=U,this.offset=new Z0(0,0),this.repeat=new Z0(1,1),this.center=new Z0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new o0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=X,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(WZ).x}get height(){return this.source.getSize(WZ).y}get depth(){return this.source.getSize(WZ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){d0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){d0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(Z&&$&&(Z.isVector2&&$.isVector2))Z.copy($);else if(Z&&$&&(Z.isVector3&&$.isVector3))Z.copy($);else if(Z&&$&&(Z.isMatrix3&&$.isMatrix3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}nJ.DEFAULT_IMAGE=null;nJ.DEFAULT_MAPPING=300;nJ.DEFAULT_ANISOTROPY=1;class LJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,Z=1){this.x=J,this.y=Q,this.z=$,this.w=Z}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,Z){return this.x=J,this.y=Q,this.z=$,this.w=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,Z=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*$+W[8]*Z+W[12]*K,this.y=W[1]*Q+W[5]*$+W[9]*Z+W[13]*K,this.z=W[2]*Q+W[6]*$+W[10]*Z+W[14]*K,this.w=W[3]*Q+W[7]*$+W[11]*Z+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=t0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,Z,K,W=0.01,H=0.1,U=J.elements,Y=U[0],X=U[4],G=U[8],E=U[1],N=U[5],q=U[9],F=U[2],M=U[6],D=U[10];if(Math.abs(X-E)<0.01&&Math.abs(G-F)<0.01&&Math.abs(q-M)<0.01){if(Math.abs(X+E)<0.1&&Math.abs(G+F)<0.1&&Math.abs(q+M)<0.1&&Math.abs(Y+N+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(Y+1)/2,L=(N+1)/2,V=(D+1)/2,z=(X+E)/4,C=(G+F)/4,R=(q+M)/4;if(B>L&&B>V)if(B<0.01)$=0,Z=0.707106781,K=0.707106781;else $=Math.sqrt(B),Z=z/$,K=C/$;else if(L>V)if(L<0.01)$=0.707106781,Z=0,K=0.707106781;else Z=Math.sqrt(L),$=z/Z,K=R/Z;else if(V<0.01)$=0.707106781,Z=0.707106781,K=0;else K=Math.sqrt(V),$=C/K,Z=R/K;return this.set($,Z,K,Q),this}let O=Math.sqrt((M-q)*(M-q)+(G-F)*(G-F)+(E-X)*(E-X));if(Math.abs(O)<0.001)O=1;return this.x=(M-q)/O,this.y=(G-F)/O,this.z=(E-X)/O,this.w=Math.acos((Y+N+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=t0(this.x,J.x,Q.x),this.y=t0(this.y,J.y,Q.y),this.z=t0(this.z,J.z,Q.z),this.w=t0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=t0(this.x,J,Q),this.y=t0(this.y,J,Q),this.z=t0(this.z,J,Q),this.w=t0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(t0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yK extends L8{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new LJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new LJ(0,0,J,Q),this.textures=[];let Z=$.count;for(let K=0;K<Z;K++)this.textures[K]=new nJ({width:J,height:Q,depth:$.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let K=0,W=this.textures.length;K<W;K++){let H=this.textures[K],U=H.images?H.images[0]:H.image;if(U.width=J,U.height=Q,U.depth=$,H.isData3DTexture!==!0)H.isArrayTexture=U.depth>1}let Z=this._depthTexture;if(this.textures.length===0&&Z!==null&&Z.renderTarget===this)Z.image.width=J,Z.image.height=Q,Z.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let Z=Object.assign({},J.textures[Q].image);this.textures[Q].source=new s6(Z)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $9 extends yK{constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class E$ extends nJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class fK extends nJ{constructor(J=null,Q=1,$=1,Z=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:Z},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class OJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,Z,K,W,H,U,Y,X,G,E,N,q,F,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,Z,K,W,H,U,Y,X,G,E,N,q,F,M)}set(J,Q,$,Z,K,W,H,U,Y,X,G,E,N,q,F,M){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=Z,D[1]=K,D[5]=W,D[9]=H,D[13]=U,D[2]=Y,D[6]=X,D[10]=G,D[14]=E,D[3]=N,D[7]=q,D[11]=F,D[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new OJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,Z=1/m7.setFromMatrixColumn(J,0).length(),K=1/m7.setFromMatrixColumn(J,1).length(),W=1/m7.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*Z,Q[1]=$[1]*Z,Q[2]=$[2]*Z,Q[3]=0,Q[4]=$[4]*K,Q[5]=$[5]*K,Q[6]=$[6]*K,Q[7]=0,Q[8]=$[8]*W,Q[9]=$[9]*W,Q[10]=$[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z,W=Math.cos($),H=Math.sin($),U=Math.cos(Z),Y=Math.sin(Z),X=Math.cos(K),G=Math.sin(K);if(J.order==="XYZ"){let E=W*X,N=W*G,q=H*X,F=H*G;Q[0]=U*X,Q[4]=-U*G,Q[8]=Y,Q[1]=N+q*Y,Q[5]=E-F*Y,Q[9]=-H*U,Q[2]=F-E*Y,Q[6]=q+N*Y,Q[10]=W*U}else if(J.order==="YXZ"){let E=U*X,N=U*G,q=Y*X,F=Y*G;Q[0]=E+F*H,Q[4]=q*H-N,Q[8]=W*Y,Q[1]=W*G,Q[5]=W*X,Q[9]=-H,Q[2]=N*H-q,Q[6]=F+E*H,Q[10]=W*U}else if(J.order==="ZXY"){let E=U*X,N=U*G,q=Y*X,F=Y*G;Q[0]=E-F*H,Q[4]=-W*G,Q[8]=q+N*H,Q[1]=N+q*H,Q[5]=W*X,Q[9]=F-E*H,Q[2]=-W*Y,Q[6]=H,Q[10]=W*U}else if(J.order==="ZYX"){let E=W*X,N=W*G,q=H*X,F=H*G;Q[0]=U*X,Q[4]=q*Y-N,Q[8]=E*Y+F,Q[1]=U*G,Q[5]=F*Y+E,Q[9]=N*Y-q,Q[2]=-Y,Q[6]=H*U,Q[10]=W*U}else if(J.order==="YZX"){let E=W*U,N=W*Y,q=H*U,F=H*Y;Q[0]=U*X,Q[4]=F-E*G,Q[8]=q*G+N,Q[1]=G,Q[5]=W*X,Q[9]=-H*X,Q[2]=-Y*X,Q[6]=N*G+q,Q[10]=E-F*G}else if(J.order==="XZY"){let E=W*U,N=W*Y,q=H*U,F=H*Y;Q[0]=U*X,Q[4]=-G,Q[8]=Y*X,Q[1]=E*G+F,Q[5]=W*X,Q[9]=N*G-q,Q[2]=q*G-N,Q[6]=H*X,Q[10]=F*G+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(fG,J,bG)}lookAt(J,Q,$){let Z=this.elements;if(O9.subVectors(J,Q),O9.lengthSq()===0)O9.z=1;if(O9.normalize(),T8.crossVectors($,O9),T8.lengthSq()===0){if(Math.abs($.z)===1)O9.x+=0.0001;else O9.z+=0.0001;O9.normalize(),T8.crossVectors($,O9)}return T8.normalize(),TQ.crossVectors(O9,T8),Z[0]=T8.x,Z[4]=TQ.x,Z[8]=O9.x,Z[1]=T8.y,Z[5]=TQ.y,Z[9]=O9.y,Z[2]=T8.z,Z[6]=TQ.z,Z[10]=O9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,Z=Q.elements,K=this.elements,W=$[0],H=$[4],U=$[8],Y=$[12],X=$[1],G=$[5],E=$[9],N=$[13],q=$[2],F=$[6],M=$[10],D=$[14],O=$[3],B=$[7],L=$[11],V=$[15],z=Z[0],C=Z[4],R=Z[8],I=Z[12],k=Z[1],v=Z[5],w=Z[9],h=Z[13],y=Z[2],x=Z[6],u=Z[10],i=Z[14],g=Z[3],t=Z[7],c=Z[11],o=Z[15];return K[0]=W*z+H*k+U*y+Y*g,K[4]=W*C+H*v+U*x+Y*t,K[8]=W*R+H*w+U*u+Y*c,K[12]=W*I+H*h+U*i+Y*o,K[1]=X*z+G*k+E*y+N*g,K[5]=X*C+G*v+E*x+N*t,K[9]=X*R+G*w+E*u+N*c,K[13]=X*I+G*h+E*i+N*o,K[2]=q*z+F*k+M*y+D*g,K[6]=q*C+F*v+M*x+D*t,K[10]=q*R+F*w+M*u+D*c,K[14]=q*I+F*h+M*i+D*o,K[3]=O*z+B*k+L*y+V*g,K[7]=O*C+B*v+L*x+V*t,K[11]=O*R+B*w+L*u+V*c,K[15]=O*I+B*h+L*i+V*o,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[12],W=J[1],H=J[5],U=J[9],Y=J[13],X=J[2],G=J[6],E=J[10],N=J[14],q=J[3],F=J[7],M=J[11],D=J[15],O=U*N-Y*E,B=H*N-Y*G,L=H*E-U*G,V=W*N-Y*X,z=W*E-U*X,C=W*G-H*X;return Q*(F*O-M*B+D*L)-$*(q*O-M*V+D*z)+Z*(q*B-F*V+D*C)-K*(q*L-F*z+M*C)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],Z=J[8],K=J[1],W=J[5],H=J[9],U=J[2],Y=J[6],X=J[10];return Q*(W*X-H*Y)-$*(K*X-H*U)+Z*(K*Y-W*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let Z=this.elements;if(J.isVector3)Z[12]=J.x,Z[13]=J.y,Z[14]=J.z;else Z[12]=J,Z[13]=Q,Z[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],Z=J[2],K=J[3],W=J[4],H=J[5],U=J[6],Y=J[7],X=J[8],G=J[9],E=J[10],N=J[11],q=J[12],F=J[13],M=J[14],D=J[15],O=Q*H-$*W,B=Q*U-Z*W,L=Q*Y-K*W,V=$*U-Z*H,z=$*Y-K*H,C=Z*Y-K*U,R=X*F-G*q,I=X*M-E*q,k=X*D-N*q,v=G*M-E*F,w=G*D-N*F,h=E*D-N*M,y=O*h-B*w+L*v+V*k-z*I+C*R;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/y;return J[0]=(H*h-U*w+Y*v)*x,J[1]=(Z*w-$*h-K*v)*x,J[2]=(F*C-M*z+D*V)*x,J[3]=(E*z-G*C-N*V)*x,J[4]=(U*k-W*h-Y*I)*x,J[5]=(Q*h-Z*k+K*I)*x,J[6]=(M*L-q*C-D*B)*x,J[7]=(X*C-E*L+N*B)*x,J[8]=(W*w-H*k+Y*R)*x,J[9]=($*k-Q*w-K*R)*x,J[10]=(q*z-F*L+D*O)*x,J[11]=(G*L-X*z-N*O)*x,J[12]=(H*I-W*v-U*R)*x,J[13]=(Q*v-$*I+Z*R)*x,J[14]=(F*B-q*V-M*O)*x,J[15]=(X*V-G*B+E*O)*x,this}scale(J){let Q=this.elements,$=J.x,Z=J.y,K=J.z;return Q[0]*=$,Q[4]*=Z,Q[8]*=K,Q[1]*=$,Q[5]*=Z,Q[9]*=K,Q[2]*=$,Q[6]*=Z,Q[10]*=K,Q[3]*=$,Q[7]*=Z,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Z=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,Z))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),Z=Math.sin(Q),K=1-$,W=J.x,H=J.y,U=J.z,Y=K*W,X=K*H;return this.set(Y*W+$,Y*H-Z*U,Y*U+Z*H,0,Y*H+Z*U,X*H+$,X*U-Z*W,0,Y*U-Z*H,X*U+Z*W,K*U*U+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,Z,K,W){return this.set(1,$,K,0,J,1,W,0,Q,Z,1,0,0,0,0,1),this}compose(J,Q,$){let Z=this.elements,K=Q._x,W=Q._y,H=Q._z,U=Q._w,Y=K+K,X=W+W,G=H+H,E=K*Y,N=K*X,q=K*G,F=W*X,M=W*G,D=H*G,O=U*Y,B=U*X,L=U*G,V=$.x,z=$.y,C=$.z;return Z[0]=(1-(F+D))*V,Z[1]=(N+L)*V,Z[2]=(q-B)*V,Z[3]=0,Z[4]=(N-L)*z,Z[5]=(1-(E+D))*z,Z[6]=(M+O)*z,Z[7]=0,Z[8]=(q+B)*C,Z[9]=(M-O)*C,Z[10]=(1-(E+F))*C,Z[11]=0,Z[12]=J.x,Z[13]=J.y,Z[14]=J.z,Z[15]=1,this}decompose(J,Q,$){let Z=this.elements;J.x=Z[12],J.y=Z[13],J.z=Z[14];let K=this.determinantAffine();if(K===0)return $.set(1,1,1),Q.identity(),this;let W=m7.set(Z[0],Z[1],Z[2]).length(),H=m7.set(Z[4],Z[5],Z[6]).length(),U=m7.set(Z[8],Z[9],Z[10]).length();if(K<0)W=-W;g9.copy(this);let Y=1/W,X=1/H,G=1/U;return g9.elements[0]*=Y,g9.elements[1]*=Y,g9.elements[2]*=Y,g9.elements[4]*=X,g9.elements[5]*=X,g9.elements[6]*=X,g9.elements[8]*=G,g9.elements[9]*=G,g9.elements[10]*=G,Q.setFromRotationMatrix(g9),$.x=W,$.y=H,$.z=U,this}makePerspective(J,Q,$,Z,K,W,H=2000,U=!1){let Y=this.elements,X=2*K/(Q-J),G=2*K/($-Z),E=(Q+J)/(Q-J),N=($+Z)/($-Z),q,F;if(U)q=K/(W-K),F=W*K/(W-K);else if(H===2000)q=-(W+K)/(W-K),F=-2*W*K/(W-K);else if(H===2001)q=-W/(W-K),F=-W*K/(W-K);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return Y[0]=X,Y[4]=0,Y[8]=E,Y[12]=0,Y[1]=0,Y[5]=G,Y[9]=N,Y[13]=0,Y[2]=0,Y[6]=0,Y[10]=q,Y[14]=F,Y[3]=0,Y[7]=0,Y[11]=-1,Y[15]=0,this}makeOrthographic(J,Q,$,Z,K,W,H=2000,U=!1){let Y=this.elements,X=2/(Q-J),G=2/($-Z),E=-(Q+J)/(Q-J),N=-($+Z)/($-Z),q,F;if(U)q=1/(W-K),F=W/(W-K);else if(H===2000)q=-2/(W-K),F=-(W+K)/(W-K);else if(H===2001)q=-1/(W-K),F=-K/(W-K);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return Y[0]=X,Y[4]=0,Y[8]=0,Y[12]=E,Y[1]=0,Y[5]=G,Y[9]=0,Y[13]=N,Y[2]=0,Y[6]=0,Y[10]=q,Y[14]=F,Y[3]=0,Y[7]=0,Y[11]=0,Y[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let Z=0;Z<16;Z++)if(Q[Z]!==$[Z])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var m7=new j,g9=new OJ,fG=new j(0,0,0),bG=new j(1,1,1),T8=new j,TQ=new j,O9=new j,CH=new OJ,_H=new V9;class M9{constructor(J=0,Q=0,$=0,Z=M9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=Z}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,Z=this._order){return this._x=J,this._y=Q,this._z=$,this._order=Z,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let Z=J.elements,K=Z[0],W=Z[4],H=Z[8],U=Z[1],Y=Z[5],X=Z[9],G=Z[2],E=Z[6],N=Z[10];switch(Q){case"XYZ":if(this._y=Math.asin(t0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-X,N),this._z=Math.atan2(-W,K);else this._x=Math.atan2(E,Y),this._z=0;break;case"YXZ":if(this._x=Math.asin(-t0(X,-1,1)),Math.abs(X)<0.9999999)this._y=Math.atan2(H,N),this._z=Math.atan2(U,Y);else this._y=Math.atan2(-G,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(t0(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-G,N),this._z=Math.atan2(-W,Y);else this._y=0,this._z=Math.atan2(U,K);break;case"ZYX":if(this._y=Math.asin(-t0(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(E,N),this._z=Math.atan2(U,K);else this._x=0,this._z=Math.atan2(-W,Y);break;case"YZX":if(this._z=Math.asin(t0(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-X,Y),this._y=Math.atan2(-G,K);else this._x=0,this._y=Math.atan2(H,N);break;case"XZY":if(this._z=Math.asin(-t0(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(E,Y),this._y=Math.atan2(H,K);else this._x=Math.atan2(-X,N),this._y=0;break;default:d0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return CH.makeRotationFromQuaternion(J),this.setFromRotationMatrix(CH,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return _H.setFromEuler(this),this.setFromQuaternion(_H,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}M9.DEFAULT_ORDER="XYZ";class q${constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var xG=0,AH=new j,d7=new V9,X8=new OJ,SQ=new j,_6=new j,hG=new j,gG=new V9,kH=new j(1,0,0),TH=new j(0,1,0),SH=new j(0,0,1),wH={type:"added"},pG={type:"removed"},u7={type:"childadded",child:null},HZ={type:"childremoved",child:null},UZ=!0,YZ=!0;class iJ extends L8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:xG++}),this.uuid=O7(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=iJ.DEFAULT_UP.clone();let J=new j,Q=new M9,$=new V9,Z=new j(1,1,1);function K(){$.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(K),$._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:Z},modelViewMatrix:{value:new OJ},normalMatrix:{value:new o0}}),this.matrix=new OJ,this.matrixWorld=new OJ,this.matrixAutoUpdate=UZ,this.matrixWorldAutoUpdate=YZ,this.matrixWorldNeedsUpdate=!1,this.layers=new q$,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return d7.setFromAxisAngle(J,Q),this.quaternion.multiply(d7),this}rotateOnWorldAxis(J,Q){return d7.setFromAxisAngle(J,Q),this.quaternion.premultiply(d7),this}rotateX(J){return this.rotateOnAxis(kH,J)}rotateY(J){return this.rotateOnAxis(TH,J)}rotateZ(J){return this.rotateOnAxis(SH,J)}translateOnAxis(J,Q){return AH.copy(J).applyQuaternion(this.quaternion),this.position.add(AH.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(kH,J)}translateY(J){return this.translateOnAxis(TH,J)}translateZ(J){return this.translateOnAxis(SH,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(X8.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)SQ.copy(J);else SQ.set(J,Q,$);let Z=this.parent;if(this.updateWorldMatrix(!0,!1),_6.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)X8.lookAt(_6,SQ,this.up);else X8.lookAt(SQ,_6,this.up);if(this.quaternion.setFromRotationMatrix(X8),Z)X8.extractRotation(Z.matrixWorld),d7.setFromRotationMatrix(X8),this.quaternion.premultiply(d7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return m0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(wH),u7.child=J,this.dispatchEvent(u7),u7.child=null;else m0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(pG),HZ.child=J,this.dispatchEvent(HZ),HZ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),X8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),X8.multiply(J.parent.matrixWorld);return J.applyMatrix4(X8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(wH),u7.child=J,this.dispatchEvent(u7),u7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,Z=this.children.length;$<Z;$++){let W=this.children[$].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let Z=this.children;for(let K=0,W=Z.length;K<W;K++)Z[K].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_6,J,hG),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_6,gG,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:Z}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*$-K[8]*Z,K[13]+=$-K[1]*Q-K[5]*$-K[9]*Z,K[14]+=Z-K[2]*Q-K[6]*$-K[10]*Z}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,Z=Q.length;$<Z;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let Z=this.parent;if(J===!0&&Z!==null){if(Z.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let K=this.children;for(let W=0,H=K.length;W<H;W++)K[W].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Z={};if(Z.uuid=this.uuid,Z.type=this.type,Z.name=this.name,Z.castShadow=this.castShadow,Z.receiveShadow=this.receiveShadow,Z.visible=this.visible,Z.frustumCulled=this.frustumCulled,Z.renderOrder=this.renderOrder,Z.static=this.static,Z.matrixAutoUpdate=this.matrixAutoUpdate,Z.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)Z.userData=this.userData;if(Z.layers=this.layers.mask,Z.matrix=this.matrix.toArray(),Z.up=this.up.toArray(),this.pivot!==null)Z.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)Z.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)Z.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)Z.count=this.count;if(this.isInstancedMesh){if(Z.type="InstancedMesh",Z.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Z.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)Z.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(Z.type="BatchedMesh",Z.perObjectFrustumCulled=this.perObjectFrustumCulled,Z.sortObjects=this.sortObjects,Z.drawRanges=this._drawRanges,Z.reservedRanges=this._reservedRanges,Z.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),Z.instanceInfo=this._instanceInfo.map((H)=>({...H})),Z.availableInstanceIds=this._availableInstanceIds.slice(),Z.availableGeometryIds=this._availableGeometryIds.slice(),Z.nextIndexStart=this._nextIndexStart,Z.nextVertexStart=this._nextVertexStart,Z.geometryCount=this._geometryCount,Z.maxInstanceCount=this._maxInstanceCount,Z.maxVertexCount=this._maxVertexCount,Z.maxIndexCount=this._maxIndexCount,Z.geometryInitialized=this._geometryInitialized,Z.matricesTexture=this._matricesTexture.toJSON(J),Z.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)Z.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)Z.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Z.boundingBox=this.boundingBox.toJSON()}function K(H,U){if(H[U.uuid]===void 0)H[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Z.background=this.background.toJSON();else if(this.background.isTexture)Z.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Z.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Z.geometry=K(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let U=H.shapes;if(Array.isArray(U))for(let Y=0,X=U.length;Y<X;Y++){let G=U[Y];K(J.shapes,G)}else K(J.shapes,U)}}if(this.isSkinnedMesh){if(Z.bindMode=this.bindMode,Z.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),Z.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let U=0,Y=this.material.length;U<Y;U++)H.push(K(J.materials,this.material[U]));Z.material=H}else Z.material=K(J.materials,this.material);if(this.children.length>0){Z.children=[];for(let H=0;H<this.children.length;H++)Z.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){Z.animations=[];for(let H=0;H<this.animations.length;H++){let U=this.animations[H];Z.animations.push(K(J.animations,U))}}if(Q){let H=W(J.geometries),U=W(J.materials),Y=W(J.textures),X=W(J.images),G=W(J.shapes),E=W(J.skeletons),N=W(J.animations),q=W(J.nodes);if(H.length>0)$.geometries=H;if(U.length>0)$.materials=U;if(Y.length>0)$.textures=Y;if(X.length>0)$.images=X;if(G.length>0)$.shapes=G;if(E.length>0)$.skeletons=E;if(N.length>0)$.animations=N;if(q.length>0)$.nodes=q}return $.object=Z,$;function W(H){let U=[];for(let Y in H){let X=H[Y];delete X.metadata,U.push(X)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let Z=J.children[$];this.add(Z.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return A9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),UZ}static set DEFAULT_MATRIX_AUTO_UPDATE(J){A9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),UZ=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return A9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),YZ}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){A9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),YZ=J}}iJ.DEFAULT_UP=new j(0,1,0);class kJ extends iJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var mG={type:"move"};class i6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new kJ,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new kJ,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new kJ,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let Z=null,K=null,W=null,H=this._targetRay,U=this._grip,Y=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(Y&&J.hand){W=!0;for(let F of J.hand.values()){let M=Q.getJointPose(F,$),D=this._getHandJoint(Y,F);if(M!==null)D.matrix.fromArray(M.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=M.radius;D.visible=M!==null}let X=Y.joints["index-finger-tip"],G=Y.joints["thumb-tip"],E=X.position.distanceTo(G.position),N=0.02,q=0.005;if(Y.inputState.pinching&&E>N+q)Y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!Y.inputState.pinching&&E<=N-q)Y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,$),K!==null){if(U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,K.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(K.linearVelocity);else U.hasLinearVelocity=!1;if(K.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(K.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(Z=Q.getPose(J.targetRaySpace,$),Z===null&&K!==null)Z=K;if(Z!==null){if(H.matrix.fromArray(Z.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,Z.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(Z.linearVelocity);else H.hasLinearVelocity=!1;if(Z.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(Z.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(mG)}}}if(H!==null)H.visible=Z!==null;if(U!==null)U.visible=K!==null;if(Y!==null)Y.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new kJ;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var QY={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},p9={h:0,s:0,l:0},Z7={h:0,s:0,l:0};function XZ(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class n0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let Z=J;if(Z&&Z.isColor)this.copy(Z);else if(typeof Z==="number")this.setHex(Z);else if(typeof Z==="string")this.setStyle(Z)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,HJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,Z=HJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,HJ.colorSpaceToWorking(this,Z),this}setHSL(J,Q,$,Z=HJ.workingColorSpace){if(J=wK(J,1),Q=t0(Q,0,1),$=t0($,0,1),Q===0)this.r=this.g=this.b=$;else{let K=$<=0.5?$*(1+Q):$+Q-$*Q,W=2*$-K;this.r=XZ(W,K,J+0.3333333333333333),this.g=XZ(W,K,J),this.b=XZ(W,K,J-0.3333333333333333)}return HJ.colorSpaceToWorking(this,Z),this}setStyle(J,Q="srgb"){function $(K){if(K===void 0)return;if(parseFloat(K)<1)d0("Color: Alpha component of "+J+" will be ignored.")}let Z;if(Z=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=Z[1],H=Z[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:d0("Color: Unknown color model "+J)}}else if(Z=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=Z[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else d0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=QY[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else d0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=D8(J.r),this.g=D8(J.g),this.b=D8(J.b),this}copyLinearToSRGB(J){return this.r=J6(J.r),this.g=J6(J.g),this.b=J6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return HJ.workingToColorSpace(J9.copy(this),J),Math.round(t0(J9.r*255,0,255))*65536+Math.round(t0(J9.g*255,0,255))*256+Math.round(t0(J9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=HJ.workingColorSpace){HJ.workingToColorSpace(J9.copy(this),Q);let{r:$,g:Z,b:K}=J9,W=Math.max($,Z,K),H=Math.min($,Z,K),U,Y,X=(H+W)/2;if(H===W)U=0,Y=0;else{let G=W-H;switch(Y=X<=0.5?G/(W+H):G/(2-W-H),W){case $:U=(Z-K)/G+(Z<K?6:0);break;case Z:U=(K-$)/G+2;break;case K:U=($-Z)/G+4;break}U/=6}return J.h=U,J.s=Y,J.l=X,J}getRGB(J,Q=HJ.workingColorSpace){return HJ.workingToColorSpace(J9.copy(this),Q),J.r=J9.r,J.g=J9.g,J.b=J9.b,J}getStyle(J="srgb"){HJ.workingToColorSpace(J9.copy(this),J);let{r:Q,g:$,b:Z}=J9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${Z.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(Z*255)})`}offsetHSL(J,Q,$){return this.getHSL(p9),this.setHSL(p9.h+J,p9.s+Q,p9.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(p9),J.getHSL(Z7),p9.s===0)p9.h=Z7.h;if(Z7.s===0)Z7.h=p9.h;let $=j6(p9.h,Z7.h,Q),Z=j6(p9.s,Z7.s,Q),K=j6(p9.l,Z7.l,Q);return this.setHSL($,Z,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,Z=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*$+K[6]*Z,this.g=K[1]*Q+K[4]*$+K[7]*Z,this.b=K[2]*Q+K[5]*$+K[8]*Z,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var J9=new n0;n0.NAMES=QY;class h8 extends iJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new M9,this.environmentIntensity=1,this.environmentRotation=new M9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var m9=new j,G8=new j,GZ=new j,N8=new j,l7=new j,c7=new j,jH=new j,NZ=new j,EZ=new j,qZ=new j,FZ=new LJ,DZ=new LJ,OZ=new LJ;class F8{constructor(J=new j,Q=new j,$=new j){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,Z){Z.subVectors($,Q),m9.subVectors(J,Q),Z.cross(m9);let K=Z.lengthSq();if(K>0)return Z.multiplyScalar(1/Math.sqrt(K));return Z.set(0,0,0)}static getBarycoord(J,Q,$,Z,K){m9.subVectors(Z,Q),G8.subVectors($,Q),GZ.subVectors(J,Q);let W=m9.dot(m9),H=m9.dot(G8),U=m9.dot(GZ),Y=G8.dot(G8),X=G8.dot(GZ),G=W*Y-H*H;if(G===0)return K.set(0,0,0),null;let E=1/G,N=(Y*U-H*X)*E,q=(W*X-H*U)*E;return K.set(1-N-q,q,N)}static containsPoint(J,Q,$,Z){if(this.getBarycoord(J,Q,$,Z,N8)===null)return!1;return N8.x>=0&&N8.y>=0&&N8.x+N8.y<=1}static getInterpolation(J,Q,$,Z,K,W,H,U){if(this.getBarycoord(J,Q,$,Z,N8)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(K,N8.x),U.addScaledVector(W,N8.y),U.addScaledVector(H,N8.z),U}static getInterpolatedAttribute(J,Q,$,Z,K,W){return FZ.setScalar(0),DZ.setScalar(0),OZ.setScalar(0),FZ.fromBufferAttribute(J,Q),DZ.fromBufferAttribute(J,$),OZ.fromBufferAttribute(J,Z),W.setScalar(0),W.addScaledVector(FZ,K.x),W.addScaledVector(DZ,K.y),W.addScaledVector(OZ,K.z),W}static isFrontFacing(J,Q,$,Z){return m9.subVectors($,Q),G8.subVectors(J,Q),m9.cross(G8).dot(Z)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,Z){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[Z]),this}setFromAttributeAndIndices(J,Q,$,Z){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return m9.subVectors(this.c,this.b),G8.subVectors(this.a,this.b),m9.cross(G8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return F8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return F8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,Z,K){return F8.getInterpolation(J,this.a,this.b,this.c,Q,$,Z,K)}containsPoint(J){return F8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return F8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,Z=this.b,K=this.c,W,H;l7.subVectors(Z,$),c7.subVectors(K,$),NZ.subVectors(J,$);let U=l7.dot(NZ),Y=c7.dot(NZ);if(U<=0&&Y<=0)return Q.copy($);EZ.subVectors(J,Z);let X=l7.dot(EZ),G=c7.dot(EZ);if(X>=0&&G<=X)return Q.copy(Z);let E=U*G-X*Y;if(E<=0&&U>=0&&X<=0&&U-X>0)return W=U/(U-X),Q.copy($).addScaledVector(l7,W);qZ.subVectors(J,K);let N=l7.dot(qZ),q=c7.dot(qZ);if(q>=0&&N<=q)return Q.copy(K);let F=N*Y-U*q;if(F<=0&&Y>=0&&q<=0)return H=Y/(Y-q),Q.copy($).addScaledVector(c7,H);let M=X*q-N*G;if(M<=0&&G-X>=0&&N-q>=0)return jH.subVectors(K,Z),H=(G-X)/(G-X+(N-q)),Q.copy(Z).addScaledVector(jH,H);let D=1/(M+F+E);return W=F*D,H=E*D,Q.copy($).addScaledVector(l7,W).addScaledVector(c7,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class R7{constructor(J=new j(1/0,1/0,1/0),Q=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(d9.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(d9.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=d9.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let K=$.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,H=K.count;W<H;W++){if(J.isMesh===!0)J.getVertexPosition(W,d9);else d9.fromBufferAttribute(K,W);d9.applyMatrix4(J.matrixWorld),this.expandByPoint(d9)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();wQ.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();wQ.copy($.boundingBox)}wQ.applyMatrix4(J.matrixWorld),this.union(wQ)}}let Z=J.children;for(let K=0,W=Z.length;K<W;K++)this.expandByObject(Z[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,d9),d9.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(A6),jQ.subVectors(this.max,A6),n7.subVectors(J.a,A6),s7.subVectors(J.b,A6),i7.subVectors(J.c,A6),!RZ(dG,n7,s7,i7,jQ))return!1;S8.subVectors(s7,n7),w8.subVectors(i7,s7),K7.subVectors(n7,i7);let Q=[0,-S8.z,S8.y,0,-w8.z,w8.y,0,-K7.z,K7.y,S8.z,0,-S8.x,w8.z,0,-w8.x,K7.z,0,-K7.x,-S8.y,S8.x,0,-w8.y,w8.x,0,-K7.y,K7.x,0];if(!RZ(Q,n7,s7,i7,jQ))return!1;return vQ.crossVectors(S8,w8),Q=[vQ.x,vQ.y,vQ.z],RZ(Q,n7,s7,i7,jQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,d9).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(d9).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return E8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),E8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),E8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),E8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),E8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),E8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),E8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),E8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(E8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var E8=[new j,new j,new j,new j,new j,new j,new j,new j],d9=new j,wQ=new R7,n7=new j,s7=new j,i7=new j,S8=new j,w8=new j,K7=new j,A6=new j,jQ=new j,vQ=new j,W7=new j,dG=[1,0,0,0,1,0,0,0,1];function RZ(J,Q,$,Z,K){for(let W=0,H=J.length-3;W<=H;W+=3){W7.fromArray(J,W);let U=K.x*Math.abs(W7.x)+K.y*Math.abs(W7.y)+K.z*Math.abs(W7.z),Y=Q.dot(W7),X=$.dot(W7),G=Z.dot(W7);if(Math.max(-Math.max(Y,X,G),Math.min(Y,X,G))>U)return!1}return!0}var xJ=new j,yQ=new Z0,uG=0;class u9 extends L8{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uG++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?jK(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let Z=0,K=this.itemSize;Z<K;Z++)this.array[J+Z]=Q.array[$+Z];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)yQ.fromBufferAttribute(this,Q),yQ.applyMatrix3(J),this.setXY(Q,yQ.x,yQ.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)xJ.fromBufferAttribute(this,Q),xJ.applyMatrix3(J),this.setXYZ(Q,xJ.x,xJ.y,xJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)xJ.fromBufferAttribute(this,Q),xJ.applyMatrix4(J),this.setXYZ(Q,xJ.x,xJ.y,xJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)xJ.fromBufferAttribute(this,Q),xJ.applyNormalMatrix(J),this.setXYZ(Q,xJ.x,xJ.y,xJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)xJ.fromBufferAttribute(this,Q),xJ.transformDirection(J),this.setXYZ(Q,xJ.x,xJ.y,xJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this}setXYZW(J,Q,$,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=Z,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):eU(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):JY(J,this.array)}}class o6 extends u9{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class a6 extends u9{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class u0 extends u9{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var lG=new R7,k6=new j,MZ=new j;class r6{constructor(J=new j,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else lG.setFromPoints(J).getCenter($);let Z=0;for(let K=0,W=J.length;K<W;K++)Z=Math.max(Z,$.distanceToSquared(J[K]));return this.radius=Math.sqrt(Z),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;k6.subVectors(J,this.center);let Q=k6.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),Z=($-this.radius)*0.5;this.center.addScaledVector(k6,Z/$),this.radius+=Z}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else MZ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(k6.copy(J.center).add(MZ)),this.expandByPoint(k6.copy(J.center).sub(MZ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var cG=0,_9=new OJ,LZ=new iJ,o7=new j,R9=new R7,T6=new R7,a9=new j,fQ=new j,bQ=new j;class PJ extends L8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cG++}),this.uuid=O7(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((FG(J))?a6:o6)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let K=new o0().getNormalMatrix(J);$.applyNormalMatrix(K),$.needsUpdate=!0}let Z=this.attributes.tangent;if(Z!==void 0)Z.transformDirection(J),Z.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return _9.makeRotationFromQuaternion(J),this.applyMatrix4(_9),this}rotateX(J){return _9.makeRotationX(J),this.applyMatrix4(_9),this}rotateY(J){return _9.makeRotationY(J),this.applyMatrix4(_9),this}rotateZ(J){return _9.makeRotationZ(J),this.applyMatrix4(_9),this}translate(J,Q,$){return _9.makeTranslation(J,Q,$),this.applyMatrix4(_9),this}scale(J,Q,$){return _9.makeScale(J,Q,$),this.applyMatrix4(_9),this}lookAt(J){return LZ.lookAt(J),LZ.updateMatrix(),this.applyMatrix4(LZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(o7).negate(),this.translate(o7.x,o7.y,o7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}this.setAttribute("position",new u0($,3))}else{let $=Math.min(J.length,Q.count);for(let Z=0;Z<$;Z++){let K=J[Z];Q.setXYZ(Z,K.x,K.y,K.z||0)}if(J.length>Q.count)d0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new R7;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){m0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,Z=Q.length;$<Z;$++){let K=Q[$];if(R9.setFromBufferAttribute(K),this.morphTargetsRelative)fQ.addVectors(this.boundingBox.min,R9.min),bQ.addVectors(this.boundingBox.max,R9.max),this.boundingBox.expandByPoint(fQ),this.boundingBox.expandByPoint(bQ);else this.boundingBox.expandByPoint(R9.min),this.boundingBox.expandByPoint(R9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))m0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new r6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){m0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(J){let $=this.boundingSphere.center;if(R9.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let H=Q[K];if(T6.setFromBufferAttribute(H),this.morphTargetsRelative)fQ.addVectors(R9.min,T6.min),bQ.addVectors(R9.max,T6.max),R9.expandByPoint(fQ),R9.expandByPoint(bQ);else R9.expandByPoint(T6.min),R9.expandByPoint(T6.max)}R9.getCenter($);let Z=0;for(let K=0,W=J.count;K<W;K++)a9.fromBufferAttribute(J,K),Z=Math.max(Z,$.distanceToSquared(a9));if(Q)for(let K=0,W=Q.length;K<W;K++){let H=Q[K],U=this.morphTargetsRelative;for(let Y=0,X=H.count;Y<X;Y++){if(a9.fromBufferAttribute(H,Y),U)o7.fromBufferAttribute(J,Y),a9.add(o7);Z=Math.max(Z,$.distanceToSquared(a9))}}if(this.boundingSphere.radius=Math.sqrt(Z),isNaN(this.boundingSphere.radius))m0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){m0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:Z,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==$.count)W=new u9(new Float32Array(4*$.count),4),this.setAttribute("tangent",W);let H=[],U=[],Y=new Uint8Array($.count);for(let I=0;I<$.count;I++)H[I]=new j,U[I]=new j;let X=new j,G=new j,E=new j,N=new Z0,q=new Z0,F=new Z0,M=new j,D=new j;function O(I,k,v){Y[I]=Y[k]=Y[v]=1,X.fromBufferAttribute($,I),G.fromBufferAttribute($,k),E.fromBufferAttribute($,v),N.fromBufferAttribute(K,I),q.fromBufferAttribute(K,k),F.fromBufferAttribute(K,v),G.sub(X),E.sub(X),q.sub(N),F.sub(N);let w=1/(q.x*F.y-F.x*q.y);if(!isFinite(w))return;M.copy(G).multiplyScalar(F.y).addScaledVector(E,-q.y).multiplyScalar(w),D.copy(E).multiplyScalar(q.x).addScaledVector(G,-F.x).multiplyScalar(w),H[I].add(M),H[k].add(M),H[v].add(M),U[I].add(D),U[k].add(D),U[v].add(D)}let B=this.groups;if(B.length===0)B=[{start:0,count:J.count}];for(let I=0,k=B.length;I<k;++I){let v=B[I],w=v.start,h=v.count;for(let y=w,x=Math.min(J.count,w+h);y<x;y+=3)O(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let L=new j,V=new j,z=new j,C=new j;function R(I){z.fromBufferAttribute(Z,I),C.copy(z);let k=H[I];if(L.copy(k),L.sub(z.multiplyScalar(z.dot(k))).normalize(),L.lengthSq()===0){if(Math.abs(C.x)<0.9)L.set(1,0,0);else L.set(0,1,0);L.crossVectors(C,L).normalize()}V.crossVectors(C,k);let w=V.dot(U[I])<0?-1:1;W.setXYZW(I,L.x,L.y,L.z,w)}for(let I=0,k=$.count;I<k;++I)if(Y[I])R(I);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new u9(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let E=0,N=$.count;E<N;E++)$.setXYZ(E,0,0,0);let Z=new j,K=new j,W=new j,H=new j,U=new j,Y=new j,X=new j,G=new j;if(J)for(let E=0,N=J.count;E<N;E+=3){let q=J.getX(E+0),F=J.getX(E+1),M=J.getX(E+2);Z.fromBufferAttribute(Q,q),K.fromBufferAttribute(Q,F),W.fromBufferAttribute(Q,M),X.subVectors(W,K),G.subVectors(Z,K),X.cross(G),H.fromBufferAttribute($,q),U.fromBufferAttribute($,F),Y.fromBufferAttribute($,M),H.add(X),U.add(X),Y.add(X),$.setXYZ(q,H.x,H.y,H.z),$.setXYZ(F,U.x,U.y,U.z),$.setXYZ(M,Y.x,Y.y,Y.z)}else for(let E=0,N=Q.count;E<N;E+=3)Z.fromBufferAttribute(Q,E+0),K.fromBufferAttribute(Q,E+1),W.fromBufferAttribute(Q,E+2),X.subVectors(W,K),G.subVectors(Z,K),X.cross(G),$.setXYZ(E+0,X.x,X.y,X.z),$.setXYZ(E+1,X.x,X.y,X.z),$.setXYZ(E+2,X.x,X.y,X.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)a9.fromBufferAttribute(J,Q),a9.normalize(),J.setXYZ(Q,a9.x,a9.y,a9.z)}toNonIndexed(){function J(H,U){let{array:Y,itemSize:X,normalized:G}=H,E=new Y.constructor(U.length*X),N=0,q=0;for(let F=0,M=U.length;F<M;F++){if(H.isInterleavedBufferAttribute)N=U[F]*H.data.stride+H.offset;else N=U[F]*X;for(let D=0;D<X;D++)E[q++]=Y[N++]}return new u9(E,X,G)}if(this.index===null)return d0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new PJ,$=this.index.array,Z=this.attributes;for(let H in Z){let U=Z[H],Y=J(U,$);Q.setAttribute(H,Y)}let K=this.morphAttributes;for(let H in K){let U=[],Y=K[H];for(let X=0,G=Y.length;X<G;X++){let E=Y[X],N=J(E,$);U.push(N)}Q.morphAttributes[H]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let H=0,U=W.length;H<U;H++){let Y=W[H];Q.addGroup(Y.start,Y.count,Y.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let Y in U)if(U[Y]!==void 0)J[Y]=U[Y];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let U in $){let Y=$[U];J.data.attributes[U]=Y.toJSON(J.data)}let Z={},K=!1;for(let U in this.morphAttributes){let Y=this.morphAttributes[U],X=[];for(let G=0,E=Y.length;G<E;G++){let N=Y[G];X.push(N.toJSON(J.data))}if(X.length>0)Z[U]=X,K=!0}if(K)J.data.morphAttributes=Z,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let Z=J.attributes;for(let Y in Z){let X=Z[Y];this.setAttribute(Y,X.clone(Q))}let K=J.morphAttributes;for(let Y in K){let X=[],G=K[Y];for(let E=0,N=G.length;E<N;E++)X.push(G[E].clone(Q));this.morphAttributes[Y]=X}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let Y=0,X=W.length;Y<X;Y++){let G=W[Y];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var VZ=new j,nG=new j,sG=new o0;class t9{constructor(J=new j(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,Z){return this.normal.set(J,Q,$),this.constant=Z,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let Z=VZ.subVectors($,Q).cross(nG.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(Z,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let Z=J.delta(VZ),K=this.normal.dot(Z);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if($===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||sG.getNormalMatrix(J),Z=this.coplanarPoint(VZ).applyMatrix4(J),K=this.normal.applyMatrix3($).normalize();return this.constant=-Z.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var iG=0;class M7 extends L8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:iG++}),this.uuid=O7(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new n0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){d0(`Material: parameter '${Q}' has value of undefined.`);continue}let Z=this[Q];if(Z===void 0){d0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(Z&&Z.isColor)Z.set($);else if(Z&&Z.isVector2&&($&&$.isVector2)||Z&&Z.isEuler&&($&&$.isEuler)||Z&&Z.isVector3&&($&&$.isVector3))Z.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function Z(K){let W=[];for(let H in K){let U=K[H];delete U.metadata,W.push(U)}return W}if(Q){let K=Z(J.textures),W=Z(J.images);if(K.length>0)$.textures=K;if(W.length>0)$.images=W}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new n0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new t9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new Z0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Z0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let Z=Q.length;$=Array(Z);for(let K=0;K!==Z;++K)$[K]=Q[K].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var q8=new j,BZ=new j,xQ=new j,hQ=new j;class bK{constructor(J=new j,Q=new j(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,q8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=q8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return q8.copy(this.origin).addScaledVector(this.direction,Q),q8.distanceToSquared(J)}distanceSqToSegment(J,Q,$,Z){BZ.copy(J).add(Q).multiplyScalar(0.5),xQ.copy(Q).sub(J).normalize(),hQ.copy(this.origin).sub(BZ);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(xQ),H=hQ.dot(this.direction),U=-hQ.dot(xQ),Y=hQ.lengthSq(),X=Math.abs(1-W*W),G,E,N,q;if(X>0)if(G=W*U-H,E=W*H-U,q=K*X,G>=0)if(E>=-q)if(E<=q){let F=1/X;G*=F,E*=F,N=G*(G+W*E+2*H)+E*(W*G+E+2*U)+Y}else E=K,G=Math.max(0,-(W*E+H)),N=-G*G+E*(E+2*U)+Y;else E=-K,G=Math.max(0,-(W*E+H)),N=-G*G+E*(E+2*U)+Y;else if(E<=-q)G=Math.max(0,-(-W*K+H)),E=G>0?-K:Math.min(Math.max(-K,-U),K),N=-G*G+E*(E+2*U)+Y;else if(E<=q)G=0,E=Math.min(Math.max(-K,-U),K),N=E*(E+2*U)+Y;else G=Math.max(0,-(W*K+H)),E=G>0?K:Math.min(Math.max(-K,-U),K),N=-G*G+E*(E+2*U)+Y;else E=W>0?-K:K,G=Math.max(0,-(W*E+H)),N=-G*G+E*(E+2*U)+Y;if($)$.copy(this.origin).addScaledVector(this.direction,G);if(Z)Z.copy(BZ).addScaledVector(xQ,E);return N}intersectSphere(J,Q){if(J.radius<0)return null;q8.subVectors(J.center,this.origin);let $=q8.dot(this.direction),Z=q8.dot(q8)-$*$,K=J.radius*J.radius;if(Z>K)return null;let W=Math.sqrt(K-Z),H=$-W,U=$+W;if(U<0)return null;if(H<0)return this.at(U,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,Z,K,W,H,U,Y=1/this.direction.x,X=1/this.direction.y,G=1/this.direction.z,E=this.origin;if(Y>=0)$=(J.min.x-E.x)*Y,Z=(J.max.x-E.x)*Y;else $=(J.max.x-E.x)*Y,Z=(J.min.x-E.x)*Y;if(X>=0)K=(J.min.y-E.y)*X,W=(J.max.y-E.y)*X;else K=(J.max.y-E.y)*X,W=(J.min.y-E.y)*X;if($>W||K>Z)return null;if(K>$||isNaN($))$=K;if(W<Z||isNaN(Z))Z=W;if(G>=0)H=(J.min.z-E.z)*G,U=(J.max.z-E.z)*G;else H=(J.max.z-E.z)*G,U=(J.min.z-E.z)*G;if($>U||H>Z)return null;if(H>$||$!==$)$=H;if(U<Z||Z!==Z)Z=U;if(Z<0)return null;return this.at($>=0?$:Z,Q)}intersectsBox(J){return this.intersectBox(J,q8)!==null}intersectTriangle(J,Q,$,Z,K){let W=this.origin,H=this.direction,U=H.x,Y=H.y,X=H.z,G=J.x-W.x,E=J.y-W.y,N=J.z-W.z,q=Q.x-W.x,F=Q.y-W.y,M=Q.z-W.z,D=$.x-W.x,O=$.y-W.y,B=$.z-W.z,L=Math.abs(U),V=Math.abs(Y),z=Math.abs(X),C,R,I,k,v,w,h,y,x,u,i,g;if(L>=V&&L>=z)if(I=U,w=G,x=q,g=D,U>=0)C=Y,R=X,k=E,v=N,h=F,y=M,u=O,i=B;else C=X,R=Y,k=N,v=E,h=M,y=F,u=B,i=O;else if(V>=z)if(I=Y,w=E,x=F,g=O,Y>=0)C=X,R=U,k=N,v=G,h=M,y=q,u=B,i=D;else C=U,R=X,k=G,v=N,h=q,y=M,u=D,i=B;else if(I=X,w=N,x=M,g=B,X>=0)C=U,R=Y,k=G,v=E,h=q,y=F,u=D,i=O;else C=Y,R=U,k=E,v=G,h=F,y=q,u=O,i=D;if(I===0)return null;let t=C/I,c=R/I,o=1/I,I0=k-t*w,E0=v-c*w,r=h-t*x,K0=y-c*x,C0=u-t*g,v0=i-c*g,j0=C0*K0-v0*r,U0=I0*v0-E0*C0,c0=r*E0-K0*I0;if(Z){if(j0<0||U0<0||c0<0)return null}else if((j0<0||U0<0||c0<0)&&(j0>0||U0>0||c0>0))return null;let i0=j0+U0+c0;if(i0===0)return null;let g0=o*(j0*w+U0*x+c0*g);if(i0>0?g0<0:g0>0)return null;return this.at(g0/i0,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class w9 extends M7{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new n0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var vH=new OJ,H7=new bK,gQ=new r6,yH=new j,pQ=new j,mQ=new j,dQ=new j,fH=new j,bH=new j,xH=new j,uQ=new Z0,lQ=new Z0,cQ=new Z0,IZ=new LJ,nQ=new LJ,hH=new j,sQ=new j;class zJ extends iJ{constructor(J=new PJ,Q=new w9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let Z=Q[$[0]];if(Z!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=Z.length;K<W;K++){let H=Z[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let Z=this.geometry,K=Z.attributes[J],W=Z.morphAttributes[J],H=Z.morphTargetsRelative;$.fromBufferAttribute(K,Q);let U=this.morphTargetInfluences;if(W&&U){nQ.setScalar(0);for(let Y=0,X=W.length;Y<X;Y++){let G=U[Y];if(G===0)continue;if(IZ.fromBufferAttribute(W[Y],Q),H)nQ.addScaledVector(IZ,G);else nQ.addScaledVector(IZ.sub($),G)}$.add(nQ)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,Z=this.material,K=this.matrixWorld;if(Z===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(gQ.copy($.boundingSphere),gQ.applyMatrix4(K),H7.copy(J.ray).recast(J.near),gQ.containsPoint(H7.origin)===!1){if(H7.intersectSphere(gQ,yH)===null)return;if(H7.origin.distanceToSquared(yH)>(J.far-J.near)**2)return}if(vH.copy(K).invert(),H7.copy(J.ray).applyMatrix4(vH),$.boundingBox!==null){if(H7.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,H7)}_computeIntersections(J,Q,$){let Z,K=this.geometry,W=this.material,H=K.index,U=K.attributes.position,Y=K.attributes.uv,X=K.attributes.uv1,G=K.attributes.normal,E=K.groups,N=K.drawRange;if(H!==null)if(Array.isArray(W))for(let q=0,F=E.length;q<F;q++){let M=E[q],D=W[M.materialIndex],O=Math.max(M.start,N.start),B=Math.min(H.count,Math.min(M.start+M.count,N.start+N.count));for(let L=O,V=B;L<V;L+=3){let z=H.getX(L),C=H.getX(L+1),R=H.getX(L+2);if(Z=iQ(this,D,J,$,Y,X,G,z,C,R),Z)Z.faceIndex=Math.floor(L/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let q=Math.max(0,N.start),F=Math.min(H.count,N.start+N.count);for(let M=q,D=F;M<D;M+=3){let O=H.getX(M),B=H.getX(M+1),L=H.getX(M+2);if(Z=iQ(this,W,J,$,Y,X,G,O,B,L),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}else if(U!==void 0)if(Array.isArray(W))for(let q=0,F=E.length;q<F;q++){let M=E[q],D=W[M.materialIndex],O=Math.max(M.start,N.start),B=Math.min(U.count,Math.min(M.start+M.count,N.start+N.count));for(let L=O,V=B;L<V;L+=3){let z=L,C=L+1,R=L+2;if(Z=iQ(this,D,J,$,Y,X,G,z,C,R),Z)Z.faceIndex=Math.floor(L/3),Z.face.materialIndex=M.materialIndex,Q.push(Z)}}else{let q=Math.max(0,N.start),F=Math.min(U.count,N.start+N.count);for(let M=q,D=F;M<D;M+=3){let O=M,B=M+1,L=M+2;if(Z=iQ(this,W,J,$,Y,X,G,O,B,L),Z)Z.faceIndex=Math.floor(M/3),Q.push(Z)}}}}function oG(J,Q,$,Z,K,W,H,U){let Y;if(Q.side===1)Y=Z.intersectTriangle(H,W,K,!0,U);else Y=Z.intersectTriangle(K,W,H,Q.side===0,U);if(Y===null)return null;sQ.copy(U),sQ.applyMatrix4(J.matrixWorld);let X=$.ray.origin.distanceTo(sQ);if(X<$.near||X>$.far)return null;return{distance:X,point:sQ.clone(),object:J}}function iQ(J,Q,$,Z,K,W,H,U,Y,X){J.getVertexAttribute("position",U,pQ),J.getVertexAttribute("position",Y,mQ),J.getVertexAttribute("position",X,dQ);let G=oG(J,Q,$,Z,pQ,mQ,dQ,hH);if(G){let E=new j;if(F8.getBarycoord(hH,pQ,mQ,dQ,E),K)J.getVertexAttribute("uv",U,uQ),J.getVertexAttribute("uv",Y,lQ),J.getVertexAttribute("uv",X,cQ),G.uv=new Z0().addScaledVector(uQ,E.x).addScaledVector(lQ,E.y).addScaledVector(cQ,E.z);if(W)J.getVertexAttribute("uv1",U,uQ),J.getVertexAttribute("uv1",Y,lQ),J.getVertexAttribute("uv1",X,cQ),G.uv1=new Z0().addScaledVector(uQ,E.x).addScaledVector(lQ,E.y).addScaledVector(cQ,E.z);if(H){if(J.getVertexAttribute("normal",U,fH),J.getVertexAttribute("normal",Y,bH),J.getVertexAttribute("normal",X,xH),G.normal=new j().addScaledVector(fH,E.x).addScaledVector(bH,E.y).addScaledVector(xH,E.z),G.normal.dot(Z.direction)>0)G.normal.multiplyScalar(-1)}let N={a:U,b:Y,c:X,normal:new j,materialIndex:0};F8.getNormal(pQ,mQ,dQ,N.normal),G.face=N,G.barycoord=E}return G}class xK extends nJ{constructor(J=null,Q=1,$=1,Z,K,W,H,U,Y=1003,X=1003,G,E){super(null,W,H,U,Y,X,Z,K,G,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var U7=new r6,aG=new Z0(0.5,0.5),oQ=new j;class X7{constructor(J=new t9,Q=new t9,$=new t9,Z=new t9,K=new t9,W=new t9){this.planes=[J,Q,$,Z,K,W]}set(J,Q,$,Z,K,W){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(Z),H[4].copy(K),H[5].copy(W),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let Z=this.planes,K=J.elements,W=K[0],H=K[1],U=K[2],Y=K[3],X=K[4],G=K[5],E=K[6],N=K[7],q=K[8],F=K[9],M=K[10],D=K[11],O=K[12],B=K[13],L=K[14],V=K[15];if(Z[0].setComponents(Y-W,N-X,D-q,V-O).normalize(),Z[1].setComponents(Y+W,N+X,D+q,V+O).normalize(),Z[2].setComponents(Y+H,N+G,D+F,V+B).normalize(),Z[3].setComponents(Y-H,N-G,D-F,V-B).normalize(),$)Z[4].setComponents(U,E,M,L).normalize(),Z[5].setComponents(Y-U,N-E,D-M,V-L).normalize();else if(Z[4].setComponents(Y-U,N-E,D-M,V-L).normalize(),Q===2000)Z[5].setComponents(Y+U,N+E,D+M,V+L).normalize();else if(Q===2001)Z[5].setComponents(U,E,M,L).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();U7.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();U7.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(U7)}intersectsSprite(J){U7.center.set(0,0,0);let Q=aG.distanceTo(J.center);return U7.radius=0.7071067811865476+Q,U7.applyMatrix4(J.matrixWorld),this.intersectsSphere(U7)}intersectsSphere(J){let Q=this.planes,$=J.center,Z=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint($)<Z)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let Z=Q[$];if(oQ.x=Z.normal.x>0?J.max.x:J.min.x,oQ.y=Z.normal.y>0?J.max.y:J.min.y,oQ.z=Z.normal.z>0?J.max.z:J.min.z,Z.distanceToPoint(oQ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var gH=new OJ;class F${constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let Z=0;Z<Q.length;Z++){let K=Q[Z];if(gH.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$[Z]===void 0)$[Z]=new X7;$[Z].setFromProjectionMatrix(gH,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let Z=0;Z<J._count;Z++){if(Q[Z]===void 0)Q[Z]=new X7;Q[Z].copy($[Z])}return this._count=J._count,this}clone(){return new F$().copy(this)}}class D$ extends nJ{constructor(J=[],Q=301,$,Z,K,W,H,U,Y,X){super(J,Q,$,Z,K,W,H,U,Y,X);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class B9 extends nJ{constructor(J,Q,$,Z,K,W,H,U,Y){super(J,Q,$,Z,K,W,H,U,Y);this.isCanvasTexture=!0,this.needsUpdate=!0}}class g8 extends nJ{constructor(J,Q,$=1014,Z,K,W,H=1003,U=1003,Y,X=1026,G=1){if(X!==1026&&X!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:G};super(E,Z,K,W,H,U,X,$,Y);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new s6(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class O$ extends g8{constructor(J,Q=1014,$=301,Z,K,W=1003,H=1003,U,Y=1026){let X={width:J,height:J,depth:1},G=[X,X,X,X,X,X];super(J,J,Q,$,Z,K,W,H,U,Y);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class R$ extends nJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class c9 extends PJ{constructor(J=1,Q=1,$=1,Z=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:Z,heightSegments:K,depthSegments:W};let H=this;Z=Math.floor(Z),K=Math.floor(K),W=Math.floor(W);let U=[],Y=[],X=[],G=[],E=0,N=0;q("z","y","x",-1,-1,$,Q,J,W,K,0),q("z","y","x",1,-1,$,Q,-J,W,K,1),q("x","z","y",1,1,J,$,Q,Z,W,2),q("x","z","y",1,-1,J,$,-Q,Z,W,3),q("x","y","z",1,-1,J,Q,$,Z,K,4),q("x","y","z",-1,-1,J,Q,-$,Z,K,5),this.setIndex(U),this.setAttribute("position",new u0(Y,3)),this.setAttribute("normal",new u0(X,3)),this.setAttribute("uv",new u0(G,2));function q(F,M,D,O,B,L,V,z,C,R,I){let k=L/C,v=V/R,w=L/2,h=V/2,y=z/2,x=C+1,u=R+1,i=0,g=0,t=new j;for(let c=0;c<u;c++){let o=c*v-h;for(let I0=0;I0<x;I0++){let E0=I0*k-w;t[F]=E0*O,t[M]=o*B,t[D]=y,Y.push(t.x,t.y,t.z),t[F]=0,t[M]=0,t[D]=z>0?1:-1,X.push(t.x,t.y,t.z),G.push(I0/C),G.push(1-c/R),i+=1}}for(let c=0;c<R;c++)for(let o=0;o<C;o++){let I0=E+o+x*c,E0=E+o+x*(c+1),r=E+(o+1)+x*(c+1),K0=E+(o+1)+x*c;U.push(I0,E0,K0),U.push(E0,r,K0),g+=6}H.addGroup(N,g,I),N+=g,E+=i}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class t6 extends PJ{constructor(J=1,Q=1,$=4,Z=8,K=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:$,radialSegments:Z,heightSegments:K},Q=Math.max(0,Q),$=Math.max(1,Math.floor($)),Z=Math.max(3,Math.floor(Z)),K=Math.max(1,Math.floor(K));let W=[],H=[],U=[],Y=[],X=Q/2,G=Math.PI/2*J,E=Q,N=2*G+E,q=$*2+K,F=Z+1,M=new j,D=new j;for(let O=0;O<=q;O++){let B=0,L=0,V=0,z=0;if(O<=$){let I=O/$,k=I*Math.PI/2;L=-X-J*Math.cos(k),V=J*Math.sin(k),z=-J*Math.cos(k),B=I*G}else if(O<=$+K){let I=(O-$)/K;L=-X+I*Q,V=J,z=0,B=G+I*E}else{let I=(O-$-K)/$,k=I*Math.PI/2;L=X+J*Math.sin(k),V=J*Math.cos(k),z=J*Math.sin(k),B=G+E+I*G}let C=Math.max(0,Math.min(1,B/N)),R=0;if(O===0)R=-0.5/Z;else if(O===q)R=0.5/Z;for(let I=0;I<=Z;I++){let k=I/Z,v=k*Math.PI*2,w=Math.sin(v),h=Math.cos(v);D.x=-V*h,D.y=L,D.z=V*w,H.push(D.x,D.y,D.z),M.set(-V*h,z,V*w),M.normalize(),U.push(M.x,M.y,M.z),Y.push(k+R,C)}if(O>0){let I=(O-1)*F;for(let k=0;k<Z;k++){let v=I+k,w=I+k+1,h=O*F+k,y=O*F+k+1;W.push(v,w,h),W.push(w,y,h)}}}this.setIndex(W),this.setAttribute("position",new u0(H,3)),this.setAttribute("normal",new u0(U,3)),this.setAttribute("uv",new u0(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new t6(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class Q8 extends PJ{constructor(J=1,Q=32,$=0,Z=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:$,thetaLength:Z},Q=Math.max(3,Q);let K=[],W=[],H=[],U=[],Y=new j,X=new Z0;W.push(0,0,0),H.push(0,0,1),U.push(0.5,0.5);for(let G=0,E=3;G<=Q;G++,E+=3){let N=$+G/Q*Z;Y.x=J*Math.cos(N),Y.y=J*Math.sin(N),W.push(Y.x,Y.y,Y.z),H.push(0,0,1),X.x=(W[E]/J+1)/2,X.y=(W[E+1]/J+1)/2,U.push(X.x,X.y)}for(let G=1;G<=Q;G++)K.push(G,G+1,0);this.setIndex(K),this.setAttribute("position",new u0(W,3)),this.setAttribute("normal",new u0(H,3)),this.setAttribute("uv",new u0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new Q8(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class j9 extends PJ{constructor(J=1,Q=1,$=1,Z=32,K=1,W=!1,H=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:Z,heightSegments:K,openEnded:W,thetaStart:H,thetaLength:U};let Y=this;Z=Math.floor(Z),K=Math.floor(K);let X=[],G=[],E=[],N=[],q=0,F=[],M=$/2,D=0;if(O(),W===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(X),this.setAttribute("position",new u0(G,3)),this.setAttribute("normal",new u0(E,3)),this.setAttribute("uv",new u0(N,2));function O(){let L=new j,V=new j,z=0,C=(Q-J)/$;for(let R=0;R<=K;R++){let I=[],k=R/K,v=k*(Q-J)+J;for(let w=0;w<=Z;w++){let h=w/Z,y=h*U+H,x=Math.sin(y),u=Math.cos(y);V.x=v*x,V.y=-k*$+M,V.z=v*u,G.push(V.x,V.y,V.z),L.set(x,C,u).normalize(),E.push(L.x,L.y,L.z),N.push(h,1-k),I.push(q++)}F.push(I)}for(let R=0;R<Z;R++)for(let I=0;I<K;I++){let k=F[I][R],v=F[I+1][R],w=F[I+1][R+1],h=F[I][R+1];if(J>0||I!==0)X.push(k,v,h),z+=3;if(Q>0||I!==K-1)X.push(v,w,h),z+=3}Y.addGroup(D,z,0),D+=z}function B(L){let V=q,z=new Z0,C=new j,R=0,I=L===!0?J:Q,k=L===!0?1:-1;for(let w=1;w<=Z;w++)G.push(0,M*k,0),E.push(0,k,0),N.push(0.5,0.5),q++;let v=q;for(let w=0;w<=Z;w++){let y=w/Z*U+H,x=Math.cos(y),u=Math.sin(y);C.x=I*u,C.y=M*k,C.z=I*x,G.push(C.x,C.y,C.z),E.push(0,k,0),z.x=x*0.5+0.5,z.y=u*0.5*k+0.5,N.push(z.x,z.y),q++}for(let w=0;w<Z;w++){let h=V+w,y=v+w;if(L===!0)X.push(y,y+1,h);else X.push(y+1,y,h);R+=3}Y.addGroup(D,R,L===!0?1:2),D+=R}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new j9(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class M$ extends PJ{constructor(J=[],Q=[],$=1,Z=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:Z};let K=[],W=[];if(H(Z),Y($),X(),this.setAttribute("position",new u0(K,3)),this.setAttribute("normal",new u0(K.slice(),3)),this.setAttribute("uv",new u0(W,2)),Z===0)this.computeVertexNormals();else this.normalizeNormals();function H(O){let B=new j,L=new j,V=new j;for(let z=0;z<Q.length;z+=3)N(Q[z+0],B),N(Q[z+1],L),N(Q[z+2],V),U(B,L,V,O)}function U(O,B,L,V){let z=V+1,C=[];for(let R=0;R<=z;R++){C[R]=[];let I=O.clone().lerp(L,R/z),k=B.clone().lerp(L,R/z),v=z-R;for(let w=0;w<=v;w++)if(w===0&&R===z)C[R][w]=I;else C[R][w]=I.clone().lerp(k,w/v)}for(let R=0;R<z;R++)for(let I=0;I<2*(z-R)-1;I++){let k=Math.floor(I/2);if(I%2===0)E(C[R][k+1]),E(C[R+1][k]),E(C[R][k]);else E(C[R][k+1]),E(C[R+1][k+1]),E(C[R+1][k])}}function Y(O){let B=new j;for(let L=0;L<K.length;L+=3)B.x=K[L+0],B.y=K[L+1],B.z=K[L+2],B.normalize().multiplyScalar(O),K[L+0]=B.x,K[L+1]=B.y,K[L+2]=B.z}function X(){let O=new j;for(let B=0;B<K.length;B+=3){O.x=K[B+0],O.y=K[B+1],O.z=K[B+2];let L=M(O)/2/Math.PI+0.5,V=D(O)/Math.PI+0.5;W.push(L,1-V)}q(),G()}function G(){for(let O=0;O<W.length;O+=6){let B=W[O+0],L=W[O+2],V=W[O+4],z=Math.max(B,L,V),C=Math.min(B,L,V);if(z>0.9&&C<0.1){if(B<0.2)W[O+0]+=1;if(L<0.2)W[O+2]+=1;if(V<0.2)W[O+4]+=1}}}function E(O){K.push(O.x,O.y,O.z)}function N(O,B){let L=O*3;B.x=J[L+0],B.y=J[L+1],B.z=J[L+2]}function q(){let O=new j,B=new j,L=new j,V=new j,z=new Z0,C=new Z0,R=new Z0;for(let I=0,k=0;I<K.length;I+=9,k+=6){O.set(K[I+0],K[I+1],K[I+2]),B.set(K[I+3],K[I+4],K[I+5]),L.set(K[I+6],K[I+7],K[I+8]),z.set(W[k+0],W[k+1]),C.set(W[k+2],W[k+3]),R.set(W[k+4],W[k+5]),V.copy(O).add(B).add(L).divideScalar(3);let v=M(V);F(z,k+0,O,v),F(C,k+2,B,v),F(R,k+4,L,v)}}function F(O,B,L,V){if(V<0&&O.x===1)W[B]=O.x-1;if(L.x===0&&L.z===0)W[B]=V/2/Math.PI+0.5}function M(O){return Math.atan2(O.z,-O.x)}function D(O){return Math.atan2(-O.y,Math.sqrt(O.x*O.x+O.z*O.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M$(J.vertices,J.indices,J.radius,J.detail)}}class v9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){d0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,Z=this.getPoint(0),K=0;Q.push(0);for(let W=1;W<=J;W++)$=this.getPoint(W/J),K+=$.distanceTo(Z),Q.push(K),Z=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),Z=0,K=$.length,W;if(Q)W=Q;else W=J*$[K-1];let H=0,U=K-1,Y;while(H<=U)if(Z=Math.floor(H+(U-H)/2),Y=$[Z]-W,Y<0)H=Z+1;else if(Y>0)U=Z-1;else{U=Z;break}if(Z=U,$[Z]===W)return Z/(K-1);let X=$[Z],E=$[Z+1]-X,N=(W-X)/E;return(Z+N)/(K-1)}getTangent(J,Q){let Z=J-0.0001,K=J+0.0001;if(Z<0)Z=0;if(K>1)K=1;let W=this.getPoint(Z),H=this.getPoint(K),U=Q||(W.isVector2?new Z0:new j);return U.copy(H).sub(W).normalize(),U}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new j,Z=[],K=[],W=[],H=new j,U=new OJ;for(let N=0;N<=J;N++){let q=N/J;Z[N]=this.getTangentAt(q,new j)}K[0]=new j,W[0]=new j;let Y=Number.MAX_VALUE,X=Math.abs(Z[0].x),G=Math.abs(Z[0].y),E=Math.abs(Z[0].z);if(X<=Y)Y=X,$.set(1,0,0);if(G<=Y)Y=G,$.set(0,1,0);if(E<=Y)$.set(0,0,1);H.crossVectors(Z[0],$).normalize(),K[0].crossVectors(Z[0],H),W[0].crossVectors(Z[0],K[0]);for(let N=1;N<=J;N++){if(K[N]=K[N-1].clone(),W[N]=W[N-1].clone(),H.crossVectors(Z[N-1],Z[N]),H.length()>Number.EPSILON){H.normalize();let q=Math.acos(t0(Z[N-1].dot(Z[N]),-1,1));K[N].applyMatrix4(U.makeRotationAxis(H,q))}W[N].crossVectors(Z[N],K[N])}if(Q===!0){let N=Math.acos(t0(K[0].dot(K[J]),-1,1));if(N/=J,Z[0].dot(H.crossVectors(K[0],K[J]))>0)N=-N;for(let q=1;q<=J;q++)K[q].applyMatrix4(U.makeRotationAxis(Z[q],N*q)),W[q].crossVectors(Z[q],K[q])}return{tangents:Z,normals:K,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class e6 extends v9{constructor(J=0,Q=0,$=1,Z=1,K=0,W=Math.PI*2,H=!1,U=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=Z,this.aStartAngle=K,this.aEndAngle=W,this.aClockwise=H,this.aRotation=U}getPoint(J,Q=new Z0){let $=Q,Z=Math.PI*2,K=this.aEndAngle-this.aStartAngle,W=Math.abs(K)<Number.EPSILON;while(K<0)K+=Z;while(K>Z)K-=Z;if(K<Number.EPSILON)if(W)K=0;else K=Z;if(this.aClockwise===!0&&!W)if(K===Z)K=-Z;else K=K-Z;let H=this.aStartAngle+J*K,U=this.aX+this.xRadius*Math.cos(H),Y=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let X=Math.cos(this.aRotation),G=Math.sin(this.aRotation),E=U-this.aX,N=Y-this.aY;U=E*X-N*G+this.aX,Y=E*G+N*X+this.aY}return $.set(U,Y)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class hK extends e6{constructor(J,Q,$,Z,K,W){super(J,Q,$,$,Z,K,W);this.isArcCurve=!0,this.type="ArcCurve"}}function gK(){let J=0,Q=0,$=0,Z=0;function K(W,H,U,Y){J=W,Q=U,$=-3*W+3*H-2*U-Y,Z=2*W-2*H+U+Y}return{initCatmullRom:function(W,H,U,Y,X){K(H,U,X*(U-W),X*(Y-H))},initNonuniformCatmullRom:function(W,H,U,Y,X,G,E){let N=(H-W)/X-(U-W)/(X+G)+(U-H)/G,q=(U-H)/G-(Y-H)/(G+E)+(Y-U)/E;N*=G,q*=G,K(H,U,N,q)},calc:function(W){let H=W*W,U=H*W;return J+Q*W+$*H+Z*U}}}var pH=new j,mH=new j,PZ=new gK,zZ=new gK,CZ=new gK;class JQ extends v9{constructor(J=[],Q=!1,$="centripetal",Z=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=Z}getPoint(J,Q=new j){let $=Q,Z=this.points,K=Z.length,W=(K-(this.closed?0:1))*J,H=Math.floor(W),U=W-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/K)+1)*K;else if(U===0&&H===K-1)H=K-2,U=1;let Y,X;if(this.closed||H>0)Y=Z[(H-1)%K];else mH.subVectors(Z[0],Z[1]).add(Z[0]),Y=mH;let G=Z[H%K],E=Z[(H+1)%K];if(this.closed||H+2<K)X=Z[(H+2)%K];else pH.subVectors(Z[K-1],Z[K-2]).add(Z[K-1]),X=pH;if(this.curveType==="centripetal"||this.curveType==="chordal"){let N=this.curveType==="chordal"?0.5:0.25,q=Math.pow(Y.distanceToSquared(G),N),F=Math.pow(G.distanceToSquared(E),N),M=Math.pow(E.distanceToSquared(X),N);if(F<0.0001)F=1;if(q<0.0001)q=F;if(M<0.0001)M=F;PZ.initNonuniformCatmullRom(Y.x,G.x,E.x,X.x,q,F,M),zZ.initNonuniformCatmullRom(Y.y,G.y,E.y,X.y,q,F,M),CZ.initNonuniformCatmullRom(Y.z,G.z,E.z,X.z,q,F,M)}else if(this.curveType==="catmullrom")PZ.initCatmullRom(Y.x,G.x,E.x,X.x,this.tension),zZ.initCatmullRom(Y.y,G.y,E.y,X.y,this.tension),CZ.initCatmullRom(Y.z,G.z,E.z,X.z,this.tension);return $.set(PZ.calc(U),zZ.calc(U),CZ.calc(U)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new j().fromArray(Z))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function dH(J,Q,$,Z,K){let W=(Z-Q)*0.5,H=(K-$)*0.5,U=J*J,Y=J*U;return(2*$-2*Z+W+H)*Y+(-3*$+3*Z-2*W-H)*U+W*J+$}function rG(J,Q){let $=1-J;return $*$*Q}function tG(J,Q){return 2*(1-J)*J*Q}function eG(J,Q){return J*J*Q}function v6(J,Q,$,Z){return rG(J,Q)+tG(J,$)+eG(J,Z)}function J5(J,Q){let $=1-J;return $*$*$*Q}function Q5(J,Q){let $=1-J;return 3*$*$*J*Q}function $5(J,Q){return 3*(1-J)*J*J*Q}function Z5(J,Q){return J*J*J*Q}function y6(J,Q,$,Z,K){return J5(J,Q)+Q5(J,$)+$5(J,Z)+Z5(J,K)}class L$ extends v9{constructor(J=new Z0,Q=new Z0,$=new Z0,Z=new Z0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new Z0){let $=Q,Z=this.v0,K=this.v1,W=this.v2,H=this.v3;return $.set(y6(J,Z.x,K.x,W.x,H.x),y6(J,Z.y,K.y,W.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class pK extends v9{constructor(J=new j,Q=new j,$=new j,Z=new j){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=Z}getPoint(J,Q=new j){let $=Q,Z=this.v0,K=this.v1,W=this.v2,H=this.v3;return $.set(y6(J,Z.x,K.x,W.x,H.x),y6(J,Z.y,K.y,W.y,H.y),y6(J,Z.z,K.z,W.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class V$ extends v9{constructor(J=new Z0,Q=new Z0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new Z0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new Z0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class mK extends v9{constructor(J=new j,Q=new j){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new j){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new j){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class B$ extends v9{constructor(J=new Z0,Q=new Z0,$=new Z0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new Z0){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(v6(J,Z.x,K.x,W.x),v6(J,Z.y,K.y,W.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class I$ extends v9{constructor(J=new j,Q=new j,$=new j){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new j){let $=Q,Z=this.v0,K=this.v1,W=this.v2;return $.set(v6(J,Z.x,K.x,W.x),v6(J,Z.y,K.y,W.y),v6(J,Z.z,K.z,W.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class Y6 extends v9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new Z0){let $=Q,Z=this.points,K=(Z.length-1)*J,W=Math.floor(K),H=K-W,U=Z[W===0?W:W-1],Y=Z[W],X=Z[W>Z.length-2?Z.length-1:W+1],G=Z[W>Z.length-3?Z.length-1:W+2];return $.set(dH(H,U.x,Y.x,X.x,G.x),dH(H,U.y,Y.y,X.y,G.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let Z=this.points[Q];J.points.push(Z.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let Z=J.points[Q];this.points.push(new Z0().fromArray(Z))}return this}}var Z$=Object.freeze({__proto__:null,ArcCurve:hK,CatmullRomCurve3:JQ,CubicBezierCurve:L$,CubicBezierCurve3:pK,EllipseCurve:e6,LineCurve:V$,LineCurve3:mK,QuadraticBezierCurve:B$,QuadraticBezierCurve3:I$,SplineCurve:Y6});class dK extends v9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Z$[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),Z=this.getCurveLengths(),K=0;while(K<Z.length){if(Z[K]>=$){let W=Z[K]-$,H=this.curves[K],U=H.getLength(),Y=U===0?0:1-W/U;return H.getPointAt(Y,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,Z=this.curves.length;$<Z;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let Z=0,K=this.curves;Z<K.length;Z++){let W=K[Z],H=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,U=W.getPoints(H);for(let Y=0;Y<U.length;Y++){let X=U[Y];if($&&$.equals(X))continue;Q.push(X),$=X}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(Z.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let Z=this.curves[Q];J.curves.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let Z=J.curves[Q];this.curves.push(new Z$[Z.type]().fromJSON(Z))}return this.cacheLengths=null,this}}class Z6 extends dK{constructor(J){super();if(this.type="Path",this.currentPoint=new Z0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new V$(this.currentPoint.clone(),new Z0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,Z){let K=new B$(this.currentPoint.clone(),new Z0(J,Q),new Z0($,Z));return this.curves.push(K),this.currentPoint.set($,Z),this}bezierCurveTo(J,Q,$,Z,K,W){let H=new L$(this.currentPoint.clone(),new Z0(J,Q),new Z0($,Z),new Z0(K,W));return this.curves.push(H),this.currentPoint.set(K,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new Y6(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,Z,K,W){let H=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(J+H,Q+U,$,Z,K,W),this}absarc(J,Q,$,Z,K,W){return this.absellipse(J,Q,$,$,Z,K,W),this}ellipse(J,Q,$,Z,K,W,H,U){let Y=this.currentPoint.x,X=this.currentPoint.y;return this.absellipse(J+Y,Q+X,$,Z,K,W,H,U),this}absellipse(J,Q,$,Z,K,W,H,U){let Y=new e6(J,Q,$,Z,K,W,H,U);if(this.curves.length>0){let G=Y.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(Y);let X=Y.getPoint(1);return this.currentPoint.copy(X),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class $8 extends Z6{constructor(J){super(J);this.uuid=O7(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,Z=this.holes.length;$<Z;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(Z.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let Z=this.holes[Q];J.holes.push(Z.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let Z=J.holes[Q];this.holes.push(new Z6().fromJSON(Z))}return this}}function K5(J,Q,$=2){let Z=Q&&Q.length,K=Z?Q[0]*$:J.length,W=$Y(J,0,K,$,!0),H=[];if(!W||W.next===W.prev)return H;let U,Y,X;if(Z)W=X5(J,Q,W,$);if(J.length>80*$){U=J[0],Y=J[1];let G=U,E=Y;for(let N=$;N<K;N+=$){let q=J[N],F=J[N+1];if(q<U)U=q;if(F<Y)Y=F;if(q>G)G=q;if(F>E)E=F}X=Math.max(G-U,E-Y),X=X!==0?32767/X:0}return f6(W,H,$,U,Y,X,0),H}function $Y(J,Q,$,Z,K){let W;if(K===V5(J,Q,$,Z)>0)for(let H=Q;H<$;H+=Z)W=uH(H/Z|0,J[H],J[H+1],W);else for(let H=$-Z;H>=Q;H-=Z)W=uH(H/Z|0,J[H],J[H+1],W);if(W&&K6(W,W.next))x6(W),W=W.next;return W}function G7(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,Z;do if(Z=!1,!$.steiner&&(K6($,$.next)||AJ($.prev,$,$.next)===0)){if(x6($),$=Q=$.prev,$===$.next)break;Z=!0}else $=$.next;while(Z||$!==Q);return Q}function f6(J,Q,$,Z,K,W,H){if(!J)return;if(!H&&W)F5(J,Z,K,W);let U=J;while(J.prev!==J.next){let{prev:Y,next:X}=J;if(W?H5(J,Z,K,W):W5(J)){Q.push(Y.i,J.i,X.i),x6(J),J=X.next,U=X.next;continue}if(J=X,J===U){if(!H)f6(G7(J),Q,$,Z,K,W,1);else if(H===1)J=U5(G7(J),Q),f6(J,Q,$,Z,K,W,2);else if(H===2)Y5(J,Q,$,Z,K,W);break}}}function W5(J){let Q=J.prev,$=J,Z=J.next;if(AJ(Q,$,Z)>=0)return!1;let K=Q.x,W=$.x,H=Z.x,U=Q.y,Y=$.y,X=Z.y,G=Math.min(K,W,H),E=Math.min(U,Y,X),N=Math.max(K,W,H),q=Math.max(U,Y,X),F=Z.next;while(F!==Q){if(F.x>=G&&F.x<=N&&F.y>=E&&F.y<=q&&S6(K,U,W,Y,H,X,F.x,F.y)&&AJ(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function H5(J,Q,$,Z){let K=J.prev,W=J,H=J.next;if(AJ(K,W,H)>=0)return!1;let U=K.x,Y=W.x,X=H.x,G=K.y,E=W.y,N=H.y,q=Math.min(U,Y,X),F=Math.min(G,E,N),M=Math.max(U,Y,X),D=Math.max(G,E,N),O=AZ(q,F,Q,$,Z),B=AZ(M,D,Q,$,Z),L=J.prevZ,V=J.nextZ;while(L&&L.z>=O&&V&&V.z<=B){if(L.x>=q&&L.x<=M&&L.y>=F&&L.y<=D&&L!==K&&L!==H&&S6(U,G,Y,E,X,N,L.x,L.y)&&AJ(L.prev,L,L.next)>=0)return!1;if(L=L.prevZ,V.x>=q&&V.x<=M&&V.y>=F&&V.y<=D&&V!==K&&V!==H&&S6(U,G,Y,E,X,N,V.x,V.y)&&AJ(V.prev,V,V.next)>=0)return!1;V=V.nextZ}while(L&&L.z>=O){if(L.x>=q&&L.x<=M&&L.y>=F&&L.y<=D&&L!==K&&L!==H&&S6(U,G,Y,E,X,N,L.x,L.y)&&AJ(L.prev,L,L.next)>=0)return!1;L=L.prevZ}while(V&&V.z<=B){if(V.x>=q&&V.x<=M&&V.y>=F&&V.y<=D&&V!==K&&V!==H&&S6(U,G,Y,E,X,N,V.x,V.y)&&AJ(V.prev,V,V.next)>=0)return!1;V=V.nextZ}return!0}function U5(J,Q){let $=J;do{let Z=$.prev,K=$.next.next;if(!K6(Z,K)&&KY(Z,$,$.next,K)&&b6(Z,K)&&b6(K,Z))Q.push(Z.i,$.i,K.i),x6($),x6($.next),$=J=K;$=$.next}while($!==J);return G7($)}function Y5(J,Q,$,Z,K,W){let H=J;do{let U=H.next.next;while(U!==H.prev){if(H.i!==U.i&&R5(H,U)){let Y=WY(H,U);H=G7(H,H.next),Y=G7(Y,Y.next),f6(H,Q,$,Z,K,W,0),f6(Y,Q,$,Z,K,W,0);return}U=U.next}H=H.next}while(H!==J)}function X5(J,Q,$,Z){let K=[];for(let W=0,H=Q.length;W<H;W++){let U=Q[W]*Z,Y=W<H-1?Q[W+1]*Z:J.length,X=$Y(J,U,Y,Z,!1);if(X===X.next)X.steiner=!0;K.push(O5(X))}K.sort(G5);for(let W=0;W<K.length;W++)$=N5(K[W],$);return $}function G5(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let Z=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=Z-K}}return $}function N5(J,Q){let $=E5(J,Q);if(!$)return Q;let Z=WY($,J);return G7(Z,Z.next),G7($,$.next)}function E5(J,Q){let $=Q,Z=J.x,K=J.y,W=-1/0,H;if(K6(J,$))return $;do{if(K6(J,$.next))return $.next;else if(K<=$.y&&K>=$.next.y&&$.next.y!==$.y){let E=$.x+(K-$.y)*($.next.x-$.x)/($.next.y-$.y);if(E<=Z&&E>W){if(W=E,H=$.x<$.next.x?$:$.next,E===Z)return H}}$=$.next}while($!==Q);if(!H)return null;let U=H,Y=H.x,X=H.y,G=1/0;$=H;do{if(Z>=$.x&&$.x>=Y&&Z!==$.x&&ZY(K<X?Z:W,K,Y,X,K<X?W:Z,K,$.x,$.y)){let E=Math.abs(K-$.y)/(Z-$.x);if(b6($,J)&&(E<G||E===G&&($.x>H.x||$.x===H.x&&q5(H,$))))H=$,G=E}$=$.next}while($!==U);return H}function q5(J,Q){return AJ(J.prev,J,Q.prev)<0&&AJ(Q.next,J,J.next)<0}function F5(J,Q,$,Z){let K=J;do{if(K.z===0)K.z=AZ(K.x,K.y,Q,$,Z);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,D5(K)}function D5(J){let Q,$=1;do{let Z=J,K;J=null;let W=null;Q=0;while(Z){Q++;let H=Z,U=0;for(let X=0;X<$;X++)if(U++,H=H.nextZ,!H)break;let Y=$;while(U>0||Y>0&&H){if(U!==0&&(Y===0||!H||Z.z<=H.z))K=Z,Z=Z.nextZ,U--;else K=H,H=H.nextZ,Y--;if(W)W.nextZ=K;else J=K;K.prevZ=W,W=K}Z=H}W.nextZ=null,$*=2}while(Q>1);return J}function AZ(J,Q,$,Z,K){return J=(J-$)*K|0,Q=(Q-Z)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function O5(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function ZY(J,Q,$,Z,K,W,H,U){return(K-H)*(Q-U)>=(J-H)*(W-U)&&(J-H)*(Z-U)>=($-H)*(Q-U)&&($-H)*(W-U)>=(K-H)*(Z-U)}function S6(J,Q,$,Z,K,W,H,U){return!(J===H&&Q===U)&&ZY(J,Q,$,Z,K,W,H,U)}function R5(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!M5(J,Q)&&(b6(J,Q)&&b6(Q,J)&&L5(J,Q)&&(AJ(J.prev,J,Q.prev)||AJ(J,Q.prev,Q))||K6(J,Q)&&AJ(J.prev,J,J.next)>0&&AJ(Q.prev,Q,Q.next)>0)}function AJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function K6(J,Q){return J.x===Q.x&&J.y===Q.y}function KY(J,Q,$,Z){let K=rQ(AJ(J,Q,$)),W=rQ(AJ(J,Q,Z)),H=rQ(AJ($,Z,J)),U=rQ(AJ($,Z,Q));if(K!==W&&H!==U)return!0;if(K===0&&aQ(J,$,Q))return!0;if(W===0&&aQ(J,Z,Q))return!0;if(H===0&&aQ($,J,Z))return!0;if(U===0&&aQ($,Q,Z))return!0;return!1}function aQ(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function rQ(J){return J>0?1:J<0?-1:0}function M5(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&KY($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function b6(J,Q){return AJ(J.prev,J,J.next)<0?AJ(J,Q,J.next)>=0&&AJ(J,J.prev,Q)>=0:AJ(J,Q,J.prev)<0||AJ(J,J.next,Q)<0}function L5(J,Q){let $=J,Z=!1,K=(J.x+Q.x)/2,W=(J.y+Q.y)/2;do{if($.y>W!==$.next.y>W&&$.next.y!==$.y&&K<($.next.x-$.x)*(W-$.y)/($.next.y-$.y)+$.x)Z=!Z;$=$.next}while($!==J);return Z}function WY(J,Q){let $=kZ(J.i,J.x,J.y),Z=kZ(Q.i,Q.x,Q.y),K=J.next,W=Q.prev;return J.next=Q,Q.prev=J,$.next=K,K.prev=$,Z.next=$,$.prev=Z,W.next=Z,Z.prev=W,Z}function uH(J,Q,$,Z){let K=kZ(J,Q,$);if(!Z)K.prev=K,K.next=K;else K.next=Z.next,K.prev=Z,Z.next.prev=K,Z.next=K;return K}function x6(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function kZ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V5(J,Q,$,Z){let K=0;for(let W=Q,H=$-Z;W<$;W+=Z)K+=(J[H]-J[W])*(J[W+1]+J[H+1]),H=W;return K}class HY{static triangulate(J,Q,$=2){return K5(J,Q,$)}}class e9{static area(J){let Q=J.length,$=0;for(let Z=Q-1,K=0;K<Q;Z=K++)$+=J[Z].x*J[K].y-J[K].x*J[Z].y;return $*0.5}static isClockWise(J){return e9.area(J)<0}static triangulateShape(J,Q){let $=[],Z=[],K=[];lH(J),cH($,J);let W=J.length;Q.forEach(lH);for(let U=0;U<Q.length;U++)Z.push(W),W+=Q[U].length,cH($,Q[U]);let H=HY.triangulate($,Z);for(let U=0;U<H.length;U+=3)K.push(H.slice(U,U+3));return K}}function lH(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function cH(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class QQ extends PJ{constructor(J=new $8([new Z0(0.5,0.5),new Z0(-0.5,0.5),new Z0(-0.5,-0.5),new Z0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,Z=[],K=[];for(let H=0,U=J.length;H<U;H++){let Y=J[H];W(Y)}this.setAttribute("position",new u0(Z,3)),this.setAttribute("uv",new u0(K,2)),this.computeVertexNormals();function W(H){let U=[],Y=Q.curveSegments!==void 0?Q.curveSegments:12,X=Q.steps!==void 0?Q.steps:1,G=Q.depth!==void 0?Q.depth:1,E=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,N=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,q=Q.bevelSize!==void 0?Q.bevelSize:N-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,M=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:B5,B,L=!1,V,z,C,R;if(D){B=D.getSpacedPoints(X),L=!0,E=!1;let J0=D.isCatmullRomCurve3?D.closed:!1;V=D.computeFrenetFrames(X,J0),z=new j,C=new j,R=new j}if(!E)M=0,N=0,q=0,F=0;let I=H.extractPoints(Y),k=I.shape,v=I.holes;if(!e9.isClockWise(k))k=k.reverse();for(let J0=0,H0=v.length;J0<H0;J0++){let X0=v[J0];if(e9.isClockWise(X0))v[J0]=X0.reverse()}function h(J0){let z0=J0[0];for(let _0=1;_0<=J0.length;_0++){let b0=_0%J0.length,y0=J0[b0],$J=y0.x-z0.x,JJ=y0.y-z0.y,GJ=$J*$J+JJ*JJ,b=Math.max(Math.abs(y0.x),Math.abs(y0.y),Math.abs(z0.x),Math.abs(z0.y)),hJ=0.000000000000000000010000000000000001*b*b;if(GJ<=hJ){J0.splice(b0,1),_0--;continue}z0=y0}}h(k),v.forEach(h);let y=v.length,x=k;for(let J0=0;J0<y;J0++){let H0=v[J0];k=k.concat(H0)}function u(J0,H0,X0){if(!H0)m0("ExtrudeGeometry: vec does not exist");return J0.clone().addScaledVector(H0,X0)}let i=k.length;function g(J0,H0,X0){let z0,_0,b0,y0=J0.x-H0.x,$J=J0.y-H0.y,JJ=X0.x-J0.x,GJ=X0.y-J0.y,b=y0*y0+$J*$J,hJ=y0*GJ-$J*JJ;if(Math.abs(hJ)>Number.EPSILON){let a0=Math.sqrt(b),vJ=Math.sqrt(JJ*JJ+GJ*GJ),q0=H0.x-$J/a0,EJ=H0.y+y0/a0,p0=X0.x-GJ/vJ,s0=X0.y+JJ/vJ,gJ=((p0-q0)*GJ-(s0-EJ)*JJ)/(y0*GJ-$J*JJ);z0=q0+y0*gJ-J0.x,_0=EJ+$J*gJ-J0.y;let T=z0*z0+_0*_0;if(T<=2)return new Z0(z0,_0);else b0=Math.sqrt(T/2)}else{let a0=!1;if(y0>Number.EPSILON){if(JJ>Number.EPSILON)a0=!0}else if(y0<-Number.EPSILON){if(JJ<-Number.EPSILON)a0=!0}else if(Math.sign($J)===Math.sign(GJ))a0=!0;if(a0)z0=-$J,_0=y0,b0=Math.sqrt(b);else z0=y0,_0=$J,b0=Math.sqrt(b/2)}return new Z0(z0/b0,_0/b0)}let t=[];for(let J0=0,H0=x.length,X0=H0-1,z0=J0+1;J0<H0;J0++,X0++,z0++){if(X0===H0)X0=0;if(z0===H0)z0=0;t[J0]=g(x[J0],x[X0],x[z0])}let c=[],o,I0=t.concat();for(let J0=0,H0=y;J0<H0;J0++){let X0=v[J0];o=[];for(let z0=0,_0=X0.length,b0=_0-1,y0=z0+1;z0<_0;z0++,b0++,y0++){if(b0===_0)b0=0;if(y0===_0)y0=0;o[z0]=g(X0[z0],X0[b0],X0[y0])}c.push(o),I0=I0.concat(o)}let E0;if(M===0)E0=e9.triangulateShape(x,v);else{let J0=[],H0=[];for(let X0=0;X0<M;X0++){let z0=X0/M,_0=N*Math.cos(z0*Math.PI/2),b0=q*Math.sin(z0*Math.PI/2)+F;for(let y0=0,$J=x.length;y0<$J;y0++){let JJ=u(x[y0],t[y0],b0);if(U0(JJ.x,JJ.y,-_0),z0===0)J0.push(JJ)}for(let y0=0,$J=y;y0<$J;y0++){let JJ=v[y0];o=c[y0];let GJ=[];for(let b=0,hJ=JJ.length;b<hJ;b++){let a0=u(JJ[b],o[b],b0);if(U0(a0.x,a0.y,-_0),z0===0)GJ.push(a0)}if(z0===0)H0.push(GJ)}}E0=e9.triangulateShape(J0,H0)}let r=E0.length,K0=q+F;for(let J0=0;J0<i;J0++){let H0=E?u(k[J0],I0[J0],K0):k[J0];if(!L)U0(H0.x,H0.y,0);else C.copy(V.normals[0]).multiplyScalar(H0.x),z.copy(V.binormals[0]).multiplyScalar(H0.y),R.copy(B[0]).add(C).add(z),U0(R.x,R.y,R.z)}for(let J0=1;J0<=X;J0++)for(let H0=0;H0<i;H0++){let X0=E?u(k[H0],I0[H0],K0):k[H0];if(!L)U0(X0.x,X0.y,G/X*J0);else C.copy(V.normals[J0]).multiplyScalar(X0.x),z.copy(V.binormals[J0]).multiplyScalar(X0.y),R.copy(B[J0]).add(C).add(z),U0(R.x,R.y,R.z)}for(let J0=M-1;J0>=0;J0--){let H0=J0/M,X0=N*Math.cos(H0*Math.PI/2),z0=q*Math.sin(H0*Math.PI/2)+F;for(let _0=0,b0=x.length;_0<b0;_0++){let y0=u(x[_0],t[_0],z0);U0(y0.x,y0.y,G+X0)}for(let _0=0,b0=v.length;_0<b0;_0++){let y0=v[_0];o=c[_0];for(let $J=0,JJ=y0.length;$J<JJ;$J++){let GJ=u(y0[$J],o[$J],z0);if(!L)U0(GJ.x,GJ.y,G+X0);else U0(GJ.x,GJ.y+B[X-1].y,B[X-1].x+X0)}}}C0(),v0();function C0(){let J0=Z.length/3;if(E){let H0=0,X0=i*H0;for(let z0=0;z0<r;z0++){let _0=E0[z0];c0(_0[2]+X0,_0[1]+X0,_0[0]+X0)}H0=X+M*2,X0=i*H0;for(let z0=0;z0<r;z0++){let _0=E0[z0];c0(_0[0]+X0,_0[1]+X0,_0[2]+X0)}}else{for(let H0=0;H0<r;H0++){let X0=E0[H0];c0(X0[2],X0[1],X0[0])}for(let H0=0;H0<r;H0++){let X0=E0[H0];c0(X0[0]+i*X,X0[1]+i*X,X0[2]+i*X)}}$.addGroup(J0,Z.length/3-J0,0)}function v0(){let J0=Z.length/3,H0=0;j0(x,H0),H0+=x.length;for(let X0=0,z0=v.length;X0<z0;X0++){let _0=v[X0];j0(_0,H0),H0+=_0.length}$.addGroup(J0,Z.length/3-J0,1)}function j0(J0,H0){let X0=J0.length;while(--X0>=0){let z0=X0,_0=X0-1;if(_0<0)_0=J0.length-1;for(let b0=0,y0=X+M*2;b0<y0;b0++){let $J=i*b0,JJ=i*(b0+1),GJ=H0+z0+$J,b=H0+_0+$J,hJ=H0+_0+JJ,a0=H0+z0+JJ;i0(GJ,b,hJ,a0)}}}function U0(J0,H0,X0){U.push(J0),U.push(H0),U.push(X0)}function c0(J0,H0,X0){g0(J0),g0(H0),g0(X0);let z0=Z.length/3,_0=O.generateTopUV($,Z,z0-3,z0-2,z0-1);KJ(_0[0]),KJ(_0[1]),KJ(_0[2])}function i0(J0,H0,X0,z0){g0(J0),g0(H0),g0(z0),g0(H0),g0(X0),g0(z0);let _0=Z.length/3,b0=O.generateSideWallUV($,Z,_0-6,_0-3,_0-2,_0-1);KJ(b0[0]),KJ(b0[1]),KJ(b0[3]),KJ(b0[1]),KJ(b0[2]),KJ(b0[3])}function g0(J0){Z.push(U[J0*3+0]),Z.push(U[J0*3+1]),Z.push(U[J0*3+2])}function KJ(J0){K.push(J0.x),K.push(J0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return I5(Q,$,J)}static fromJSON(J,Q){let $=[];for(let K=0,W=J.shapes.length;K<W;K++){let H=Q[J.shapes[K]];$.push(H)}let Z=J.options.extrudePath;if(Z!==void 0)J.options.extrudePath=new Z$[Z.type]().fromJSON(Z);return new QQ($,J.options)}}var B5={generateTopUV:function(J,Q,$,Z,K){let W=Q[$*3],H=Q[$*3+1],U=Q[Z*3],Y=Q[Z*3+1],X=Q[K*3],G=Q[K*3+1];return[new Z0(W,H),new Z0(U,Y),new Z0(X,G)]},generateSideWallUV:function(J,Q,$,Z,K,W){let H=Q[$*3],U=Q[$*3+1],Y=Q[$*3+2],X=Q[Z*3],G=Q[Z*3+1],E=Q[Z*3+2],N=Q[K*3],q=Q[K*3+1],F=Q[K*3+2],M=Q[W*3],D=Q[W*3+1],O=Q[W*3+2];if(Math.abs(U-G)<Math.abs(H-X))return[new Z0(H,1-Y),new Z0(X,1-E),new Z0(N,1-F),new Z0(M,1-O)];else return[new Z0(U,1-Y),new Z0(G,1-E),new Z0(q,1-F),new Z0(D,1-O)]}};function I5(J,Q,$){if($.shapes=[],Array.isArray(J))for(let Z=0,K=J.length;Z<K;Z++){let W=J[Z];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class $Q extends M${constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,Z=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Z,K,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new $Q(J.radius,J.detail)}}class p8 extends PJ{constructor(J=[new Z0(0,-0.5),new Z0(0.5,0),new Z0(0,0.5)],Q=12,$=0,Z=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:$,phiLength:Z},Q=Math.floor(Q),Z=t0(Z,0,Math.PI*2);let K=[],W=[],H=[],U=[],Y=[],X=1/Q,G=new j,E=new Z0,N=new j,q=new j,F=new j,M=0,D=0;for(let O=0;O<=J.length-1;O++)switch(O){case 0:M=J[O+1].x-J[O].x,D=J[O+1].y-J[O].y,N.x=D*1,N.y=-M,N.z=D*0,F.copy(N),N.normalize(),U.push(N.x,N.y,N.z);break;case J.length-1:F.normalize(),U.push(F.x,F.y,F.z);break;default:M=J[O+1].x-J[O].x,D=J[O+1].y-J[O].y,N.x=D*1,N.y=-M,N.z=D*0,q.copy(N),N.x+=F.x,N.y+=F.y,N.z+=F.z,N.normalize(),U.push(N.x,N.y,N.z),F.copy(q)}for(let O=0;O<=Q;O++){let B=$+O*X*Z,L=Math.sin(B),V=Math.cos(B);for(let z=0;z<=J.length-1;z++){G.x=J[z].x*L,G.y=J[z].y,G.z=J[z].x*V,W.push(G.x,G.y,G.z),E.x=O/Q,E.y=z/(J.length-1),H.push(E.x,E.y);let C=U[3*z+0]*L,R=U[3*z+1],I=U[3*z+0]*V;Y.push(C,R,I)}}for(let O=0;O<Q;O++)for(let B=0;B<J.length-1;B++){let L=B+O*J.length,V=L,z=L+J.length,C=L+J.length+1,R=L+1;K.push(V,z,R),K.push(C,R,z)}this.setIndex(K),this.setAttribute("position",new u0(W,3)),this.setAttribute("uv",new u0(H,2)),this.setAttribute("normal",new u0(Y,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p8(J.points,J.segments,J.phiStart,J.phiLength)}}class TJ extends PJ{constructor(J=1,Q=1,$=1,Z=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:Z};let K=J/2,W=Q/2,H=Math.floor($),U=Math.floor(Z),Y=H+1,X=U+1,G=J/H,E=Q/U,N=[],q=[],F=[],M=[];for(let D=0;D<X;D++){let O=D*E-W;for(let B=0;B<Y;B++){let L=B*G-K;q.push(L,-O,0),F.push(0,0,1),M.push(B/H),M.push(1-D/U)}}for(let D=0;D<U;D++)for(let O=0;O<H;O++){let B=O+Y*D,L=O+Y*(D+1),V=O+1+Y*(D+1),z=O+1+Y*D;N.push(B,L,z),N.push(L,V,z)}this.setIndex(N),this.setAttribute("position",new u0(q,3)),this.setAttribute("normal",new u0(F,3)),this.setAttribute("uv",new u0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new TJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class V8 extends PJ{constructor(J=0.5,Q=1,$=32,Z=1,K=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:$,phiSegments:Z,thetaStart:K,thetaLength:W},$=Math.max(3,$),Z=Math.max(1,Z);let H=[],U=[],Y=[],X=[],G=J,E=(Q-J)/Z,N=new j,q=new Z0;for(let F=0;F<=Z;F++){for(let M=0;M<=$;M++){let D=K+M/$*W;N.x=G*Math.cos(D),N.y=G*Math.sin(D),U.push(N.x,N.y,N.z),Y.push(0,0,1),q.x=(N.x/Q+1)/2,q.y=(N.y/Q+1)/2,X.push(q.x,q.y)}G+=E}for(let F=0;F<Z;F++){let M=F*($+1);for(let D=0;D<$;D++){let O=D+M,B=O,L=O+$+1,V=O+$+2,z=O+1;H.push(B,L,z),H.push(L,V,z)}}this.setIndex(H),this.setAttribute("position",new u0(U,3)),this.setAttribute("normal",new u0(Y,3)),this.setAttribute("uv",new u0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new V8(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class L7 extends PJ{constructor(J=new $8([new Z0(0,0.5),new Z0(-0.5,-0.5),new Z0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let $=[],Z=[],K=[],W=[],H=0,U=0;if(Array.isArray(J)===!1)Y(J);else for(let X=0;X<J.length;X++)Y(J[X]),this.addGroup(H,U,X),H+=U,U=0;this.setIndex($),this.setAttribute("position",new u0(Z,3)),this.setAttribute("normal",new u0(K,3)),this.setAttribute("uv",new u0(W,2));function Y(X){let G=Z.length/3,E=X.extractPoints(Q),N=E.shape,q=E.holes;if(e9.isClockWise(N)===!1)N=N.reverse();for(let M=0,D=q.length;M<D;M++){let O=q[M];if(e9.isClockWise(O)===!0)q[M]=O.reverse()}let F=e9.triangulateShape(N,q);for(let M=0,D=q.length;M<D;M++){let O=q[M];N=N.concat(O)}for(let M=0,D=N.length;M<D;M++){let O=N[M];Z.push(O.x,O.y,0),K.push(0,0,1),W.push(O.x,O.y)}for(let M=0,D=F.length;M<D;M++){let O=F[M],B=O[0]+G,L=O[1]+G,V=O[2]+G;$.push(B,L,V),U+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return P5(Q,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let W=Q[J.shapes[Z]];$.push(W)}return new L7($,J.curveSegments)}}function P5(J,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,Z=J.length;$<Z;$++){let K=J[$];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class V7 extends PJ{constructor(J=1,Q=32,$=16,Z=0,K=Math.PI*2,W=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:Z,phiLength:K,thetaStart:W,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let U=Math.min(W+H,Math.PI),Y=0,X=[],G=new j,E=new j,N=[],q=[],F=[],M=[];for(let D=0;D<=$;D++){let O=[],B=D/$,L=W+B*H,V=J*Math.cos(L),z=Math.sqrt(J*J-V*V),C=0;if(D===0&&W===0)C=0.5/Q;else if(D===$&&U===Math.PI)C=-0.5/Q;for(let R=0;R<=Q;R++){let I=R/Q,k=Z+I*K;G.x=-z*Math.cos(k),G.y=V,G.z=z*Math.sin(k),q.push(G.x,G.y,G.z),E.copy(G).normalize(),F.push(E.x,E.y,E.z),M.push(I+C,1-B),O.push(Y++)}X.push(O)}for(let D=0;D<$;D++)for(let O=0;O<Q;O++){let B=X[D][O+1],L=X[D][O],V=X[D+1][O],z=X[D+1][O+1];if(D!==0||W>0)N.push(B,L,z);if(D!==$-1||U<Math.PI)N.push(L,V,z)}this.setIndex(N),this.setAttribute("position",new u0(q,3)),this.setAttribute("normal",new u0(F,3)),this.setAttribute("uv",new u0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new V7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class X6 extends PJ{constructor(J=1,Q=0.4,$=12,Z=48,K=Math.PI*2,W=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:$,tubularSegments:Z,arc:K,thetaStart:W,thetaLength:H},$=Math.floor($),Z=Math.floor(Z);let U=[],Y=[],X=[],G=[],E=new j,N=new j,q=new j;for(let F=0;F<=$;F++){let M=W+F/$*H;for(let D=0;D<=Z;D++){let O=D/Z*K;N.x=(J+Q*Math.cos(M))*Math.cos(O),N.y=(J+Q*Math.cos(M))*Math.sin(O),N.z=Q*Math.sin(M),Y.push(N.x,N.y,N.z),E.x=J*Math.cos(O),E.y=J*Math.sin(O),q.subVectors(N,E).normalize(),X.push(q.x,q.y,q.z),G.push(D/Z),G.push(F/$)}}for(let F=1;F<=$;F++)for(let M=1;M<=Z;M++){let D=(Z+1)*F+M-1,O=(Z+1)*(F-1)+M-1,B=(Z+1)*(F-1)+M,L=(Z+1)*F+M;U.push(D,O,L),U.push(O,B,L)}this.setIndex(U),this.setAttribute("position",new u0(Y,3)),this.setAttribute("normal",new u0(X,3)),this.setAttribute("uv",new u0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new X6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}class ZQ extends PJ{constructor(J=new I$(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),Q=64,$=1,Z=8,K=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Q,radius:$,radialSegments:Z,closed:K};let W=J.computeFrenetFrames(Q,K);this.tangents=W.tangents,this.normals=W.normals,this.binormals=W.binormals;let H=new j,U=new j,Y=new Z0,X=new j,G=[],E=[],N=[],q=[];F(),this.setIndex(q),this.setAttribute("position",new u0(G,3)),this.setAttribute("normal",new u0(E,3)),this.setAttribute("uv",new u0(N,2));function F(){for(let B=0;B<Q;B++)M(B);M(K===!1?Q:0),O(),D()}function M(B){X=J.getPointAt(B/Q,X);let L=W.normals[B],V=W.binormals[B];for(let z=0;z<=Z;z++){let C=z/Z*Math.PI*2,R=Math.sin(C),I=-Math.cos(C);U.x=I*L.x+R*V.x,U.y=I*L.y+R*V.y,U.z=I*L.z+R*V.z,U.normalize(),E.push(U.x,U.y,U.z),H.x=X.x+$*U.x,H.y=X.y+$*U.y,H.z=X.z+$*U.z,G.push(H.x,H.y,H.z)}}function D(){for(let B=1;B<=Q;B++)for(let L=1;L<=Z;L++){let V=(Z+1)*(B-1)+(L-1),z=(Z+1)*B+(L-1),C=(Z+1)*B+L,R=(Z+1)*(B-1)+L;q.push(V,z,R),q.push(z,C,R)}}function O(){for(let B=0;B<=Q;B++)for(let L=0;L<=Z;L++)Y.x=B/Q,Y.y=L/Z,N.push(Y.x,Y.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this.tangents=J.tangents,this.normals=J.normals,this.binormals=J.binormals,this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new ZQ(new Z$[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}function B7(J){let Q={};for(let $ in J){Q[$]={};for(let Z in J[$]){let K=J[$][Z];if(nH(K))if(K.isRenderTargetTexture)d0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][Z]=null;else Q[$][Z]=K.clone();else if(Array.isArray(K))if(nH(K[0])){let W=[];for(let H=0,U=K.length;H<U;H++)W[H]=K[H].clone();Q[$][Z]=W}else Q[$][Z]=K.slice();else Q[$][Z]=K}}return Q}function Z9(J){let Q={};for(let $=0;$<J.length;$++){let Z=B7(J[$]);for(let K in Z)Q[K]=Z[K]}return Q}function nH(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function z5(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function uK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return HJ.workingColorSpace}var UY={clone:B7,merge:Z9},C5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class n9 extends M7{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C5,this.fragmentShader=_5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=B7(J.uniforms),this.uniformsGroups=z5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let Z in this.uniforms){let W=this.uniforms[Z].value;if(W&&W.isTexture)Q.uniforms[Z]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[Z]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[Z]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[Z]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[Z]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[Z]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[Z]={type:"m4",value:W.toArray()};else Q.uniforms[Z]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let Z in this.extensions)if(this.extensions[Z]===!0)$[Z]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let Z=J.uniforms[$];switch(this.uniforms[$]={},Z.type){case"t":this.uniforms[$].value=Q[Z.value]||null;break;case"c":this.uniforms[$].value=new n0().setHex(Z.value);break;case"v2":this.uniforms[$].value=new Z0().fromArray(Z.value);break;case"v3":this.uniforms[$].value=new j().fromArray(Z.value);break;case"v4":this.uniforms[$].value=new LJ().fromArray(Z.value);break;case"m3":this.uniforms[$].value=new o0().fromArray(Z.value);break;case"m4":this.uniforms[$].value=new OJ().fromArray(Z.value);break;default:this.uniforms[$].value=Z.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class lK extends n9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class CJ extends M7{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new n0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Z0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new M9,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class FJ extends CJ{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new n0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new n0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new n0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return t0(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return A9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){A9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class cK extends M7{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class nK extends M7{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function a7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function tQ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class I7{constructor(J,Q,$,Z){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Z!==void 0?Z:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,Z=Q[$],K=Q[$-1];$:{J:{let W;Q:{Z:if(!(J<Z)){for(let H=$+2;;){if(Z===void 0){if(J<K)break Z;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(K=Z,Z=Q[++$],J<Z)break J}W=Q.length;break Q}if(!(J>=K)){let H=Q[1];if(J<H)$=2,K=H;for(let U=$-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===U)break;if(Z=K,K=Q[--$-1],J>=K)break J}W=$,$=0;break Q}break $}while($<W){let H=$+W>>>1;if(J<Q[H])W=H;else $=H+1}if(Z=Q[$],K=Q[$-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,K,Z)}return this.interpolate_($,K,J,Z)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,Z=this.valueSize,K=J*Z;for(let W=0;W!==Z;++W)Q[W]=$[K+W];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class sK extends I7{constructor(J,Q,$,Z){super(J,Q,$,Z);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let Z=this.parameterPositions,K=J-2,W=J+1,H=Z[K],U=Z[W];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,H=2*Q-$;break;case 2402:K=Z.length-2,H=Q+Z[K]-Z[K+1];break;default:K=J,H=$}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,U=2*$-Q;break;case 2402:W=1,U=$+Z[1]-Z[0];break;default:W=J-1,U=Q}let Y=($-Q)*0.5,X=this.valueSize;this._weightPrev=Y/(Q-H),this._weightNext=Y/(U-$),this._offsetPrev=K*X,this._offsetNext=W*X}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=J*H,Y=U-H,X=this._offsetPrev,G=this._offsetNext,E=this._weightPrev,N=this._weightNext,q=($-Q)/(Z-Q),F=q*q,M=F*q,D=-E*M+2*E*F-E*q,O=(1+E)*M+(-1.5-2*E)*F+(-0.5+E)*q+1,B=(-1-N)*M+(1.5+N)*F+0.5*q,L=N*M-N*F;for(let V=0;V!==H;++V)K[V]=D*W[X+V]+O*W[Y+V]+B*W[U+V]+L*W[G+V];return K}}class iK extends I7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=J*H,Y=U-H,X=($-Q)/(Z-Q),G=1-X;for(let E=0;E!==H;++E)K[E]=W[Y+E]*G+W[U+E]*X;return K}}class oK extends I7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J){return this.copySampleValue_(J-1)}}class aK extends I7{interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=J*H,Y=U-H,X=this.inTangents,G=this.outTangents;if(!X||!G){let q=($-Q)/(Z-Q),F=1-q;for(let M=0;M!==H;++M)K[M]=W[Y+M]*F+W[U+M]*q;return K}let E=H*2,N=J-1;for(let q=0;q!==H;++q){let F=W[Y+q],M=W[U+q],D=N*E+q*2,O=G[D],B=G[D+1],L=J*E+q*2,V=X[L],z=X[L+1],C=k5($,Q,O,V,Z);K[q]=YY(C,F,B,z,M)}return K}}function YY(J,Q,$,Z,K){let W=1-J;return W*W*W*Q+3*W*W*J*$+3*W*J*J*Z+J*J*J*K}function A5(J,Q,$,Z,K){let W=1-J;return 3*W*W*($-Q)+6*W*J*(Z-$)+3*J*J*(K-Z)}function k5(J,Q,$,Z,K){let W=(J-Q)/(K-Q);for(let H=0;H<8;H++){let U=YY(W,Q,$,Z,K)-J;if(Math.abs(U)<0.0000000001)break;let Y=A5(W,Q,$,Z,K);if(Math.abs(Y)<0.0000000001)break;W=Math.max(0,Math.min(1,W-U/Y))}return W}class y9{constructor(J,Q,$,Z){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=a7(Q,this.TimeBufferType),this.values=a7($,this.ValueBufferType),this.setInterpolation(Z||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:a7(J.times,Array),values:a7(J.values,Array)};let Z=J.getInterpolation();if(Z!==J.DefaultInterpolation)$.interpolation=Z;if(tQ(J.settings))$.settings={inTangents:a7(J.settings.inTangents,Array),outTangents:a7(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new oK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new iK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new sK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new aK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return d0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]+=J;if(tQ(this.settings))sH(this.settings.inTangents,J),sH(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,Z=Q.length;$!==Z;++$)Q[$]*=J;if(tQ(this.settings))iH(this.settings.inTangents,J),iH(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,Z=$.length,K=0,W=Z-1;while(K!==Z&&$[K]<J)++K;while(W!==-1&&$[W]>Q)--W;if(++W,K!==0||W!==Z){if(K>=W)W=Math.max(W,1),K=W-1;let H=this.getValueSize();this.times=$.slice(K,W),this.values=this.values.slice(K*H,W*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)m0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,Z=this.values,K=$.length;if(K===0)m0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let H=0;H!==K;H++){let U=$[H];if(typeof U==="number"&&isNaN(U)){m0("KeyframeTrack: Time is not a valid number.",this,H,U),J=!1;break}if(W!==null&&W>U){m0("KeyframeTrack: Out of order keys.",this,H,U,W),J=!1;break}W=U}if(Z!==void 0){if(OG(Z))for(let H=0,U=Z.length;H!==U;++H){let Y=Z[H];if(isNaN(Y)){m0("KeyframeTrack: Value is not a valid number.",this,H,Y),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),Z=this.getInterpolation()===2302,K=J.length-1,W=1;for(let H=1;H<K;++H){let U=!1,Y=J[H],X=J[H+1];if(Y!==X&&(H!==1||Y!==J[0]))if(!Z){let G=H*$,E=G-$,N=G+$;for(let q=0;q!==$;++q){let F=Q[G+q];if(F!==Q[E+q]||F!==Q[N+q]){U=!0;break}}}else U=!0;if(U){if(H!==W){J[W]=J[H];let G=H*$,E=W*$;for(let N=0;N!==$;++N)Q[E+N]=Q[G+N]}++W}}if(K>0){J[W]=J[K];for(let H=K*$,U=W*$,Y=0;Y!==$;++Y)Q[U+Y]=Q[H+Y];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),Z=new this.constructor(this.name,J,Q);if(Z.createInterpolant=this.createInterpolant,tQ(this.settings))Z.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return Z}}function sH(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]+=Q}function iH(J,Q){for(let $=0,Z=J.length;$!==Z;$+=2)J[$]*=Q}y9.prototype.ValueTypeName="";y9.prototype.TimeBufferType=Float32Array;y9.prototype.ValueBufferType=Float32Array;y9.prototype.DefaultInterpolation=2301;class P7 extends y9{constructor(J,Q,$){super(J,Q,$)}}P7.prototype.ValueTypeName="bool";P7.prototype.ValueBufferType=Array;P7.prototype.DefaultInterpolation=2300;P7.prototype.InterpolantFactoryMethodLinear=void 0;P7.prototype.InterpolantFactoryMethodSmooth=void 0;class rK extends y9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}rK.prototype.ValueTypeName="color";class tK extends y9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}tK.prototype.ValueTypeName="number";class eK extends I7{constructor(J,Q,$,Z){super(J,Q,$,Z)}interpolate_(J,Q,$,Z){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=($-Q)/(Z-Q),Y=J*H;for(let X=Y+H;Y!==X;Y+=4)V9.slerpFlat(K,0,W,Y-H,W,Y,U);return K}}class P$ extends y9{constructor(J,Q,$,Z){super(J,Q,$,Z)}InterpolantFactoryMethodLinear(J){return new eK(this.times,this.values,this.getValueSize(),J)}}P$.prototype.ValueTypeName="quaternion";P$.prototype.InterpolantFactoryMethodSmooth=void 0;class z7 extends y9{constructor(J,Q,$){super(J,Q,$)}}z7.prototype.ValueTypeName="string";z7.prototype.ValueBufferType=Array;z7.prototype.DefaultInterpolation=2300;z7.prototype.InterpolantFactoryMethodLinear=void 0;z7.prototype.InterpolantFactoryMethodSmooth=void 0;class JW extends y9{constructor(J,Q,$,Z){super(J,Q,$,Z)}}JW.prototype.ValueTypeName="vector";var $$={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(oH(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(oH(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function oH(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class QW{constructor(J,Q,$){let Z=this,K=!1,W=0,H=0,U=void 0,Y=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(X){if(H++,K===!1){if(Z.onStart!==void 0)Z.onStart(X,W,H)}K=!0},this.itemEnd=function(X){if(W++,Z.onProgress!==void 0)Z.onProgress(X,W,H);if(W===H){if(K=!1,Z.onLoad!==void 0)Z.onLoad()}},this.itemError=function(X){if(Z.onError!==void 0)Z.onError(X)},this.resolveURL=function(X){if(X=X.normalize("NFC"),U)return U(X);return X},this.setURLModifier=function(X){return U=X,this},this.addHandler=function(X,G){return Y.push(X,G),this},this.removeHandler=function(X){let G=Y.indexOf(X);if(G!==-1)Y.splice(G,2);return this},this.getHandler=function(X){for(let G=0,E=Y.length;G<E;G+=2){let N=Y[G],q=Y[G+1];if(N.global)N.lastIndex=0;if(N.test(X))return q}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var XY=new QW;class KQ{constructor(J){if(this.manager=J!==void 0?J:XY,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(Z,K){$.load(J,Z,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}KQ.DEFAULT_MATERIAL_NAME="__DEFAULT";var r7=new WeakMap;class $W extends KQ{constructor(J){super(J)}load(J,Q,$,Z){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let K=this,W=$$.get(`image:${J}`);if(W!==void 0){if(W.complete===!0)K.manager.itemStart(J),setTimeout(function(){if(Q)Q(W);K.manager.itemEnd(J)},0);else{let G=r7.get(W);if(G===void 0)G=[],r7.set(W,G);G.push({onLoad:Q,onError:Z})}return W}let H=Q6("img");function U(){if(X(),Q)Q(this);let G=r7.get(this)||[];for(let E=0;E<G.length;E++){let N=G[E];if(N.onLoad)N.onLoad(this)}r7.delete(this),K.manager.itemEnd(J)}function Y(G){if(X(),Z)Z(G);$$.remove(`image:${J}`);let E=r7.get(this)||[];for(let N=0;N<E.length;N++){let q=E[N];if(q.onError)q.onError(G)}r7.delete(this),K.manager.itemError(J),K.manager.itemEnd(J)}function X(){H.removeEventListener("load",U,!1),H.removeEventListener("error",Y,!1)}if(H.addEventListener("load",U,!1),H.addEventListener("error",Y,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return $$.add(`image:${J}`,H),K.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class z$ extends KQ{constructor(J){super(J)}load(J,Q,$,Z){let K=new nJ,W=new $W(this.manager);return W.setPriority(this.priority),W.setCache(this.cache),W.setCrossOrigin(this.crossOrigin),W.setPath(this.path),W.load(J,function(H){if(K.image=H,K.needsUpdate=!0,Q!==void 0)Q(K)},$,Z),K}}class WQ extends iJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new n0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class G6 extends WQ{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(iJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new n0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var _Z=new OJ,aH=new j,rH=new j;class C${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new OJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new X7,this._frameExtents=new Z0(1,1),this._viewportCount=1,this._viewports=[new LJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;aH.setFromMatrixPosition(J.matrixWorld),Q.position.copy(aH),rH.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(rH),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,Z){_Z.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(_Z,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=Z?Z.z/K.x:1,H=Z?Z.w/K.y:1,U=Z?Z.x/K.x:0,Y=Z?Z.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+U,0,0.5*H,0,0.5*H+Y,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+U,0,0.5*H,0,0.5*H+Y,0,0,0.5,0.5,0,0,0,1);Q.multiply(_Z)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var eQ=new j,J$=new V9,r9=new j;class _$ extends iJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new OJ,this.projectionMatrix=new OJ,this.projectionMatrixInverse=new OJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(eQ,J$,r9),r9.x===1&&r9.y===1&&r9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(eQ,J$,r9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let Z=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(eQ,J$,r9),r9.x===1&&r9.y===1&&r9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(eQ,J$,r9.set(1,1,1)).invert();return Z}clone(){return new this.constructor().copy(this)}}var j8=new j,tH=new Z0,eH=new Z0;class cJ extends _${constructor(J=50,Q=1,$=0.1,Z=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=Z,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=Y7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(w6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return Y7*2*Math.atan(Math.tan(w6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){j8.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(j8.x,j8.y).multiplyScalar(-J/j8.z),j8.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(j8.x,j8.y).multiplyScalar(-J/j8.z)}getViewSize(J,Q){return this.getViewBounds(J,tH,eH),Q.subVectors(eH,tH)}setViewOffset(J,Q,$,Z,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(w6*0.5*this.fov)/this.zoom,$=2*Q,Z=this.aspect*$,K=-0.5*Z,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:Y}=W;K+=W.offsetX*Z/U,Q-=W.offsetY*$/Y,Z*=W.width/U,$*=W.height/Y}let H=this.filmOffset;if(H!==0)K+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+Z,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class GY extends C${constructor(){super(new cJ(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,$=Y7*2*J.angle*this.focus,Z=this.mapSize.width/this.mapSize.height*this.aspect,K=J.distance||Q.far;if($!==Q.fov||Z!==Q.aspect||K!==Q.far)Q.fov=$,Q.aspect=Z,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class m8 extends WQ{constructor(J,Q,$=0,Z=Math.PI/3,K=0,W=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(iJ.DEFAULT_UP),this.updateMatrix(),this.target=new iJ,this.distance=$,this.angle=Z,this.penumbra=K,this.decay=W,this.map=null,this.shadow=new GY}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class NY extends C${constructor(){super(new cJ(90,1,0.5,500));this.isPointLightShadow=!0}}class d8 extends WQ{constructor(J,Q,$=0,Z=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=Z,this.shadow=new NY}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class ZW extends _${constructor(J=-1,Q=1,$=1,Z=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=Z,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,Z,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=Z,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,Z=(this.top+this.bottom)/2,K=$-J,W=$+J,H=Z+Q,U=Z-Q;if(this.view!==null&&this.view.enabled){let Y=(this.right-this.left)/this.view.fullWidth/this.zoom,X=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=Y*this.view.offsetX,W=K+Y*this.view.width,H-=X*this.view.offsetY,U=H-X*this.view.height}this.projectionMatrix.makeOrthographic(K,W,H,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var t7=-90,e7=1;class HQ extends iJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let Z=new cJ(t7,e7,J,Q);Z.layers=this.layers,this.add(Z);let K=new cJ(t7,e7,J,Q);K.layers=this.layers,this.add(K);let W=new cJ(t7,e7,J,Q);W.layers=this.layers,this.add(W);let H=new cJ(t7,e7,J,Q);H.layers=this.layers,this.add(H);let U=new cJ(t7,e7,J,Q);U.layers=this.layers,this.add(U);let Y=new cJ(t7,e7,J,Q);Y.layers=this.layers,this.add(Y)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,Z,K,W,H,U]=Q;for(let Y of Q)this.remove(Y);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),Z.up.set(0,1,0),Z.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),Z.up.set(0,-1,0),Z.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let Y of Q)this.add(Y),Y.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:Z}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,H,U,Y,X]=this.children,G=J.getRenderTarget(),E=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let F=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget($,0,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,1,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget($,2,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget($,4,Z),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),$.texture.mipmapsAutoUpdate=F,J.setRenderTarget($,5,Z),M&&J.autoClear===!1)J.clearDepth();J.render(Q,X),J.setRenderTarget(G,E,N),J.xr.enabled=q,$.texture.needsPMREMUpdate=!0}}class KW extends cJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var WW="\\[\\]\\.:\\/",T5=new RegExp("["+WW+"]","g"),HW="[^"+WW+"]",S5="[^"+WW.replace("\\.","")+"]",w5=/((?:WC+[\/:])*)/.source.replace("WC",HW),j5=/(WCOD+)?/.source.replace("WCOD",S5),v5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",HW),y5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",HW),f5=new RegExp("^"+w5+j5+v5+y5+"$"),b5=["material","materials","bones","map"],Q$=["__proto__","constructor","prototype"];class EY{constructor(J,Q,$){let Z=$||qJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,Z)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,Z=this._bindings[$];if(Z!==void 0)Z.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,K=$.length;Z!==K;++Z)$[Z].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class qJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||qJ.parseTrackName(Q),this.node=qJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new qJ(J,Q,$);else return new qJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(T5,"")}static parseTrackName(J){let Q=f5.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},Z=$.nodeName&&$.nodeName.lastIndexOf(".");if(Z!==void 0&&Z!==-1){let K=$.nodeName.substring(Z+1);if(b5.indexOf(K)!==-1)$.nodeName=$.nodeName.substring(0,Z),$.objectName=K}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(K){for(let W=0;W<K.length;W++){let H=K[W];if(H.name===Q||H.uuid===Q)return H;let U=$(H.children);if(U)return U}return null},Z=$(J.children);if(Z)return Z}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)J[Q++]=$[Z]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let Z=0,K=$.length;Z!==K;++Z)$[Z]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,Z=Q.propertyName,K=Q.propertyIndex;if(!J)J=qJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){d0("PropertyBinding: No target node found for track: "+this.path+".");return}if(Q$.includes($)||Q$.includes(Q.objectIndex)||Q$.includes(Z)||Q$.includes(K)){m0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let Y=Q.objectIndex;switch($){case"materials":if(!J.material){m0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){m0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){m0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let X=0;X<J.length;X++)if(J[X].name===Y){Y=X;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){m0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){m0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){m0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(Y!==void 0){if(J[Y]===void 0){m0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[Y]}}let W=J[Z];if(W===void 0){let Y=Q.nodeName;m0("PropertyBinding: Trying to update property for track: "+Y+"."+Z+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(K!==void 0){if(Z==="morphTargetInfluences"){if(!J.geometry){m0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){m0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(W[K]===void 0){m0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}U=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))U=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=Z;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}qJ.Composite=EY;qJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qJ.prototype.GetterByBindingType=[qJ.prototype._getValue_direct,qJ.prototype._getValue_array,qJ.prototype._getValue_arrayElement,qJ.prototype._getValue_toArray];qJ.prototype.SetterByBindingTypeAndVersioning=[[qJ.prototype._setValue_direct,qJ.prototype._setValue_direct_setNeedsUpdate,qJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qJ.prototype._setValue_array,qJ.prototype._setValue_array_setNeedsUpdate,qJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qJ.prototype._setValue_arrayElement,qJ.prototype._setValue_arrayElement_setNeedsUpdate,qJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qJ.prototype._setValue_fromArray,qJ.prototype._setValue_fromArray_setNeedsUpdate,qJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gD=new Float32Array(1);class qY{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,Z){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,Z)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,Z){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=$,K[3]=Z,this}}function UW(J,Q,$,Z){let K=x5(Z);switch($){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function x5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)d0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function fY(){let J=null,Q=!1,$=null,Z=null;function K(W,H){Z=J.requestAnimationFrame(K),$(W,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;Z=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(Z);Q=!1},setAnimationLoop:function(W){$=W},setContext:function(W){J=W}}}function l5(J){let Q=new WeakMap;function $(Y,X){let{array:G,usage:E}=Y,N=G.byteLength,q=J.createBuffer();J.bindBuffer(X,q),J.bufferData(X,G,E),Y.onUploadCallback();let F;if(G instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)F=J.HALF_FLOAT;else if(G instanceof Uint16Array)F=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)F=J.SHORT;else if(G instanceof Uint32Array)F=J.UNSIGNED_INT;else if(G instanceof Int32Array)F=J.INT;else if(G instanceof Int8Array)F=J.BYTE;else if(G instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:q,type:F,bytesPerElement:G.BYTES_PER_ELEMENT,version:Y.version,size:N}}function Z(Y,X,G){let{array:E,updateRanges:N}=X;if(J.bindBuffer(G,Y),N.length===0)J.bufferSubData(G,0,E);else{N.sort(K);let q=0;for(let F=1;F<N.length;F++){let M=N[q],D=N[F];if(D.start<=M.start+M.count+1)M.count=Math.max(M.count,D.start+D.count-M.start);else++q,N[q]=D}N.length=q+1;for(let F=0,M=N.length;F<M;F++){let D=N[F];J.bufferSubData(G,D.start*E.BYTES_PER_ELEMENT,E,D.start,D.count)}X.clearUpdateRanges()}X.onUploadCallback()}function K(Y,X){return Y.start-X.start}function W(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;return Q.get(Y)}function H(Y){if(Y.isInterleavedBufferAttribute)Y=Y.data;let X=Q.get(Y);if(X)J.deleteBuffer(X.buffer),Q.delete(Y)}function U(Y,X){if(Y.isInterleavedBufferAttribute)Y=Y.data;if(Y.isGLBufferAttribute){let E=Q.get(Y);if(!E||E.version<Y.version)Q.set(Y,{buffer:Y.buffer,type:Y.type,bytesPerElement:Y.elementSize,version:Y.version});return}let G=Q.get(Y);if(G===void 0)Q.set(Y,$(Y,X));else if(G.version<Y.version){if(G.size!==Y.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Z(G.buffer,Y,X),G.version=Y.version}}return{get:W,remove:H,update:U}}var c5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n5=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,s5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r5=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,t5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e5=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,JN=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,QN=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$N=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ZN=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,KN=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,WN=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,HN=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,UN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,YN=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XN=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,GN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,NN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,EN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qN=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,FN=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,DN=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ON=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,RN=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MN=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,LN=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VN="gl_FragColor = linearToOutputTexel( gl_FragColor );",BN=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IN=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,PN=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zN=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,CN=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_N=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,AN=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kN=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TN=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wN=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yN=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fN=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,bN=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hN=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pN=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mN=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dN=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,uN=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lN=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nN=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,sN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,JE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$E=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,UE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,XE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,GE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,FE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ME=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,VE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_E=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,AE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,TE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,SE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,W1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,X1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,N1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,E1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,D1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,L1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,e0={alphahash_fragment:c5,alphahash_pars_fragment:n5,alphamap_fragment:s5,alphamap_pars_fragment:i5,alphatest_fragment:o5,alphatest_pars_fragment:a5,aomap_fragment:r5,aomap_pars_fragment:t5,batching_pars_vertex:e5,batching_vertex:JN,begin_vertex:QN,beginnormal_vertex:$N,bsdfs:ZN,iridescence_fragment:KN,bumpmap_pars_fragment:WN,clipping_planes_fragment:HN,clipping_planes_pars_fragment:UN,clipping_planes_pars_vertex:YN,clipping_planes_vertex:XN,color_fragment:GN,color_pars_fragment:NN,color_pars_vertex:EN,color_vertex:qN,common:FN,defaultnormal_vertex:DN,displacementmap_pars_vertex:ON,displacementmap_vertex:RN,emissivemap_fragment:MN,emissivemap_pars_fragment:LN,colorspace_fragment:VN,colorspace_pars_fragment:BN,envmap_fragment:IN,envmap_common_pars_fragment:PN,envmap_pars_fragment:zN,envmap_pars_vertex:CN,envmap_physical_pars_fragment:bN,envmap_vertex:_N,fog_vertex:AN,fog_pars_vertex:kN,fog_fragment:TN,fog_pars_fragment:SN,gradientmap_pars_fragment:wN,lightmap_pars_fragment:jN,lights_lambert_fragment:vN,lights_lambert_pars_fragment:yN,lights_pars_begin:fN,lights_toon_fragment:xN,lights_toon_pars_fragment:hN,lights_phong_fragment:gN,lights_phong_pars_fragment:pN,lights_physical_fragment:mN,lights_physical_pars_fragment:dN,lights_fragment_begin:uN,lights_fragment_maps:lN,lights_fragment_end:cN,lightprobes_pars_fragment:nN,logdepthbuf_fragment:sN,logdepthbuf_pars_fragment:iN,logdepthbuf_pars_vertex:oN,logdepthbuf_vertex:aN,map_fragment:rN,map_pars_fragment:tN,map_particle_fragment:eN,map_particle_pars_fragment:JE,metalnessmap_fragment:QE,metalnessmap_pars_fragment:$E,morphinstance_vertex:ZE,morphcolor_vertex:KE,morphnormal_vertex:WE,morphtarget_pars_vertex:HE,morphtarget_vertex:UE,normal_fragment_begin:YE,normal_fragment_maps:XE,normal_pars_fragment:GE,normal_pars_vertex:NE,normal_vertex:EE,normalmap_pars_fragment:qE,clearcoat_normal_fragment_begin:FE,clearcoat_normal_fragment_maps:DE,clearcoat_pars_fragment:OE,iridescence_pars_fragment:RE,opaque_fragment:ME,packing:LE,premultiplied_alpha_fragment:VE,project_vertex:BE,dithering_fragment:IE,dithering_pars_fragment:PE,roughnessmap_fragment:zE,roughnessmap_pars_fragment:CE,shadowmap_pars_fragment:_E,shadowmap_pars_vertex:AE,shadowmap_vertex:kE,shadowmask_pars_fragment:TE,skinbase_vertex:SE,skinning_pars_vertex:wE,skinning_vertex:jE,skinnormal_vertex:vE,specularmap_fragment:yE,specularmap_pars_fragment:fE,tonemapping_fragment:bE,tonemapping_pars_fragment:xE,transmission_fragment:hE,transmission_pars_fragment:gE,uv_pars_fragment:pE,uv_pars_vertex:mE,uv_vertex:dE,worldpos_vertex:uE,background_vert:lE,background_frag:cE,backgroundCube_vert:nE,backgroundCube_frag:sE,cube_vert:iE,cube_frag:oE,depth_vert:aE,depth_frag:rE,distance_vert:tE,distance_frag:eE,equirect_vert:J1,equirect_frag:Q1,linedashed_vert:$1,linedashed_frag:Z1,meshbasic_vert:K1,meshbasic_frag:W1,meshlambert_vert:H1,meshlambert_frag:U1,meshmatcap_vert:Y1,meshmatcap_frag:X1,meshnormal_vert:G1,meshnormal_frag:N1,meshphong_vert:E1,meshphong_frag:q1,meshphysical_vert:F1,meshphysical_frag:D1,meshtoon_vert:O1,meshtoon_frag:R1,points_vert:M1,points_frag:L1,shadow_vert:V1,shadow_frag:B1,sprite_vert:I1,sprite_frag:P1};class S$ extends $9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},Z=[$,$,$,$,$,$];this.texture=new D$(Z),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},Z=new c9(5,5,5),K=new n9({name:"CubemapFromEquirect",uniforms:B7($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:Q9,blending:N7});K.uniforms.tEquirect.value=Q;let W=new zJ(Z,K),H=Q.minFilter;if(Q.minFilter===f8)Q.minFilter=k9;return new HQ(1,10,this).update(J,W),Q.minFilter=H,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,$=!0,Z=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,$,Z);J.setRenderTarget(K)}}class NW{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new HQ(1,10,null),this._boxMesh=new zJ(new c9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===E7||J.mapping===y8){if(this._cubemapMaterial===null)this._cubemapMaterial=DY(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=FY(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let Z=this._boxMesh,K=this._cubeCamera;Z.material=$,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,Z),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=DY(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=FY(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function T$(J,Q,$){return new S$(J,{minFilter:f8,generateMipmaps:Q,type:S9,colorSpace:PK,depthBuffer:$})}function E6(J,Q,$){return new n9({name:J,uniforms:Q,vertexShader:e0.cube_vert,fragmentShader:$,side:Q9,blending:N7,depthTest:!1,depthWrite:!1})}function FY(J){return E6(J+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function DY(J){return E6(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z1=256,OY=256,C1=512;class bY{constructor(J){this._cubeMapGenerator=new NW(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let Z=Q*9-1,K=(Z<0?Math.max(Z+1,0):Math.pow(2,Z))/64,W=Math.min(Math.max(c6(6/K),16),z1),H=Math.min(2*W,OY),U=2/H,Y=2/W,X=Math.max(Math.sqrt(Math.max(K*K-Y*Y/3-U*U/6,0)),0.25*Y);if($!==null&&$.width!==W)$.dispose(),$=null;if($===null)$=T$(W,!1,!1),$.texture.minFilter=k9;let G=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=_1();let E=this._blurMaterial.uniforms;return E.envMap.value=G.texture,E.falloff.value=-0.5/(X*X),E.level.value=Math.log2(G.width/H),E.sourceSize.value=H,E.radius.value=W>16?Math.ceil(4*X/U):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,Z=J.mapping===E7||J.mapping===y8?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(c6(Z),OY),C1);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=T$(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function _1(){return E6("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var L0={common:{diffuse:{value:new n0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new o0}},envmap:{envMap:{value:null},envMapRotation:{value:new o0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new o0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new o0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new o0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new o0},normalScale:{value:new Z0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new o0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new o0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new o0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new o0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new n0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new n0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0},uvTransform:{value:new o0}},sprite:{diffuse:{value:new n0(16777215)},opacity:{value:1},center:{value:new Z0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new o0},alphaMap:{value:null},alphaMapTransform:{value:new o0},alphaTest:{value:0}}},K8={basic:{uniforms:Z9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.fog]),vertexShader:e0.meshbasic_vert,fragmentShader:e0.meshbasic_frag},lambert:{uniforms:Z9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new n0(0)},envMapIntensity:{value:1}}]),vertexShader:e0.meshlambert_vert,fragmentShader:e0.meshlambert_frag},phong:{uniforms:Z9([L0.common,L0.specularmap,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,L0.lights,{emissive:{value:new n0(0)},specular:{value:new n0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:e0.meshphong_vert,fragmentShader:e0.meshphong_frag},standard:{uniforms:Z9([L0.common,L0.envmap,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.roughnessmap,L0.metalnessmap,L0.fog,L0.lights,{emissive:{value:new n0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:e0.meshphysical_vert,fragmentShader:e0.meshphysical_frag},toon:{uniforms:Z9([L0.common,L0.aomap,L0.lightmap,L0.emissivemap,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.gradientmap,L0.fog,L0.lights,{emissive:{value:new n0(0)}}]),vertexShader:e0.meshtoon_vert,fragmentShader:e0.meshtoon_frag},matcap:{uniforms:Z9([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,L0.fog,{matcap:{value:null}}]),vertexShader:e0.meshmatcap_vert,fragmentShader:e0.meshmatcap_frag},points:{uniforms:Z9([L0.points,L0.fog]),vertexShader:e0.points_vert,fragmentShader:e0.points_frag},dashed:{uniforms:Z9([L0.common,L0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:e0.linedashed_vert,fragmentShader:e0.linedashed_frag},depth:{uniforms:Z9([L0.common,L0.displacementmap]),vertexShader:e0.depth_vert,fragmentShader:e0.depth_frag},normal:{uniforms:Z9([L0.common,L0.bumpmap,L0.normalmap,L0.displacementmap,{opacity:{value:1}}]),vertexShader:e0.meshnormal_vert,fragmentShader:e0.meshnormal_frag},sprite:{uniforms:Z9([L0.sprite,L0.fog]),vertexShader:e0.sprite_vert,fragmentShader:e0.sprite_frag},background:{uniforms:{uvTransform:{value:new o0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:e0.background_vert,fragmentShader:e0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new o0}},vertexShader:e0.backgroundCube_vert,fragmentShader:e0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:e0.cube_vert,fragmentShader:e0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:e0.equirect_vert,fragmentShader:e0.equirect_frag},distance:{uniforms:Z9([L0.common,L0.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:e0.distance_vert,fragmentShader:e0.distance_frag},shadow:{uniforms:Z9([L0.lights,L0.fog,{color:{value:new n0(0)},opacity:{value:1}}]),vertexShader:e0.shadow_vert,fragmentShader:e0.shadow_frag}};K8.physical={uniforms:Z9([K8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new o0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new o0},clearcoatNormalScale:{value:new Z0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new o0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new o0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new o0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new o0},sheen:{value:0},sheenColor:{value:new n0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new o0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new o0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new o0},transmissionSamplerSize:{value:new Z0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new o0},attenuationDistance:{value:0},attenuationColor:{value:new n0(0)},specularColor:{value:new n0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new o0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new o0},anisotropyVector:{value:new Z0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new o0}}]),vertexShader:e0.meshphysical_vert,fragmentShader:e0.meshphysical_frag};var A$={r:0,b:0,g:0},A1=new OJ,xY=new o0;xY.set(-1,0,0,0,1,0,0,0,1);function k1(J,Q,$,Z,K,W){let H=new n0(0),U=K===!0?0:1,Y,X,G=null,E=0,N=null,q=new WeakMap,F=null;function M(z){let C=z.isScene===!0?z.background:null;if(C&&C.isTexture){let R=C.mapping;if((R===E7||R===y8||R===d6||R===u6)&&z.backgroundBlurriness>0&&C.isPMREMTexture===!1)C=D(z);else C=Q.get(C)}return C}function D(z){let C=z.background,R=q.get(z);if(R===void 0)R={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){R.texture.removeEventListener("dispose",R.onTextureDispose),R.texture=null,R.renderTarget.dispose(),R.renderTarget=null}},q.set(z,R);let I=z.backgroundBlurriness;if(R.texture!==C||R.version!==C.pmremVersion||R.blurriness!==I){let k=C.image;if(!(k&&(C.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;if(F===null)F=new bY(J);if(R.renderTarget=F.fromTexture(C,I,R.renderTarget),R.texture!==C){if(R.texture!==null)R.texture.removeEventListener("dispose",R.onTextureDispose);C.addEventListener("dispose",R.onTextureDispose),R.texture=C}R.version=C.pmremVersion,R.blurriness=I}return R.renderTarget.texture}function O(z){let C=!1,R=M(z);if(R===null)L(H,U);else if(R&&R.isColor)L(R,1),C=!0;let I=J.xr.getEnvironmentBlendMode();if(I==="additive")$.buffers.color.setClear(0,0,0,1,W);else if(I==="alpha-blend")$.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||C)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function B(z,C){let R=M(C);if(R&&R.isCubeTexture){if(X===void 0)X=new zJ(new c9(1,1,1),new n9({name:"BackgroundCubeMaterial",uniforms:B7(K8.backgroundCube.uniforms),vertexShader:K8.backgroundCube.vertexShader,fragmentShader:K8.backgroundCube.fragmentShader,side:Q9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),X.geometry.deleteAttribute("uv"),X.onBeforeRender=function(I,k,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(X.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Z.update(X);if(X.material.uniforms.envMap.value=R,X.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,X.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,X.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(C.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1)X.material.uniforms.backgroundRotation.value.premultiply(xY);if(X.material.toneMapped=HJ.getTransfer(R.colorSpace)!==RJ,G!==R||E!==R.version||N!==J.toneMapping)X.material.needsUpdate=!0,G=R,E=R.version,N=J.toneMapping;X.layers.enableAll(),z.unshift(X,X.geometry,X.material,0,0,null)}else if(R&&R.isTexture){if(Y===void 0)Y=new zJ(new TJ(2,2),new n9({name:"BackgroundMaterial",uniforms:B7(K8.background.uniforms),vertexShader:K8.background.vertexShader,fragmentShader:K8.background.fragmentShader,side:W6,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Object.defineProperty(Y.material,"map",{get:function(){return this.uniforms.t2D.value}}),Z.update(Y);if(Y.material.uniforms.t2D.value=R,Y.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,Y.material.toneMapped=HJ.getTransfer(R.colorSpace)!==RJ,R.matrixAutoUpdate===!0)R.updateMatrix();if(Y.material.uniforms.uvTransform.value.copy(R.matrix),G!==R||E!==R.version||N!==J.toneMapping)Y.material.needsUpdate=!0,G=R,E=R.version,N=J.toneMapping;Y.layers.enableAll(),z.unshift(Y,Y.geometry,Y.material,0,0,null)}}function L(z,C){z.getRGB(A$,uK(J)),$.buffers.color.setClear(A$.r,A$.g,A$.b,C,W)}function V(){if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(q=new WeakMap,F!==null)F.dispose(),F=null}return{getClearColor:function(){return H},setClearColor:function(z,C=1){H.set(z),U=C,L(H,U)},getClearAlpha:function(){return U},setClearAlpha:function(z){U=z,L(H,U)},render:O,addToRenderList:B,dispose:V}}function T1(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),Z={},K=N(null),W=K,H=!1;function U(w,h,y,x,u){let i=!1,g=E(w,x,y,h);if(W!==g)W=g,X(W.object);if(i=q(w,x,y,u),i)F(w,x,y,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(i||H){if(H=!1,V(w,h,y,x),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function Y(){return J.createVertexArray()}function X(w){return J.bindVertexArray(w)}function G(w){return J.deleteVertexArray(w)}function E(w,h,y,x){let u=x.wireframe===!0,i=Z[h.id];if(i===void 0)i={},Z[h.id]=i;let g=w.isInstancedMesh===!0?w.id:0,t=i[g];if(t===void 0)t={},i[g]=t;let c=t[y.id];if(c===void 0)c={},t[y.id]=c;let o=c[u];if(o===void 0)o=N(Y()),c[u]=o;return o}function N(w){let h=[],y=[],x=[];for(let u=0;u<$;u++)h[u]=0,y[u]=0,x[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:y,attributeDivisors:x,object:w,attributes:{},index:null}}function q(w,h,y,x){let u=W.attributes,i=h.attributes,g=0,t=y.getAttributes();for(let c in t)if(t[c].location>=0){let I0=u[c],E0=i[c];if(E0===void 0){if(c==="instanceMatrix"&&w.instanceMatrix)E0=w.instanceMatrix;if(c==="instanceColor"&&w.instanceColor)E0=w.instanceColor}if(I0===void 0)return!0;if(I0.attribute!==E0)return!0;if(E0&&I0.data!==E0.data)return!0;g++}if(W.attributesNum!==g)return!0;if(W.index!==x)return!0;return!1}function F(w,h,y,x){let u={},i=h.attributes,g=0,t=y.getAttributes();for(let c in t)if(t[c].location>=0){let I0=i[c];if(I0===void 0){if(c==="instanceMatrix"&&w.instanceMatrix)I0=w.instanceMatrix;if(c==="instanceColor"&&w.instanceColor)I0=w.instanceColor}let E0={};if(E0.attribute=I0,I0&&I0.data)E0.data=I0.data;u[c]=E0,g++}W.attributes=u,W.attributesNum=g,W.index=x}function M(){let w=W.newAttributes;for(let h=0,y=w.length;h<y;h++)w[h]=0}function D(w){O(w,0)}function O(w,h){let{newAttributes:y,enabledAttributes:x,attributeDivisors:u}=W;if(y[w]=1,x[w]===0)J.enableVertexAttribArray(w),x[w]=1;if(u[w]!==h)J.vertexAttribDivisor(w,h),u[w]=h}function B(){let{newAttributes:w,enabledAttributes:h}=W;for(let y=0,x=h.length;y<x;y++)if(h[y]!==w[y])J.disableVertexAttribArray(y),h[y]=0}function L(w,h,y,x,u,i,g){if(g===!0)J.vertexAttribIPointer(w,h,y,u,i);else J.vertexAttribPointer(w,h,y,x,u,i)}function V(w,h,y,x){M();let u=x.attributes,i=y.getAttributes(),g=h.defaultAttributeValues;for(let t in i){let c=i[t];if(c.location>=0){let o=u[t];if(o===void 0){if(t==="instanceMatrix"&&w.instanceMatrix)o=w.instanceMatrix;if(t==="instanceColor"&&w.instanceColor)o=w.instanceColor}if(o!==void 0){let{normalized:I0,itemSize:E0}=o,r=Q.get(o);if(r===void 0)continue;let{buffer:K0,type:C0,bytesPerElement:v0}=r,j0=C0===J.INT||C0===J.UNSIGNED_INT||o.gpuType===pZ;if(o.isInterleavedBufferAttribute){let U0=o.data,c0=U0.isInterleavedBuffer===!0?U0.stride:U0.itemSize,i0=o.offset;if(U0.isInstancedInterleavedBuffer||U0.isInstancedBufferAttribute){for(let g0=0;g0<c.locationSize;g0++)O(c.location+g0,U0.meshPerAttribute);if(w.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=U0.meshPerAttribute*U0.count}else for(let g0=0;g0<c.locationSize;g0++)D(c.location+g0);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let g0=0;g0<c.locationSize;g0++)L(c.location+g0,E0/c.locationSize,C0,I0,c0*v0,(i0+E0/c.locationSize*g0)*v0,j0)}else{if(o.isInstancedBufferAttribute){for(let U0=0;U0<c.locationSize;U0++)O(c.location+U0,o.meshPerAttribute);if(w.isInstancedMesh!==!0&&x._maxInstanceCount===void 0)x._maxInstanceCount=o.meshPerAttribute*o.count}else for(let U0=0;U0<c.locationSize;U0++)D(c.location+U0);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let U0=0;U0<c.locationSize;U0++)L(c.location+U0,E0/c.locationSize,C0,I0,E0*v0,E0/c.locationSize*U0*v0,j0)}}else if(g!==void 0){let I0=g[t];if(I0!==void 0)switch(I0.length){case 2:J.vertexAttrib2fv(c.location,I0);break;case 3:J.vertexAttrib3fv(c.location,I0);break;case 4:J.vertexAttrib4fv(c.location,I0);break;default:J.vertexAttrib1fv(c.location,I0)}}}}B()}function z(){k();for(let w in Z){let h=Z[w];for(let y in h){let x=h[y];for(let u in x){let i=x[u];for(let g in i)G(i[g].object),delete i[g];delete x[u]}}delete Z[w]}}function C(w){if(Z[w.id]===void 0)return;let h=Z[w.id];for(let y in h){let x=h[y];for(let u in x){let i=x[u];for(let g in i)G(i[g].object),delete i[g];delete x[u]}}delete Z[w.id]}function R(w){for(let h in Z){let y=Z[h];for(let x in y){let u=y[x];if(u[w.id]===void 0)continue;let i=u[w.id];for(let g in i)G(i[g].object),delete i[g];delete u[w.id]}}}function I(w){for(let h in Z){let y=Z[h],x=w.isInstancedMesh===!0?w.id:0,u=y[x];if(u===void 0)continue;for(let i in u){let g=u[i];for(let t in g)G(g[t].object),delete g[t];delete u[i]}if(delete y[x],Object.keys(y).length===0)delete Z[h]}}function k(){if(v(),H=!0,W===K)return;W=K,X(W.object)}function v(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:U,reset:k,resetDefaultState:v,dispose:z,releaseStatesOfGeometry:C,releaseStatesOfObject:I,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:D,disableUnusedAttributes:B}}function S1(J,Q,$){let Z;function K(Y){Z=Y}function W(Y,X){J.drawArrays(Z,Y,X),$.update(X,Z,1)}function H(Y,X,G){if(G===0)return;J.drawArraysInstanced(Z,Y,X,G),$.update(X,Z,G)}function U(Y,X,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Z,Y,0,X,0,G);let N=0;for(let q=0;q<G;q++)N+=X[q];$.update(N,Z,1)}this.setMode=K,this.render=W,this.renderInstances=H,this.renderMultiDraw=U}function w1(J,Q,$,Z){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let R=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function H(R){if(R!==O8&&Z.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(R){let I=R===S9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(R!==l9&&R!==T9&&!I&&Z.convert(R)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function Y(R){if(R==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";R="mediump"}if(R==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let X=$.precision!==void 0?$.precision:"highp",G=Y(X);if(G!==X)d0("WebGLRenderer:",X,"not supported, using",G,"instead."),X=G;let E=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=$.logarithmicDepthBuffer===!0&&E===!1;if($.reversedDepthBuffer===!0&&E===!1)d0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&E===!0)d0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),L=J.getParameter(J.MAX_VARYING_VECTORS),V=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),z=J.getParameter(J.MAX_SAMPLES),C=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:Y,textureFormatReadable:H,textureTypeReadable:U,precision:X,logarithmicDepthBuffer:N,reversedDepthBuffer:E,maxTextures:q,maxVertexTextures:F,maxTextureSize:M,maxCubemapSize:D,maxAttributes:O,maxVertexUniforms:B,maxVaryings:L,maxFragmentUniforms:V,maxSamples:z,samples:C}}function j1(J){let Q=this,$=null,Z=0,K=!1,W=!1,H=new t9,U=new o0,Y={value:null,needsUpdate:!1};this.uniform=Y,this.numPlanes=0,this.numIntersection=0,this.init=function(E,N){let q=E.length!==0||N||Z!==0||K;return K=N,Z=E.length,q},this.beginShadows=function(){W=!0,G(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(E,N){$=G(E,N,0)},this.setState=function(E,N,q){let{clippingPlanes:F,clipIntersection:M,clipShadows:D}=E,O=J.get(E);if(!K||F===null||F.length===0||W&&!D)if(W)G(null);else X();else{let B=W?0:Z,L=B*4,V=O.clippingState||null;Y.value=V,V=G(F,N,L,q);for(let z=0;z!==L;++z)V[z]=$[z];O.clippingState=V,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=B}};function X(){if(Y.value!==$)Y.value=$,Y.needsUpdate=Z>0;Q.numPlanes=Z,Q.numIntersection=0}function G(E,N,q,F){let M=E!==null?E.length:0,D=null;if(M!==0){if(D=Y.value,F!==!0||D===null){let O=q+M*4,B=N.matrixWorldInverse;if(U.getNormalMatrix(B),D===null||D.length<O)D=new Float32Array(O);for(let L=0,V=q;L!==M;++L,V+=4)H.copy(E[L]).applyMatrix4(B,U),H.normal.toArray(D,V),D[V+3]=H.constant}Y.value=D,Y.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,D}}var RY=256,v1=3,y1=20,hY=256,gY=16,f1=3,b1=new j,x1=new n0;class N6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new NW(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,Z=100,K={}){let{size:W=256,position:H=b1}=K,U=this._renderer;this._setSize(W);let Y=this._allocateTarget(),X=this._getSourceTarget(!0);if(Q>0)X.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:E,autoClearDepth:N,autoClearStencil:q}=U,F=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,F===null)J.background=U.getClearColor(x1);let M=new HQ($,Z,X);if(M.position.copy(H),M.update(U,J),U.autoClear=G,U.autoClearColor=E,U.autoClearDepth=N,U.autoClearStencil=q,J.background=F,Q>0)X.texture.mipmapsAutoUpdate=!0,this._blur(Y,Q);return this._applyPMREM(Y),Y}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(RY,c6(J))}_fromTexture(J,Q){if(J.mapping===E7||J.mapping===y8)this._setSize(J.image.length===0?RY:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=T$(J,!1,!1),$=Math.log2(J)-v1;for(let Z=0;Z<=$;Z++)Q.texture.mipmaps.push({width:J>>Z,height:J>>Z});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=T$(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=h1(),this._integrationMaterial=g1();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,Z=this._ggxMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/gY);for(let W=0;W<=$;W++){let H=N6.lodToRoughness(W,$);if(W>$-f1)K.roughness.value=H,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let U=H>0?Math.log2(Q)+0.5*Math.log2(6/(hY*Math.pow(H,4)))+0.5:0;Z.roughness.value=H,Z.lodBias.value=U,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=p1();let $=this._blurMaterial,Z=$.uniforms,K=this._sourceTarget;Z.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,Z.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,$),Z.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,$)}}function h1(){return E6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hY}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function g1(){return E6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gY}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function p1(){return E6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function m1(J){let Q=new WeakMap,$=new WeakMap,Z=null;function K(N,q=!1){if(N===null||N===void 0)return null;if(q)return H(N);return W(N)}function W(N){if(N&&N.isTexture){let q=N.mapping;if(q===d6||q===u6)if(Q.has(N)){let F=Q.get(N).texture;return U(F,N.mapping)}else{let F=N.image;if(F&&F.height>0){let M=new S$(F.height);return M.fromEquirectangularTexture(J,N),Q.set(N,M),N.addEventListener("dispose",X),U(M.texture,N.mapping)}else return null}}return N}function H(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let q=N.mapping,F=q===d6||q===u6,M=q===E7||q===y8;if(F||M){let D=$.get(N),O=D!==void 0?D.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==O){if(Z===null)Z=new N6(J);return D=F?Z.fromEquirectangular(N,D):Z.fromCubemap(N,D),D.texture.pmremVersion=N.pmremVersion,$.set(N,D),D.texture}else if(D!==void 0)return D.texture;else{let B=N.image;if(F&&B&&B.height>0||M&&B&&Y(B)){if(Z===null)Z=new N6(J);return D=F?Z.fromEquirectangular(N):Z.fromCubemap(N),D.texture.pmremVersion=N.pmremVersion,$.set(N,D),N.addEventListener("dispose",G),D.texture}else return null}}}return N}function U(N,q){if(q===d6)N.mapping=E7;else if(q===u6)N.mapping=y8;return N}function Y(N){let q=0,F=6;for(let M=0;M<F;M++)if(N[M]!==void 0)q++;return q===F}function X(N){let q=N.target;q.removeEventListener("dispose",X);let F=Q.get(q);if(F!==void 0)Q.delete(q),F.dispose()}function G(N){let q=N.target;q.removeEventListener("dispose",G);let F=$.get(q);if(F!==void 0)$.delete(q),F.dispose()}function E(){if(Q=new WeakMap,$=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:K,dispose:E}}function d1(J){let Q={};function $(Z){if(Q[Z]!==void 0)return Q[Z];let K=J.getExtension(Z);return Q[Z]=K,K}return{has:function(Z){return $(Z)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(Z){let K=$(Z);if(K===null)A9("WebGLRenderer: "+Z+" extension not supported.");return K}}}function u1(J,Q,$,Z){let K={},W=new WeakMap,H=new FinalizationRegistry((F)=>delete K[F]);function U(F){Y(F.target)}function Y(F){if(F.index!==null)Q.remove(F.index);for(let D in F.attributes)Q.remove(F.attributes[D]);F.removeEventListener("dispose",U),delete K[F.id],H.unregister(F);let M=W.get(F);if(M)Q.remove(M),W.delete(F);if(Z.releaseStatesOfGeometry(F),F.isInstancedBufferGeometry===!0)delete F._maxInstanceCount;$.memory.geometries--}function X(F,M){if(K[M.id]!==void 0)return M;return M.addEventListener("dispose",U),K[M.id]=new WeakRef(M),H.register(M,M.id,M),$.memory.geometries++,M}function G(F){let M=F.attributes;for(let D in M)Q.update(M[D],J.ARRAY_BUFFER)}function E(F){let M=F.index,D=F.attributes.position,O=0;if(D===void 0)return;let B=M!==null?M.count:D.count-1,V=new(D.count>=65535?a6:o6)(Math.ceil(B/3)*6,1),z=V.array;if(M!==null){let R=M.array;O=M.version;for(let I=0,k=0;I<B;I+=3){let v=R[I+0],w=R[I+1],h=R[I+2];z[k++]=v,z[k++]=w,z[k++]=w,z[k++]=h,z[k++]=h,z[k++]=v}}else{O=D.version;for(let R=0,I=0;R<B;R+=3){let k=R+0,v=R+1,w=R+2;z[I++]=k,z[I++]=v,z[I++]=v,z[I++]=w,z[I++]=w,z[I++]=k}}V.version=O;let C=W.get(F);if(C)Q.remove(C);W.set(F,V)}function N(F){let M=W.get(F);if(M){let D=F.index;if(D!==null){if(M.version<D.version)E(F)}}else E(F);return W.get(F)}function q(){for(let F in K){let M=K[F].deref();if(M!==void 0)Y(M)}}return{get:X,update:G,getWireframeAttribute:N,dispose:q}}function l1(J,Q,$){let Z;function K(E){Z=E}let W,H;function U(E){W=E.type,H=E.bytesPerElement}function Y(E,N){J.drawElements(Z,N,W,E*H),$.update(N,Z,1)}function X(E,N,q){if(q===0)return;J.drawElementsInstanced(Z,N,W,E*H,q),$.update(N,Z,q)}function G(E,N,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Z,N,0,W,E,0,q);let M=0;for(let D=0;D<q;D++)M+=N[D];$.update(M,Z,1)}this.setMode=K,this.setIndex=U,this.render=Y,this.renderInstances=X,this.renderMultiDraw=G}function c1(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function Z(W,H,U){switch($.calls++,H){case J.TRIANGLES:$.triangles+=U*(W/3);break;case J.LINES:$.lines+=U*(W/2);break;case J.LINE_STRIP:$.lines+=U*(W-1);break;case J.LINE_LOOP:$.lines+=U*W;break;case J.POINTS:$.points+=U*W;break;default:m0("WebGLInfo: Unknown draw mode:",H);break}}function K(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:K,update:Z}}function n1(J,Q,$){let Z=new WeakMap,K=new LJ;function W(H,U,Y){let X=H.morphTargetInfluences,G=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,E=G!==void 0?G.length:0,N=Z.get(U);if(N===void 0||N.count!==E){let k=function(){R.dispose(),Z.delete(U),U.removeEventListener("dispose",k)};if(N!==void 0)N.texture.dispose();let q=U.morphAttributes.position!==void 0,F=U.morphAttributes.normal!==void 0,M=U.morphAttributes.color!==void 0,D=U.morphAttributes.position||[],O=U.morphAttributes.normal||[],B=U.morphAttributes.color||[],L=0;if(q===!0)L=1;if(F===!0)L=2;if(M===!0)L=3;let V=U.attributes.position.count*L,z=1;if(V>Q.maxTextureSize)z=Math.ceil(V/Q.maxTextureSize),V=Q.maxTextureSize;let C=new Float32Array(V*z*4*E),R=new E$(C,V,z,E);R.type=T9,R.needsUpdate=!0;let I=L*4;for(let v=0;v<E;v++){let w=D[v],h=O[v],y=B[v],x=V*z*4*v;for(let u=0;u<w.count;u++){let i=u*I;if(q===!0)K.fromBufferAttribute(w,u),C[x+i+0]=K.x,C[x+i+1]=K.y,C[x+i+2]=K.z,C[x+i+3]=0;if(F===!0)K.fromBufferAttribute(h,u),C[x+i+4]=K.x,C[x+i+5]=K.y,C[x+i+6]=K.z,C[x+i+7]=0;if(M===!0)K.fromBufferAttribute(y,u),C[x+i+8]=K.x,C[x+i+9]=K.y,C[x+i+10]=K.z,C[x+i+11]=y.itemSize===4?K.w:1}}N={count:E,texture:R,size:new Z0(V,z)},Z.set(U,N),U.addEventListener("dispose",k)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)Y.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let q=0;for(let M=0;M<X.length;M++)q+=X[M];let F=U.morphTargetsRelative?1:1-q;Y.getUniforms().setValue(J,"morphTargetBaseInfluence",F),Y.getUniforms().setValue(J,"morphTargetInfluences",X)}Y.getUniforms().setValue(J,"morphTargetsTexture",N.texture,$),Y.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:W}}function s1(J,Q,$,Z,K){let W=new WeakMap;function H(X){let G=K.render.frame,E=X.geometry,N=Q.get(X,E);if(W.get(N)!==G)Q.update(N),W.set(N,G);if(X.isInstancedMesh){if(X.hasEventListener("dispose",Y)===!1)X.addEventListener("dispose",Y);if(W.get(X)!==G){if($.update(X.instanceMatrix,J.ARRAY_BUFFER),X.instanceColor!==null)$.update(X.instanceColor,J.ARRAY_BUFFER);W.set(X,G)}}if(X.isSkinnedMesh){let q=X.skeleton;if(W.get(q)!==G)q.update(),W.set(q,G)}return N}function U(){W=new WeakMap}function Y(X){let G=X.target;if(G.removeEventListener("dispose",Y),Z.releaseStatesOfObject(G),$.remove(G.instanceMatrix),G.instanceColor!==null)$.remove(G.instanceColor)}return{update:H,dispose:U}}var i1={[vZ]:"LINEAR_TONE_MAPPING",[yZ]:"REINHARD_TONE_MAPPING",[fZ]:"CINEON_TONE_MAPPING",[bZ]:"ACES_FILMIC_TONE_MAPPING",[m6]:"AGX_TONE_MAPPING",[hZ]:"NEUTRAL_TONE_MAPPING",[xZ]:"CUSTOM_TONE_MAPPING"};function o1(J,Q,$,Z,K,W){let H=new $9(Q,$,{type:J,depthBuffer:K,stencilBuffer:W,samples:Z?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,Y=null,X=null,G=new PJ;G.setAttribute("position",new u0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new u0([0,2,0,0,2,0],2));let E=new lK({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),N=new zJ(G,E),q=new ZW(-1,1,1,-1,0,1),F=null,M=null,D=!1,O,B=null,L=[],V=!1,z=performance.now();this.setSize=function(C,R){if(H.setSize(C,R),U!==null)U.setSize(C,R);if(Y!==null)Y.setSize(C,R);for(let I=0;I<L.length;I++){let k=L[I];if(k.setSize)k.setSize(C,R)}},this.setEffects=function(C){L=C,V=L.length>0&&L[0].isRenderPass===!0;let{width:R,height:I}=H;if(L.length>0&&U===null)U=new $9(R,I,{type:S9,depthBuffer:!1,stencilBuffer:!1}),Y=new $9(R,I,{type:S9,depthBuffer:!1,stencilBuffer:!1});let k=K===!0&&L.some((v)=>v.needsDepthTexture===!0);if(k!==(H.depthTexture!==null)){if(k===!0&&X===null){if(X=new g8(R,I),W===!0)X.format=R8,X.type=q7}H.dispose(),H.depthTexture=k?X:null,H.resolveDepthBuffer=k,H.storeMultisampledDepthBuffer=k}for(let v=0;v<L.length;v++){let w=L[v];if(w.setSize)w.setSize(R,I);if(k&&w.needsDepthTexture===!0&&w.setDepthTexture)w.setDepthTexture(X)}},this.begin=function(C,R){if(D)return!1;if(C.toneMapping===J8&&L.length===0)return!1;if(B=R,R!==null){let{width:I,height:k}=R;if(H.width!==I||H.height!==k)this.setSize(I,k)}if(V===!1)C.setRenderTarget(H);return O=C.toneMapping,C.toneMapping=J8,!0},this.hasRenderPass=function(){return V},this.end=function(C){C.toneMapping=O,D=!0;let R=performance.now(),I=(R-z)/1000;z=R;let k=H,v=U;for(let w=0;w<L.length;w++){let h=L[w];if(h.enabled===!1)continue;if(h.render(C,v,k,I),h.needsSwap!==!1)k=v,v=v===U?Y:U}if(F!==C.outputColorSpace||M!==C.toneMapping){if(F=C.outputColorSpace,M=C.toneMapping,E.defines={},HJ.getTransfer(F)===RJ)E.defines.SRGB_TRANSFER="";let w=i1[M];if(w)E.defines[w]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=k.texture,C.setRenderTarget(B),C.render(N,q),B=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(H.dispose(),U!==null)U.dispose();if(Y!==null)Y.dispose();if(X!==null)X.dispose();G.dispose(),E.dispose()}}var pY=new nJ,mY=new g8(1,1),dY=new O$(1),uY=new E$,lY=new fK,cY=new D$,MY=[],LY=[],VY=new Float32Array(16),BY=new Float32Array(9),IY=new Float32Array(4);function q6(J,Q,$){let Z=J[0];if(Z<=0||Z>0)return J;let K=Q*$,W=MY[K];if(W===void 0)W=new Float32Array(K),MY[K]=W;if(Q!==0){Z.toArray(W,0);for(let H=1,U=0;H!==Q;++H)U+=$,J[H].toArray(W,U)}return W}function mJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,Z=J.length;$<Z;$++)if(J[$]!==Q[$])return!1;return!0}function dJ(J,Q){for(let $=0,Z=Q.length;$<Z;$++)J[$]=Q[$]}function w$(J,Q){let $=LY[Q];if($===void 0)$=new Int32Array(Q),LY[Q]=$;for(let Z=0;Z!==Q;++Z)$[Z]=J.allocateTextureUnit();return $}function a1(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function r1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(mJ($,Q))return;J.uniform2fv(this.addr,Q),dJ($,Q)}}function t1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(mJ($,Q))return;J.uniform3fv(this.addr,Q),dJ($,Q)}}function e1(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(mJ($,Q))return;J.uniform4fv(this.addr,Q),dJ($,Q)}}function Jq(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(mJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),dJ($,Q)}else{if(mJ($,Z))return;IY.set(Z),J.uniformMatrix2fv(this.addr,!1,IY),dJ($,Z)}}function Qq(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(mJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),dJ($,Q)}else{if(mJ($,Z))return;BY.set(Z),J.uniformMatrix3fv(this.addr,!1,BY),dJ($,Z)}}function $q(J,Q){let $=this.cache,Z=Q.elements;if(Z===void 0){if(mJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),dJ($,Q)}else{if(mJ($,Z))return;VY.set(Z),J.uniformMatrix4fv(this.addr,!1,VY),dJ($,Z)}}function Zq(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function Kq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(mJ($,Q))return;J.uniform2iv(this.addr,Q),dJ($,Q)}}function Wq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(mJ($,Q))return;J.uniform3iv(this.addr,Q),dJ($,Q)}}function Hq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(mJ($,Q))return;J.uniform4iv(this.addr,Q),dJ($,Q)}}function Uq(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function Yq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(mJ($,Q))return;J.uniform2uiv(this.addr,Q),dJ($,Q)}}function Xq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(mJ($,Q))return;J.uniform3uiv(this.addr,Q),dJ($,Q)}}function Gq(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(mJ($,Q))return;J.uniform4uiv(this.addr,Q),dJ($,Q)}}function j$(J){if(J.version===0)J.compareFunction=AK,J.needsUpdate=!0;return J}function Nq(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=j$(mY);else W=pY;$.setTexture2D(Q||W,K)}function Eq(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture3D(Q||lY,K)}function qq(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=j$(dY);else W=cY;$.setTextureCube(Q||W,K)}function Fq(J,Q,$){let Z=this.cache,K=$.allocateTextureUnit();if(Z[0]!==K)J.uniform1i(this.addr,K),Z[0]=K;$.setTexture2DArray(Q||uY,K)}function Dq(J){switch(J){case 5126:return a1;case 35664:return r1;case 35665:return t1;case 35666:return e1;case 35674:return Jq;case 35675:return Qq;case 35676:return $q;case 5124:case 35670:return Zq;case 35667:case 35671:return Kq;case 35668:case 35672:return Wq;case 35669:case 35673:return Hq;case 5125:return Uq;case 36294:return Yq;case 36295:return Xq;case 36296:return Gq;case 35678:case 36198:case 36298:case 36306:case 35682:return Nq;case 35679:case 36299:case 36307:return Eq;case 35680:case 36300:case 36308:case 36293:return qq;case 36289:case 36303:case 36311:case 36292:return Fq}}function Oq(J,Q){J.uniform1fv(this.addr,Q)}function Rq(J,Q){let $=q6(Q,this.size,2);J.uniform2fv(this.addr,$)}function Mq(J,Q){let $=q6(Q,this.size,3);J.uniform3fv(this.addr,$)}function Lq(J,Q){let $=q6(Q,this.size,4);J.uniform4fv(this.addr,$)}function Vq(J,Q){let $=q6(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function Bq(J,Q){let $=q6(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function Iq(J,Q){let $=q6(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function Pq(J,Q){J.uniform1iv(this.addr,Q)}function zq(J,Q){J.uniform2iv(this.addr,Q)}function Cq(J,Q){J.uniform3iv(this.addr,Q)}function _q(J,Q){J.uniform4iv(this.addr,Q)}function Aq(J,Q){J.uniform1uiv(this.addr,Q)}function kq(J,Q){J.uniform2uiv(this.addr,Q)}function Tq(J,Q){J.uniform3uiv(this.addr,Q)}function Sq(J,Q){J.uniform4uiv(this.addr,Q)}function wq(J,Q,$){let Z=this.cache,K=Q.length,W=w$($,K);if(!mJ(Z,W))J.uniform1iv(this.addr,W),dJ(Z,W);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=j$(mY);else H=pY;for(let U=0;U!==K;++U)$.setTexture2D(Q[U]||H,W[U])}function jq(J,Q,$){let Z=this.cache,K=Q.length,W=w$($,K);if(!mJ(Z,W))J.uniform1iv(this.addr,W),dJ(Z,W);for(let H=0;H!==K;++H)$.setTexture3D(Q[H]||lY,W[H])}function vq(J,Q,$){let Z=this.cache,K=Q.length,W=w$($,K);if(!mJ(Z,W))J.uniform1iv(this.addr,W),dJ(Z,W);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=j$(dY);else H=cY;for(let U=0;U!==K;++U)$.setTextureCube(Q[U]||H,W[U])}function yq(J,Q,$){let Z=this.cache,K=Q.length,W=w$($,K);if(!mJ(Z,W))J.uniform1iv(this.addr,W),dJ(Z,W);for(let H=0;H!==K;++H)$.setTexture2DArray(Q[H]||uY,W[H])}function fq(J){switch(J){case 5126:return Oq;case 35664:return Rq;case 35665:return Mq;case 35666:return Lq;case 35674:return Vq;case 35675:return Bq;case 35676:return Iq;case 5124:case 35670:return Pq;case 35667:case 35671:return zq;case 35668:case 35672:return Cq;case 35669:case 35673:return _q;case 5125:return Aq;case 36294:return kq;case 36295:return Tq;case 36296:return Sq;case 35678:case 36198:case 36298:case 36306:case 35682:return wq;case 35679:case 36299:case 36307:return jq;case 35680:case 36300:case 36308:case 36293:return vq;case 36289:case 36303:case 36311:case 36292:return yq}}class nY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=Dq(Q.type)}}class sY{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=fq(Q.type)}}class iY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let Z=this.seq;for(let K=0,W=Z.length;K!==W;++K){let H=Z[K];H.setValue(J,Q[H.id],$)}}}var YW=/(\w+)(\])?(\[|\.)?/g;function PY(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function bq(J,Q,$){let Z=J.name,K=Z.length;YW.lastIndex=0;while(!0){let W=YW.exec(Z),H=YW.lastIndex,U=W[1],Y=W[2]==="]",X=W[3];if(Y)U=U|0;if(X===void 0||X==="["&&H+2===K){PY($,X===void 0?new nY(U,J,Q):new sY(U,J,Q));break}else{let E=$.map[U];if(E===void 0)E=new iY(U),PY($,E);$=E}}}class XQ{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<$;++W){let H=J.getActiveUniform(Q,W),U=J.getUniformLocation(Q,H.name);bq(H,U,this)}let Z=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)Z.push(W);else K.push(W);if(Z.length>0)this.seq=Z.concat(K)}setValue(J,Q,$,Z){let K=this.map[Q];if(K!==void 0)K.setValue(J,$,Z)}setOptional(J,Q,$){let Z=Q[$];if(Z!==void 0)this.setValue(J,$,Z)}static upload(J,Q,$,Z){for(let K=0,W=Q.length;K!==W;++K){let H=Q[K],U=$[H.id];if(U.needsUpdate!==!1)H.setValue(J,U.value,Z)}}static seqWithValue(J,Q){let $=[];for(let Z=0,K=J.length;Z!==K;++Z){let W=J[Z];if(W.id in Q)$.push(W)}return $}}function zY(J,Q,$){let Z=J.createShader(Q);return J.shaderSource(Z,$),J.compileShader(Z),Z}var xq=37297,hq=0;function gq(J,Q){let $=J.split(`
`),Z=[],K=Math.max(Q-6,0),W=Math.min(Q+6,$.length);for(let H=K;H<W;H++){let U=H+1;Z.push(`${U===Q?">":" "} ${U}: ${$[H]}`)}return Z.join(`
`)}var CY=new o0;function pq(J){HJ._getMatrix(CY,HJ.workingColorSpace,J);let Q=`mat3( ${CY.elements.map(($)=>$.toFixed(4))} )`;switch(HJ.getTransfer(J)){case zK:return[Q,"LinearTransferOETF"];case RJ:return[Q,"sRGBTransferOETF"];default:return d0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function _Y(J,Q,$){let Z=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if(Z&&W==="")return"";let H=/ERROR: 0:(\d+)/.exec(W);if(H){let U=parseInt(H[1]);return $.toUpperCase()+`

`+W+`

`+gq(J.getShaderSource(Q),U)}else return W}function mq(J,Q){let $=pq(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dq={[vZ]:"Linear",[yZ]:"Reinhard",[fZ]:"Cineon",[bZ]:"ACESFilmic",[m6]:"AgX",[hZ]:"Neutral",[xZ]:"Custom"};function uq(J,Q){let $=dq[Q];if($===void 0)return d0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var k$=new j;function lq(){HJ.getLuminanceCoefficients(k$);let J=k$.x.toFixed(4),Q=k$.y.toFixed(4),$=k$.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function cq(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(YQ).join(`
`)}function nq(J){let Q=[];for(let $ in J){let Z=J[$];if(Z===!1)continue;Q.push("#define "+$+" "+Z)}return Q.join(`
`)}function sq(J,Q){let $={},Z=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<Z;K++){let W=J.getActiveAttrib(Q,K),H=W.name,U=1;if(W.type===J.FLOAT_MAT2)U=2;if(W.type===J.FLOAT_MAT3)U=3;if(W.type===J.FLOAT_MAT4)U=4;$[H]={type:W.type,location:J.getAttribLocation(Q,H),locationSize:U}}return $}function YQ(J){return J!==""}function AY(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function kY(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var iq=/^[ \t]*#include +<([\w\d./]+)>/gm;function GW(J){return J.replace(iq,oq)}function oq(J,Q){let $=e0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return GW($)}var aq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function TY(J){return J.replace(aq,rq)}function rq(J,Q,$,Z){let K="";for(let W=parseInt(Q);W<parseInt($);W++)K+=Z.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function SY(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var tq={[h6]:"SHADOWMAP_TYPE_PCF",[v8]:"SHADOWMAP_TYPE_VSM"};function eq(J){return tq[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JF={[y8]:"ENVMAP_MODE_REFRACTION"};function QF(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return JF[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $F={[wU]:"ENVMAP_BLENDING_MULTIPLY",[jU]:"ENVMAP_BLENDING_MIX",[vU]:"ENVMAP_BLENDING_ADD"};function ZF(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return $F[J.combine]||"ENVMAP_BLENDING_NONE"}function KF(J,Q,$,Z){let K=J.getContext(),W=$.defines,H=$.vertexShader,U=$.fragmentShader,Y=eq($),X=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=QF($),E=ZF($),N=cq($),q=nq(W),F=K.createProgram(),M,D,O=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(YQ).join(`
`),M.length>0)M+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q].filter(YQ).join(`
`),D.length>0)D+=`
`}else M=[SY($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+G:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(YQ).join(`
`),D=[SY($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,q,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+X:"",$.envMap?"#define "+G:"",$.envMap?"#define "+E:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+Y:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==J8?"#define TONE_MAPPING":"",$.toneMapping!==J8?e0.tonemapping_pars_fragment:"",$.toneMapping!==J8?uq("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",e0.colorspace_pars_fragment,mq("linearToOutputTexel",$.outputColorSpace),lq(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(YQ).join(`
`);if(H=GW(H),H=AY(H,$),H=kY(H,$),U=GW(U),U=AY(U,$),U=kY(U,$),H=TY(H),U=TY(U),$.isRawShaderMaterial!==!0)O=`#version 300 es
`,M=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,D=["#define varying in",$.glslVersion===kK?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===kK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let B=O+M+H,L=O+D+U,V=zY(K,K.VERTEX_SHADER,B),z=zY(K,K.FRAGMENT_SHADER,L);if(K.attachShader(F,V),K.attachShader(F,z),$.index0AttributeName!==void 0)K.bindAttribLocation(F,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)K.bindAttribLocation(F,0,"position");K.linkProgram(F);function C(v){if(J.debug.checkShaderErrors){let w=K.getProgramInfoLog(F)||"",h=K.getShaderInfoLog(V)||"",y=K.getShaderInfoLog(z)||"",x=w.trim(),u=h.trim(),i=y.trim(),g=!0,t=!0;if(K.getProgramParameter(F,K.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,F,V,z);else{let c=_Y(K,V,"vertex"),o=_Y(K,z,"fragment");m0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(F,K.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+x+`
`+c+`
`+o)}else if(x!=="")d0("WebGLProgram: Program Info Log:",x);else if(u===""||i==="")t=!1;if(t)v.diagnostics={runnable:g,programLog:x,vertexShader:{log:u,prefix:M},fragmentShader:{log:i,prefix:D}}}K.deleteShader(V),K.deleteShader(z),R=new XQ(K,F),I=sq(K,F)}let R;this.getUniforms=function(){if(R===void 0)C(this);return R};let I;this.getAttributes=function(){if(I===void 0)C(this);return I};let k=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(k===!1)k=K.getProgramParameter(F,xq);return k},this.destroy=function(){Z.releaseStatesOfProgram(this),K.deleteProgram(F),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=hq++,this.cacheKey=Q,this.usedTimes=1,this.program=F,this.vertexShader=V,this.fragmentShader=z,this}var WF=0;class oY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let Z=this._getShaderCacheForMaterial(J);if(Z.has(Q)===!1)Z.add(Q),Q.usedTimes++;if(Z.has($)===!1)Z.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new aY(J),Q.set(J,$);return $}}class aY{constructor(J){this.id=WF++,this.code=J,this.usedTimes=0}}function HF(J){return J===D7||J===G$||J===N$}function UF(J,Q,$,Z,K,W){let H=new q$,U=new oY,Y=new Set,X=[],G=new Map,E=Z.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function q(R){if(Y.add(R),R===0)return"uv";return`uv${R}`}function F(R,I,k,v,w,h){let y=v.fog,x=w.geometry,u=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?v.environment:null,i=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,g=Q.get(R.envMap||u,i),t=N[R.type],c=Z.precision;if(R.precision!==null){if(c=Z.getMaxPrecision(R.precision),c!==R.precision)d0("WebGLProgram.getParameters:",R.precision,"not supported, using",c,"instead.")}let o=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,I0=o!==void 0?o.length:0,E0=0;if(x.morphAttributes.position!==void 0)E0=1;if(x.morphAttributes.normal!==void 0)E0=2;if(x.morphAttributes.color!==void 0)E0=3;let r,K0,C0,v0;if(t){let M0=K8[t];r=M0.vertexShader,K0=M0.fragmentShader}else{r=R.vertexShader,K0=R.fragmentShader;let M0=U.getVertexShaderStage(R),QJ=U.getFragmentShaderStage(R);U.update(R,M0,QJ),C0=M0.id,v0=QJ.id}let j0=J.getRenderTarget(),U0=J.state.buffers.depth.getReversed(),c0=w.isInstancedMesh===!0,i0=w.isBatchedMesh===!0,g0=!!R.map,KJ=!!R.matcap,J0=!!g,H0=J0&&g.isPMREMTexture===!0,X0=!!R.aoMap,z0=!!R.lightMap,_0=!!R.bumpMap&&R.wireframe===!1,b0=!!R.normalMap,y0=!!R.displacementMap,$J=!!R.emissiveMap,JJ=!!R.metalnessMap,GJ=!!R.roughnessMap,b=R.anisotropy>0,hJ=R.clearcoat>0,a0=R.diffuseRoughness>0,vJ=R.dispersion>0,q0=R.retroreflectivity>0,EJ=R.iridescence>0,p0=R.sheen>0,s0=R.transmission>0,gJ=b&&!!R.anisotropyMap,T=hJ&&!!R.clearcoatMap,_=hJ&&!!R.clearcoatNormalMap,p=hJ&&!!R.clearcoatRoughnessMap,$0=a0&&!!R.diffuseRoughnessMap,e=EJ&&!!R.iridescenceMap,Y0=EJ&&!!R.iridescenceThicknessMap,F0=p0&&!!R.sheenColorMap,n=p0&&!!R.sheenRoughnessMap,a=!!R.specularMap,N0=!!R.specularColorMap,x0=!!R.specularIntensityMap,S=s0&&!!R.transmissionMap,s=s0&&!!R.thicknessMap,Q0=!!R.gradientMap,W0=!!R.alphaMap,R0=R.alphaTest>0,V0=!!R.alphaHash,A0=!!R.extensions,G0=J8;if(R.toneMapped){if(j0===null||j0.isXRRenderTarget===!0)G0=J.toneMapping}let r0=H0?g.isCompressedCubeTexture?g.image[0].mipmaps:g.mipmaps:null,w0={shaderID:t,shaderType:R.type,shaderName:R.name,vertexShader:r,fragmentShader:K0,defines:R.defines,customVertexShaderID:C0,customFragmentShaderID:v0,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:c,batching:i0,batchingColor:i0&&w._colorsTexture!==null,instancing:c0,instancingColor:c0&&w.instanceColor!==null,instancingMorph:c0&&w.morphTexture!==null,outputColorSpace:j0===null?J.outputColorSpace:j0.isXRRenderTarget===!0?j0.texture.colorSpace:HJ.workingColorSpace,alphaToCoverage:!!R.alphaToCoverage,map:g0,matcap:KJ,envMap:J0,envMapMode:J0&&g.mapping,envMapPMREM:H0,envMapMaxLod:H0?r0.length-1:null,envMapSize:H0?r0[0].width:null,aoMap:X0,lightMap:z0,bumpMap:_0,normalMap:b0,displacementMap:y0,emissiveMap:$J,normalMapObjectSpace:b0&&R.normalMapType===uU,normalMapTangentSpace:b0&&R.normalMapType===IK,packedNormalMap:b0&&R.normalMapType===IK&&HF(R.normalMap.format),metalnessMap:JJ,roughnessMap:GJ,anisotropy:b,anisotropyMap:gJ,clearcoat:hJ,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:p,diffuseRoughness:a0,diffuseRoughnessMap:$0,dispersion:vJ,retroreflection:q0,iridescence:EJ,iridescenceMap:e,iridescenceThicknessMap:Y0,sheen:p0,sheenColorMap:F0,sheenRoughnessMap:n,specularMap:a,specularColorMap:N0,specularIntensityMap:x0,transmission:s0,transmissionMap:S,thicknessMap:s,gradientMap:Q0,opaque:R.transparent===!1&&R.blending===g6&&R.alphaToCoverage===!1,alphaMap:W0,alphaTest:R0,alphaHash:V0,combine:R.combine,mapUv:g0&&q(R.map.channel),aoMapUv:X0&&q(R.aoMap.channel),lightMapUv:z0&&q(R.lightMap.channel),bumpMapUv:_0&&q(R.bumpMap.channel),normalMapUv:b0&&q(R.normalMap.channel),displacementMapUv:y0&&q(R.displacementMap.channel),emissiveMapUv:$J&&q(R.emissiveMap.channel),metalnessMapUv:JJ&&q(R.metalnessMap.channel),roughnessMapUv:GJ&&q(R.roughnessMap.channel),anisotropyMapUv:gJ&&q(R.anisotropyMap.channel),clearcoatMapUv:T&&q(R.clearcoatMap.channel),clearcoatNormalMapUv:_&&q(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:p&&q(R.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$0&&q(R.diffuseRoughnessMap.channel),iridescenceMapUv:e&&q(R.iridescenceMap.channel),iridescenceThicknessMapUv:Y0&&q(R.iridescenceThicknessMap.channel),sheenColorMapUv:F0&&q(R.sheenColorMap.channel),sheenRoughnessMapUv:n&&q(R.sheenRoughnessMap.channel),specularMapUv:a&&q(R.specularMap.channel),specularColorMapUv:N0&&q(R.specularColorMap.channel),specularIntensityMapUv:x0&&q(R.specularIntensityMap.channel),transmissionMapUv:S&&q(R.transmissionMap.channel),thicknessMapUv:s&&q(R.thicknessMap.channel),alphaMapUv:W0&&q(R.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(b0||b),vertexNormals:!!x.attributes.normal,vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!x.attributes.uv&&(g0||W0),fog:!!y,useFog:R.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:R.wireframe===!1&&(R.flatShading===!0||x.attributes.normal===void 0&&b0===!1&&(R.isMeshLambertMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isMeshPhysicalMaterial)),sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:U0,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:I0,morphTextureStride:E0,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter((M0)=>M0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:R.dithering,shadowMapEnabled:J.shadowMap.enabled&&k.length>0,shadowMapType:J.shadowMap.type,toneMapping:G0,decodeVideoTexture:g0&&R.map.isVideoTexture===!0&&HJ.getTransfer(R.map.colorSpace)===RJ,decodeVideoTextureEmissive:$J&&R.emissiveMap.isVideoTexture===!0&&HJ.getTransfer(R.emissiveMap.colorSpace)===RJ,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===yJ,flipSided:R.side===Q9,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:A0&&R.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(A0&&R.extensions.multiDraw===!0||i0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return w0.vertexUv1s=Y.has(1),w0.vertexUv2s=Y.has(2),w0.vertexUv3s=Y.has(3),Y.clear(),w0}function M(R){let I=[];if(R.shaderID)I.push(R.shaderID);else I.push(R.customVertexShaderID),I.push(R.customFragmentShaderID);if(R.defines!==void 0)for(let k in R.defines)I.push(k),I.push(R.defines[k]);if(R.isRawShaderMaterial===!1)D(I,R),O(I,R);return I.push(R.customProgramCacheKey),I.join()}function D(R,I){R.push(I.precision),R.push(I.outputColorSpace),R.push(I.envMapMode),R.push(I.envMapPMREM),R.push(I.envMapMaxLod),R.push(I.envMapSize),R.push(I.mapUv),R.push(I.alphaMapUv),R.push(I.lightMapUv),R.push(I.aoMapUv),R.push(I.bumpMapUv),R.push(I.normalMapUv),R.push(I.displacementMapUv),R.push(I.emissiveMapUv),R.push(I.metalnessMapUv),R.push(I.roughnessMapUv),R.push(I.anisotropyMapUv),R.push(I.clearcoatMapUv),R.push(I.clearcoatNormalMapUv),R.push(I.clearcoatRoughnessMapUv),R.push(I.diffuseRoughnessMapUv),R.push(I.iridescenceMapUv),R.push(I.iridescenceThicknessMapUv),R.push(I.sheenColorMapUv),R.push(I.sheenRoughnessMapUv),R.push(I.specularMapUv),R.push(I.specularColorMapUv),R.push(I.specularIntensityMapUv),R.push(I.transmissionMapUv),R.push(I.thicknessMapUv),R.push(I.combine),R.push(I.fogExp2),R.push(I.sizeAttenuation),R.push(I.morphTargetsCount),R.push(I.numSunLights),R.push(I.numDirLights),R.push(I.numPointLights),R.push(I.numSpotLights),R.push(I.numSpotLightMaps),R.push(I.numHemiLights),R.push(I.numRectAreaLights),R.push(I.numSunLightShadows),R.push(I.numDirLightShadows),R.push(I.numPointLightShadows),R.push(I.numSpotLightShadows),R.push(I.numSpotLightShadowsWithMaps),R.push(I.numLightProbeGrids),R.push(I.shadowMapType),R.push(I.toneMapping),R.push(I.numClippingPlanes),R.push(I.numClipIntersection),R.push(I.depthPacking)}function O(R,I){if(H.disableAll(),I.instancing)H.enable(0);if(I.instancingColor)H.enable(1);if(I.instancingMorph)H.enable(2);if(I.matcap)H.enable(3);if(I.envMap)H.enable(4);if(I.normalMapObjectSpace)H.enable(5);if(I.normalMapTangentSpace)H.enable(6);if(I.clearcoat)H.enable(7);if(I.iridescence)H.enable(8);if(I.alphaTest)H.enable(9);if(I.vertexColors)H.enable(10);if(I.vertexAlphas)H.enable(11);if(I.vertexUv1s)H.enable(12);if(I.vertexUv2s)H.enable(13);if(I.vertexUv3s)H.enable(14);if(I.vertexTangents)H.enable(15);if(I.anisotropy)H.enable(16);if(I.alphaHash)H.enable(17);if(I.batching)H.enable(18);if(I.dispersion)H.enable(19);if(I.retroreflection)H.enable(24);if(I.diffuseRoughness)H.enable(25);if(I.batchingColor)H.enable(20);if(I.gradientMap)H.enable(21);if(I.packedNormalMap)H.enable(22);if(I.vertexNormals)H.enable(23);if(R.push(H.mask),H.disableAll(),I.fog)H.enable(0);if(I.useFog)H.enable(1);if(I.flatShading)H.enable(2);if(I.logarithmicDepthBuffer)H.enable(3);if(I.reversedDepthBuffer)H.enable(4);if(I.skinning)H.enable(5);if(I.morphTargets)H.enable(6);if(I.morphNormals)H.enable(7);if(I.morphColors)H.enable(8);if(I.premultipliedAlpha)H.enable(9);if(I.shadowMapEnabled)H.enable(10);if(I.doubleSided)H.enable(11);if(I.flipSided)H.enable(12);if(I.useDepthPacking)H.enable(13);if(I.dithering)H.enable(14);if(I.transmission)H.enable(15);if(I.sheen)H.enable(16);if(I.opaque)H.enable(17);if(I.pointsUvs)H.enable(18);if(I.decodeVideoTexture)H.enable(19);if(I.decodeVideoTextureEmissive)H.enable(20);if(I.alphaToCoverage)H.enable(21);if(I.numLightProbeGrids>0)H.enable(22);if(I.hasPositionAttribute)H.enable(23);R.push(H.mask)}function B(R){let I=N[R.type],k;if(I){let v=K8[I];k=UY.clone(v.uniforms)}else k=R.uniforms;return k}function L(R,I){let k=G.get(I);if(k!==void 0)++k.usedTimes;else k=new KF(J,I,R,K),X.push(k),G.set(I,k);return k}function V(R){if(--R.usedTimes===0){let I=X.indexOf(R);X[I]=X[X.length-1],X.pop(),G.delete(R.cacheKey),R.destroy()}}function z(R){U.remove(R)}function C(){U.dispose()}return{getParameters:F,getProgramCacheKey:M,getUniforms:B,acquireProgram:L,releaseProgram:V,releaseShaderCache:z,programs:X,dispose:C}}function YF(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let U=J.get(H);if(U===void 0)U={},J.set(H,U);return U}function Z(H){J.delete(H)}function K(H,U,Y){J.get(H)[U]=Y}function W(){J=new WeakMap}return{has:Q,get:$,remove:Z,update:K,dispose:W}}function XF(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function wY(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function jY(){let J=[],Q=0,$=[],Z=[],K=[];function W(){Q=0,$.length=0,Z.length=0,K.length=0}function H(N){let q=0;if(N.isInstancedMesh)q+=2;if(N.isSkinnedMesh)q+=1;return q}function U(N,q,F,M,D,O){let B=J[Q];if(B===void 0)B={id:N.id,object:N,geometry:q,material:F,materialVariant:H(N),groupOrder:M,renderOrder:N.renderOrder,z:D,group:O},J[Q]=B;else B.id=N.id,B.object=N,B.geometry=q,B.material=F,B.materialVariant=H(N),B.groupOrder=M,B.renderOrder=N.renderOrder,B.z=D,B.group=O;return Q++,B}function Y(N,q,F,M,D,O,B){if(B.reversedDepth===!0)D=-D;let L=U(N,q,F,M,D,O);if(F.transmission>0)Z.push(L);else if(F.transparent===!0)K.push(L);else $.push(L)}function X(N,q,F,M,D,O){let B=U(N,q,F,M,D,O);if(F.transmission>0)Z.unshift(B);else if(F.transparent===!0)K.unshift(B);else $.unshift(B)}function G(N,q){if($.length>1)$.sort(N||XF);if(Z.length>1)Z.sort(q||wY);if(K.length>1)K.sort(q||wY)}function E(){for(let N=Q,q=J.length;N<q;N++){let F=J[N];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:$,transmissive:Z,transparent:K,init:W,push:Y,unshift:X,finish:E,sort:G}}function GF(){let J=new WeakMap;function Q(Z,K){let W=J.get(Z),H;if(W===void 0)H=new jY,J.set(Z,[H]);else if(K>=W.length)H=new jY,W.push(H);else H=W[K];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function NF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new j,color:new n0};break;case"SpotLight":$={position:new j,direction:new j,color:new n0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new j,color:new n0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new j,skyColor:new n0,groundColor:new n0};break;case"RectAreaLight":$={color:new n0,position:new j,halfWidth:new j,halfHeight:new j};break}return J[Q.id]=$,$}}}function EF(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var qF=0;function FF(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function DF(J){let Q=new NF,$=EF(),Z={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new j,W=new OJ,H=new OJ;function U(X){let G=0,E=0,N=0,q=0,F=0,M=0,D=0,O=0,B=0,L=0,V=0,z=0,C=0,R=0,I=0,k=0;X.sort(FF);for(let w=0,h=X.length;w<h;w++){let y=X[w],x=y.color,u=y.intensity,i=y.distance,g=null;if(y.shadow&&y.shadow.map)if(y.shadow.map.texture.format===D7)g=y.shadow.map.texture;else g=y.shadow.map.depthTexture||y.shadow.map.texture;if(y.isAmbientLight)G+=x.r*u,E+=x.g*u,N+=x.b*u;else if(y.isSunLight){let t=Q.get(y);if(t.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let c=y.shadow,o=$.get(y);o.shadowIntensity=c.intensity,o.shadowBias=c.bias,o.shadowNormalBias=c.normalBias,o.shadowRadius=c.radius,o.shadowMapSize.copy(c.mapSize).multiply(c.getFrameExtents()),Z.sunShadow[F]=o,Z.sunShadowMap[F]=g;let I0=c.getViewportCount();for(let E0=0;E0<I0;E0++)Z.sunShadowMatrix[M+E0]=c.getMatrix(E0),Z.sunShadowCascade[M+E0]=c._cascadeData[E0];M+=I0,F++}Z.sun[q]=t,q++}else if(y.isDirectionalLight){let t=Q.get(y);if(t.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let c=y.shadow,o=$.get(y);o.shadowIntensity=c.intensity,o.shadowBias=c.bias,o.shadowNormalBias=c.normalBias,o.shadowRadius=c.radius,o.shadowMapSize=c.mapSize,Z.directionalShadow[D]=o,Z.directionalShadowMap[D]=g,Z.directionalShadowMatrix[D]=y.shadow.matrix,z++}Z.directional[D]=t,D++}else if(y.isSpotLight){let t=Q.get(y);t.position.setFromMatrixPosition(y.matrixWorld),t.color.copy(x).multiplyScalar(u),t.distance=i,t.coneCos=Math.cos(y.angle),t.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),t.decay=y.decay,Z.spot[B]=t;let c=y.shadow;if(y.map){if(Z.spotLightMap[I]=y.map,I++,c.updateMatrices(y),y.castShadow)k++}if(Z.spotLightMatrix[B]=c.matrix,y.castShadow){let o=$.get(y);o.shadowIntensity=c.intensity,o.shadowBias=c.bias,o.shadowNormalBias=c.normalBias,o.shadowRadius=c.radius,o.shadowMapSize=c.mapSize,Z.spotShadow[B]=o,Z.spotShadowMap[B]=g,R++}B++}else if(y.isRectAreaLight){let t=Q.get(y);t.color.copy(x).multiplyScalar(u),t.halfWidth.set(y.width*0.5,0,0),t.halfHeight.set(0,y.height*0.5,0),Z.rectArea[L]=t,L++}else if(y.isPointLight){let t=Q.get(y);if(t.color.copy(y.color).multiplyScalar(y.intensity),t.distance=y.distance,t.decay=y.decay,y.castShadow){let c=y.shadow,o=$.get(y);o.shadowIntensity=c.intensity,o.shadowBias=c.bias,o.shadowNormalBias=c.normalBias,o.shadowRadius=c.radius,o.shadowMapSize=c.mapSize,o.shadowCameraNear=c.camera.near,o.shadowCameraFar=c.camera.far,Z.pointShadow[O]=o,Z.pointShadowMap[O]=g,Z.pointShadowMatrix[O]=y.shadow.matrix,C++}Z.point[O]=t,O++}else if(y.isHemisphereLight){let t=Q.get(y);t.skyColor.copy(y.color).multiplyScalar(u),t.groundColor.copy(y.groundColor).multiplyScalar(u),Z.hemi[V]=t,V++}}if(L>0)if(J.has("OES_texture_float_linear")===!0)Z.rectAreaLTC1=L0.LTC_FLOAT_1,Z.rectAreaLTC2=L0.LTC_FLOAT_2;else Z.rectAreaLTC1=L0.LTC_HALF_1,Z.rectAreaLTC2=L0.LTC_HALF_2;Z.ambient[0]=G,Z.ambient[1]=E,Z.ambient[2]=N;let v=Z.hash;if(v.sunLength!==q||v.directionalLength!==D||v.pointLength!==O||v.spotLength!==B||v.rectAreaLength!==L||v.hemiLength!==V||v.numSunShadows!==F||v.numDirectionalShadows!==z||v.numPointShadows!==C||v.numSpotShadows!==R||v.numSpotMaps!==I)Z.sun.length=q,Z.directional.length=D,Z.spot.length=B,Z.rectArea.length=L,Z.point.length=O,Z.hemi.length=V,Z.sunShadow.length=F,Z.sunShadowMap.length=F,Z.sunShadowMatrix.length=M,Z.sunShadowCascade.length=M,Z.directionalShadow.length=z,Z.directionalShadowMap.length=z,Z.directionalShadowMatrix.length=z,Z.pointShadow.length=C,Z.pointShadowMap.length=C,Z.pointShadowMatrix.length=C,Z.spotShadow.length=R,Z.spotShadowMap.length=R,Z.spotLightMatrix.length=R+I-k,Z.spotLightMap.length=I,Z.numSpotLightShadowsWithMaps=k,v.sunLength=q,v.directionalLength=D,v.pointLength=O,v.spotLength=B,v.rectAreaLength=L,v.hemiLength=V,v.numSunShadows=F,v.numDirectionalShadows=z,v.numPointShadows=C,v.numSpotShadows=R,v.numSpotMaps=I,Z.version=qF++}function Y(X,G){let E=0,N=0,q=0,F=0,M=0,D=0,O=G.matrixWorldInverse;for(let B=0,L=X.length;B<L;B++){let V=X[B];if(V.isSunLight){let z=Z.sun[E];z.direction.setFromMatrixPosition(V.matrixWorld),z.direction.transformDirection(O),E++}else if(V.isDirectionalLight){let z=Z.directional[N];z.direction.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(V.target.matrixWorld),z.direction.sub(K),z.direction.transformDirection(O),N++}else if(V.isSpotLight){let z=Z.spot[F];z.position.setFromMatrixPosition(V.matrixWorld),z.position.applyMatrix4(O),z.direction.setFromMatrixPosition(V.matrixWorld),K.setFromMatrixPosition(V.target.matrixWorld),z.direction.sub(K),z.direction.transformDirection(O),F++}else if(V.isRectAreaLight){let z=Z.rectArea[M];z.position.setFromMatrixPosition(V.matrixWorld),z.position.applyMatrix4(O),H.identity(),W.copy(V.matrixWorld),W.premultiply(O),H.extractRotation(W),z.halfWidth.set(V.width*0.5,0,0),z.halfHeight.set(0,V.height*0.5,0),z.halfWidth.applyMatrix4(H),z.halfHeight.applyMatrix4(H),M++}else if(V.isPointLight){let z=Z.point[q];z.position.setFromMatrixPosition(V.matrixWorld),z.position.applyMatrix4(O),q++}else if(V.isHemisphereLight){let z=Z.hemi[D];z.direction.setFromMatrixPosition(V.matrixWorld),z.direction.transformDirection(O),D++}}}return{setup:U,setupView:Y,state:Z}}function vY(J){let Q=new DF(J),$=[],Z=[],K=[];function W(E){G.camera=E,$.length=0,Z.length=0,K.length=0}function H(E){if(E.isLightProbeGrid)K.push(E);else $.push(E)}function U(E){Z.push(E)}function Y(){Q.setup($),K.sort((E,N)=>E.priority-N.priority||E.id-N.id)}function X(E){Q.setupView($,E)}let G={lightsArray:$,shadowsArray:Z,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:G,setupLights:Y,setupLightsView:X,pushLight:H,pushShadow:U}}function OF(J){let Q=new WeakMap;function $(K,W=0){let H=Q.get(K),U;if(H===void 0)U=new vY(J),Q.set(K,[U]);else if(W>=H.length)U=new vY(J),H.push(U);else U=H[W];return U}function Z(){Q=new WeakMap}return{get:$,dispose:Z}}var RF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MF=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,LF=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],VF=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],yY=new OJ,UQ=new j,XW=new j;function BF(J,Q,$){let Z=new X7,K=new Z0,W=new Z0,H=new LJ,U=new cK,Y=new nK,X={},G=$.maxTextureSize,E={[W6]:Q9,[Q9]:W6,[yJ]:yJ},N=new n9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z0},radius:{value:4}},vertexShader:RF,fragmentShader:MF}),q=N.clone();q.defines.HORIZONTAL_PASS=1;let F=new PJ;F.setAttribute("position",new u9(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new zJ(F,N),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=h6;let O=this.type;this.render=function(C,R,I){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(C.length===0)return;if(this.type===ZU)d0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=h6;let k=J.getRenderTarget(),v=J.getActiveCubeFace(),w=J.getActiveMipmapLevel(),h=J.state;if(h.setBlending(N7),h.buffers.depth.getReversed()===!0)h.buffers.color.setClear(0,0,0,0);else h.buffers.color.setClear(1,1,1,1);h.buffers.depth.setTest(!0),h.setScissorTest(!1);let y=O!==this.type;if(y)R.traverse(function(x){if(x.material)if(Array.isArray(x.material))x.material.forEach((u)=>u.needsUpdate=!0);else x.material.needsUpdate=!0});for(let x=0,u=C.length;x<u;x++){let i=C[x],g=i.shadow;if(g===void 0){d0("WebGLShadowMap:",i,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;K.copy(g.mapSize);let t=g.getFrameExtents();if(K.multiply(t),W.copy(g.mapSize),K.x>G||K.y>G){if(K.x>G)W.x=Math.floor(G/t.x),K.x=W.x*t.x,g.mapSize.x=W.x;if(K.y>G)W.y=Math.floor(G/t.y),K.y=W.y*t.y,g.mapSize.y=W.y}let c=J.state.buffers.depth.getReversed();if(g.camera._reversedDepth=c,g.map===null||y===!0){if(g.map!==null){if(g.map.depthTexture!==null)g.map.depthTexture.dispose(),g.map.depthTexture=null;g.map.dispose()}if(this.type===v8){if(i.isPointLight){d0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}g.map=new $9(K.x,K.y,{format:D7,type:S9,minFilter:k9,magFilter:k9,generateMipmaps:!1}),g.map.texture.name=i.name+".shadowMap",g.map.depthTexture=new g8(K.x,K.y,T9),g.map.depthTexture.name=i.name+".shadowMapDepth",g.map.depthTexture.format=F7,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=L9,g.map.depthTexture.magFilter=L9}else{if(i.isPointLight)g.map=new S$(K.x),g.map.depthTexture=new O$(K.x,b8);else g.map=new $9(K.x,K.y),g.map.depthTexture=new g8(K.x,K.y,b8);if(g.map.depthTexture.name=i.name+".shadowMap",g.map.depthTexture.format=F7,this.type===h6)g.map.depthTexture.compareFunction=c?_K:CK,g.map.depthTexture.minFilter=k9,g.map.depthTexture.magFilter=k9;else g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=L9,g.map.depthTexture.magFilter=L9}g.camera.updateProjectionMatrix()}if(g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==K.x||g.map.height!==K.y))g.map.setSize(K.x,K.y);let o=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();if(i.isPointLight!==!0)g.updateMatrices(i,I);let I0=(g.camera.layers.mask&4294967294)!==0?g.camera.layers:I.layers;for(let E0=0;E0<o;E0++){let r=g.getCamera(E0);if(i.isPointLight){let{camera:K0,matrix:C0}=g,v0=i.distance||K0.far;if(v0!==K0.far)K0.far=v0,K0.updateProjectionMatrix();UQ.setFromMatrixPosition(i.matrixWorld),K0.position.copy(UQ),XW.copy(K0.position),XW.add(LF[E0]),K0.up.copy(VF[E0]),K0.lookAt(XW),K0.updateMatrixWorld(),C0.makeTranslation(-UQ.x,-UQ.y,-UQ.z),yY.multiplyMatrices(K0.projectionMatrix,K0.matrixWorldInverse),g._frustum.setFromProjectionMatrix(yY,K0.coordinateSystem,K0.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)J.setRenderTarget(g.map,E0),J.clear();else{if(E0===0)J.setRenderTarget(g.map),J.clear();let K0=g.getViewport(E0);H.set(W.x*K0.x,W.y*K0.y,W.x*K0.z,W.y*K0.w),h.viewport(H)}Z=g.getFrustum(E0),V(R,I,r,i,I0,this.type)}if(g.isPointLightShadow!==!0&&this.type===v8)B(g,I);g.needsUpdate=!1}O=this.type,D.needsUpdate=!1,J.setRenderTarget(k,v,w)};function B(C,R){let I=Q.update(M);if(N.defines.VSM_SAMPLES!==C.blurSamples)N.defines.VSM_SAMPLES=C.blurSamples,q.defines.VSM_SAMPLES=C.blurSamples,N.needsUpdate=!0,q.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new $9(K.x,K.y,{format:D7,type:S9});else if(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)C.mapPass.setSize(C.map.width,C.map.height);N.uniforms.shadow_pass.value=C.map.depthTexture,N.uniforms.resolution.value.set(C.map.width,C.map.height),N.uniforms.radius.value=C.radius,J.setRenderTarget(C.mapPass),J.clear(),J.renderBufferDirect(R,null,I,N,M,null),q.uniforms.shadow_pass.value=C.mapPass.texture,q.uniforms.resolution.value.set(C.map.width,C.map.height),q.uniforms.radius.value=C.radius,J.setRenderTarget(C.map),J.clear(),J.renderBufferDirect(R,null,I,q,M,null)}function L(C,R,I,k){let v=null,w=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)v=w;else if(v=I.isPointLight===!0?Y:U,J.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let h=v.uuid,y=R.uuid,x=X[h];if(x===void 0)x={},X[h]=x;let u=x[y];if(u===void 0)u=v.clone(),x[y]=u,R.addEventListener("dispose",z);v=u}if(v.visible=R.visible,v.wireframe=R.wireframe,k===v8)v.side=R.shadowSide!==null?R.shadowSide:R.side;else v.side=R.shadowSide!==null?R.shadowSide:E[R.side];if(v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?0.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let h=J.properties.get(v);h.light=I}return v}function V(C,R,I,k,v,w){if(C.visible===!1)return;if(C.layers.test(v)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&w===v8)&&(!C.frustumCulled||C.intersectsFrustum(Z))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let x=Q.update(C),u=C.material;if(Array.isArray(u)){let i=x.groups;for(let g=0,t=i.length;g<t;g++){let c=i[g],o=u[c.materialIndex];if(o&&o.visible){let I0=L(C,o,k,w);C.onBeforeShadow(J,C,R,I,x,I0,c),J.renderBufferDirect(I,null,x,I0,C,c),C.onAfterShadow(J,C,R,I,x,I0,c)}}}else if(u.visible){let i=L(C,u,k,w);C.onBeforeShadow(J,C,R,I,x,i,null),J.renderBufferDirect(I,null,x,i,C,null),C.onAfterShadow(J,C,R,I,x,i,null)}}}let y=C.children;for(let x=0,u=y.length;x<u;x++)V(y[x],R,I,k,v,w)}function z(C){C.target.removeEventListener("dispose",z);for(let I in X){let k=X[I],v=C.target.uuid;if(v in k)k[v].dispose(),delete k[v]}}}function IF(J,Q){function $(){let S=!1,s=new LJ,Q0=null,W0=new LJ(0,0,0,0);return{setMask:function(R0){if(Q0!==R0&&!S)J.colorMask(R0,R0,R0,R0),Q0=R0},setLocked:function(R0){S=R0},setClear:function(R0,V0,A0,G0,r0){if(r0===!0)R0*=G0,V0*=G0,A0*=G0;if(s.set(R0,V0,A0,G0),W0.equals(s)===!1)J.clearColor(R0,V0,A0,G0),W0.copy(s)},reset:function(){S=!1,Q0=null,W0.set(-1,0,0,0)}}}function Z(){let S=!1,s=!1,Q0=null,W0=null,R0=null;return{setReversed:function(V0){if(s!==V0){let A0=Q.get("EXT_clip_control");if(V0)A0.clipControlEXT(A0.LOWER_LEFT_EXT,A0.ZERO_TO_ONE_EXT);else A0.clipControlEXT(A0.LOWER_LEFT_EXT,A0.NEGATIVE_ONE_TO_ONE_EXT);s=V0;let G0=R0;R0=null,this.setClear(G0)}},getReversed:function(){return s},setTest:function(V0){if(V0)U0(J.DEPTH_TEST);else c0(J.DEPTH_TEST)},setMask:function(V0){if(Q0!==V0&&!S)J.depthMask(V0),Q0=V0},setFunc:function(V0){if(s)V0=tU[V0];if(W0!==V0){switch(V0){case zU:J.depthFunc(J.NEVER);break;case CU:J.depthFunc(J.ALWAYS);break;case _U:J.depthFunc(J.LESS);break;case jZ:J.depthFunc(J.LEQUAL);break;case AU:J.depthFunc(J.EQUAL);break;case kU:J.depthFunc(J.GEQUAL);break;case TU:J.depthFunc(J.GREATER);break;case SU:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}W0=V0}},setLocked:function(V0){S=V0},setClear:function(V0){if(R0!==V0){if(R0=V0,s)V0=1-V0;J.clearDepth(V0)}},reset:function(){S=!1,Q0=null,W0=null,R0=null,s=!1}}}function K(){let S=!1,s=null,Q0=null,W0=null,R0=null,V0=null,A0=null,G0=null,r0=null;return{setTest:function(w0){if(!S)if(w0)U0(J.STENCIL_TEST);else c0(J.STENCIL_TEST)},setMask:function(w0){if(s!==w0&&!S)J.stencilMask(w0),s=w0},setFunc:function(w0,M0,QJ){if(Q0!==w0||W0!==M0||R0!==QJ)J.stencilFunc(w0,M0,QJ),Q0=w0,W0=M0,R0=QJ},setOp:function(w0,M0,QJ){if(V0!==w0||A0!==M0||G0!==QJ)J.stencilOp(w0,M0,QJ),V0=w0,A0=M0,G0=QJ},setLocked:function(w0){S=w0},setClear:function(w0){if(r0!==w0)J.clearStencil(w0),r0=w0},reset:function(){S=!1,s=null,Q0=null,W0=null,R0=null,V0=null,A0=null,G0=null,r0=null}}}let W=new $,H=new Z,U=new K,Y={},X=new WeakMap,G={},E={},N={},q=new WeakMap,F=[],M=null,D=!1,O=null,B=null,L=null,V=null,z=null,C=null,R=null,I=new n0(0,0,0),k=0,v=!1,w=null,h=null,y=null,x=null,u=null,i=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),g=!1,t=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(c)[1]),g=t>=1;else if(c.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),g=t>=2;let o=null,I0={},E0=J.getParameter(J.SCISSOR_BOX),r=J.getParameter(J.VIEWPORT),K0=new LJ().fromArray(E0),C0=new LJ().fromArray(r);function v0(S,s,Q0,W0){let R0=new Uint8Array(4),V0=J.createTexture();J.bindTexture(S,V0),J.texParameteri(S,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(S,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let A0=0;A0<Q0;A0++)if(S===J.TEXTURE_3D||S===J.TEXTURE_2D_ARRAY)J.texImage3D(s,0,J.RGBA,1,1,W0,0,J.RGBA,J.UNSIGNED_BYTE,R0);else J.texImage2D(s+A0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,R0);return V0}let j0={};j0[J.TEXTURE_2D]=v0(J.TEXTURE_2D,J.TEXTURE_2D,1),j0[J.TEXTURE_CUBE_MAP]=v0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),j0[J.TEXTURE_2D_ARRAY]=v0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),j0[J.TEXTURE_3D]=v0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),H.setClear(1),U.setClear(0),U0(J.DEPTH_TEST),H.setFunc(jZ),b0(!1),y0(TZ),U0(J.CULL_FACE),z0(N7);function U0(S){if(G[S]!==!0)J.enable(S),G[S]=!0}function c0(S){if(G[S]!==!1)J.disable(S),G[S]=!1}function i0(S,s){if(S===J.FRAMEBUFFER){if(N[J.DRAW_FRAMEBUFFER]===s&&N[J.READ_FRAMEBUFFER]===s)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,s),N[J.DRAW_FRAMEBUFFER]=s,N[J.READ_FRAMEBUFFER]=s,!0}if(N[S]===s)return!1;return J.bindFramebuffer(S,s),N[S]=s,!0}function g0(S){if(S===J.FRAMEBUFFER)S=J.DRAW_FRAMEBUFFER;return N[S]||null}function KJ(S,s){let Q0=F,W0=!1;if(S){if(Q0=q.get(s),Q0===void 0)Q0=[],q.set(s,Q0);let R0=S.textures;if(Q0.length!==R0.length||Q0[0]!==J.COLOR_ATTACHMENT0){for(let V0=0,A0=R0.length;V0<A0;V0++)Q0[V0]=J.COLOR_ATTACHMENT0+V0;Q0.length=R0.length,W0=!0}}else if(Q0[0]!==J.BACK)Q0[0]=J.BACK,W0=!0;if(W0)J.drawBuffers(Q0)}function J0(S){if(M!==S)return J.useProgram(S),M=S,!0;return!1}let H0={[H6]:J.FUNC_ADD,[WU]:J.FUNC_SUBTRACT,[HU]:J.FUNC_REVERSE_SUBTRACT};H0[UU]=J.MIN,H0[YU]=J.MAX;let X0={[XU]:J.ZERO,[GU]:J.ONE,[NU]:J.SRC_COLOR,[qU]:J.SRC_ALPHA,[LU]:J.SRC_ALPHA_SATURATE,[RU]:J.DST_COLOR,[DU]:J.DST_ALPHA,[EU]:J.ONE_MINUS_SRC_COLOR,[FU]:J.ONE_MINUS_SRC_ALPHA,[MU]:J.ONE_MINUS_DST_COLOR,[OU]:J.ONE_MINUS_DST_ALPHA,[VU]:J.CONSTANT_COLOR,[BU]:J.ONE_MINUS_CONSTANT_COLOR,[IU]:J.CONSTANT_ALPHA,[PU]:J.ONE_MINUS_CONSTANT_ALPHA};function z0(S,s,Q0,W0,R0,V0,A0,G0,r0,w0){if(S===N7){if(D===!0)c0(J.BLEND),D=!1;return}if(D===!1)U0(J.BLEND),D=!0;if(S!==KU){if(S!==O||w0!==v){if(B!==H6||z!==H6)J.blendEquation(J.FUNC_ADD),B=H6,z=H6;if(w0)switch(S){case g6:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case p6:J.blendFunc(J.ONE,J.ONE);break;case SZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case wZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:m0("WebGLState: Invalid blending: ",S);break}else switch(S){case g6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case p6:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case SZ:m0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wZ:m0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:m0("WebGLState: Invalid blending: ",S);break}L=null,V=null,C=null,R=null,I.set(0,0,0),k=0,O=S,v=w0}return}if(R0=R0||s,V0=V0||Q0,A0=A0||W0,s!==B||R0!==z)J.blendEquationSeparate(H0[s],H0[R0]),B=s,z=R0;if(Q0!==L||W0!==V||V0!==C||A0!==R)J.blendFuncSeparate(X0[Q0],X0[W0],X0[V0],X0[A0]),L=Q0,V=W0,C=V0,R=A0;if(G0.equals(I)===!1||r0!==k)J.blendColor(G0.r,G0.g,G0.b,r0),I.copy(G0),k=r0;O=S,v=!1}function _0(S,s){S.side===yJ?c0(J.CULL_FACE):U0(J.CULL_FACE);let Q0=S.side===Q9;if(s)Q0=!Q0;b0(Q0),S.blending===g6&&S.transparent===!1?z0(N7):z0(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),H.setFunc(S.depthFunc),H.setTest(S.depthTest),H.setMask(S.depthWrite),W.setMask(S.colorWrite);let W0=S.stencilWrite;if(U.setTest(W0),W0)U.setMask(S.stencilWriteMask),U.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),U.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass);JJ(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?U0(J.SAMPLE_ALPHA_TO_COVERAGE):c0(J.SAMPLE_ALPHA_TO_COVERAGE)}function b0(S){if(w!==S){if(S)J.frontFace(J.CW);else J.frontFace(J.CCW);w=S}}function y0(S){if(S!==QU){if(U0(J.CULL_FACE),S!==h)if(S===TZ)J.cullFace(J.BACK);else if(S===$U)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else c0(J.CULL_FACE);h=S}function $J(S){if(S!==y){if(g)J.lineWidth(S);y=S}}function JJ(S,s,Q0){if(S){if(U0(J.POLYGON_OFFSET_FILL),x!==s||u!==Q0){if(x=s,u=Q0,H.getReversed())s=-s,Q0=-Q0;J.polygonOffset(s,Q0)}}else c0(J.POLYGON_OFFSET_FILL)}function GJ(S){if(S)U0(J.SCISSOR_TEST);else c0(J.SCISSOR_TEST)}function b(S){if(S===void 0)S=J.TEXTURE0+i-1;if(o!==S)J.activeTexture(S),o=S}function hJ(S,s,Q0){if(Q0===void 0)if(o===null)Q0=J.TEXTURE0+i-1;else Q0=o;let W0=I0[Q0];if(W0===void 0)W0={type:void 0,texture:void 0},I0[Q0]=W0;if(W0.type!==S||W0.texture!==s){if(o!==Q0)J.activeTexture(Q0),o=Q0;J.bindTexture(S,s||j0[S]),W0.type=S,W0.texture=s}}function a0(){let S=I0[o];if(S!==void 0&&S.type!==void 0)J.bindTexture(S.type,null),S.type=void 0,S.texture=void 0}function vJ(){try{J.compressedTexImage2D(...arguments)}catch(S){m0("WebGLState:",S)}}function q0(){try{J.compressedTexImage3D(...arguments)}catch(S){m0("WebGLState:",S)}}function EJ(){try{J.texSubImage2D(...arguments)}catch(S){m0("WebGLState:",S)}}function p0(){try{J.texSubImage3D(...arguments)}catch(S){m0("WebGLState:",S)}}function s0(){try{J.compressedTexSubImage2D(...arguments)}catch(S){m0("WebGLState:",S)}}function gJ(){try{J.compressedTexSubImage3D(...arguments)}catch(S){m0("WebGLState:",S)}}function T(){try{J.texStorage2D(...arguments)}catch(S){m0("WebGLState:",S)}}function _(){try{J.texStorage3D(...arguments)}catch(S){m0("WebGLState:",S)}}function p(){try{J.texImage2D(...arguments)}catch(S){m0("WebGLState:",S)}}function $0(){try{J.texImage3D(...arguments)}catch(S){m0("WebGLState:",S)}}function e(S){if(E[S]!==void 0)return E[S];else return J.getParameter(S)}function Y0(S,s){if(E[S]!==s)J.pixelStorei(S,s),E[S]=s}function F0(S){if(K0.equals(S)===!1)J.scissor(S.x,S.y,S.z,S.w),K0.copy(S)}function n(S){if(C0.equals(S)===!1)J.viewport(S.x,S.y,S.z,S.w),C0.copy(S)}function a(S,s){let Q0=X.get(s);if(Q0===void 0)Q0=new WeakMap,X.set(s,Q0);let W0=Q0.get(S);if(W0===void 0)W0=J.getUniformBlockIndex(s,S.name),J.uniformBlockBinding(s,W0,W0),Q0.set(S,W0)}function N0(S,s,Q0){let R0=X.get(s).get(S);if(Y[R0]!==Q0)J.bindBufferBase(J.UNIFORM_BUFFER,R0,Q0),Y[R0]=Q0}function x0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},E={},o=null,I0={},N={},Y={},q=new WeakMap,F=[],M=null,D=!1,O=null,B=null,L=null,V=null,z=null,C=null,R=null,I=new n0(0,0,0),k=0,v=!1,w=null,h=null,y=null,x=null,u=null,K0.set(0,0,J.canvas.width,J.canvas.height),C0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),H.reset(),U.reset()}return{buffers:{color:W,depth:H,stencil:U},enable:U0,disable:c0,bindFramebuffer:i0,getBoundFramebuffer:g0,drawBuffers:KJ,useProgram:J0,setBlending:z0,setMaterial:_0,setFlipSided:b0,setCullFace:y0,setLineWidth:$J,setPolygonOffset:JJ,setScissorTest:GJ,activeTexture:b,bindTexture:hJ,unbindTexture:a0,compressedTexImage2D:vJ,compressedTexImage3D:q0,texImage2D:p,texImage3D:$0,pixelStorei:Y0,getParameter:e,updateUBOMapping:a,uniformBlockBinding:N0,texStorage2D:T,texStorage3D:_,texSubImage2D:EJ,texSubImage3D:p0,compressedTexSubImage2D:s0,compressedTexSubImage3D:gJ,scissor:F0,viewport:n,reset:x0}}function PF(J,Q,$,Z,K,W,H){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,Y=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),X=new Z0,G=new WeakMap,E=new Set,N,q=new WeakMap,F=new Set,M=new FinalizationRegistry((T)=>F.delete(T)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function O(T,_){return D?new OffscreenCanvas(T,_):Q6("canvas")}function B(T,_,p){let $0=1,e=gJ(T);if(e.width>p||e.height>p)$0=p/Math.max(e.width,e.height);if($0<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y0=Math.floor($0*e.width),F0=Math.floor($0*e.height);if(N===void 0)N=O(Y0,F0);let n=_?O(Y0,F0):N;return n.width=Y0,n.height=F0,n.getContext("2d").drawImage(T,0,0,Y0,F0),d0("WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+Y0+"x"+F0+")."),n}else{if("data"in T)d0("WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return T}return T}function L(T){if(T.type===T9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function V(T){J.generateMipmap(T)}function z(T){if(T.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function C(T,_,p,$0,e,Y0=!1){if(T!==null){if(J[T]!==void 0)return J[T];d0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let F0;if($0){if(F0=Q.get("EXT_texture_norm16"),!F0)d0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let n=_;if(_===J.RED){if(p===J.FLOAT)n=J.R32F;if(p===J.HALF_FLOAT)n=J.R16F;if(p===J.UNSIGNED_BYTE)n=J.R8;if(p===J.UNSIGNED_SHORT&&F0)n=F0.R16_EXT;if(p===J.SHORT&&F0)n=F0.R16_SNORM_EXT}if(_===J.RED_INTEGER){if(p===J.UNSIGNED_BYTE)n=J.R8UI;if(p===J.UNSIGNED_SHORT)n=J.R16UI;if(p===J.UNSIGNED_INT)n=J.R32UI;if(p===J.BYTE)n=J.R8I;if(p===J.SHORT)n=J.R16I;if(p===J.INT)n=J.R32I}if(_===J.RG){if(p===J.FLOAT)n=J.RG32F;if(p===J.HALF_FLOAT)n=J.RG16F;if(p===J.UNSIGNED_BYTE)n=J.RG8;if(p===J.UNSIGNED_SHORT&&F0)n=F0.RG16_EXT;if(p===J.SHORT&&F0)n=F0.RG16_SNORM_EXT}if(_===J.RG_INTEGER){if(p===J.UNSIGNED_BYTE)n=J.RG8UI;if(p===J.UNSIGNED_SHORT)n=J.RG16UI;if(p===J.UNSIGNED_INT)n=J.RG32UI;if(p===J.BYTE)n=J.RG8I;if(p===J.SHORT)n=J.RG16I;if(p===J.INT)n=J.RG32I}if(_===J.RGB_INTEGER){if(p===J.UNSIGNED_BYTE)n=J.RGB8UI;if(p===J.UNSIGNED_SHORT)n=J.RGB16UI;if(p===J.UNSIGNED_INT)n=J.RGB32UI;if(p===J.BYTE)n=J.RGB8I;if(p===J.SHORT)n=J.RGB16I;if(p===J.INT)n=J.RGB32I}if(_===J.RGBA_INTEGER){if(p===J.UNSIGNED_BYTE)n=J.RGBA8UI;if(p===J.UNSIGNED_SHORT)n=J.RGBA16UI;if(p===J.UNSIGNED_INT)n=J.RGBA32UI;if(p===J.BYTE)n=J.RGBA8I;if(p===J.SHORT)n=J.RGBA16I;if(p===J.INT)n=J.RGBA32I}if(_===J.RGB){if(p===J.UNSIGNED_SHORT&&F0)n=F0.RGB16_EXT;if(p===J.SHORT&&F0)n=F0.RGB16_SNORM_EXT;if(p===J.UNSIGNED_INT_5_9_9_9_REV)n=J.RGB9_E5;if(p===J.UNSIGNED_INT_10F_11F_11F_REV)n=J.R11F_G11F_B10F}if(_===J.RGBA){let a=Y0?zK:HJ.getTransfer(e);if(p===J.FLOAT)n=J.RGBA32F;if(p===J.HALF_FLOAT)n=J.RGBA16F;if(p===J.UNSIGNED_BYTE)n=a===RJ?J.SRGB8_ALPHA8:J.RGBA8;if(p===J.UNSIGNED_SHORT&&F0)n=F0.RGBA16_EXT;if(p===J.SHORT&&F0)n=F0.RGBA16_SNORM_EXT;if(p===J.UNSIGNED_SHORT_4_4_4_4)n=J.RGBA4;if(p===J.UNSIGNED_SHORT_5_5_5_1)n=J.RGB5_A1}if(n===J.R16F||n===J.R32F||n===J.RG16F||n===J.RG32F||n===J.RGBA16F||n===J.RGBA32F)Q.get("EXT_color_buffer_float");return n}function R(T,_){let p;if(T){if(_===null||_===b8||_===q7)p=J.DEPTH24_STENCIL8;else if(_===T9)p=J.DEPTH32F_STENCIL8;else if(_===l6)p=J.DEPTH24_STENCIL8,d0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===b8||_===q7)p=J.DEPTH_COMPONENT24;else if(_===T9)p=J.DEPTH_COMPONENT32F;else if(_===l6)p=J.DEPTH_COMPONENT16;return p}function I(T,_){if(L(T)===!0||T.isFramebufferTexture&&T.minFilter!==L9&&T.minFilter!==k9)return Math.log2(Math.max(_.width,_.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return _.mipmaps.length;else return 1}function k(T){let _=new WeakRef(T);Z.get(T).__ref=_,F.add(_),M.register(T,_,_)}function v(T){let _=Z.get(T).__ref;if(_===void 0)return;F.delete(_),M.unregister(_)}function w(T){y(T.target)}function h(T){x(T.target)}function y(T){if(T.removeEventListener("dispose",w),v(T),i(T),T.isVideoTexture)G.delete(T);if(T.isHTMLTexture)E.delete(T)}function x(T){T.removeEventListener("dispose",h),v(T),t(T)}function u(){for(let T of F){let _=T.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)x(_);else y(_)}F.clear(),E.clear()}function i(T){let _=Z.get(T);if(_.__webglInit===void 0)return;let p=T.source,$0=q.get(p);if($0){let e=$0[_.__cacheKey];if(e.usedTimes--,e.usedTimes===0)g(T);if(Object.keys($0).length===0)q.delete(p)}Z.remove(T)}function g(T){let _=Z.get(T);J.deleteTexture(_.__webglTexture);let p=T.source,$0=q.get(p);delete $0[_.__cacheKey],H.memory.textures--}function t(T){let _=Z.get(T);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let p=T.depthTexture;if(p&&p.renderTarget===T)y(p);if(T.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(_.__webglFramebuffer[e]))for(let Y0=0;Y0<_.__webglFramebuffer[e].length;Y0++)J.deleteFramebuffer(_.__webglFramebuffer[e][Y0]);else J.deleteFramebuffer(_.__webglFramebuffer[e]);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer[e])}else{if(Array.isArray(_.__webglFramebuffer))for(let e=0;e<_.__webglFramebuffer.length;e++)J.deleteFramebuffer(_.__webglFramebuffer[e]);else J.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)J.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let e=0;e<_.__webglColorRenderbuffer.length;e++)if(_.__webglColorRenderbuffer[e])J.deleteRenderbuffer(_.__webglColorRenderbuffer[e])}if(_.__webglDepthRenderbuffer)J.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let $0=T.textures;for(let e=0,Y0=$0.length;e<Y0;e++){let F0=Z.get($0[e]);if(F0.__webglTexture)J.deleteTexture(F0.__webglTexture),H.memory.textures--;Z.remove($0[e])}Z.remove(T)}let c=0;function o(){c=0}function I0(){return c}function E0(T){c=T}function r(){let T=c;if(T>=K.maxTextures)d0("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+K.maxTextures);return c+=1,T}function K0(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function C0(T,_){let p=Z.get(T);if(T.isVideoTexture)p0(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&p.__version!==T.version){let $0=T.image;if($0===null)d0("WebGLRenderer: Texture marked for update but no image data found.");else if($0.complete===!1)d0("WebGLRenderer: Texture marked for update but image is incomplete");else{z0(p,T,_);return}}else if(T.isExternalTexture)p.__webglTexture=T.sourceTexture?T.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,p.__webglTexture,J.TEXTURE0+_)}function v0(T,_){let p=Z.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&p.__version!==T.version){z0(p,T,_);return}else if(T.isExternalTexture)p.__webglTexture=T.sourceTexture?T.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,p.__webglTexture,J.TEXTURE0+_)}function j0(T,_){let p=Z.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&p.__version!==T.version){z0(p,T,_);return}$.bindTexture(J.TEXTURE_3D,p.__webglTexture,J.TEXTURE0+_)}function U0(T,_){let p=Z.get(T);if(T.version>0&&p.__version!==T.version){_0(p,T,_);return}$.bindTexture(J.TEXTURE_CUBE_MAP,p.__webglTexture,J.TEXTURE0+_)}let c0={[U6]:J.REPEAT,[K$]:J.CLAMP_TO_EDGE,[yU]:J.MIRRORED_REPEAT},i0={[L9]:J.NEAREST,[W$]:J.NEAREST_MIPMAP_NEAREST,[gZ]:J.NEAREST_MIPMAP_LINEAR,[k9]:J.LINEAR,[fU]:J.LINEAR_MIPMAP_NEAREST,[f8]:J.LINEAR_MIPMAP_LINEAR},g0={[lU]:J.NEVER,[AK]:J.ALWAYS,[cU]:J.LESS,[CK]:J.LEQUAL,[nU]:J.EQUAL,[_K]:J.GEQUAL,[sU]:J.GREATER,[iU]:J.NOTEQUAL};function KJ(T,_){let{magFilter:p,minFilter:$0}=_;if(_.type===T9&&_.format!==F7&&_.format!==R8&&Q.has("OES_texture_float_linear")===!1){if(p!==L9||$0!==L9&&$0!==W$)A9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");p=L9,$0=$0!==L9&&$0!==k9&&_.mipmaps.length>0?W$:L9}if(J.texParameteri(T,J.TEXTURE_WRAP_S,c0[_.wrapS]),J.texParameteri(T,J.TEXTURE_WRAP_T,c0[_.wrapT]),T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texParameteri(T,J.TEXTURE_WRAP_R,c0[_.wrapR]);if(J.texParameteri(T,J.TEXTURE_MAG_FILTER,i0[p]),J.texParameteri(T,J.TEXTURE_MIN_FILTER,i0[$0]),_.compareFunction)J.texParameteri(T,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(T,J.TEXTURE_COMPARE_FUNC,g0[_.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===L9)return;if(_.minFilter!==gZ&&_.minFilter!==f8)return;if(_.type===T9&&Q.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||Z.get(_).__currentAnisotropy){let e=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(T,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,K.getMaxAnisotropy())),Z.get(_).__currentAnisotropy=_.anisotropy}}}function J0(T,_){let p=!1;if(T.__webglInit===void 0)T.__webglInit=!0,_.addEventListener("dispose",w),k(_);let $0=_.source,e=q.get($0);if(e===void 0)e={},q.set($0,e);let Y0=K0(_);if(Y0!==T.__cacheKey){if(e[Y0]===void 0)e[Y0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,p=!0;e[Y0].usedTimes++;let F0=e[T.__cacheKey];if(F0!==void 0){if(e[T.__cacheKey].usedTimes--,F0.usedTimes===0)g(_)}T.__cacheKey=Y0,T.__webglTexture=e[Y0].texture}return p}function H0(T,_,p){return Math.floor(Math.floor(T/p)/_)}function X0(T,_,p,$0){let Y0=T.updateRanges;if(Y0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,_.width,_.height,p,$0,_.data);else{Y0.sort((x0,S)=>x0.start-S.start);let F0=0;for(let x0=1;x0<Y0.length;x0++){let S=Y0[F0],s=Y0[x0],Q0=S.start+S.count,W0=H0(s.start,_.width,4),R0=H0(S.start,_.width,4);if(s.start<=Q0+1&&W0===R0&&H0(s.start+s.count-1,_.width,4)===W0)S.count=Math.max(S.count,s.start+s.count-S.start);else++F0,Y0[F0]=s}Y0.length=F0+1;let n=$.getParameter(J.UNPACK_ROW_LENGTH),a=$.getParameter(J.UNPACK_SKIP_PIXELS),N0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,_.width);for(let x0=0,S=Y0.length;x0<S;x0++){let s=Y0[x0],Q0=Math.floor(s.start/4),W0=Math.ceil(s.count/4),R0=Q0%_.width,V0=Math.floor(Q0/_.width),A0=W0,G0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,R0),$.pixelStorei(J.UNPACK_SKIP_ROWS,V0),$.texSubImage2D(J.TEXTURE_2D,0,R0,V0,A0,1,p,$0,_.data)}T.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,n),$.pixelStorei(J.UNPACK_SKIP_PIXELS,a),$.pixelStorei(J.UNPACK_SKIP_ROWS,N0)}}function z0(T,_,p){let $0=J.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)$0=J.TEXTURE_2D_ARRAY;if(_.isData3DTexture)$0=J.TEXTURE_3D;let e=J0(T,_),Y0=_.source;$.bindTexture($0,T.__webglTexture,J.TEXTURE0+p);let F0=Z.get(Y0);if(Y0.version!==F0.__version||e===!0){if($.activeTexture(J.TEXTURE0+p),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let G0=HJ.getPrimaries(HJ.workingColorSpace),r0=_.colorSpace===M8?null:HJ.getPrimaries(_.colorSpace),w0=_.colorSpace===M8||G0===r0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,w0)}$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment);let a=B(_.image,!1,K.maxTextureSize);a=s0(_,a);let N0=W.convert(_.format,_.colorSpace),x0=W.convert(_.type),S=C(_.internalFormat,N0,x0,_.normalized,_.colorSpace,_.isVideoTexture);KJ($0,_);let s,Q0=_.mipmaps,W0=_.isVideoTexture!==!0,R0=F0.__version===void 0||e===!0,V0=Y0.dataReady,A0=I(_,a);if(_.isDepthTexture){if(S=R(_.format===R8,_.type),R0)if(W0)$.texStorage2D(J.TEXTURE_2D,1,S,a.width,a.height);else $.texImage2D(J.TEXTURE_2D,0,S,a.width,a.height,0,N0,x0,null)}else if(_.isDataTexture)if(Q0.length>0){if(W0&&R0)$.texStorage2D(J.TEXTURE_2D,A0,S,Q0[0].width,Q0[0].height);for(let G0=0,r0=Q0.length;G0<r0;G0++)if(s=Q0[G0],W0){if(V0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,s.width,s.height,N0,x0,s.data)}else $.texImage2D(J.TEXTURE_2D,G0,S,s.width,s.height,0,N0,x0,s.data);_.generateMipmaps=!1}else if(W0){if(R0)$.texStorage2D(J.TEXTURE_2D,A0,S,a.width,a.height);if(V0)X0(_,a,N0,x0)}else $.texImage2D(J.TEXTURE_2D,0,S,a.width,a.height,0,N0,x0,a.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(W0&&R0)$.texStorage3D(J.TEXTURE_2D_ARRAY,A0,S,Q0[0].width,Q0[0].height,a.depth);for(let G0=0,r0=Q0.length;G0<r0;G0++)if(s=Q0[G0],_.format!==O8)if(N0!==null)if(W0){if(V0)if(_.layerUpdates.size>0){let w0=UW(s.width,s.height,_.format,_.type);for(let M0 of _.layerUpdates){let QJ=s.data.subarray(M0*w0/s.data.BYTES_PER_ELEMENT,(M0+1)*w0/s.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,M0,s.width,s.height,1,N0,QJ)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,s.width,s.height,a.depth,N0,s.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,G0,S,s.width,s.height,a.depth,0,s.data,0,0);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(V0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,s.width,s.height,a.depth,N0,x0,s.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,G0,S,s.width,s.height,a.depth,0,N0,x0,s.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(W0&&R0)$.texStorage2D(J.TEXTURE_2D,A0,S,Q0[0].width,Q0[0].height);for(let G0=0,r0=Q0.length;G0<r0;G0++)if(s=Q0[G0],_.format!==O8)if(N0!==null)if(W0){if(V0)$.compressedTexSubImage2D(J.TEXTURE_2D,G0,0,0,s.width,s.height,N0,s.data)}else $.compressedTexImage2D(J.TEXTURE_2D,G0,S,s.width,s.height,0,s.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(V0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,s.width,s.height,N0,x0,s.data)}else $.texImage2D(J.TEXTURE_2D,G0,S,s.width,s.height,0,N0,x0,s.data)}else if(_.isDataArrayTexture)if(W0){if(R0)$.texStorage3D(J.TEXTURE_2D_ARRAY,A0,S,a.width,a.height,a.depth);if(V0)if(_.layerUpdates.size>0){let G0=UW(a.width,a.height,_.format,_.type);for(let r0 of _.layerUpdates){let w0=a.data.subarray(r0*G0/a.data.BYTES_PER_ELEMENT,(r0+1)*G0/a.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,r0,a.width,a.height,1,N0,x0,w0)}_.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,a.width,a.height,a.depth,N0,x0,a.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,S,a.width,a.height,a.depth,0,N0,x0,a.data);else if(_.isData3DTexture)if(W0){if(R0)$.texStorage3D(J.TEXTURE_3D,A0,S,a.width,a.height,a.depth);if(V0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,a.width,a.height,a.depth,N0,x0,a.data)}else $.texImage3D(J.TEXTURE_3D,0,S,a.width,a.height,a.depth,0,N0,x0,a.data);else if(_.isFramebufferTexture){if(R0)if(W0)$.texStorage2D(J.TEXTURE_2D,A0,S,a.width,a.height);else{let{width:G0,height:r0}=a;for(let w0=0;w0<A0;w0++)$.texImage2D(J.TEXTURE_2D,w0,S,G0,r0,0,N0,x0,null),G0>>=1,r0>>=1}}else if(_.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let G0=J.canvas;if(G0.getAttribute("content")!=="drawable")G0.setAttribute("content","drawable");if(!a.hasAttribute("drawable"))a.setAttribute("drawable","");if(a.parentNode!==G0){G0.appendChild(a),E.add(_),G0.onpaint=(QJ)=>{let bJ=QJ.changedElements;for(let C9 of E)if(bJ.includes(C9.image))C9.needsUpdate=!0},G0.requestPaint();return}let r0;try{r0=G0.getElementImageDefaultSize(a)}catch(QJ){if(QJ.name!=="InvalidStateError")throw QJ;G0.requestPaint();return}let w0=Math.ceil(r0.width),M0=Math.ceil(r0.height);if(w0===0||M0===0)return;if(R0||T.__width!==w0||T.__height!==M0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,w0,M0,0,J.RGBA,J.UNSIGNED_BYTE,null),T.__width=w0,T.__height=M0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,a,{width:w0,height:M0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(Q0.length>0){if(W0&&R0){let G0=gJ(Q0[0]);$.texStorage2D(J.TEXTURE_2D,A0,S,G0.width,G0.height)}for(let G0=0,r0=Q0.length;G0<r0;G0++)if(s=Q0[G0],W0){if(V0)$.texSubImage2D(J.TEXTURE_2D,G0,0,0,N0,x0,s)}else $.texImage2D(J.TEXTURE_2D,G0,S,N0,x0,s);_.generateMipmaps=!1}else if(W0){if(R0){let G0=gJ(a);$.texStorage2D(J.TEXTURE_2D,A0,S,G0.width,G0.height)}if(V0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,N0,x0,a)}else $.texImage2D(J.TEXTURE_2D,0,S,N0,x0,a);if(L(_)&&_.mipmapsAutoUpdate===!0)V($0);if(F0.__version=Y0.version,_.onUpdate)_.onUpdate(_)}T.__version=_.version}function _0(T,_,p){if(_.image.length!==6)return;let $0=J0(T,_),e=_.source;$.bindTexture(J.TEXTURE_CUBE_MAP,T.__webglTexture,J.TEXTURE0+p);let Y0=Z.get(e);if(e.version!==Y0.__version||$0===!0){$.activeTexture(J.TEXTURE0+p);let F0=HJ.getPrimaries(HJ.workingColorSpace),n=_.colorSpace===M8?null:HJ.getPrimaries(_.colorSpace),a=_.colorSpace===M8||F0===n?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a);let N0=_.isCompressedTexture||_.image[0].isCompressedTexture,x0=_.image[0]&&_.image[0].isDataTexture,S=[];for(let M0=0;M0<6;M0++){if(!N0&&!x0)S[M0]=B(_.image[M0],!0,K.maxCubemapSize);else S[M0]=x0?_.image[M0].image:_.image[M0];S[M0]=s0(_,S[M0])}let s=S[0],Q0=W.convert(_.format,_.colorSpace),W0=W.convert(_.type),R0=C(_.internalFormat,Q0,W0,_.normalized,_.colorSpace),V0=_.isVideoTexture!==!0,A0=Y0.__version===void 0||$0===!0,G0=e.dataReady,r0=I(_,s);KJ(J.TEXTURE_CUBE_MAP,_);let w0;if(_.isDepthTexture){if(R0=R(_.format===R8,_.type),A0)if(V0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,R0,s.width,s.height);else for(let M0=0;M0<6;M0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,R0,s.width,s.height,0,Q0,W0,null)}else if(N0){if(V0&&A0)$.texStorage2D(J.TEXTURE_CUBE_MAP,r0,R0,s.width,s.height);for(let M0=0;M0<6;M0++){w0=S[M0].mipmaps;for(let QJ=0;QJ<w0.length;QJ++){let bJ=w0[QJ];if(_.format!==O8)if(Q0!==null)if(V0){if(G0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,QJ,0,0,bJ.width,bJ.height,Q0,bJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,QJ,R0,bJ.width,bJ.height,0,bJ.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(V0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,QJ,0,0,bJ.width,bJ.height,Q0,W0,bJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,QJ,R0,bJ.width,bJ.height,0,Q0,W0,bJ.data)}}}else{if(w0=_.mipmaps,V0&&A0){if(w0.length>0)r0++;let M0=gJ(S[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,r0,R0,M0.width,M0.height)}for(let M0=0;M0<6;M0++)if(x0){if(V0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,0,0,S[M0].width,S[M0].height,Q0,W0,S[M0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,R0,S[M0].width,S[M0].height,0,Q0,W0,S[M0].data);for(let QJ=0;QJ<w0.length;QJ++){let C9=w0[QJ].image[M0].image;if(V0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,QJ+1,0,0,C9.width,C9.height,Q0,W0,C9.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,QJ+1,R0,C9.width,C9.height,0,Q0,W0,C9.data)}}else{if(V0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,0,0,Q0,W0,S[M0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,R0,Q0,W0,S[M0]);for(let QJ=0;QJ<w0.length;QJ++){let bJ=w0[QJ];if(V0){if(G0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,QJ+1,0,0,Q0,W0,bJ.image[M0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,QJ+1,R0,Q0,W0,bJ.image[M0])}}}if(L(_)&&_.mipmapsAutoUpdate===!0)V(J.TEXTURE_CUBE_MAP);if(Y0.__version=e.version,_.onUpdate)_.onUpdate(_)}T.__version=_.version}function b0(T,_,p,$0,e,Y0){let F0=W.convert(p.format,p.colorSpace),n=W.convert(p.type),a=C(p.internalFormat,F0,n,p.normalized,p.colorSpace),N0=Z.get(_),x0=Z.get(p);if(x0.__renderTarget=_,!N0.__hasExternalTextures){let S=Math.max(1,_.width>>Y0),s=Math.max(1,_.height>>Y0);if(e===J.TEXTURE_3D||e===J.TEXTURE_2D_ARRAY)$.texImage3D(e,Y0,a,S,s,_.depth,0,F0,n,null);else $.texImage2D(e,Y0,a,S,s,0,F0,n,null)}if($.bindFramebuffer(J.FRAMEBUFFER,T),EJ(_))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,$0,e,x0.__webglTexture,0,q0(_));else if(e===J.TEXTURE_2D||e>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,$0,e,x0.__webglTexture,Y0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function y0(T,_,p){if(J.bindRenderbuffer(J.RENDERBUFFER,T),_.depthBuffer){let $0=_.depthTexture,e=$0&&$0.isDepthTexture?$0.type:null,Y0=R(_.stencilBuffer,e),F0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(EJ(_))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(_),Y0,_.width,_.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(_),Y0,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,Y0,_.width,_.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,F0,J.RENDERBUFFER,T)}else{let $0=_.textures;for(let e=0;e<$0.length;e++){let Y0=$0[e],F0=W.convert(Y0.format,Y0.colorSpace),n=W.convert(Y0.type),a=C(Y0.internalFormat,F0,n,Y0.normalized,Y0.colorSpace);if(EJ(_))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(_),a,_.width,_.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(_),a,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,a,_.width,_.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function $J(T,_,p){let $0=_.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let e=Z.get(_.depthTexture);e.__renderTarget=_;let Y0=$0?_.depthTexture.image[0]:_.depthTexture.image;if(!e.__webglTexture||Y0.width!==_.width||Y0.height!==_.height)Y0.width=_.width,Y0.height=_.height,_.depthTexture.needsUpdate=!0;if($0)U0(_.depthTexture,0);else C0(_.depthTexture,0);let F0=e.__webglTexture,n=q0(_),a=$0?J.TEXTURE_CUBE_MAP_POSITIVE_X+p:J.TEXTURE_2D,N0=_.depthTexture.format===R8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(_.depthTexture.format===F7)if(EJ(_))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,N0,a,F0,0,n);else J.framebufferTexture2D(J.FRAMEBUFFER,N0,a,F0,0);else if(_.depthTexture.format===R8)if(EJ(_))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,N0,a,F0,0,n);else J.framebufferTexture2D(J.FRAMEBUFFER,N0,a,F0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function JJ(T){let _=Z.get(T),p=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let $0=T.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if($0){let e=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$0.removeEventListener("dispose",e)};$0.addEventListener("dispose",e),_.__depthDisposeCallback=e}_.__boundDepthTexture=$0}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(p)for(let $0=0;$0<6;$0++)$J(_.__webglFramebuffer[$0],T,$0);else if(T.texture.mipmaps.length>0)$J(_.__webglFramebuffer[0],T,0);else $J(_.__webglFramebuffer,T,0);else if(p){_.__webglDepthbuffer=[];for(let $0=0;$0<6;$0++)if($.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[$0]),_.__webglDepthbuffer[$0]===void 0)_.__webglDepthbuffer[$0]=J.createRenderbuffer(),y0(_.__webglDepthbuffer[$0],T,!1);else{let e=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=_.__webglDepthbuffer[$0];J.bindRenderbuffer(J.RENDERBUFFER,Y0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,Y0)}}else{if(T.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=J.createRenderbuffer(),y0(_.__webglDepthbuffer,T,!1);else{let e=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Y0=_.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Y0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,Y0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function GJ(T,_,p){let $0=Z.get(T);if(_!==void 0)b0($0.__webglFramebuffer,T,T.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(p!==void 0)JJ(T)}function b(T){let _=T.texture,p=Z.get(T),$0=Z.get(_);T.addEventListener("dispose",h),k(T);let e=T.textures,Y0=T.isWebGLCubeRenderTarget===!0,F0=e.length>1;if(!F0){if($0.__webglTexture===void 0)$0.__webglTexture=J.createTexture();$0.__version=_.version,H.memory.textures++}if(Y0){p.__webglFramebuffer=[];for(let n=0;n<6;n++)if(_.mipmaps.length>0){p.__webglFramebuffer[n]=[];for(let a=0;a<_.mipmaps.length;a++)p.__webglFramebuffer[n][a]=J.createFramebuffer()}else p.__webglFramebuffer[n]=J.createFramebuffer()}else{if(_.mipmaps.length>0){p.__webglFramebuffer=[];for(let n=0;n<_.mipmaps.length;n++)p.__webglFramebuffer[n]=J.createFramebuffer()}else p.__webglFramebuffer=J.createFramebuffer();if(F0)for(let n=0,a=e.length;n<a;n++){let N0=Z.get(e[n]);if(N0.__webglTexture===void 0)N0.__webglTexture=J.createTexture(),H.memory.textures++}if(T.samples>0&&EJ(T)===!1){p.__webglMultisampledFramebuffer=J.createFramebuffer(),p.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let n=0;n<e.length;n++){let a=e[n];p.__webglColorRenderbuffer[n]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,p.__webglColorRenderbuffer[n]);let N0=W.convert(a.format,a.colorSpace),x0=W.convert(a.type),S=C(a.internalFormat,N0,x0,a.normalized,a.colorSpace,T.isXRRenderTarget===!0),s=q0(T);J.renderbufferStorageMultisample(J.RENDERBUFFER,s,S,T.width,T.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+n,J.RENDERBUFFER,p.__webglColorRenderbuffer[n])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),T.depthBuffer)p.__webglDepthRenderbuffer=J.createRenderbuffer(),y0(p.__webglDepthRenderbuffer,T,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(Y0){$.bindTexture(J.TEXTURE_CUBE_MAP,$0.__webglTexture),KJ(J.TEXTURE_CUBE_MAP,_);for(let n=0;n<6;n++)if(_.mipmaps.length>0)for(let a=0;a<_.mipmaps.length;a++)b0(p.__webglFramebuffer[n][a],T,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else b0(p.__webglFramebuffer[n],T,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);if(L(_))V(J.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}else if(F0){for(let n=0,a=e.length;n<a;n++){let N0=e[n],x0=Z.get(N0),S=J.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)S=T.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(S,x0.__webglTexture),KJ(S,N0),b0(p.__webglFramebuffer,T,N0,J.COLOR_ATTACHMENT0+n,S,0),L(N0))V(S)}$.unbindTexture()}else{let n=J.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)n=T.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(n,$0.__webglTexture),KJ(n,_),_.mipmaps.length>0)for(let a=0;a<_.mipmaps.length;a++)b0(p.__webglFramebuffer[a],T,_,J.COLOR_ATTACHMENT0,n,a);else b0(p.__webglFramebuffer,T,_,J.COLOR_ATTACHMENT0,n,0);if(L(_))V(n);else if(_.mipmaps.length>0)J.texParameteri(n,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);$.unbindTexture()}if(T.depthBuffer)JJ(T)}function hJ(T){let _=T.textures;for(let p=0,$0=_.length;p<$0;p++){let e=_[p];if(L(e)&&e.mipmapsAutoUpdate===!0){let Y0=z(T),F0=Z.get(e).__webglTexture;$.bindTexture(Y0,F0),V(Y0),$.unbindTexture()}}}let a0=[];function vJ(T){if(T.samples>0){if(EJ(T)===!1){let{textures:_,width:p,height:$0}=T,e=J.COLOR_BUFFER_BIT,Y0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=Z.get(T),n=_.length>1;if(n)for(let N0=0;N0<_.length;N0++)$.bindFramebuffer(J.FRAMEBUFFER,F0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,F0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,F0.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,F0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,F0.__webglFramebuffer);for(let N0=0;N0<_.length;N0++){if(T.resolveDepthBuffer){if(T.depthBuffer)e|=J.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)e|=J.STENCIL_BUFFER_BIT}if(n){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,F0.__webglColorRenderbuffer[N0]);let x0=Z.get(_[N0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,x0,0)}if(J.blitFramebuffer(0,0,p,$0,0,0,p,$0,e,J.NEAREST),Y===!0){if(a0.length=0,a0.push(J.COLOR_ATTACHMENT0+N0),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)a0.push(Y0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,a0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),n)for(let N0=0;N0<_.length;N0++){$.bindFramebuffer(J.FRAMEBUFFER,F0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.RENDERBUFFER,F0.__webglColorRenderbuffer[N0]);let x0=Z.get(_[N0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,F0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+N0,J.TEXTURE_2D,x0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,F0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Y){let _=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[_])}}}function q0(T){return Math.min(K.maxSamples,T.samples)}function EJ(T){let _=Z.get(T);return T.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function p0(T){let _=H.render.frame;if(G.get(T)!==_)G.set(T,_),T.update()}function s0(T,_){let{colorSpace:p,format:$0,type:e}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return _;if(p!==PK&&p!==M8)if(HJ.getTransfer(p)===RJ){if($0!==O8||e!==l9)d0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else m0("WebGLTextures: Unsupported texture color space:",p);return _}function gJ(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)X.width=T.naturalWidth||T.width,X.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)X.width=T.displayWidth,X.height=T.displayHeight;else X.width=T.width,X.height=T.height;return X}this.allocateTextureUnit=r,this.resetTextureUnits=o,this.getTextureUnits=I0,this.setTextureUnits=E0,this.setTexture2D=C0,this.setTexture2DArray=v0,this.setTexture3D=j0,this.setTextureCube=U0,this.rebindTextures=GJ,this.setupRenderTarget=b,this.updateRenderTargetMipmap=hJ,this.updateMultisampleRenderTarget=vJ,this.setupDepthRenderbuffer=JJ,this.setupFrameBufferTexture=b0,this.useMultisampledRTT=EJ,this.dispose=u}function zF(J,Q){function $(Z,K=M8){let W,H=HJ.getTransfer(K);if(Z===l9)return J.UNSIGNED_BYTE;if(Z===mZ)return J.UNSIGNED_SHORT_4_4_4_4;if(Z===dZ)return J.UNSIGNED_SHORT_5_5_5_1;if(Z===hU)return J.UNSIGNED_INT_5_9_9_9_REV;if(Z===gU)return J.UNSIGNED_INT_10F_11F_11F_REV;if(Z===bU)return J.BYTE;if(Z===xU)return J.SHORT;if(Z===l6)return J.UNSIGNED_SHORT;if(Z===pZ)return J.INT;if(Z===b8)return J.UNSIGNED_INT;if(Z===T9)return J.FLOAT;if(Z===S9)return J.HALF_FLOAT;if(Z===pU)return J.ALPHA;if(Z===mU)return J.RGB;if(Z===O8)return J.RGBA;if(Z===F7)return J.DEPTH_COMPONENT;if(Z===R8)return J.DEPTH_STENCIL;if(Z===dU)return J.RED;if(Z===uZ)return J.RED_INTEGER;if(Z===D7)return J.RG;if(Z===lZ)return J.RG_INTEGER;if(Z===cZ)return J.RGBA_INTEGER;if(Z===H$||Z===U$||Z===Y$||Z===X$)if(H===RJ)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if(Z===H$)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Z===U$)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Z===Y$)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Z===X$)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if(Z===H$)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Z===U$)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Z===Y$)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Z===X$)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Z===nZ||Z===sZ||Z===iZ||Z===oZ)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if(Z===nZ)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Z===sZ)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Z===iZ)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Z===oZ)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Z===aZ||Z===rZ||Z===tZ||Z===eZ||Z===JK||Z===G$||Z===QK)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if(Z===aZ||Z===rZ)return H===RJ?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if(Z===tZ)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if(Z===eZ)return W.COMPRESSED_R11_EAC;if(Z===JK)return W.COMPRESSED_SIGNED_R11_EAC;if(Z===G$)return W.COMPRESSED_RG11_EAC;if(Z===QK)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if(Z===$K||Z===ZK||Z===KK||Z===WK||Z===HK||Z===UK||Z===YK||Z===XK||Z===GK||Z===NK||Z===EK||Z===qK||Z===FK||Z===DK)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if(Z===$K)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Z===ZK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Z===KK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Z===WK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Z===HK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Z===UK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Z===YK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Z===XK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Z===GK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Z===NK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Z===EK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Z===qK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Z===FK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Z===DK)return H===RJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Z===OK||Z===RK||Z===MK)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if(Z===OK)return H===RJ?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Z===RK)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Z===MK)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Z===LK||Z===VK||Z===N$||Z===BK)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if(Z===LK)return W.COMPRESSED_RED_RGTC1_EXT;if(Z===VK)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Z===N$)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Z===BK)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Z===q7)return J.UNSIGNED_INT_24_8;return J[Z]!==void 0?J[Z]:null}return{convert:$}}var CF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_F=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class rY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new R$(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new n9({vertexShader:CF,fragmentShader:_F,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new zJ(new TJ(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tY extends L8{constructor(J,Q){super();let $=this,Z=null,K=1,W=null,H="local-floor",U=1,Y=null,X=null,G=null,E=null,N=null,q=null,F=typeof XRWebGLBinding<"u",M=new rY,D={},O=Q.getContextAttributes(),B=null,L=null,V=[],z=[],C=new Z0,R=null,I=null,k=new cJ;k.viewport=new LJ;let v=new cJ;v.viewport=new LJ;let w=[k,v],h=new KW,y=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(r){let K0=V[r];if(K0===void 0)K0=new i6,V[r]=K0;return K0.getTargetRaySpace()},this.getControllerGrip=function(r){let K0=V[r];if(K0===void 0)K0=new i6,V[r]=K0;return K0.getGripSpace()},this.getHand=function(r){let K0=V[r];if(K0===void 0)K0=new i6,V[r]=K0;return K0.getHandSpace()};function u(r){let K0=z.indexOf(r.inputSource);if(K0===-1)return;let C0=V[K0];if(C0!==void 0)C0.update(r.inputSource,r.frame,Y||W),C0.dispatchEvent({type:r.type,data:r.inputSource})}function i(){Z.removeEventListener("select",u),Z.removeEventListener("selectstart",u),Z.removeEventListener("selectend",u),Z.removeEventListener("squeeze",u),Z.removeEventListener("squeezestart",u),Z.removeEventListener("squeezeend",u),Z.removeEventListener("end",i),Z.removeEventListener("inputsourceschange",g);for(let r=0;r<V.length;r++){let K0=z[r];if(K0===null)continue;z[r]=null,V[r].disconnect(K0)}y=null,x=null,M.reset();for(let r in D)delete D[r];if(J.setRenderTarget(B),N=null,E=null,G=null,Z=null,L=null,E0.stop(),$.isPresenting=!1,J.setPixelRatio(R),J.setSize(C.width,C.height,!1),I!==null){let r=I.camera;r.fov=I.fov,r.zoom=I.zoom,r.updateProjectionMatrix(),I=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(r){if(K=r,$.isPresenting===!0)d0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(r){if(H=r,$.isPresenting===!0)d0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Y||W},this.setReferenceSpace=function(r){Y=r},this.getBaseLayer=function(){return E!==null?E:N},this.getBinding=function(){if(G===null&&F)G=new XRWebGLBinding(Z,Q);return G},this.getFrame=function(){return q},this.getSession=function(){return Z},this.setSession=async function(r){if(Z=r,Z!==null){if(B=J.getRenderTarget(),Z.addEventListener("select",u),Z.addEventListener("selectstart",u),Z.addEventListener("selectend",u),Z.addEventListener("squeeze",u),Z.addEventListener("squeezestart",u),Z.addEventListener("squeezeend",u),Z.addEventListener("end",i),Z.addEventListener("inputsourceschange",g),O.xrCompatible!==!0)await Q.makeXRCompatible();if(R=J.getPixelRatio(),J.getSize(C),!(F&&("createProjectionLayer"in XRWebGLBinding.prototype))){let C0={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:K};N=new XRWebGLLayer(Z,Q,C0),Z.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),L=new $9(N.framebufferWidth,N.framebufferHeight,{format:O8,type:l9,colorSpace:J.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let C0=null,v0=null,j0=null;if(O.depth)j0=O.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,C0=O.stencil?R8:F7,v0=O.stencil?q7:b8;let U0={colorFormat:Q.RGBA8,depthFormat:j0,scaleFactor:K};G=this.getBinding(),E=G.createProjectionLayer(U0),Z.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),L=new $9(E.textureWidth,E.textureHeight,{format:O8,type:l9,depthTexture:new g8(E.textureWidth,E.textureHeight,v0,void 0,void 0,void 0,void 0,void 0,void 0,C0),stencilBuffer:O.stencil,colorSpace:J.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(U),Y=null,W=await Z.requestReferenceSpace(H),E0.setContext(Z),E0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Z!==null)return Z.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function g(r){for(let K0=0;K0<r.removed.length;K0++){let C0=r.removed[K0],v0=z.indexOf(C0);if(v0>=0)z[v0]=null,V[v0].disconnect(C0)}for(let K0=0;K0<r.added.length;K0++){let C0=r.added[K0],v0=z.indexOf(C0);if(v0===-1){for(let U0=0;U0<V.length;U0++)if(U0>=z.length){z.push(C0),v0=U0;break}else if(z[U0]===null){z[U0]=C0,v0=U0;break}if(v0===-1)break}let j0=V[v0];if(j0)j0.connect(C0)}}function t(r,K0){if(K0===null)r.matrixWorld.copy(r.matrix);else r.matrixWorld.multiplyMatrices(K0.matrixWorld,r.matrix);r.matrixWorldInverse.copy(r.matrixWorld).invert()}this.updateCamera=function(r){if(Z===null)return;let{near:K0,far:C0}=r;if(M.texture!==null){if(M.depthNear>0)K0=M.depthNear;if(M.depthFar>0)C0=M.depthFar}if(h.near=v.near=k.near=K0,h.far=v.far=k.far=C0,y!==h.near||x!==h.far)Z.updateRenderState({depthNear:h.near,depthFar:h.far}),y=h.near,x=h.far;h.layers.mask=r.layers.mask|6,k.layers.mask=h.layers.mask&-5,v.layers.mask=h.layers.mask&-3;let v0=r.parent,j0=h.cameras;t(h,v0);for(let U0=0;U0<j0.length;U0++)t(j0[U0],v0);if(h.projectionMatrix.copy(k.projectionMatrix),h.projectionMatrixInverse.copy(k.projectionMatrixInverse),I===null&&r.isPerspectiveCamera)I={camera:r,fov:r.fov,zoom:r.zoom};c(r,h,v0)};function c(r,K0,C0){if(C0===null)r.matrix.copy(K0.matrixWorld);else r.matrix.copy(C0.matrixWorld),r.matrix.invert(),r.matrix.multiply(K0.matrixWorld);if(r.matrix.decompose(r.position,r.quaternion,r.scale),r.updateMatrixWorld(!0),r.projectionMatrix.copy(K0.projectionMatrix),r.projectionMatrixInverse.copy(K0.projectionMatrixInverse),r.isPerspectiveCamera)r.fov=Y7*2*Math.atan(1/r.projectionMatrix.elements[5]),r.zoom=1}this.getCamera=function(){return h},this.getFoveation=function(){if(E===null&&N===null)return;return U},this.setFoveation=function(r){if(U=r,E!==null)E.fixedFoveation=r;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=r},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(h)},this.getCameraTexture=function(r){return D[r]};let o=null;function I0(r,K0){if(X=K0.getViewerPose(Y||W),q=K0,X!==null){let C0=X.views;if(N!==null)J.setRenderTargetFramebuffer(L,N.framebuffer),J.setRenderTarget(L);let v0=!1;if(C0.length!==h.cameras.length)h.cameras.length=0,v0=!0;for(let i0=0;i0<C0.length;i0++){let g0=C0[i0],KJ=null;if(N!==null)KJ=N.getViewport(g0);else{let H0=G.getViewSubImage(E,g0);if(KJ=H0.viewport,i0===0)J.setRenderTargetTextures(L,H0.colorTexture,H0.depthStencilTexture),J.setRenderTarget(L)}let J0=w[i0];if(J0===void 0)J0=new cJ,J0.layers.enable(i0),J0.viewport=new LJ,w[i0]=J0;if(J0.matrix.fromArray(g0.transform.matrix),J0.matrix.decompose(J0.position,J0.quaternion,J0.scale),J0.projectionMatrix.fromArray(g0.projectionMatrix),J0.projectionMatrixInverse.copy(J0.projectionMatrix).invert(),J0.viewport.set(KJ.x,KJ.y,KJ.width,KJ.height),i0===0)h.matrix.copy(J0.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale);if(v0===!0)h.cameras.push(J0)}let j0=Z.enabledFeatures;if(j0&&j0.includes("depth-sensing")&&Z.depthUsage=="gpu-optimized"&&F){G=$.getBinding();let i0=G.getDepthInformation(C0[0]);if(i0&&i0.isValid&&i0.texture)M.init(i0,Z.renderState)}if(j0&&j0.includes("camera-access")&&F){J.state.unbindTexture(),G=$.getBinding();for(let i0=0;i0<C0.length;i0++){let g0=C0[i0].camera;if(g0){let KJ=D[g0];if(!KJ)KJ=new R$,D[g0]=KJ;let J0=G.getCameraImage(g0);KJ.sourceTexture=J0}}}}for(let C0=0;C0<V.length;C0++){let v0=z[C0],j0=V[C0];if(v0!==null&&j0!==void 0)j0.update(v0,K0,Y||W)}if(o)o(r,K0);if(K0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:K0});q=null}let E0=new fY;E0.setAnimationLoop(I0),this.setAnimationLoop=function(r){o=r},this.dispose=function(){}}}var AF=new OJ,eY=new o0;eY.set(-1,0,0,0,1,0,0,0,1);function kF(J,Q){function $(D,O){if(D.matrixAutoUpdate===!0)D.updateMatrix();O.value.copy(D.matrix)}function Z(D,O){if(O.color.getRGB(D.fogColor.value,uK(J)),O.isFog)D.fogNear.value=O.near,D.fogFar.value=O.far;else if(O.isFogExp2)D.fogDensity.value=O.density}function K(D,O,B,L,V){if(O.isNodeMaterial)O.uniformsNeedUpdate=!1;else if(O.isMeshBasicMaterial)W(D,O);else if(O.isMeshLambertMaterial){if(W(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshToonMaterial)W(D,O),E(D,O);else if(O.isMeshPhongMaterial){if(W(D,O),G(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshStandardMaterial){if(W(D,O),N(D,O),O.isMeshPhysicalMaterial)q(D,O,V)}else if(O.isMeshMatcapMaterial)W(D,O),F(D,O);else if(O.isMeshDepthMaterial)W(D,O);else if(O.isMeshDistanceMaterial)W(D,O),M(D,O);else if(O.isMeshNormalMaterial)W(D,O);else if(O.isLineBasicMaterial){if(H(D,O),O.isLineDashedMaterial)U(D,O)}else if(O.isPointsMaterial)Y(D,O,B,L);else if(O.isSpriteMaterial)X(D,O);else if(O.isShadowMaterial)D.color.value.copy(O.color),D.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function W(D,O){if(D.opacity.value=O.opacity,O.color)D.diffuse.value.copy(O.color);if(O.emissive)D.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)D.map.value=O.map,$(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.bumpMap){if(D.bumpMap.value=O.bumpMap,$(O.bumpMap,D.bumpMapTransform),D.bumpScale.value=O.bumpScale,O.side===Q9)D.bumpScale.value*=-1}if(O.normalMap){if(D.normalMap.value=O.normalMap,$(O.normalMap,D.normalMapTransform),D.normalScale.value.copy(O.normalScale),O.side===Q9)D.normalScale.value.negate()}if(O.displacementMap)D.displacementMap.value=O.displacementMap,$(O.displacementMap,D.displacementMapTransform),D.displacementScale.value=O.displacementScale,D.displacementBias.value=O.displacementBias;if(O.emissiveMap)D.emissiveMap.value=O.emissiveMap,$(O.emissiveMap,D.emissiveMapTransform);if(O.specularMap)D.specularMap.value=O.specularMap,$(O.specularMap,D.specularMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest;let B=Q.get(O),L=B.envMap,V=B.envMapRotation;if(L){if(D.envMap.value=L,D.envMapRotation.value.setFromMatrix4(AF.makeRotationFromEuler(V)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(eY);D.reflectivity.value=O.reflectivity,D.ior.value=O.ior,D.refractionRatio.value=O.refractionRatio}if(O.lightMap)D.lightMap.value=O.lightMap,D.lightMapIntensity.value=O.lightMapIntensity,$(O.lightMap,D.lightMapTransform);if(O.aoMap)D.aoMap.value=O.aoMap,D.aoMapIntensity.value=O.aoMapIntensity,$(O.aoMap,D.aoMapTransform)}function H(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,O.map)D.map.value=O.map,$(O.map,D.mapTransform)}function U(D,O){D.dashSize.value=O.dashSize,D.totalSize.value=O.dashSize+O.gapSize,D.scale.value=O.scale}function Y(D,O,B,L){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.size.value=O.size*B,D.scale.value=L*0.5,O.map)D.map.value=O.map,$(O.map,D.uvTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function X(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.rotation.value=O.rotation,O.map)D.map.value=O.map,$(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,$(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function G(D,O){D.specular.value.copy(O.specular),D.shininess.value=Math.max(O.shininess,0.0001)}function E(D,O){if(O.gradientMap)D.gradientMap.value=O.gradientMap}function N(D,O){if(D.metalness.value=O.metalness,O.metalnessMap)D.metalnessMap.value=O.metalnessMap,$(O.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=O.roughness,O.roughnessMap)D.roughnessMap.value=O.roughnessMap,$(O.roughnessMap,D.roughnessMapTransform);if(O.envMap)D.envMapIntensity.value=O.envMapIntensity}function q(D,O,B){if(D.ior.value=O.ior,O.diffuseRoughness>0){if(D.diffuseRoughness.value=O.diffuseRoughness,O.diffuseRoughnessMap)D.diffuseRoughnessMap.value=O.diffuseRoughnessMap,$(O.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(O.sheen>0){if(D.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),D.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)D.sheenColorMap.value=O.sheenColorMap,$(O.sheenColorMap,D.sheenColorMapTransform);if(O.sheenRoughnessMap)D.sheenRoughnessMap.value=O.sheenRoughnessMap,$(O.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(D.clearcoat.value=O.clearcoat,D.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)D.clearcoatMap.value=O.clearcoatMap,$(O.clearcoatMap,D.clearcoatMapTransform);if(O.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,$(O.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(D.clearcoatNormalMap.value=O.clearcoatNormalMap,$(O.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===Q9)D.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)D.dispersion.value=O.dispersion;if(O.retroreflectivity>0)D.retroreflectivity.value=O.retroreflectivity;if(O.iridescence>0){if(D.iridescence.value=O.iridescence,D.iridescenceIOR.value=O.iridescenceIOR,D.iridescenceThicknessMinimum.value=O.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=O.iridescenceThicknessMaximum,O.iridescenceMap)D.iridescenceMap.value=O.iridescenceMap,$(O.iridescenceMap,D.iridescenceMapTransform);if(O.iridescenceThicknessMap)D.iridescenceThicknessMap.value=O.iridescenceThicknessMap,$(O.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(O.transmission>0){if(D.transmission.value=O.transmission,D.transmissionSamplerMap.value=B.texture,D.transmissionSamplerSize.value.set(B.width,B.height),O.transmissionMap)D.transmissionMap.value=O.transmissionMap,$(O.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=O.thickness,O.thicknessMap)D.thicknessMap.value=O.thicknessMap,$(O.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=O.attenuationDistance,D.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(D.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)D.anisotropyMap.value=O.anisotropyMap,$(O.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=O.specularIntensity,D.specularColor.value.copy(O.specularColor),O.specularColorMap)D.specularColorMap.value=O.specularColorMap,$(O.specularColorMap,D.specularColorMapTransform);if(O.specularIntensityMap)D.specularIntensityMap.value=O.specularIntensityMap,$(O.specularIntensityMap,D.specularIntensityMapTransform)}function F(D,O){if(O.matcap)D.matcap.value=O.matcap}function M(D,O){let B=Q.get(O).light;D.referencePosition.value.setFromMatrixPosition(B.matrixWorld),D.nearDistance.value=B.shadow.camera.near,D.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:Z,refreshMaterialUniforms:K}}function TF(J,Q,$,Z){let K={},W={};function H(B,L){let V=L.program;Z.uniformBlockBinding(B,V,K[B.id])}function U(B,L){let V=K[B.id];if(V===void 0)F(B),V=Y(B),K[B.id]=V,B.addEventListener("dispose",D);let z=L.program;Z.updateUBOMapping(B,z);let C=Q.render.frame;if(W[B.id]!==C)X(B),W[B.id]=C}function Y(B){let L=J.createBuffer(),V=B.__size,z=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,L),J.bufferData(J.UNIFORM_BUFFER,V,z),J.bindBuffer(J.UNIFORM_BUFFER,null),L}function X(B){let L=K[B.id],V=B.uniforms,z=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,L);for(let C=0,R=V.length;C<R;C++){let I=V[C];if(Array.isArray(I))for(let k=0,v=I.length;k<v;k++)G(I[k],C,k,z);else G(I,C,0,z)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(B,L,V,z){if(N(B,L,V,z)===!0){let{__offset:C,value:R}=B;if(Array.isArray(R)){let I=0;for(let k=0;k<R.length;k++){let v=R[k],w=M(v,!0);E(v,B.__data,I),I+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else E(R,B.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,C,B.__data)}}function E(B,L,V){if(typeof B==="number"||typeof B==="boolean")L[V]=B;else if(B.isMatrix3)L[V]=B.elements[0],L[V+1]=B.elements[1],L[V+2]=B.elements[2],L[V+3]=0,L[V+4]=B.elements[3],L[V+5]=B.elements[4],L[V+6]=B.elements[5],L[V+7]=0,L[V+8]=B.elements[6],L[V+9]=B.elements[7],L[V+10]=B.elements[8],L[V+11]=0;else if(ArrayBuffer.isView(B))L.set(B.subarray(0,L.length-V),V);else B.toArray(L,V)}function N(B,L,V,z){let C=B.value,R=L+"_"+V;if(Array.isArray(C)){if(z[R]===void 0)z[R]=[];let I=z[R],k=!1;for(let v=0;v<C.length;v++)if(q(C[v],I,v)===!0)k=!0;return k}return q(C,z,R)}function q(B,L,V){if(L[V]===void 0){if(typeof B==="number"||typeof B==="boolean")L[V]=B;else if(ArrayBuffer.isView(B))L[V]=B.slice();else L[V]=B.clone();return!0}else{let z=L[V];if(typeof B==="number"||typeof B==="boolean"){if(z!==B)return L[V]=B,!0}else if(ArrayBuffer.isView(B))return!0;else if(z.equals(B)===!1)return z.copy(B),!0}return!1}function F(B){let L=B.uniforms,V=0,z=16;for(let R=0,I=L.length;R<I;R++){let k=Array.isArray(L[R])?L[R]:[L[R]];for(let v=0,w=k.length;v<w;v++){let h=k[v],y=Array.isArray(h.value)?h.value:[h.value],x=Array.isArray(L[R])||Array.isArray(h.value),u=V;for(let g=0,t=y.length;g<t;g++){let c=y[g],o=M(c,x),I0=V%z,E0=I0%o.boundary,r=I0+E0;if(V+=E0,r!==0&&z-r<o.storage)V+=z-r;if(g===0)u=V;V+=o.storage}let i=h.type==="int"?Int32Array:h.type==="uint"?Uint32Array:Float32Array;h.__data=new i((V-u)/Float32Array.BYTES_PER_ELEMENT),h.__offset=u}}let C=V%z;if(C>0)V+=z-C;return B.__size=V,B.__cache={},this}function M(B,L){let V={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")V.boundary=4,V.storage=4;else if(B.isVector2)V.boundary=8,V.storage=8;else if(B.isVector3||B.isColor)V.boundary=16,V.storage=12;else if(B.isVector4)V.boundary=16,V.storage=16;else if(B.isMatrix3)V.boundary=16,V.storage=48;else if(B.isMatrix4)V.boundary=16,V.storage=64;else if(B.isTexture)d0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(B))V.boundary=16,V.storage=B.byteLength;else d0("WebGLRenderer: Unsupported uniform value type.",B);if(L===!0)V.boundary=16,V.storage=Math.ceil(V.storage/16)*16;return V}function D(B){let L=B.target;L.removeEventListener("dispose",D),J.deleteBuffer(K[L.id]),delete K[L.id],delete W[L.id]}function O(){for(let B in K)J.deleteBuffer(K[B]);K={},W={}}return{bind:H,update:U,dispose:O}}var SF=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Z8=null;function wF(){if(Z8===null)Z8=new xK(SF,16,16,D7,S9),Z8.name="DFG_LUT",Z8.minFilter=k9,Z8.magFilter=k9,Z8.wrapS=K$,Z8.wrapT=K$,Z8.generateMipmaps=!1,Z8.needsUpdate=!0;return Z8}class EW{constructor(J={}){let{canvas:Q=oU(),context:$=null,depth:Z=!0,stencil:K=!1,alpha:W=!1,antialias:H=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:Y=!1,powerPreference:X="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:E=!1,outputBufferType:N=l9}=J;this.isWebGLRenderer=!0;let q;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=$.getContextAttributes().alpha}else q=W;let F=N,M=new Set([cZ,lZ,uZ]),D=new Set([l9,b8,l6,q7,mZ,dZ]),O=new Uint32Array(4),B=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},V=null,z=null,C=[],R=[],I=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=J8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,v=!1,w=null,h=null,y=null,x=null;this._outputColorSpace=x8;let u=0,i=0,g=null,t=-1,c=null,o=new LJ,I0=new LJ,E0=null,r=new n0(0),K0=0,C0=Q.width,v0=Q.height,j0=1,U0=null,c0=null,i0=new LJ(0,0,C0,v0),g0=new LJ(0,0,C0,v0),KJ=!1,J0=new X7,H0=new F$,X0=!1,z0=!1,_0=new OJ,b0=new j,y0=new LJ,$J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},JJ=!1;function GJ(){return g===null?j0:1}let b=$;function hJ(A,f){return Q.getContext(A,f)}let a0,vJ,q0,EJ,p0,s0,gJ,T,_,p,$0,e,Y0,F0,n,a,N0,x0,S,s,Q0,W0,R0;try{let A={alpha:!0,depth:Z,stencil:K,antialias:H,premultipliedAlpha:U,preserveDrawingBuffer:Y,powerPreference:X,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${JU}`);if(Q.addEventListener("webglcontextlost",G0,!1),Q.addEventListener("webglcontextrestored",r0,!1),Q.addEventListener("webglcontextcreationerror",w0,!1),b===null){if(b=hJ("webgl2",A),b===null)if(hJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}V0()}catch(A){throw Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",r0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),m0("WebGLRenderer: "+A.message),A}function V0(){if(a0=new d1(b),a0.init(),Q0=new zF(b,a0),vJ=new w1(b,a0,J,Q0),q0=new IF(b,a0),vJ.reversedDepthBuffer&&E)q0.buffers.depth.setReversed(!0);h=b.createFramebuffer(),y=b.createFramebuffer(),x=b.createFramebuffer(),EJ=new c1(b),p0=new YF,s0=new PF(b,a0,q0,p0,vJ,Q0,EJ),gJ=new m1(k),T=new l5(b),W0=new T1(b,T),_=new u1(b,T,EJ,W0),p=new s1(b,_,T,W0,EJ),x0=new n1(b,vJ,s0),n=new j1(p0),$0=new UF(k,gJ,a0,vJ,W0,n),e=new kF(k,p0),Y0=new GF,F0=new OF(a0),N0=new k1(k,gJ,q0,p,q,U),a=new BF(k,p,vJ),R0=new TF(b,EJ,vJ,q0),S=new S1(b,a0,EJ),s=new l1(b,a0,EJ),EJ.programs=$0.programs,k.capabilities=vJ,k.extensions=a0,k.properties=p0,k.renderLists=Y0,k.shadowMap=a,k.state=q0,k.info=EJ}if(F!==l9)I=new o1(F,Q.width,Q.height,H,Z,K);let A0=new tY(k,b);this.xr=A0,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let A=a0.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=a0.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return j0},this.setPixelRatio=function(A){if(A===void 0||A===j0)return;j0=A,this.setSize(C0,v0,!1)},this.getSize=function(A){return A.set(C0,v0)},this.setSize=function(A,f,l=!0){if(A0.isPresenting){d0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(C0=A,v0=f,Q.width=Math.floor(A*j0),Q.height=Math.floor(f*j0),l===!0)Q.style.width=A+"px",Q.style.height=f+"px";if(I!==null)I.setSize(Q.width,Q.height);this.setViewport(0,0,A,f)},this.getDrawingBufferSize=function(A){return A.set(C0*j0,v0*j0).floor()},this.setDrawingBufferSize=function(A,f,l){if(C0=A,v0=f,j0=l,Q.width=Math.floor(A*l),Q.height=Math.floor(f*l),I!==null)I.setSize(Q.width,Q.height);this.setViewport(0,0,A,f)},this.setEffects=function(A){if(F===l9){m0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let f=0;f<A.length;f++)if(A[f].isOutputPass===!0){d0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(o)},this.getViewport=function(A){return A.copy(i0)},this.setViewport=function(A,f,l,m){if(A.isVector4)i0.set(A.x,A.y,A.z,A.w);else i0.set(A,f,l,m);q0.viewport(o.copy(i0).multiplyScalar(GJ()).round())},this.getScissor=function(A){return A.copy(g0)},this.setScissor=function(A,f,l,m){if(A.isVector4)g0.set(A.x,A.y,A.z,A.w);else g0.set(A,f,l,m);q0.scissor(I0.copy(g0).multiplyScalar(GJ()).round())},this.getScissorTest=function(){return KJ},this.setScissorTest=function(A){q0.setScissorTest(KJ=A)},this.setOpaqueSort=function(A){U0=A},this.setTransparentSort=function(A){c0=A},this.getClearColor=function(A){return A.copy(N0.getClearColor())},this.setClearColor=function(){N0.setClearColor(...arguments)},this.getClearAlpha=function(){return N0.getClearAlpha()},this.setClearAlpha=function(){N0.setClearAlpha(...arguments)},this.clear=function(A=!0,f=!0,l=!0){let m=0;if(A){let d=!1;if(g!==null){let D0=g.texture.format;d=M.has(D0)}if(d){let D0=g.texture.type,k0=D.has(D0),O0=N0.getClearColor(),B0=N0.getClearAlpha(),h0=O0.r,l0=O0.g,WJ=O0.b;if(k0)O[0]=h0,O[1]=l0,O[2]=WJ,O[3]=B0,b.clearBufferuiv(b.COLOR,0,O);else B[0]=h0,B[1]=l0,B[2]=WJ,B[3]=B0,b.clearBufferiv(b.COLOR,0,B)}else m|=b.COLOR_BUFFER_BIT}if(f)m|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)m|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)b.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),w=A},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",r0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),I!==null)I.dispose();N0.dispose(),Y0.dispose(),F0.dispose(),s0.dispose(),p0.dispose(),gJ.dispose(),p.dispose(),_.dispose(),W0.dispose(),R0.dispose(),$0.dispose(),A0.dispose(),A0.removeEventListener("sessionstart",$H),A0.removeEventListener("sessionend",ZH),J7.stop()};function G0(A){A.preventDefault(),SK("WebGLRenderer: Context Lost."),v=!0}function r0(){SK("WebGLRenderer: Context Restored."),v=!1;let A=EJ.autoReset,f=a.enabled,l=a.autoUpdate,m=a.needsUpdate,d=a.type;V0(),EJ.autoReset=A,a.enabled=f,a.autoUpdate=l,a.needsUpdate=m,a.type=d}function w0(A){m0("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function M0(A){let f=A.target;f.removeEventListener("dispose",M0),QJ(f)}function QJ(A){bJ(A),p0.remove(A)}function bJ(A){let f=p0.get(A).programs;if(f!==void 0){if(f.forEach(function(l){$0.releaseProgram(l)}),A.isShaderMaterial||A.isNodeMaterial)$0.releaseShaderCache(A)}}this.renderBufferDirect=function(A,f,l,m,d,D0){if(f===null)f=$J;let k0=d.isMesh&&d.matrixWorld.determinantAffine()<0,O0=eX(A,f,l,m,d);q0.setMaterial(m,k0);let B0=l.index,h0=1;if(m.wireframe===!0){if(B0=_.getWireframeAttribute(l),B0===void 0)return;h0=2}let l0=l.drawRange,WJ=l.attributes.position,S0=l0.start*h0,ZJ=(l0.start+l0.count)*h0;if(D0!==null)S0=Math.max(S0,D0.start*h0),ZJ=Math.min(ZJ,(D0.start+D0.count)*h0);if(B0!==null)S0=Math.max(S0,0),ZJ=Math.min(ZJ,B0.count);else if(WJ!==void 0&&WJ!==null)S0=Math.max(S0,0),ZJ=Math.min(ZJ,WJ.count);let SJ=ZJ-S0;if(SJ<0||SJ===1/0)return;W0.setup(d,m,O0,l,B0);let MJ,DJ=S;if(B0!==null)MJ=T.get(B0),DJ=s,DJ.setIndex(MJ);if(d.isMesh)if(m.wireframe===!0)q0.setLineWidth(m.wireframeLinewidth*GJ()),DJ.setMode(b.LINES);else DJ.setMode(b.TRIANGLES);else if(d.isLine){let rJ=m.linewidth;if(rJ===void 0)rJ=1;if(q0.setLineWidth(rJ*GJ()),d.isLineSegments)DJ.setMode(b.LINES);else if(d.isLineLoop)DJ.setMode(b.LINE_LOOP);else DJ.setMode(b.LINE_STRIP)}else if(d.isPoints)DJ.setMode(b.POINTS);else if(d.isSprite)DJ.setMode(b.TRIANGLES);if(d.isBatchedMesh)if(!a0.get("WEBGL_multi_draw")){let{_multiDrawStarts:rJ,_multiDrawCounts:T0,_multiDrawCount:U9}=d,NJ=B0?T.get(B0).bytesPerElement:1,Q7=p0.get(m).currentProgram.getUniforms();for(let tJ=0;tJ<U9;tJ++)Q7.setValue(b,"_gl_DrawID",tJ),DJ.render(rJ[tJ]/NJ,T0[tJ])}else DJ.renderMultiDraw(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount);else if(d.isInstancedMesh)DJ.renderInstances(S0,SJ,d.count);else if(l.isInstancedBufferGeometry){let rJ=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,T0=Math.min(l.instanceCount,rJ);DJ.renderInstances(S0,SJ,T0)}else DJ.render(S0,SJ)};function C9(A,f,l,m){if(w!==null&&A.isNodeMaterial)w.setObject(m,A);if(X0===!0)n.setState(A,l,!1);if(A.transparent===!0&&A.side===yJ&&A.forceSinglePass===!1)A.side=Q9,A.needsUpdate=!0,z6(A,f,m),A.side=W6,A.needsUpdate=!0,z6(A,f,m),A.side=yJ;else z6(A,f,m)}this.compile=function(A,f,l=null){if(l===null)l=A;if(w!==null)w.renderStart(A,f,l);if(z=F0.get(l),z.init(f),R.push(z),l.traverseVisible(function(d){if(d.isLight&&d.layers.test(f.layers)){if(z.pushLight(d),d.castShadow)z.pushShadow(d)}}),A!==l)A.traverseVisible(function(d){if(d.isLight&&d.layers.test(f.layers)){if(z.pushLight(d),d.castShadow)z.pushShadow(d)}});if(z.setupLights(),w!==null)w.updateLights(z.state.lightsArray);if(z0=this.localClippingEnabled,X0=n.init(this.clippingPlanes,z0),X0===!0)n.setGlobalState(this.clippingPlanes,f);if(w!==null)a.render(z.state.shadowsArray,l,f);let m=new Set;if(A.traverse(function(d){if(!(d.isMesh||d.isPoints||d.isLine||d.isSprite))return;let D0=d.material;if(D0)if(Array.isArray(D0))for(let k0=0;k0<D0.length;k0++){let O0=D0[k0];C9(O0,l,f,d),m.add(O0)}else C9(D0,l,f,d),m.add(D0)}),z=R.pop(),w!==null)w.renderEnd();return m},this.compileAsync=function(A,f,l=null){let m=this.compile(A,f,l);return new Promise((d)=>{function D0(){if(m.forEach(function(k0){let B0=p0.get(k0).currentProgram;if(B0===void 0||B0.isReady())m.delete(k0)}),m.size===0){d(A);return}setTimeout(D0,10)}if(a0.get("KHR_parallel_shader_compile")!==null)D0();else setTimeout(D0,10)})};let JZ=null;function rX(A){if(JZ)JZ(A)}function $H(){J7.stop()}function ZH(){J7.start()}let J7=new fY;if(J7.setAnimationLoop(rX),typeof self<"u")J7.setContext(self);this.setAnimationLoop=function(A){JZ=A,A0.setAnimationLoop(A),A===null?J7.stop():J7.start()},A0.addEventListener("sessionstart",$H),A0.addEventListener("sessionend",ZH),this.render=function(A,f){if(f!==void 0&&f.isCamera!==!0){m0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(w!==null)w.renderStart(A,f);let l=A0.enabled===!0&&A0.isPresenting===!0,m=I!==null&&(g===null||l)&&I.begin(k,g);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(A0.enabled===!0&&A0.isPresenting===!0&&(I===null||I.isCompositing()===!1)){if(A0.cameraAutoUpdate===!0)A0.updateCamera(f);f=A0.getCamera()}if(A.isScene===!0)A.onBeforeRender(k,A,f,g);if(z=F0.get(A,R.length),z.init(f),z.state.textureUnits=s0.getTextureUnits(),R.push(z),_0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),f.isArrayCamera)H0.setFromArrayCamera(f);else J0.setFromProjectionMatrix(_0,TK,f.reversedDepth);if(z0=this.localClippingEnabled,X0=n.init(this.clippingPlanes,z0),V=Y0.get(A,C.length),V.init(),C.push(V),this.info.render.frame++,A0.enabled===!0&&A0.isPresenting===!0){let k0=k.xr.getDepthSensingMesh();if(k0!==null)QZ(k0,f,-1/0,k.sortObjects)}if(QZ(A,f,0,k.sortObjects),V.finish(),w!==null)w.updateLights(z.state.lightsArray);if(k.sortObjects===!0)V.sort(U0,c0);if(JJ=A0.enabled===!1||A0.isPresenting===!1||A0.hasDepthSensing()===!1,JJ)N0.addToRenderList(V,A);if(this.info.autoReset===!0)this.info.reset();if(X0===!0)n.beginShadows();let d=z.state.shadowsArray;if(a.render(d,A,f),X0===!0)n.endShadows();if((m&&I.hasRenderPass())===!1){let{opaque:k0,transmissive:O0}=V;if(z.setupLights(),f.isArrayCamera){let B0=f.cameras;if(O0.length>0)for(let h0=0,l0=B0.length;h0<l0;h0++){let WJ=B0[h0];WH(k0,O0,A,WJ)}if(JJ)N0.render(A);for(let h0=0,l0=B0.length;h0<l0;h0++){let WJ=B0[h0];KH(V,A,WJ,WJ.viewport)}}else{if(O0.length>0)WH(k0,O0,A,f);if(JJ)N0.render(A);KH(V,A,f)}}if(g!==null&&i===0)s0.updateMultisampleRenderTarget(g),s0.updateRenderTargetMipmap(g);if(m)I.end(k);if(A.isScene===!0)A.onAfterRender(k,A,f);if(W0.resetDefaultState(),t=-1,c=null,R.pop(),R.length>0){if(z=R[R.length-1],s0.setTextureUnits(z.state.textureUnits),X0===!0)n.setGlobalState(k.clippingPlanes,z.state.camera)}else z=null;if(C.pop(),C.length>0)V=C[C.length-1];else V=null;if(w!==null)w.renderEnd()};function QZ(A,f,l,m){if(A.visible===!1)return;if(A.layers.test(f.layers)){if(A.isGroup)l=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(f)}else if(A.isLight){if(z.pushLight(A),A.castShadow)z.pushShadow(A)}else if(A.isSprite){let k0=f.isArrayCamera?H0:J0;if(!A.frustumCulled||A.intersectsFrustum(k0)){if(m)y0.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_0);let O0=p.update(A),B0=A.material;if(B0.visible)V.push(A,O0,B0,l,y0.z,null,f)}}else if(A.isMesh||A.isLine||A.isPoints){let k0=f.isArrayCamera?H0:J0;if(!A.frustumCulled||A.intersectsFrustum(k0)){let O0=p.update(A),B0=A.material;if(m){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();y0.copy(A.boundingSphere.center)}else{if(O0.boundingSphere===null)O0.computeBoundingSphere();y0.copy(O0.boundingSphere.center)}y0.applyMatrix4(A.matrixWorld).applyMatrix4(_0)}if(Array.isArray(B0)){let h0=O0.groups;for(let l0=0,WJ=h0.length;l0<WJ;l0++){let S0=h0[l0],ZJ=B0[S0.materialIndex];if(ZJ&&ZJ.visible)V.push(A,O0,ZJ,l,y0.z,S0,f)}}else if(B0.visible)V.push(A,O0,B0,l,y0.z,null,f)}}}let D0=A.children;for(let k0=0,O0=D0.length;k0<O0;k0++)QZ(D0[k0],f,l,m)}function KH(A,f,l,m){let{opaque:d,transmissive:D0,transparent:k0}=A;if(z.setupLightsView(l),X0===!0)n.setGlobalState(k.clippingPlanes,l);if(m)q0.viewport(o.copy(m));if(d.length>0)AQ(d,f,l);if(D0.length>0)AQ(D0,f,l);if(k0.length>0)AQ(k0,f,l);q0.buffers.depth.setTest(!0),q0.buffers.depth.setMask(!0),q0.buffers.color.setMask(!0),q0.setPolygonOffset(!1)}function WH(A,f,l,m){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(z.state.transmissionRenderTarget[m.id]===void 0){let S0=a0.has("EXT_color_buffer_half_float")||a0.has("EXT_color_buffer_float");z.state.transmissionRenderTarget[m.id]=new $9(1,1,{generateMipmaps:!0,type:S0?S9:l9,minFilter:f8,samples:Math.max(4,vJ.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:HJ.workingColorSpace})}let D0=z.state.transmissionRenderTarget[m.id],k0=m.viewport||o;D0.setSize(k0.z*k.transmissionResolutionScale,k0.w*k.transmissionResolutionScale);let O0=k.getRenderTarget(),B0=k.getActiveCubeFace(),h0=k.getActiveMipmapLevel();if(k.setRenderTarget(D0),k.getClearColor(r),K0=k.getClearAlpha(),K0<1)k.setClearColor(16777215,0.5);if(k.clear(),JJ)N0.render(l);let l0=k.toneMapping;k.toneMapping=J8;let WJ=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(z.setupLightsView(m),X0===!0)n.setGlobalState(k.clippingPlanes,m);if(AQ(A,l,m),s0.updateMultisampleRenderTarget(D0),s0.updateRenderTargetMipmap(D0),a0.has("WEBGL_multisampled_render_to_texture")===!1){let S0=!1;for(let ZJ=0,SJ=f.length;ZJ<SJ;ZJ++){let MJ=f[ZJ],{object:DJ,geometry:rJ,material:T0,group:U9}=MJ;if(T0.side===yJ&&DJ.layers.test(m.layers)){let NJ=T0.side;T0.side=Q9,T0.needsUpdate=!0,HH(DJ,l,m,rJ,T0,U9),T0.side=NJ,T0.needsUpdate=!0,S0=!0}}if(S0===!0)s0.updateMultisampleRenderTarget(D0),s0.updateRenderTargetMipmap(D0)}if(k.setRenderTarget(O0,B0,h0),k.setClearColor(r,K0),WJ!==void 0)m.viewport=WJ;k.toneMapping=l0}function AQ(A,f,l){let m=f.isScene===!0?f.overrideMaterial:null;for(let d=0,D0=A.length;d<D0;d++){let k0=A[d],{object:O0,geometry:B0,group:h0}=k0,l0=k0.material;if(l0.allowOverride===!0&&m!==null)l0=m;if(O0.layers.test(l.layers))HH(O0,f,l,B0,l0,h0)}}function HH(A,f,l,m,d,D0){if(w!==null&&d.isNodeMaterial)w.setObject(A,d);if(A.onBeforeRender(k,f,l,m,d,D0),A.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),d.onBeforeRender(k,f,l,m,A,D0),d.transparent===!0&&d.side===yJ&&d.forceSinglePass===!1)d.side=Q9,d.needsUpdate=!0,k.renderBufferDirect(l,f,m,d,A,D0),d.side=W6,d.needsUpdate=!0,k.renderBufferDirect(l,f,m,d,A,D0),d.side=yJ;else k.renderBufferDirect(l,f,m,d,A,D0);A.onAfterRender(k,f,l,m,d,D0)}function UH(A){let f=0;for(let l of A)if(l.texture!==null)f++;return f}function z6(A,f,l){if(f.isScene!==!0)f=$J;let m=p0.get(A),d=z.state.lights,D0=z.state.shadowsArray,k0=d.state.version,O0=$0.getParameters(A,d.state,D0,f,l,z.state.lightProbeGridArray),B0=$0.getProgramCacheKey(O0),h0=m.programs;m.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?f.environment:null,m.fog=f.fog;let l0=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(m.envMap=gJ.get(A.envMap||m.environment,l0),m.envMapRotation=m.environment!==null&&A.envMap===null?f.environmentRotation:A.envMapRotation,h0===void 0)A.addEventListener("dispose",M0),h0=new Map,m.programs=h0,m.programVariants=new Map;let WJ=h0.get(B0);if(WJ!==void 0){if(m.currentProgram===WJ&&m.lightsStateVersion===k0)return XH(A,O0),WJ}else{if(O0.uniforms=$0.getUniforms(A),w!==null&&A.isNodeMaterial)w.build(A,l,O0);A.onBeforeCompile(O0,k),WJ=$0.acquireProgram(O0,B0),h0.set(B0,WJ),m.uniforms=O0.uniforms}let S0=m.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)S0.clippingPlanes=n.uniform;if(XH(A,O0),m.needsLights=QG(A),m.lightsStateVersion=k0,m.needsLights)S0.ambientLightColor.value=d.state.ambient,S0.sunLights.value=d.state.sun,S0.sunLightShadows.value=d.state.sunShadow,S0.directionalLights.value=d.state.directional,S0.directionalLightShadows.value=d.state.directionalShadow,S0.spotLights.value=d.state.spot,S0.spotLightShadows.value=d.state.spotShadow,S0.rectAreaLights.value=d.state.rectArea,S0.ltc_1.value=d.state.rectAreaLTC1,S0.ltc_2.value=d.state.rectAreaLTC2,S0.pointLights.value=d.state.point,S0.pointLightShadows.value=d.state.pointShadow,S0.hemisphereLights.value=d.state.hemi,S0.sunShadowMatrix.value=d.state.sunShadowMatrix,S0.sunShadowCascade.value=d.state.sunShadowCascade,S0.directionalShadowMatrix.value=d.state.directionalShadowMatrix,S0.spotLightMatrix.value=d.state.spotLightMatrix,S0.spotLightMap.value=d.state.spotLightMap,S0.pointShadowMatrix.value=d.state.pointShadowMatrix;return m.numLightProbeGrids=UH(z.state.lightProbeGridArray),m.currentProgram=WJ,m.uniformsList=null,WJ}function tX(A,f,l,m,d){let D0=p0.get(A),k0=D0.currentProgram.id+","+m+","+d,O0=D0.programVariants.get(k0);if(O0===void 0)O0=z6(A,f,l),D0.programVariants.set(k0,O0);else D0.currentProgram=O0,D0.uniformsList=null,D0.outputColorSpace=m,D0.toneMapping=d;return O0}function YH(A){if(A.uniformsList===null){let f=A.currentProgram.getUniforms();A.uniformsList=XQ.seqWithValue(f.seq,A.uniforms)}return A.uniformsList}function XH(A,f){let l=p0.get(A);l.outputColorSpace=f.outputColorSpace,l.batching=f.batching,l.batchingColor=f.batchingColor,l.instancing=f.instancing,l.instancingColor=f.instancingColor,l.instancingMorph=f.instancingMorph,l.skinning=f.skinning,l.morphTargets=f.morphTargets,l.morphNormals=f.morphNormals,l.morphColors=f.morphColors,l.morphTargetsCount=f.morphTargetsCount,l.numClippingPlanes=f.numClippingPlanes,l.numIntersection=f.numClipIntersection,l.vertexAlphas=f.vertexAlphas,l.vertexTangents=f.vertexTangents,l.toneMapping=f.toneMapping}function eX(A,f,l,m,d){if(f.isScene!==!0)f=$J;s0.resetTextureUnits();let D0=f.fog,k0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?f.environment:null,O0=g===null?k.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:HJ.workingColorSpace,B0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,h0=gJ.get(m.envMap||k0,B0),l0=m.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,WJ=!!l.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),S0=!!l.morphAttributes.position,ZJ=!!l.morphAttributes.normal,SJ=!!l.morphAttributes.color,MJ=J8;if(m.toneMapped){if(g===null||g.isXRRenderTarget===!0)MJ=k.toneMapping}let DJ=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,rJ=DJ!==void 0?DJ.length:0,T0=p0.get(m),U9=z.state.lights;if(X0===!0){if(z0===!0||A!==c){let IJ=A===c&&m.id===t;n.setState(m,A,IJ)}}let NJ=!1,Q7=!1;if(m.version===T0.__version){if(T0.needsLights&&T0.lightsStateVersion!==U9.state.version)NJ=!0;else if(d.isBatchedMesh&&T0.batching===!1)NJ=!0;else if(!d.isBatchedMesh&&T0.batching===!0)NJ=!0;else if(d.isBatchedMesh&&T0.batchingColor===!0&&d._colorsTexture===null)NJ=!0;else if(d.isBatchedMesh&&T0.batchingColor===!1&&d._colorsTexture!==null)NJ=!0;else if(d.isInstancedMesh&&T0.instancing===!1)NJ=!0;else if(!d.isInstancedMesh&&T0.instancing===!0)NJ=!0;else if(d.isSkinnedMesh&&T0.skinning===!1)NJ=!0;else if(!d.isSkinnedMesh&&T0.skinning===!0)NJ=!0;else if(d.isInstancedMesh&&T0.instancingColor===!0&&d.instanceColor===null)NJ=!0;else if(d.isInstancedMesh&&T0.instancingColor===!1&&d.instanceColor!==null)NJ=!0;else if(d.isInstancedMesh&&T0.instancingMorph===!0&&d.morphTexture===null)NJ=!0;else if(d.isInstancedMesh&&T0.instancingMorph===!1&&d.morphTexture!==null)NJ=!0;else if(T0.envMap!==h0)NJ=!0;else if(m.fog===!0&&T0.fog!==D0)NJ=!0;else if(T0.numClippingPlanes!==void 0&&(T0.numClippingPlanes!==n.numPlanes||T0.numIntersection!==n.numIntersection))NJ=!0;else if(T0.vertexAlphas!==l0)NJ=!0;else if(T0.vertexTangents!==WJ)NJ=!0;else if(T0.morphTargets!==S0)NJ=!0;else if(T0.morphNormals!==ZJ)NJ=!0;else if(T0.morphColors!==SJ)NJ=!0;else if(T0.morphTargetsCount!==rJ)NJ=!0;else if(T0.numLightProbeGrids!==UH(z.state.lightProbeGridArray))NJ=!0;else if(T0.outputColorSpace!==O0||T0.toneMapping!==MJ)Q7=!0}else NJ=!0,T0.__version=m.version;let tJ=T0.currentProgram;if(NJ===!0||Q7===!0){if(tJ=Q7===!0?tX(m,f,d,O0,MJ):z6(m,f,d),w&&m.isNodeMaterial)w.onUpdateProgram(m,tJ,T0)}let kQ=!1,A8=!1,$7=!1,UJ=tJ.getUniforms(),lJ=T0.uniforms;if(q0.useProgram(tJ.program))kQ=!0,A8=!0,$7=!0;if(m.id!==t)t=m.id,A8=!0;if(kQ||c!==A){if(q0.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();UJ.setValue(b,"projectionMatrix",A.projectionMatrix),UJ.setValue(b,"viewMatrix",A.matrixWorldInverse);let pJ=UJ.map.cameraPosition;if(pJ!==void 0)pJ.setValue(b,b0.setFromMatrixPosition(A.matrixWorld));if(vJ.logarithmicDepthBuffer)UJ.setValue(b,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)UJ.setValue(b,"isOrthographic",A.isOrthographicCamera===!0);if(c!==A)c=A,A8=!0,$7=!0}if(T0.needsLights){if(U9.state.sunShadowMap.length>0)UJ.setValue(b,"sunShadowMap",U9.state.sunShadowMap,s0);if(U9.state.directionalShadowMap.length>0)UJ.setValue(b,"directionalShadowMap",U9.state.directionalShadowMap,s0);if(U9.state.spotShadowMap.length>0)UJ.setValue(b,"spotShadowMap",U9.state.spotShadowMap,s0);if(U9.state.pointShadowMap.length>0)UJ.setValue(b,"pointShadowMap",U9.state.pointShadowMap,s0)}if(d.isSkinnedMesh){UJ.setOptional(b,d,"bindMatrix"),UJ.setOptional(b,d,"bindMatrixInverse");let IJ=d.skeleton;if(IJ){if(IJ.boneTexture===null)IJ.computeBoneTexture();UJ.setValue(b,"boneTexture",IJ.boneTexture,s0)}}if(d.isBatchedMesh){if(UJ.setOptional(b,d,"batchingTexture"),UJ.setValue(b,"batchingTexture",d._matricesTexture,s0),UJ.setOptional(b,d,"batchingIdTexture"),UJ.setValue(b,"batchingIdTexture",d._indirectTexture,s0),UJ.setOptional(b,d,"batchingColorTexture"),d._colorsTexture!==null)UJ.setValue(b,"batchingColorTexture",d._colorsTexture,s0)}let h9=l.morphAttributes;if(h9.position!==void 0||h9.normal!==void 0||h9.color!==void 0)x0.update(d,l,tJ);if(A8||T0.receiveShadow!==d.receiveShadow)T0.receiveShadow=d.receiveShadow,UJ.setValue(b,"receiveShadow",d.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&f.environment!==null)lJ.envMapIntensity.value=f.environmentIntensity;if(lJ.dfgLUT!==void 0)lJ.dfgLUT.value=wF();if(A8){if(UJ.setValue(b,"toneMappingExposure",k.toneMappingExposure),T0.needsLights)JG(lJ,$7);if(D0&&m.fog===!0)e.refreshFogUniforms(lJ,D0);if(e.refreshMaterialUniforms(lJ,m,j0,v0,z.state.transmissionRenderTarget[A.id]),T0.needsLights&&T0.numLightProbeGrids>0){let IJ=L,pJ=0;for(let o9 of z.state.lightProbeGridArray){if(o9.texture===null)continue;IJ.textures[pJ]=o9.texture,IJ.min[pJ]=o9.boundingBox.min,IJ.max[pJ]=o9.boundingBox.max,IJ.resolution[pJ]=o9.resolution,IJ.intensity[pJ]=o9.intensity,pJ++}for(let o9 in IJ)IJ[o9].length=pJ;lJ.probesSH.value=IJ.textures,lJ.probesMin.value=IJ.min,lJ.probesMax.value=IJ.max,lJ.probesResolution.value=IJ.resolution,lJ.probesIntensity.value=IJ.intensity}XQ.upload(b,YH(T0),lJ,s0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)XQ.upload(b,YH(T0),lJ,s0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)UJ.setValue(b,"center",d.center);if(UJ.setValue(b,"modelViewMatrix",d.modelViewMatrix),UJ.setValue(b,"normalMatrix",d.normalMatrix),UJ.setValue(b,"modelMatrix",d.matrixWorld),m.uniformsGroups!==void 0){let IJ=m.uniformsGroups;for(let pJ=0,o9=IJ.length;pJ<o9;pJ++){let NH=IJ[pJ];R0.update(NH,tJ),R0.bind(NH,tJ)}}return tJ}function JG(A,f){A.ambientLightColor.needsUpdate=f,A.sunLights.needsUpdate=f,A.sunLightShadows.needsUpdate=f,A.directionalLights.needsUpdate=f,A.directionalLightShadows.needsUpdate=f,A.pointLights.needsUpdate=f,A.pointLightShadows.needsUpdate=f,A.spotLights.needsUpdate=f,A.spotLightShadows.needsUpdate=f,A.rectAreaLights.needsUpdate=f,A.hemisphereLights.needsUpdate=f}function QG(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return u},this.getActiveMipmapLevel=function(){return i},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(A,f,l){let m=p0.get(A);if(m.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;p0.get(A.texture).__webglTexture=f,p0.get(A.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:l,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,f){let l=p0.get(A);l.__webglFramebuffer=f,l.__useDefaultFramebuffer=f===void 0},this.setRenderTarget=function(A,f=0,l=0){g=A,u=f,i=l;let m=null,d=!1,D0=!1;if(A){let O0=p0.get(A);if(O0.__useDefaultFramebuffer!==void 0){q0.bindFramebuffer(b.FRAMEBUFFER,O0.__webglFramebuffer),o.copy(A.viewport),I0.copy(A.scissor),E0=A.scissorTest,q0.viewport(o),q0.scissor(I0),q0.setScissorTest(E0),t=-1;return}else if(O0.__webglFramebuffer===void 0)s0.setupRenderTarget(A);else if(O0.__hasExternalTextures)s0.rebindTextures(A,p0.get(A.texture).__webglTexture,p0.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let l0=A.depthTexture;if(O0.__boundDepthTexture!==l0){if(l0!==null&&p0.has(l0)&&(A.width!==l0.image.width||A.height!==l0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");s0.setupDepthRenderbuffer(A)}}let B0=A.texture;if(B0.isData3DTexture||B0.isDataArrayTexture||B0.isCompressedArrayTexture)D0=!0;let h0=p0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(h0[f]))m=h0[f][l];else m=h0[f];d=!0}else if(A.samples>0&&s0.useMultisampledRTT(A)===!1)m=p0.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(h0))m=h0[l];else m=h0;o.copy(A.viewport),I0.copy(A.scissor),E0=A.scissorTest}else o.copy(i0).multiplyScalar(j0).round(),I0.copy(g0).multiplyScalar(j0).round(),E0=KJ;if(l!==0)m=h;if(q0.bindFramebuffer(b.FRAMEBUFFER,m))q0.drawBuffers(A,m);if(q0.viewport(o),q0.scissor(I0),q0.setScissorTest(E0),d){let O0=p0.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+f,O0.__webglTexture,l)}else if(D0){let O0=f;for(let B0=0;B0<A.textures.length;B0++){let h0=p0.get(A.textures[B0]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+B0,h0.__webglTexture,l,O0)}}else if(A!==null&&l!==0){let O0=p0.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,O0.__webglTexture,l)}t=-1};function GH(A){let f=p0.get(A);if(f.__readFormat!==A.format||f.__readType!==A.type)f.__readFormat=A.format,f.__readType=A.type,f.__formatReadable=vJ.textureFormatReadable(A.format),f.__typeReadable=vJ.textureTypeReadable(A.type);return f}if(this.readRenderTargetPixels=function(A,f,l,m,d,D0,k0,O0=0){if(!(A&&A.isWebGLRenderTarget)){m0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B0=p0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&k0!==void 0)B0=B0[k0];if(Array.isArray(B0))B0=B0[0];if(B0){let h0=q0.getBoundFramebuffer(b.READ_FRAMEBUFFER);q0.bindFramebuffer(b.READ_FRAMEBUFFER,B0);try{let l0=A.textures[O0],WJ=l0.format,S0=l0.type;if(A.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+O0);let ZJ=GH(l0);if(ZJ.__formatReadable===!1){m0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ZJ.__typeReadable===!1){m0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=A.width-m&&(l>=0&&l<=A.height-d))b.readPixels(f,l,m,d,Q0.convert(WJ),Q0.convert(S0),D0)}finally{q0.bindFramebuffer(b.READ_FRAMEBUFFER,h0)}}},this.readRenderTargetPixelsAsync=async function(A,f,l,m,d,D0,k0,O0=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B0=p0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&k0!==void 0)B0=B0[k0];if(Array.isArray(B0))B0=B0[0];if(B0)if(f>=0&&f<=A.width-m&&(l>=0&&l<=A.height-d)){let h0=q0.getBoundFramebuffer(b.READ_FRAMEBUFFER);q0.bindFramebuffer(b.READ_FRAMEBUFFER,B0);let l0=A.textures[O0],WJ=l0.format,S0=l0.type;if(A.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+O0);let ZJ=GH(l0);if(ZJ.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ZJ.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let SJ=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,SJ),b.bufferData(b.PIXEL_PACK_BUFFER,D0.byteLength,b.STREAM_READ),b.readPixels(f,l,m,d,Q0.convert(WJ),Q0.convert(S0),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),q0.bindFramebuffer(b.READ_FRAMEBUFFER,h0);let MJ=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await rU(b,MJ,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,SJ),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,D0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(SJ),b.deleteSync(MJ),D0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,f=null,l=0){let m=Math.pow(2,-l),d=Math.floor(A.image.width*m),D0=Math.floor(A.image.height*m),k0=f!==null?f.x:0,O0=f!==null?f.y:0;s0.setTexture2D(A,0),q0.activeTexture(b.TEXTURE0),b.copyTexSubImage2D(b.TEXTURE_2D,l,0,0,k0,O0,d,D0),q0.unbindTexture()},this.copyTextureToTexture=function(A,f,l=null,m=null,d=0,D0=0){let k0,O0,B0,h0,l0,WJ,S0,ZJ,SJ,MJ=A.isCompressedTexture?A.mipmaps[D0]:A.image;if(l!==null)k0=l.max.x-l.min.x,O0=l.max.y-l.min.y,B0=l.isBox3?l.max.z-l.min.z:1,h0=l.min.x,l0=l.min.y,WJ=l.isBox3?l.min.z:0;else{let UJ=Math.pow(2,-d);if(k0=Math.floor(A.width*UJ),O0=Math.floor(A.height*UJ),A.isDataArrayTexture)B0=MJ.depth;else if(A.isData3DTexture)B0=Math.floor(MJ.depth*UJ);else B0=1;h0=0,l0=0,WJ=0}if(m!==null)S0=m.x,ZJ=m.y,SJ=m.z;else S0=0,ZJ=0,SJ=0;let DJ=Q0.convert(f.format),rJ=Q0.convert(f.type),T0;if(f.isData3DTexture)s0.setTexture3D(f,0),T0=b.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)s0.setTexture2DArray(f,0),T0=b.TEXTURE_2D_ARRAY;else s0.setTexture2D(f,0),T0=b.TEXTURE_2D;q0.activeTexture(b.TEXTURE0),q0.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,f.flipY),q0.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),q0.pixelStorei(b.UNPACK_ALIGNMENT,f.unpackAlignment);let U9=q0.getParameter(b.UNPACK_ROW_LENGTH),NJ=q0.getParameter(b.UNPACK_IMAGE_HEIGHT),Q7=q0.getParameter(b.UNPACK_SKIP_PIXELS),tJ=q0.getParameter(b.UNPACK_SKIP_ROWS),kQ=q0.getParameter(b.UNPACK_SKIP_IMAGES);q0.pixelStorei(b.UNPACK_ROW_LENGTH,MJ.width),q0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,MJ.height),q0.pixelStorei(b.UNPACK_SKIP_PIXELS,h0),q0.pixelStorei(b.UNPACK_SKIP_ROWS,l0),q0.pixelStorei(b.UNPACK_SKIP_IMAGES,WJ);let A8=A.isDataArrayTexture||A.isData3DTexture,$7=f.isDataArrayTexture||f.isData3DTexture;if(A.isDepthTexture){let UJ=p0.get(A),lJ=p0.get(f),h9=p0.get(UJ.__renderTarget),IJ=p0.get(lJ.__renderTarget);q0.bindFramebuffer(b.READ_FRAMEBUFFER,h9.__webglFramebuffer),q0.bindFramebuffer(b.DRAW_FRAMEBUFFER,IJ.__webglFramebuffer);for(let pJ=0;pJ<B0;pJ++){if(A8)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,p0.get(A).__webglTexture,d,WJ+pJ),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,p0.get(f).__webglTexture,D0,SJ+pJ);b.blitFramebuffer(h0,l0,h0+k0,l0+O0,S0,ZJ,S0+k0,ZJ+O0,b.DEPTH_BUFFER_BIT,b.NEAREST)}q0.bindFramebuffer(b.READ_FRAMEBUFFER,null),q0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(d!==0||A.isRenderTargetTexture||p0.has(A)){let UJ=p0.get(A),lJ=p0.get(f);q0.bindFramebuffer(b.READ_FRAMEBUFFER,y),q0.bindFramebuffer(b.DRAW_FRAMEBUFFER,x);for(let h9=0;h9<B0;h9++){if(A8)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,UJ.__webglTexture,d,WJ+h9);else b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,UJ.__webglTexture,d);if($7)b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,lJ.__webglTexture,D0,SJ+h9);else b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,lJ.__webglTexture,D0);if(d!==0)b.blitFramebuffer(h0,l0,h0+k0,l0+O0,S0,ZJ,S0+k0,ZJ+O0,b.COLOR_BUFFER_BIT,b.NEAREST);else if($7)b.copyTexSubImage3D(T0,D0,S0,ZJ,SJ+h9,h0,l0,k0,O0);else b.copyTexSubImage2D(T0,D0,S0,ZJ,h0,l0,k0,O0)}q0.bindFramebuffer(b.READ_FRAMEBUFFER,null),q0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if($7)if(A.isDataTexture||A.isData3DTexture)b.texSubImage3D(T0,D0,S0,ZJ,SJ,k0,O0,B0,DJ,rJ,MJ.data);else if(f.isCompressedArrayTexture)b.compressedTexSubImage3D(T0,D0,S0,ZJ,SJ,MJ.width,MJ.height,B0,DJ,MJ.data);else b.texSubImage3D(T0,D0,S0,ZJ,SJ,k0,O0,B0,DJ,rJ,MJ);else if(A.isDataTexture)b.texSubImage2D(b.TEXTURE_2D,D0,S0,ZJ,k0,O0,DJ,rJ,MJ.data);else if(A.isCompressedTexture)b.compressedTexSubImage2D(b.TEXTURE_2D,D0,S0,ZJ,MJ.width,MJ.height,DJ,MJ.data);else b.texSubImage2D(b.TEXTURE_2D,D0,S0,ZJ,k0,O0,DJ,rJ,MJ);if(q0.pixelStorei(b.UNPACK_ROW_LENGTH,U9),q0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,NJ),q0.pixelStorei(b.UNPACK_SKIP_PIXELS,Q7),q0.pixelStorei(b.UNPACK_SKIP_ROWS,tJ),q0.pixelStorei(b.UNPACK_SKIP_IMAGES,kQ),D0===0&&f.generateMipmaps===!0&&f.mipmapsAutoUpdate===!0)b.generateMipmap(T0);q0.unbindTexture()},this.initRenderTarget=function(A){if(p0.get(A).__webglFramebuffer===void 0)s0.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)s0.setTextureCube(A,0);else if(A.isData3DTexture)s0.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)s0.setTexture2DArray(A,0);else s0.setTexture2D(A,0);q0.unbindTexture()},this.resetState=function(){u=0,i=0,g=null,q0.reset(),W0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return TK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=HJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=HJ._getUnpackColorSpace()}}var jF="float box(vec2 p, vec2 half_, float r){ vec2 q = abs(p) - half_ + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }",vF="varying vec2 at; varying vec3 place; void main(){ at = uv; vec4 w = modelMatrix * vec4(position, 1.); place = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";function C7(J,Q,$,Z,K=0.8){let W=new zJ(new TJ(J+Z*2,Q+Z*2),new n9({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{size:{value:new Z0(J,Q)},spread:{value:Z},round:{value:$},dark:{value:K}},vertexShader:vF,fragmentShader:`uniform vec2 size; uniform float spread, round, dark; varying vec2 at; varying vec3 place; ${jF}
      void main(){ float d = box((at - .5) * (size + spread * 2.), size * .5, round), k = clamp(1. - d / spread, 0., 1.); gl_FragColor = vec4(0., 0., 0., dark * (d < 0. ? 1. : k * k * k)); }`}));return W.rotation.x=-Math.PI/2,W.position.y=0.003,W.renderOrder=-1,W}function v$(){let J=document.createElement("canvas");J.width=J.height=512;let Q=J.getContext("2d");Q.fillStyle="#000",Q.fillRect(0,0,512,512),Q.fillStyle="#fff";for(let E=0;E<4;E++)for(let N=0;N<4;N++)Q.fillRect(112+E*76,96+N*82,68,74);Q.strokeStyle=Q.fillStyle="rgba(0,0,0,.62)",Q.lineCap="round";let $=7,Z=()=>($=$*16807%2147483647)/2147483647,K=(E,N,q,F,M)=>{let D=E+Math.cos(q)*F,O=N+Math.sin(q)*F;if(Q.lineWidth=M,Q.beginPath(),Q.moveTo(E,N),Q.lineTo(D,O),Q.stroke(),M<1.6)return;for(let B=0;B<4;B++){let L=0.25+Z()*0.65;Q.save(),Q.translate(E+(D-E)*L,N+(O-N)*L),Q.rotate(q+(Z()-0.5)*2.4),Q.beginPath(),Q.ellipse(9,0,10,3.8,0,0,7),Q.fill(),Q.restore()}K(D,O,q+0.1+Z()*0.5,F*0.78,M*0.72),K(D,O,q-0.2-Z()*0.6,F*0.72,M*0.66)};K(436,470,-2.2,86,6),K(430,250,-2.7,62,4.5);let W=Q.getImageData(0,0,512,512),H=512,U=new Float32Array(H*H),Y=new Float32Array(H*H);for(let E=0;E<H*H;E++)U[E]=W.data[E*4];let X=(E,N,q,F,M)=>{for(let D=0;D<H;D++)for(let O=0;O<H;O++){let B=0;for(let L=-M;L<=M;L++)B+=E[Math.min(H-1,Math.max(0,D+F*L))*H+Math.min(H-1,Math.max(0,O+q*L))];N[D*H+O]=B/(2*M+1)}};for(let E of[3,2])X(U,Y,1,0,E),X(Y,U,0,1,E);for(let E=0;E<H*H;E++)W.data[E*4]=W.data[E*4+1]=W.data[E*4+2]=U[E];Q.putImageData(W,0,0);let G=new B9(J);return G.colorSpace=M8,G}var K9=(J,Q,$)=>J+(Q-J)*$,I8=(J,Q,$)=>J.map((Z,K)=>K9(Z,Q[K],$)),D6=(J,Q=0,$=1)=>Math.min($,Math.max(Q,J)),F6=(J)=>J*J*(3-2*J),Y9=(J,Q=1)=>`rgb(${J.map(Math.round).join(" ")} / ${Q})`,O6=(J,Q)=>{let $=document.createElement("canvas");return $.width=Math.max(1,Math.round(J)),$.height=Math.max(1,Math.round(Q)),$},FW=(J)=>()=>(J=J*16807%2147483647)/2147483647,JX=[[[13,20,44],[27,41,80],[66,78,122],[142,118,134],[214,152,118]],[[7,11,24],[11,18,39],[20,30,58],[38,46,76],[66,62,82]],[[22,33,66],[52,68,114],[118,116,156],[214,158,152],[255,204,152]]],yF=[0,0.34,0.64,0.87,1],QX=[[255,188,104],[255,160,78],[255,222,174],[206,226,255],[255,84,62],[255,206,128]];class GQ{constructor(J){this.canvas=J,this.pen=J.getContext("2d",{alpha:!1}),this.discs=QX.map(fF),this.points=QX.map(bF),this.key=""}resize(){let J=this.canvas,Q=Math.min(1.5,devicePixelRatio||1),$=J.clientWidth,Z=J.clientHeight;if(!$||$===this.w&&Z===this.h)return;this.w=$,this.h=Z,this.dots=Q,J.width=Math.round($*Q),J.height=Math.round(Z*Q),this.key="",this.tall=$<Z,this.line=Z*(this.tall?0.74:0.72),this.tower=[$*(this.tall?0.7:0.735),Z*(this.tall?0.4:0.6)],this.lights=xF($,Z,this.line,this.tower),this.land=pF(hF($,Z,this.line,this.tower),Q),this.clouds=mF($,Z)}draw({day:J,soft:Q,lean:$=[0,0],far:Z=0}){this.resize();let{pen:K,w:W,h:H,dots:U,line:Y}=this;if(!W)return;let X=[J.toFixed(3),Q.toFixed(3),$.map((h)=>h.toFixed(3)),Z.toFixed(3),W,H].join();if(X===this.key)return;this.key=X;let G=J*2,E=JX[Math.min(1,G|0)],N=JX[Math.min(1,G|0)+1],q=F6(G-Math.min(1,G|0)),F=(h)=>[$[0]*-(4+40*h),$[1]*-(2+18*h)-Z*H*(0.02+0.16*h)];K.setTransform(U,0,0,U,0,0),K.globalCompositeOperation="source-over",K.globalAlpha=1;let M=Y+F(0.05)[1],D=K.createLinearGradient(0,0,0,M);yF.forEach((h,y)=>D.addColorStop(h,Y9(I8(E[y],N[y],q)))),K.fillStyle=D,K.fillRect(0,0,W,H);let O=I8([232,160,116],[255,206,158],J),B=Math.abs(J-0.5)*2,L=K.createRadialGradient(this.tower[0]-W*0.1,M,0,this.tower[0]-W*0.1,M,H*0.8);L.addColorStop(0,Y9(O,0.46*B)),L.addColorStop(0.4,Y9(O,0.14*B)),L.addColorStop(1,Y9(O,0)),K.globalCompositeOperation="screen",K.fillStyle=L,K.fillRect(0,0,W,H),K.globalAlpha=0.16+0.4*B;let V=F(0.02);K.drawImage(this.clouds,-W*0.04+V[0]*0.7,V[1]*0.6-H*0.02,W*1.08,M*1.02),K.globalAlpha=1,K.globalCompositeOperation="source-over";let[z,C]=F(0.09),R=Q*(this.land.length-1.001),I=R|0;K.globalAlpha=1,K.drawImage(this.land[I],z-W*0.05,C-H*0.05,W*1.1,H*1.18),K.globalAlpha=R-I,K.drawImage(this.land[I+1],z-W*0.05,C-H*0.05,W*1.1,H*1.18),K.globalAlpha=1;let k=K.createLinearGradient(0,Y-H*0.2,0,Y+H*0.16),v=I8(I8(E[3],N[3],q),[120,130,170],0.25);k.addColorStop(0,Y9(v,0)),k.addColorStop(0.55,Y9(v,0.3)),k.addColorStop(1,Y9(v,0)),K.fillStyle=k,K.fillRect(0,Y-H*0.2+C,W,H*0.36),K.globalCompositeOperation="lighter";let w=1.05-0.55*F6(D6(J*2-1));for(let h of this.lights){let[y,x]=F(h.z),u=h.r+Q*h.blur,i=h.x+y,g=h.y+x;if(i<-u||i>W+u||g<-u||g>H+u)continue;let t=D6((u-2.4)/4);if(t<1){let c=h.r*5+u*1.4;K.globalAlpha=(1-t)*h.a*w,K.drawImage(this.points[h.hue],i-c,g-c,c*2,c*2)}if(t>0)K.globalAlpha=t*w*h.a*D6(2.2*(6/(u+5))**0.95,0.05,0.85),K.drawImage(this.discs[h.hue],i-u,g-u,u*2,u*2)}K.globalAlpha=1,K.globalCompositeOperation="source-over"}}function fF(J){let Q=O6(160,160),$=Q.getContext("2d"),Z=$.createRadialGradient(80,80,0,80,80,79),K=I8(J,[255,255,255],0.28);for(let[W,H,U]of[[0,0.5,J],[0.55,0.54,J],[0.82,0.64,J],[0.915,0.92,K],[0.95,0.84,K],[0.985,0.2,J],[1,0,J]])Z.addColorStop(W,Y9(U,H));return $.fillStyle=Z,$.fillRect(0,0,160,160),Q}function bF(J){let Q=O6(96,96),$=Q.getContext("2d"),Z=$.createRadialGradient(48,48,0,48,48,48),K=I8(J,[255,255,255],0.75);for(let[W,H,U]of[[0,1,K],[0.1,0.95,K],[0.17,0.42,J],[0.36,0.12,J],[1,0,J]])Z.addColorStop(W,Y9(U,H));return $.fillStyle=Z,$.fillRect(0,0,96,96),Q}function xF(J,Q,$,[Z]){let K=FW(4711),W=Q/900,H=[],U=(X,G,E,N,q=1,F=1)=>H.push({x:X,y:G,z:E,hue:N,a:q,r:F*W,blur:(7+40*E**0.8)*W}),Y=(X)=>X[K()*X.length|0];for(let X=0;X<Math.round(J/12);X++)U(K()*J,$+(K()*K()*46-4)*W,0.03+K()*0.08,Y([0,0,1,2,5,3]),0.3+K()*0.5,0.6+K()*0.5);for(let[X,G,E]of[[-0.1*J,-0.1*J,21],[Z+J*0.3,J*0.06,15]])for(let N=0;N<E;N++){let q=((N+0.5)/E)**1.9,F=K9(Z-J*0.02,X,q)+G*Math.sin(q*3.1)+(K()-0.5)*9*W,M=K9($+12*W,Q*1.02,q),D=0.07+q*0.72;if(U(F,M-14*W*q,D,Y([0,1,5,0]),0.85,0.8+1.5*q),K()<0.34)U(F+(K()-0.5)*90*q*W,M+10*W*q,D,Y([4,4,3]),0.65,0.8+q)}for(let X=0;X<52;X++){let G=K()**1.5,E=0.1+G*0.6;U(K()*J,K9($+24*W,Q*0.99,G),E,Y([0,2,5,2,0,3]),0.3+K()*0.45,0.7+1.1*G)}for(let X=0;X<8;X++)U((K()<0.55?K()*0.34:0.7+K()*0.32)*J,Q*(0.84+K()*0.2),0.9+K()*0.5,Y([0,1,3,5]),0.36,2.2);return H.sort((X,G)=>X.z-G.z)}function hF(J,Q,$,[Z,K]){let W=J*1.1,H=Q*1.18,U=O6(W*1.5,H*1.5),Y=U.getContext("2d"),X=FW(99),G=Q/900;Y.scale(1.5,1.5),Y.translate(J*0.05,Q*0.05),Y.fillStyle="#4b5376",Y.beginPath(),Y.moveTo(-J*0.05,Q*1.2);for(let q=-J*0.05;q<=J*1.06;q+=6)Y.lineTo(q,$-4*G-24*G*(0.5+0.5*Math.sin(q/J*5+1.4)*Math.sin(q/J*2.3+2.8)));Y.lineTo(J*1.06,Q*1.2),Y.fill();let E=(q)=>{let F=K9(9,92,q**1.5)*G,M=K9($+5*G,Q*1.13,q**1.25),D=I8([66,74,108],[15,19,34],q**0.55),O=I8(D,[92,98,134],0.52*(1-q*0.72)),B=I8(D,[112,124,164],0.2),L=Y.createLinearGradient(0,M-F,0,M+F*1.3);L.addColorStop(0,Y9(D)),L.addColorStop(1,Y9(O));let V=-J*0.06-X()*F;while(V<J*1.06){let C=F*(0.8+X()*2.1),R=F*(0.66+X()*0.5)*(X()<0.06?1.3:1),I=F*(0.2+X()*0.12),k=M-R,v=I*(0.3+X()*0.3);if(Y.fillStyle=L,Y.fillRect(V,k,C+0.7,Q*1.3-k),Y.fillStyle=Y9(B),Y.beginPath(),Y.moveTo(V,k+0.5),Y.lineTo(V+v,k-I),Y.lineTo(V+C-v,k-I),Y.lineTo(V+C,k+0.5),Y.fill(),Y.fillStyle=Y9(D),Y.fillRect(V+v*0.7,k-I-F*0.018,C-v*1.4,F*0.035),F>12)for(let w=0.5;w<C/F*2.6-0.4;w++)Y.fillRect(V+w*F/2.6,k-I*0.76,F*0.11,I*0.55);for(let w=0;w<0.6+X()*2.6;w++){let h=F*(0.09+X()*0.2),y=F*(0.12+X()*0.16),x=V+v+X()*Math.max(0,C-v*2-h),u=k-I;if(Y.fillRect(x,u-y,h,y+1),F>9)for(let i=0;i<h/F*16;i++)Y.fillRect(x+i*F/16+F*0.012,u-y-F*0.05,F*0.034,F*0.055)}if(F>16)for(let w=0;w<C/F*5-1;w++)for(let h=0;h<4;h++){let y=X();if(y>0.3)continue;Y.fillStyle=y<0.1?Y9([255,204,132],0.62):Y9([24,28,48],0.5),Y.fillRect(V+(w+0.7)*F/5,k+F*(0.1+h*0.2),F*0.062,F*0.115)}V+=C}let z=Y.createLinearGradient(0,M-F*0.4,0,M+F*1.1);z.addColorStop(0,"rgb(104 108 146 / 0)"),z.addColorStop(1,`rgb(104 108 146 / ${(0.2*(1-q)).toFixed(3)})`),Y.fillStyle=z,Y.fillRect(-J*0.06,M-F*0.4,J*1.12,Q)},N=Array.from({length:15},(q,F)=>F/14);for(let q of N.slice(0,2))E(q);gF(Y,Z,$+14*G,K,"#2b3150");for(let q of N.slice(2))E(q);return U}function gF(J,Q,$,Z,K){let W=Z/330,H=(G)=>59*Math.exp(-G/86)+2.6,U=(G)=>G<57?K9(25,14.5,G/57):G<115?K9(13,9,(G-57)/58):9,Y=(G,E)=>{let N=H(G),q=Math.max(0,N-U(G));return K9(N,q,E)};J.save(),J.translate(Q,$),J.scale(W,-W),J.strokeStyle=J.fillStyle=K,J.lineCap="round",J.lineJoin="round";let X=(G,E)=>{J.lineWidth=E,J.beginPath(),G.forEach(([N,q],F)=>F?J.lineTo(N,q):J.moveTo(N,q)),J.stroke()};for(let G of[-1,1]){for(let N of[0,1])X(Array.from({length:70},(q,F)=>[G*Y(F/69*276,N),F/69*276]),N?1.5:2.3);X(Array.from({length:30},(N,q)=>[G*Y(q/29*115,0.5),q/29*115]),0.9);let E=0;while(E<272){let N=Math.max(3.4,U(E)*0.72+(E>115?-(E-115)*0.012:0)),q=Math.min(276,E+N);if(E<190)X([[G*Y(E,0),E],[G*Y(q,1),q]],0.95),X([[G*Y(E,1),E],[G*Y(q,0),q]],0.95),X([[G*Y(q,0),q],[G*Y(q,1),q]],0.8);else X([[G*H(E),E],[-G*H(q),q]],0.8);E=q}}for(let[G,E]of[[35.5,1.7],[38.8,1.1]])J.lineWidth=E,J.beginPath(),J.ellipse(0,13,G,G*0.97,0,0.08,Math.PI-0.08),J.stroke();for(let G=1;G<26;G++){let E=G/26*Math.PI;X([[Math.cos(E)*35.5,13+Math.sin(E)*34.4],[Math.cos(E)*38.8,13+Math.sin(E)*37.6]],0.6)}for(let[G,E,N]of[[57,3.4,5],[115,2.4,4],[276,3.6,3.4]]){let q=H(G)+E;J.fillRect(-q,G-N/2,q*2,N),J.fillRect(-q+1.4,G+N/2,(q-1.4)*2,N*0.55)}J.fillRect(-H(57),50.5,H(57)*2,1.3),J.fillRect(-3.8,278,7.6,7),J.fillRect(-2.6,285,5.2,6),J.beginPath(),J.arc(0,291,2.7,0,7),J.fill(),X([[0,291],[0,312]],1.7),X([[0,312],[0,330]],0.8),J.globalAlpha=0.3,J.beginPath();for(let G=0;G<=40;G++)J.lineTo(H(115+G*4.02),115+G*4.02);for(let G=40;G>=0;G--)J.lineTo(-H(115+G*4.02),115+G*4.02);J.fill(),J.restore()}function pF(J,Q){let $=[J];for(let Z of[2,3,4,5]){let K=J,W=[];for(let H=0;H<Z;H++){let U=O6(K.width/2,K.height/2),Y=U.getContext("2d");Y.imageSmoothingQuality="high",Y.drawImage(K,0,0,U.width,U.height),W.push(U),K=U}for(let H=Z-2;H>=0;H--){let U=O6(W[H].width,W[H].height),Y=U.getContext("2d");Y.imageSmoothingQuality="high",Y.drawImage(K,0,0,U.width,U.height),K=U}$.push(K)}return $}function mF(J,Q){let K=O6(360,220),W=K.getContext("2d"),H=W.createImageData(360,220),U=FW(23),Y=Array.from({length:4096},U),X=(G,E)=>{let N=Math.floor(G),q=Math.floor(E),F=F6(G-N),M=F6(E-q),D=(O,B)=>Y[(N+O&63)+(q+B&63)*64];return K9(K9(D(0,0),D(1,0),F),K9(D(0,1),D(1,1),F),M)};for(let G=0;G<220;G++)for(let E=0;E<360;E++){let N=0,q=0.5,F=E/74+G/190,M=G/13;for(let L=0;L<5;L++)N+=q*X(F+L*9,M+L*5),F*=2.03,M*=1.9,q*=0.5;let D=G/220,O=D6((N-0.47)*3.1)*F6(D6(D*1.6))*(1-F6(D6((D-0.86)/0.14))),B=(G*360+E)*4;H.data.set([K9(150,255,D),K9(150,190,D),K9(200,164,D),O*255*K9(0.4,0.85,D)],B)}return W.putImageData(H,0,0),K}function _7(J,Q,$){let Z=J.onBeforeCompile;return J.onBeforeCompile=(K)=>{Z?.call(J,K),K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <begin_vertex>",`#include <begin_vertex>
at_ = position;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_; float rough_ = 1.; float h_(vec2 p){ return fract(sin(dot(p, vec2(41.31, 289.17))) * 45758.5453); } float n_(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + 1.), f.x), f.y); } float m_(vec2 p){ return n_(p) * .5 + n_(p * 2.03 + 7.) * .28 + n_(p * 4.1 + 3.) * .15 + n_(p * 8.3) * .07; }`).replace("#include <color_fragment>",`#include <color_fragment>
${Q}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * rough_, .05, 1.);`)},J.customProgramCacheKey=()=>$,J}var y$=(J,Q="at_.xz",{pores:$=0.16,depth:Z=1}={})=>`
  vec2 p = ${Q}; float b = p.y / ${J.toFixed(2)} + 40.5, id = floor(b), in_ = fract(b), own_ = h_(vec2(id, 3.)); p.x += own_ * 31.; float px = max(length(dFdx(p)), length(dFdy(p)));
  float bend = m_(vec2(p.x * .34, p.y * .9 + own_ * 9.)) - .5, ring = m_(vec2(p.x * .22 + own_ * 5., (p.y + bend * .8) * 4.4)), line = sin((p.y + bend * 1.05 + own_ * 3.) * 26.) * .5 + .5, vein = smoothstep(.55, 1., line) * smoothstep(.35, .75, ring);
  float fibre = m_(vec2(p.x * .9, p.y * 96.)) * (1. - smoothstep(.006, .022, px)) + .5 * smoothstep(.006, .022, px), pore = smoothstep(.70, .96, n_(vec2(p.x * 13., p.y * 260.))) * smoothstep(.35, .7, n_(p * vec2(2., 9.))) * (1. - smoothstep(.0015, .0045, px));
  float light_ = .80 + ${Z.toFixed(2)} * (.30 * (own_ - .5) + .46 * (ring - .5) - .17 * vein + .20 * (fibre - .5) - ${$.toFixed(2)} * pore); float seam = min(in_, 1. - in_) * ${J.toFixed(2)}; light_ *= mix(1., .36, (1. - smoothstep(.005, .011 + px, seam)));
  diffuseColor.rgb *= light_ * mix(vec3(1.08, .93, .76), vec3(1.02, 1.0, .96), own_ * .5 + ring * .5); rough_ = .84 + .4 * pore + .25 * (ring - .5) + .22 * (fibre - .5);`;function P8(J,Q,$,Z,K=Math.min($*0.32,0.02),W=10){let H=new $8,U=J/2-K,Y=Q/2-K;Z=Math.max(0.001,Z-K),H.moveTo(-U+Z,-Y),H.lineTo(U-Z,-Y),H.absarc(U-Z,-Y+Z,Z,-Math.PI/2,0),H.lineTo(U,Y-Z),H.absarc(U-Z,Y-Z,Z,0,Math.PI/2),H.lineTo(-U+Z,Y),H.absarc(-U+Z,Y-Z,Z,Math.PI/2,Math.PI),H.lineTo(-U,-Y+Z),H.absarc(-U+Z,-Y+Z,Z,Math.PI,Math.PI*1.5);let X=new QQ(H,{depth:$-K*2,bevelEnabled:!0,bevelThickness:K,bevelSize:K,bevelSegments:4,curveSegments:W});return X.translate(0,0,-$/2+K),X}var s9=(J,Q,$=[0,0,0],Z=[0,0,0])=>{let K=new zJ(J,Q);return K.position.set(...$),K.rotation.set(...Z),K},A7=(J,Q=!0)=>{return J.castShadow=!0,J.receiveShadow=Q,J};class DW{constructor(){this.eye=new cJ,this.target=new $9(512,512,{type:S9,generateMipmaps:!0,minFilter:f8,samples:4}),this.matrix=new OJ;let J=new CJ({color:4138776,roughness:0.58,metalness:0,envMapIntensity:0.35});J.onBeforeCompile=(Q)=>{Q.uniforms.mirror={value:this.target.texture},Q.uniforms.mirrored={value:this.matrix},Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mirrored; varying vec4 seenAt;`).replace("#include <fog_vertex>",`#include <fog_vertex>
seenAt = mirrored * modelMatrix * vec4(transformed, 1.);`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mirror; varying vec4 seenAt;`).replace("#include <opaque_fragment>",`
        vec2 m = seenAt.xy / seenAt.w; float wood_ = dot(diffuseColor.rgb, vec3(.33)); m += (wood_ - .08) * vec2(.006, .03);
        vec3 back = vec3(0.); float all = 0.; for (int i = 0; i < 13; i++) { float k = float(i) - 6., w = exp(-k * k * .07); back += texture2D(mirror, m + vec2(k * .0009, k * .0034), 1.9).rgb * w; all += w; } back /= all;
        float flat_ = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.2);
        outgoingLight += back * (.05 + .62 * flat_) * (.65 + wood_ * 2.4);
        #include <opaque_fragment>`)},_7(J,y$(1.9,"at_.xy",{pores:0.22}),"desk"),this.mesh=s9(new TJ(17,20),J,[0,0,6.6],[-Math.PI/2,0,0]),this.mesh.receiveShadow=!0}reflect(J,Q,$,Z){let{eye:K}=this,W=$.getWorldPosition(new j),H=$.getWorldDirection(new j);K.position.set(W.x,-W.y,W.z),K.up.set(0,-1,0),K.lookAt(W.x+H.x,-(W.y+H.y),W.z+H.z),K.updateMatrixWorld(),K.near=$.near,K.far=$.far,K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrix.elements[8]*=-1,K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),this.matrix.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1).multiply(K.projectionMatrix).multiply(K.matrixWorldInverse);for(let U of Z)U.visible=!1;J.setRenderTarget(this.target),J.clear(),J.render(Q,K),J.setRenderTarget(null);for(let U of Z)U.visible=!0}}function $X(J){J.wrapS=J.wrapT=U6,J.repeat.set(2.6,1.3),J.anisotropy=4;let Q=s9(new TJ(22,11),new CJ({color:4934992,roughness:1,bumpMap:J,bumpScale:1.6,envMapIntensity:0.22}),[0,4.4,-3.3]);return Q.receiveShadow=!0,_7(Q.material,"float up_ = max(0., at_.y + 4.4); diffuseColor.rgb *= mix(.05, 1., 1. - exp(-up_ * 5.5)) * mix(.72, 1., smoothstep(0., 1.4, up_));","wall"),Q}function OW(){let J=document.createElement("canvas");J.width=1000,J.height=664;let Z=J.getContext("2d"),K=document.createElement("canvas");for(let[H,U]of[["clientWidth",940],["clientHeight",604]])Object.defineProperty(K,H,{value:U});new GQ(K).draw({day:0.06,soft:0.04}),Z.fillStyle="#efece4",Z.fillRect(0,0,1000,664),Z.drawImage(K,30,30,940,604),Z.fillStyle="#fff",Z.font="600 118px Georgia, serif",Z.letterSpacing="-4px",Z.shadowColor="rgb(20 20 50 / .5)",Z.shadowBlur=26,Z.fillText("Paris",72,168);let W=new B9(J);return W.colorSpace=x8,W.anisotropy=12,W}function ZX(){let J=new kJ,Q=new CJ({color:6042146,roughness:0.66,metalness:0}),$=new CJ({color:12169892,roughness:0.95});J.add(A7(s9(P8(0.98,1.36,0.022,0.05,0.007),Q,[0,0.012,0],[-Math.PI/2,0,0]))),J.add(A7(s9(P8(0.93,1.31,0.075,0.03,0.004),$,[0.012,0.058,0],[-Math.PI/2,0,0]))),J.add(A7(s9(P8(0.98,1.36,0.022,0.05,0.007),Q,[0,0.105,0],[-Math.PI/2,0,0]))),J.add(C7(0.94,1.3,0.04,0.16)),J.add(s9(new c9(0.034,0.125,1.375),new CJ({color:856600,roughness:0.7}),[0.34,0.0605,0]));let Z=OW(),K=A7(s9(new c9(0.78,0.006,0.518),[$,$,new CJ({map:Z,roughness:0.7,color:13224393}),$,$,$],[0.05,0.1195,0.02],[0,0.32,0]));return J.add(K),J}function KX(){let J=new kJ,Q=new FJ({color:10132900,metalness:1,roughness:0.38,envMapIntensity:1.1}),$=new FJ({color:1382172,roughness:0.5,clearcoat:0.3,clearcoatRoughness:0.3}),K=(G,E=72)=>new p8([...G].reverse().map((N)=>new Z0(...N)),E);J.add(A7(s9(K([[0,0.062],[0.36,0.062],[0.385,0.055],[0.4,0.038],[0.4,0.01],[0.392,0],[0,0]]),Q,[0,0,-0.2])));let W=C7(0.74,0.74,0.37,0.22);W.position.z=-0.2,J.add(W);let H=new JQ([[0,0.04,-0.36],[0,0.34,-0.385],[0,0.74,-0.345],[0,0.985,-0.225],[0,1.015,-0.12]].map((G)=>new j(...G)));J.add(A7(s9(new ZQ(H,48,0.034,16),Q)));let U=new kJ;U.position.set(0,0.985,0),U.rotation.x=-0.235;let Y=(G,E,N,q,F=0.012)=>{let M=A7(s9(K([[0,E],[G-F,E],[G,E-F],[G,F],[G-F,0],[0,0]]),q));M.rotation.x=Math.PI/2,M.position.z=N,U.add(M)};Y(0.31,0.06,-0.118,Q),Y(0.282,0.012,-0.06,$,0.004);let X=s9(new V8(0.206,0.236,64),new FJ({color:13159636,metalness:0.9,roughness:0.3}),[0,0,-0.0465]);return U.add(X),J.add(U),J}function HX(J,Q=!1){let $=J[0].index!==null,Z=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),W={},H={},U=J[0].morphTargetsRelative,Y=new PJ;Y.morphTargetsRelative=U;let X=0;for(let G=0;G<J.length;++G){let E=J[G],N=0,q=0;if($!==(E.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let F in E.attributes){if(!Z.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+F+'" attribute exists among all geometries, or in none of them.'),null;if(W[F]===void 0)W[F]=[];W[F].push(E.attributes[F]),N++}if(N!==Z.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(U!==E.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let F in E.morphAttributes){if(!K.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(E.morphAttributes[F].length!==J[0].morphAttributes[F].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+F+'" morph attribute.'),null;if(H[F]===void 0)H[F]=[];H[F].push(E.morphAttributes[F]),q++}if(q!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let F;if($)F=E.index.count;else if(E.attributes.position!==void 0)F=E.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;Y.addGroup(X,F,G),X+=F}}if($){let G=0,E=[];for(let N=0;N<J.length;++N){let q=J[N].index;for(let F=0;F<q.count;++F)E.push(q.getX(F)+G);G+=J[N].attributes.position.count}Y.setIndex(E)}for(let G in W){let E=WX(W[G]);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;Y.setAttribute(G,E)}for(let G in H){let E=H[G][0].length;if(E===0)continue;Y.morphAttributes=Y.morphAttributes||{},Y.morphAttributes[G]=[];for(let N=0;N<E;++N){let q=[];for(let M=0;M<H[G].length;++M)q.push(H[G][M][N]);let F=WX(q);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;Y.morphAttributes[G].push(F)}}return Y}function WX(J){let Q,$,Z,K=-1,W=0;for(let X=0;X<J.length;++X){let G=J[X];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if($===void 0)$=G.itemSize;if($!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(Z===void 0)Z=G.normalized;if(Z!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let E=G.isInterleavedBufferAttribute?T9:G.gpuType;if(K===-1)K=E;if(K!==E)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;W+=G.count*$}let H=new Q(W),U=new u9(H,$,Z),Y=0;for(let X=0;X<J.length;++X){let G=J[X];if(G.isInterleavedBufferAttribute){let E=Y/$;for(let N=0,q=G.count;N<q;N++)for(let F=0;F<$;F++){let M=G.getComponent(N,F);U.setComponent(N+E,F,M)}}else H.set(G.array,Y);Y+=G.count*$}if(K!==void 0)U.gpuType=K;return U}var dF=new Float64Array(1),ZL=new Int32Array(dF.buffer);var f0=0.011;function W9(J,Q,$,{corner:Z=18,edge:K=1,front:W=K,circle:H=!1}={}){let U=Math.min(H?$:$*1.16,J/2,Q/2),Y=H?2:2.32,X=J/2,G=Q/2,E=[],N=(F,M,D)=>{for(let O=1;O<=D;O++)E.push([F[0]+(M[0]-F[0])*O/(D+1),F[1]+(M[1]-F[1])*O/(D+1)])},q=(F,M,D,O,B)=>{for(let L=0;L<=Z;L++){let V=L/Z*Math.PI/2,z=Math.pow(Math.abs(Math.cos(V)),2/Y),C=Math.pow(Math.abs(Math.sin(V)),2/Y),[R,I]=B?[C,z]:[z,C];E.push([F+D*U*R,M+O*U*I])}};return q(X-U,-G+U,1,-1,!0),N([X,-G+U],[X,G-U],K),q(X-U,G-U,1,1,!1),N([X-U,G],[-X+U,G],K),q(-X+U,G-U,-1,1,!0),N([-X,G-U],[-X,-G+U],K),q(-X+U,-G+U,-1,-1,!1),N([-X+U,-G],[X-U,-G],W),E}function W8(J,Q,$,Z,K={}){let{dent:W}=K,H=Z.map((U)=>{let Y=[],X=[],G=U.map(([q,F])=>W9(J-q*2,Q-q*2,Math.max(0.05,$-q),K).map(([M,D])=>[M,W?W(M,D,F):D,F])),E=G[0].length;for(let q of G)for(let F of q)Y.push(...F);for(let q=0;q+1<G.length;q++)for(let F=0;F<E;F++){let M=q*E+F,D=q*E+(F+1)%E;X.push(M,D,M+E,D,D+E,M+E)}let N=new PJ;return N.setAttribute("position",new u0(Y,3)),N.setIndex(X),N.computeVertexNormals(),N.setAttribute("uv",new u0(new Float32Array(Y.length/3*2),2)),N.toNonIndexed()});return I9(H)}function E9(J,Q,$=[],Z=!1){let K=new $8(J.map(([H,U])=>new Z0(H,U)));for(let H of $)K.holes.push(new Z6(H.map(([U,Y])=>new Z0(U,Y))));let W=new L7(K);if(Z){let H=W.index.array;for(let U=0;U<H.length;U+=3)[H[U],H[U+1]]=[H[U+1],H[U]];W.computeVertexNormals()}return W.translate(0,0,Q),W.toNonIndexed()}var RW=(J,Q,$)=>J.map(([Z,K])=>[Z+Q,K+$]);function I9(J){let Q=HX(J.map(($)=>{$=$.index?$.toNonIndexed():$;for(let Z of Object.keys($.attributes))if(!["position","normal","uv"].includes(Z))$.deleteAttribute(Z);return $}));for(let $ of J)$.dispose();return Q}var u8=(J,Q,$=1,Z=7,K=1)=>Array.from({length:Z+1},(W,H)=>{let U=H/Z*Math.PI/2;return[J*(1-Math.cos(U)),Q-$*J*K*(1-Math.sin(U))]});function k7(J,Q,$,Z,K,W){return I9([W8(J,Q,$,[[[0,0],[0,Z-K]],u8(K,Z,1,4)],W),E9(W9(J-K*2,Q-K*2,Math.max(0.05,$-K),W),Z)])}var H8=312.6,z8=221.2,l8=12.5,_J=11.2,NQ=1.3,EQ={w:302.4,h:196.4},oJ={w:277.4,h:114.2,back:20.5},R6={w:130,h:80.5,front:3.4},T7=z8/2-oJ.back-oJ.h/2,UX=-z8/2+R6.front+R6.h/2,H9=(J,Q,$=!1,Z=!0)=>{J.scale(f0,f0,f0);let K=new zJ(J,Q);return K.castShadow=$,K.receiveShadow=Z,K};function VW(J=256,Q=150,$=215){let Z=document.createElement("canvas");Z.width=Z.height=J;let K=Z.getContext("2d"),W=K.createImageData(J,J),H=7,U=()=>(H=H*16807%2147483647)/2147483647;for(let X=0;X<W.data.length;X+=4)W.data[X]=W.data[X+1]=W.data[X+2]=Q+($-Q)*(U()+U())/2,W.data[X+3]=255;K.putImageData(W,0,0);let Y=new B9(Z);return Y.wrapS=Y.wrapT=U6,Y}var MW=19.05,LW=18.95,f$=2.6,uF=[["esc*1.5","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","touch"],["~|`","!|1","@|2","#|3","$|4","%|5","^|6","&|7","*|8","(|9",")|0","_|-","+|=","delete*1.5"],["tab*1.5",..."QWERTYUIOP","{|[","}|]","||\\"],["caps lock*1.75",..."ASDFGHJKL",":|;",`"|'`,"return*1.75"],["shift*2.25",..."ZXCVBNM","<|,",">|.","?|/","shift*2.25"],["fn","control","option","command*1.25","space*5","command*1.25","option","left","updown","right"]];function lF(){let J=[],Q=[],$=oJ.h/2-(oJ.h-(LW*6-f$))/2,Z=-(MW*14.5-f$)/2,K=(W,H,U,Y)=>{let X=k7(U,Y,1.7,1.25,0.28,{corner:4});X.translate(W,H,0),Q.push(X)};return uF.forEach((W,H)=>{let U=Z,Y=$-H*LW,X=LW-f$;for(let G of W){let[E,N="1"]=G.length>1&&/\*[\d.]+$/.test(G)?G.split(/\*(?=[\d.]+$)/):[G],q=MW*+N-f$,F=U+q/2;if(E==="updown"){let M=(X-0.9)/2;K(F,Y-M/2,q,M),K(F,Y-X+M/2,q,M),J.push(["up",F,Y-M/2,q,M],["down",F,Y-X+M/2,q,M])}else if(E==="left"||E==="right"){let M=(X-0.9)/2;K(F,Y-X+M/2,q,M),J.push([E,F,Y-X+M/2,q,M])}else K(F,Y-X/2,q,X),J.push([E,F,Y-X/2,q,X,U<0?"left":"right"]);U+=MW*+N}}),{tops:J,body:I9(Q)}}function cF(J){let Q=document.createElement("canvas"),$=4096/oJ.w;Q.width=4096,Q.height=Math.round(oJ.h*$);let Z=Q.getContext("2d");Z.scale($,$),Z.translate(oJ.w/2,oJ.h/2),Z.fillStyle=Z.strokeStyle="#fff",Z.lineCap=Z.lineJoin="round",Z.textBaseline="middle";let K=(N,q=400)=>Z.font=`${q} ${N}px "SF Pro Text", -apple-system, "Helvetica Neue", Inter, sans-serif`,W=(N,q,F,M,D,O="center")=>{K(M,D),Z.textAlign=O,Z.fillText(N,q,F)},H=(N,q,F,M=1,D=!1,O=0.32)=>{Z.save(),Z.translate(q,F),Z.scale(M,M),Z.lineWidth=O/M;let B=new Path2D(N);D?Z.fill(B):Z.stroke(B),Z.restore()},U=(N,q,F,M)=>{Z.lineWidth=0.32,Z.beginPath(),Z.arc(N,q,F,0,7),Z.stroke();for(let D=0;D<8;D++){let O=D*Math.PI/4;Z.beginPath(),Z.moveTo(N+Math.cos(O)*(F+0.55),q+Math.sin(O)*(F+0.55)),Z.lineTo(N+Math.cos(O)*(F+0.55+M),q+Math.sin(O)*(F+0.55+M)),Z.stroke()}},Y=(N,q,F)=>{H("M-2 -.7H-1L.3 -1.8V1.8L-1 .7H-2Z",N-0.6,q,1,!0);for(let M=0;M<F;M++)Z.lineWidth=0.32,Z.beginPath(),Z.arc(N-0.2,q,1.2+M*0.85,-0.75,0.75),Z.stroke()},X={F1:(N,q)=>U(N,q,0.75,0.28),F2:(N,q)=>U(N,q,1,0.6),F3:(N,q)=>{Z.lineWidth=0.3;for(let[F,M,D,O]of[[-2.2,-1.4,1.7,1.2],[-0.1,-1.4,2.3,1.2],[-2.2,0.3,2.3,1.2],[0.5,0.3,1.7,1.2]])Z.strokeRect(N+F,q+M,D,O)},F4:(N,q)=>{Z.lineWidth=0.36,Z.beginPath(),Z.arc(N-0.3,q-0.3,1.25,0,7),Z.moveTo(N+0.65,q+0.65),Z.lineTo(N+1.7,q+1.7),Z.stroke()},F5:(N,q)=>{H("M-.7 -1.1A.7 .7 0 0 1 .7 -1.1V.1A.7 .7 0 0 1 -.7 .1Z",N,q-0.5,1),H("M-1.4 0A1.4 1.4 0 0 0 1.4 0M0 1.4V2.1",N,q-0.4,1)},F6:(N,q)=>H("M1.5 .9A1.9 1.9 0 1 1 -.6 -1.8A1.6 1.6 0 0 0 1.5 .9Z",N,q,1),F7:(N,q)=>H("M-.1 -1.1V1.1L-2 0ZM1.9 -1.1V1.1L0 0Z",N,q,1,!0),F8:(N,q)=>H("M-2 -1.1V1.1L-.1 0ZM.6 -1.1H1.1V1.1H.6ZM1.6 -1.1H2.1V1.1H1.6Z",N,q,1,!0),F9:(N,q)=>H("M.1 -1.1V1.1L2 0ZM-1.9 -1.1V1.1L0 0Z",N,q,1,!0),F10:(N,q)=>Y(N+0.5,q,0),F11:(N,q)=>Y(N,q,1),F12:(N,q)=>Y(N,q,2)},G={tab:1,"caps lock":1,shift:1,delete:1,return:1,esc:1};for(let[N,q,F,M,D,O]of J){let B=q,L=-F;if(X[N])X[N](B,L-1.4),W(N,B,L+4.6,2.1);else if(N==="touch"||N==="space")continue;else if(G[N]){let V=O==="right"&&N!=="esc";if(W(N,V?B+M/2-1.9:B-M/2+1.9,L+D/2-3,2.75,400,V?"right":"left"),N==="caps lock")Z.beginPath(),Z.arc(B-M/2+2.6,L-D/2+2.8,0.5,0,7),Z.globalAlpha=0.3,Z.fill(),Z.globalAlpha=1}else if(N==="fn"){W("fn",B+M/2-1.8,L-D/2+3.2,2.75,400,"right"),Z.lineWidth=0.3;let V=B-M/2+3.4,z=L+D/2-3.4;Z.beginPath(),Z.arc(V,z,1.6,0,7),Z.moveTo(V-1.6,z),Z.lineTo(V+1.6,z),Z.ellipse(V,z,0.7,1.6,0,0,7),Z.stroke()}else if(["control","option","command"].includes(N)){let V=B>0;W({control:"⌃",option:"⌥",command:"⌘"}[N],V?B-M/2+1.8:B+M/2-1.8,L-D/2+3.5,3.5,400,V?"left":"right"),W(N,V?B-M/2+1.8:B+M/2-1.8,L+D/2-2.9,2.5,400,V?"left":"right")}else if(["left","right","up","down"].includes(N))Z.save(),Z.translate(B,L),Z.rotate({right:0,down:Math.PI/2,left:Math.PI,up:-Math.PI/2}[N]),Z.beginPath(),Z.moveTo(-0.75,-1),Z.lineTo(0.95,0),Z.lineTo(-0.75,1),Z.closePath(),Z.fill(),Z.restore();else if(N.includes("|")&&N.length===3){let[V,z]=[N[0],N[2]];W(V,B,L-3.1,3.7),W(z,B,L+3.1,3.9)}else W(N,B,L+0.1,4.9)}let E=new B9(Q);return E.anisotropy=16,E.colorSpace=x8,E}function nF(){let J=document.createElement("canvas");J.width=128,J.height=1408;let Q=J.getContext("2d");Q.fillStyle="#000",Q.fillRect(0,0,128,1408),Q.fillStyle="#fff";for(let Z=0;Z<88;Z++)for(let K=0;K<9;K++)Q.beginPath(),Q.arc(8+K*14+Z%2*7,8+Z*16,4.1,0,7),Q.fill();let $=new B9(J);return $.anisotropy=16,$}class BW{constructor(J){let Q=VW(),$=new FJ({color:12896204,metalness:1,roughness:0.52,roughnessMap:Q,envMapIntensity:1.15}),Z=new CJ({color:328966,roughness:0.72,metalness:0.1,envMapIntensity:0.4}),K=new FJ({color:131587,roughness:0.09,clearcoat:1,clearcoatRoughness:0.04,envMapIntensity:0.8});this.metal=$;let W=this.group=new kJ,H=this.low=new kJ;H.rotation.x=-Math.PI/2,H.position.y=NQ*f0,W.add(H,C7(H8*f0*0.97,z8*f0*0.95,0.13,0.34,0.9));let U=27.5,Y=(U0,c0,i0)=>{if(c0>-z8/2+6)return c0;let g0=n6.smoothstep(U+1.6-Math.abs(U0),0,3.2),KJ=n6.smoothstep(i0,_J*0.42,_J*0.62);return c0+2.9*g0*KJ},X={corner:16,edge:1,front:150,dent:Y},G=4.6,E=[...u8(G,0,-1,9).reverse(),[0,_J*0.4],[0,_J*0.5],[0,_J*0.6],[0,_J*0.75],[0,_J-0.55]],N=[[0,_J-0.55],[0.12,_J-0.2],[0.42,_J]],q=W9(H8-0.84,z8-0.84,l8-0.42,X).map(([U0,c0])=>[U0,Y(U0,c0,_J)]),F=RW(W9(oJ.w,oJ.h,3.2,{corner:8}),0,T7),M=RW(W9(R6.w+0.5,R6.h+0.5,3.4,{corner:8}),0,UX);H.add(H9(I9([W8(H8,z8,l8,[E,N],X),E9(q,_J,[F,M]),E9(W9(H8-G*2,z8-G*2,l8-G,{corner:16}),0,[],!0)]),$,!0));let D=H9(I9([E9(F,_J-1.35),W8(oJ.w,oJ.h,3.2,[[[0,_J],[0,_J-1.35]]],{corner:8}).translate(0,T7,0)]),Z);D.material=Z,H.add(D);let{tops:O,body:B}=lF();B.translate(0,T7,_J-1.35);let L=H9(B,new CJ({color:657931,roughness:0.58,metalness:0,envMapIntensity:0.55}));H.add(L);let V=cF(O);this.letters=new w9({color:16777215,map:V,alphaMap:V,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});let z=H9(new TJ(oJ.w,oJ.h),this.letters,!1,!1);z.position.set(0,T7*f0,(_J-0.07)*f0),H.add(z),this.under=new w9({color:16777215,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1});let C=H9(new TJ(oJ.w-3,oJ.h-3),this.under,!1,!1);C.position.set(0,T7*f0,(_J-1.3)*f0),H.add(C);let[,R,I]=O.find((U0)=>U0[0]==="touch"),k=H9(new V8(5.1,5.5,48),new CJ({color:3815998,metalness:0.9,roughness:0.3}),!1);k.position.set(R*f0,(T7+I)*f0,(_J-0.06)*f0),H.add(k);let v=H9(E9(M,_J-0.5),Z);H.add(v);let w=H9(k7(R6.w,R6.h,3.2,0.5,0.1,{corner:8}),new FJ({color:12369861,metalness:1,roughness:0.56,envMapIntensity:1.1}));w.position.set(0,UX*f0,(_J-0.53)*f0),H.add(w);let h=new CJ({color:1052690,alphaMap:nF(),transparent:!0,roughness:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let U0 of[-1,1]){let c0=H9(new TJ(9.4,104),h,!1);c0.position.set(U0*(oJ.w/2+9.1)*f0,T7*f0,(_J+0.02)*f0),H.add(c0)}for(let[U0,c0]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let i0=H9(new j9(8,7.4,NQ+0.4,32).rotateX(Math.PI/2),Z,!1);i0.position.set(U0*(H8/2-24)*f0,c0*(z8/2-22)*f0,-NQ/2*f0),H.add(i0)}let y=this.lid=new kJ,x=215.6,u=3.9,i=-z8/2*f0;this.top=(NQ+_J)*f0,y.position.set(0,this.top,i-0.6*f0),W.add(y);let g=H9(new j9(3.3,3.3,268,24).rotateZ(Math.PI/2),Z,!1);g.position.set(0,(NQ+_J-3)*f0,i+1.2*f0),W.add(g);let t=I9([W8(H8,x,l8,[[...u8(2.6,-u,-1,7).reverse(),[0,-0.5]],[[0,-0.5],[0.15,-0.12],[0.5,0]]],{corner:16}),E9(W9(H8-5.2,x-5.2,l8-2.6,{corner:16}),-u,[],!0),E9(W9(H8-1,x-1,l8-0.5,{corner:16}),0,[W9(H8-2.6,x-2.6,l8-1.3,{corner:16})])]);t.translate(0,x/2,0),y.add(H9(t,$,!0,!1));let c=I9([E9(W9(H8-2.6,x-2.6,l8-1.3,{corner:16}),-0.12)]);c.translate(0,x/2,0),y.add(H9(c,K,!0,!1)),this.face=H9(new TJ(EQ.w,EQ.h),J,!1,!1),this.face.position.set(0,(x-5.2-EQ.h/2)*f0,-0.02*f0),y.add(this.face);let o=new $8,I0=23,E0=2;o.moveTo(0,I0),o.quadraticCurveTo(E0,E0,I0,0),o.quadraticCurveTo(E0,-E0,0,-I0),o.quadraticCurveTo(-E0,-E0,-I0,0),o.quadraticCurveTo(-E0,E0,0,I0),this.badge=new FJ({color:15265269,metalness:1,roughness:0.16,envMapIntensity:1.6,emissive:10274559,emissiveIntensity:0,side:yJ});let r=H9(new L7(o,24),this.badge,!1);r.position.set(0,x*0.5*f0,-(u+0.1)*f0),r.rotation.y=Math.PI,y.add(r);let K0=document.createElement("canvas");K0.width=K0.height=128;let C0=K0.getContext("2d"),v0=C0.createRadialGradient(64,64,0,64,64,64);for(let[U0,c0]of[[0,1],[0.16,0.52],[0.38,0.17],[0.7,0.035],[1,0]])v0.addColorStop(U0,`rgb(255 255 255 / ${c0})`);C0.fillStyle=v0,C0.fillRect(0,0,128,128),this.aura=new w9({map:new B9(K0),transparent:!0,opacity:0,depthWrite:!1,blending:p6,toneMapped:!1,side:yJ});let j0=H9(new TJ(150,150),this.aura,!1);j0.position.set(0,x*0.5*f0,-(u+0.05)*f0),y.add(j0),this.open(1)}open(J){let Q=Math.min(1,J/0.12),{lid:$}=this;$.rotation.x=Math.PI/2-1.8158*J,$.position.y=this.top+(0.45-1.55*Q)*f0,$.scale.y=1+0.0252*(1-Math.min(1,J/0.5))}corners(){let J=EQ.w*f0/2,Q=EQ.h*f0/2;return[[-J,Q],[J,Q],[J,-Q],[-J,-Q]].map(([$,Z])=>this.face.localToWorld(new j($,Z,0.001)))}}var b$=71.9,qQ=150,h$=8.75,IW=12.9,x$={w:66.59217391304348,h:144.78},M6=(J,Q,$=!1,Z=!1)=>{J.scale(f0,f0,f0);let K=new zJ(J,Q);return K.castShadow=$,K.receiveShadow=Z,K};class PW{constructor(J){let Q=this.group=new kJ,$=new FJ({color:4724513,metalness:1,roughness:0.46,roughnessMap:VW(256,160,225),envMapIntensity:1.5}),Z=new FJ({color:65794,roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,envMapIntensity:0.9});$.onBeforeCompile=(q)=>{q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <begin_vertex>",`#include <begin_vertex>
at_ = position;`),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <color_fragment>",`#include <color_fragment>
float line_ = 1. - smoothstep(${(0.42*f0).toFixed(5)}, ${(0.62*f0).toFixed(5)}, abs(abs(at_.y) - ${(61.8*f0).toFixed(5)})); diffuseColor.rgb *= 1. - .45 * line_;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - .8 * line_;`)};let K={corner:22},W=h$/2,H=[...u8(2.9,-W,-1,9).reverse(),...u8(2.9,W,1,9).slice(0,7)];Q.add(M6(I9([W8(b$,qQ,IW,[H],K),E9(W9(b$-5.8,qQ-5.8,IW-2.9,K),-W,[],!0)]),$,!0));let U=u8(2.9,W,1,9)[6],Y=b$-U[0]*2,X=qQ-U[0]*2,G=IW-U[0];Q.add(M6(I9([W8(Y,X,G,[[[0,U[1]],[0.12,W-0.38],[0.42,W-0.12],[0.95,W]]],K),E9(W9(Y-1.9,X-1.9,G-0.95,K),W)]),Z,!0)),this.face=M6(E9(W9(x$.w,x$.h,9.6,K),0),J),this.face.position.z=(W+0.03)*f0,Q.add(this.face);let E=M6(k7(13.5,0.55,0.27,0.05,0.02,{corner:4}),new CJ({color:1513242,roughness:0.9}));E.position.set(0,(qQ/2-1.75)*f0,(W-0.02)*f0),Q.add(E);let N=(q,F,M,D=0.55,O=3.3)=>{let B=M-F,L=k7(B,O,O/2,D+0.5,0.3,{corner:8});L.rotateZ(Math.PI/2),L.rotateY(q*Math.PI/2);let V=M6(L,$,!0);V.position.set(q*(b$/2-0.5)*f0,(qQ/2-(F+M)/2)*f0,0),Q.add(V)};N(-1,30.6,37.6),N(-1,42.9,53.6),N(-1,57,67.7),N(1,46.6,64.2),N(1,88.5,105.5,0.08,3.6),this.back(Q,$,K)}back(J,Q,$){let Z=(X,G,E=0,N=0,q=0)=>{X.rotateY(Math.PI);let F=M6(X,G,!0,!0);return F.position.set(E*f0,N*f0,q*f0),J.add(F),F},K=-h$/2,W=new FJ({color:2821396,metalness:0.4,roughness:0.42,envMapIntensity:1.1}),H=new FJ({color:197380,roughness:0.12,clearcoat:1,clearcoatRoughness:0.03}),U=new FJ({color:790564,roughness:0.04,metalness:0.4,clearcoat:1,envMapIntensity:1.6}),Y=Array.from({length:9},(X,G)=>{let E=G/8,N=E*E*(3-2*E);return[E*3.2,N*2.5]});Z(I9([W8(66.5,42.5,11.2,[Y],$),E9(W9(60.1,36.1,8,$),2.5)]),Q,0,50.4,K+0.1),Z(k7(63,90,9.4,0.28,0.16,$),W,0,-21.4,K+0.1);for(let[X,G]of[[-19.6,60.2],[-19.6,41.2],[-2.6,50.7]])Z(I9([W8(17.2,17.2,8.6,[[[0,0],[0,1.5]],[[0,1.5],[0.18,1.8],[0.5,1.95],[1.25,1.95]],[[1.25,1.95],[1.4,1.5]]],{corner:14,circle:!0})]),Q,-X,G,K-2.3),Z(new j9(7.3,7.3,1.5,48).rotateX(Math.PI/2),H,-X,G,K-3.1),Z(new Q8(3.4,40),U,-X,G,K-3.87),Z(new V8(3.4,3.75,40),new CJ({color:2829107,metalness:0.8,roughness:0.3}),-X,G,K-3.88);Z(new Q8(3.3,40),new FJ({color:15262418,roughness:0.35,clearcoat:1}),-21.5,60.4,K-2.46),Z(new Q8(3.3,40),H,-21.5,41.2,K-2.46),Z(new Q8(0.62,20),H,-21.5,50.6,K-2.46)}corners(){let J=x$.w*f0/2,Q=x$.h*f0/2;return[[-J,Q],[J,Q],[J,-Q],[-J,-Q]].map(([$,Z])=>this.face.localToWorld(new j($,Z,0.001)))}}var c8=(J,Q,$,Z,K=Q)=>({name:J,light:Q,night:$,day:Z,deep:K}),X9={midnight:c8("Midnight",[0.55,0.8,1],[0.031,0.043,0.074],[0.945,0.957,0.976],[0.16,0.36,0.86]),carbon:c8("Carbon",[0.86,0.89,0.95],[0.066,0.066,0.07],[0.945,0.945,0.95],[0.42,0.42,0.46]),lavender:c8("Lavender",[0.8,0.74,1],[0.105,0.095,0.155],[0.918,0.896,0.985]),purple:c8("Purple",[0.78,0.52,1],[0.08,0.036,0.135],[0.936,0.882,0.988]),indigo:c8("Indigo",[0.54,0.6,1],[0.038,0.042,0.135],[0.886,0.9,0.992]),ocean:c8("Ocean",[0.42,0.87,0.93],[0.018,0.066,0.086],[0.868,0.945,0.96]),rose:c8("Rose",[1,0.62,0.78],[0.102,0.046,0.072],[0.985,0.902,0.93]),sand:c8("Sand",[0.95,0.86,0.73],[0.088,0.076,0.062],[0.96,0.93,0.884])},uJ={asks:[1,0.76,0.38],done:[0.42,0.95,0.7],stopped:[1,0.47,0.42]};var q9={theme:"midnight",glass:!0,looks:"night",weather:"season",sparks:!0,barAt:"bottom",sharing:!0,sounds:!1,login:!0,hey:!0,keeps:!0,ears:"redux",mine:!1,voice:"heart",speed:1,speaks:!0,brain:"claude",asksForClaude:!0,answerSeconds:30,mouseStops:!0,learns:!0,history:!0,double:!0,ignore:0.25,link:!0};var YJ=(J,Q=1)=>`rgb(${J.map(($)=>Math.round($*255)).join(" ")}${Q<1?` / ${+Q.toFixed(3)}`:""})`;var n8=Math.PI*2,sF=(J,Q)=>Math.abs(Math.sin(J*Q)),iF=Array.from({length:34},(J,Q)=>({angle:Q/34*n8+Math.sin(Q*7.3)*0.12,phase:Q*2.39,size:0.5+0.5*sF(Q,3.1)})),P9="M0 17Q15.4 15.6 17 1Q18.6 15.6 34 17Q18.6 18.4 17 33Q15.4 18.4 0 17Z",YX=new Path2D(P9),f9=(J=1,Q=0)=>Q+Math.random()*(J-Q);class S7{constructor(J,Q,$){this.canvas=J,this.c=J.getContext("2d"),this.w=Q,this.h=$,this.light=[0.55,0.8,1],this.shown=[...this.light],this.at={x:Q/2,y:$/2,size:200},this.now={...this.at},this.energy=0.42,this.lively=0.42,this.flare=0,this.time=f9(50),this.weather="none",this.night=!0,this.sparks=!0,this.calm=!1,this.dust=[],this.things=[],this.dots=2}resize(J,Q){this.w=J,this.h=Q,this.sized=!1}burst(){this.flare=1}draw(J){let{c:Q,canvas:$,w:Z,h:K}=this;if(!this.sized)$.width=Math.round(Z*this.dots),$.height=Math.round(K*this.dots),this.sized=!0;Q.setTransform(this.dots,0,0,this.dots,0,0),Q.clearRect(0,0,Z,K),this.time+=this.calm?0:J;let W=1-Math.exp(-J*7);for(let B of["x","y","size"])this.now[B]+=(this.at[B]-this.now[B])*(this.first?W:1);if(this.first=!0,this.shown=this.shown.map((B,L)=>B+(this.light[L]-B)*W),this.lively+=(this.energy-this.lively)*W,this.flare*=Math.exp(-J*3.2),this.weather!=="none")this.fall(J);let{x:H,y:U,size:Y}=this.now,{night:X,flare:G}=this,E=this.shown,N=Math.min(1.25,this.lively+G*0.5),q=Y/46;if(Y<2)return;if(Q.save(),Q.translate(H,U),!X){let B=Q.createRadialGradient(0,0,0,0,0,18*q);B.addColorStop(0,YJ(E.map((L)=>L*0.32),0.88)),B.addColorStop(0.6,YJ(E.map((L)=>L*0.5),0.4)),B.addColorStop(1,YJ(E,0)),Q.fillStyle=B,Q.beginPath(),Q.arc(0,0,18*q,0,n8),Q.fill()}Q.globalCompositeOperation="lighter";let F=(X?46:20)*q*(0.7+0.3*N),M=Q.createRadialGradient(0,0,0,0,0,F);M.addColorStop(0,YJ(E,X?0.62:0.5)),M.addColorStop(0.16,YJ(E,0.3)),M.addColorStop(0.45,YJ(E,0.09)),M.addColorStop(1,YJ(E,0)),Q.fillStyle=M,Q.fillRect(-F,-F,F*2,F*2);for(let[B,L]of[[36*q,0.22*q],[0.22*q,23*q]]){let V=Q.createRadialGradient(0,0,0,0,0,Math.max(B,L));V.addColorStop(0,YJ(E,0.5+0.3*G)),V.addColorStop(1,YJ(E,0)),Q.fillStyle=V,Q.beginPath(),Q.ellipse(0,0,B,L,0,0,n8),Q.fill()}let D=(3+13*N)/16*21*q;Q.lineCap="round",Q.lineWidth=Math.max(0.5,0.62*q);for(let B of iF){let L=D*B.size*(0.5+0.5*Math.abs(Math.sin(this.time*1.9*B.size+B.phase))),V=Math.cos(B.angle)*L,z=Math.sin(B.angle)*L,C=Q.createLinearGradient(0,0,V,z);C.addColorStop(0,"rgb(255 255 255 / .9)"),C.addColorStop(0.35,YJ(E.map((R)=>R+(1-R)*0.4),0.7)),C.addColorStop(1,YJ(E,0)),Q.strokeStyle=C,Q.beginPath(),Q.moveTo(0,0),Q.lineTo(V,z),Q.stroke()}if(this.sparks&&!this.calm){let B=(X?26:12)*(0.6+N)+G*60;for(let L=0;L<B*J*1.6||G>0.8&&L<9;L++){let V=f9(n8),z=f9(26,7)*q*(0.35+G*1.3);this.dust.push({x:Math.cos(V)*3*q,y:Math.sin(V)*3*q,vx:Math.cos(V)*z,vy:Math.sin(V)*z,age:0,life:f9(5.2,1.8),size:f9(1.5,0.4)*Math.max(0.7,Math.min(1.5,q*0.28)),four:Math.random()>0.72})}this.dust=this.dust.filter((L)=>(L.age+=J)<L.life);for(let L of this.dust){L.x+=L.vx*J,L.y+=L.vy*J,L.vx*=1-J*0.35,L.vy*=1-J*0.35;let V=Math.sin(L.age/L.life*Math.PI)*0.85;if(Q.fillStyle=YJ(E.map((z)=>z+(1-z)*0.5),V),L.four)Q.save(),Q.translate(L.x,L.y),Q.scale(L.size*0.19,L.size*0.19),Q.translate(-17,-17),Q.fill(YX),Q.restore();else Q.beginPath(),Q.arc(L.x,L.y,L.size*0.6,0,n8),Q.fill()}}else this.dust=[];Q.globalCompositeOperation="source-over";let O=(7+4*N)*q;Q.shadowColor="rgb(255 255 255 / .85)",Q.shadowBlur=2.6*q*this.dots,Q.fillStyle="#fff",Q.scale(O/34,O/34),Q.translate(-17,-17),Q.fill(YX),Q.restore()}fall(J){let{c:Q,w:$,h:Z,weather:K,night:W,time:H}=this,U={snow:54,blossom:22,autumn:17,rain:64,sun:26,eerie:7}[K];if(this.kind!==K)this.kind=K,this.things=Array.from({length:U},()=>({x:f9($),y:f9(Z),z:f9(1),p:f9(n8),s:f9(1,0.5)}));if(Q.save(),this.thinned=(this.thinned??1)+((this.thin??1)-(this.thinned??1))*Math.min(1,J*4),Q.globalAlpha=this.thinned,K==="sun"){let Y=Q.createRadialGradient($*0.92,-Z*0.12,0,$*0.92,-Z*0.12,$*0.95);Y.addColorStop(0,`rgb(255 214 140 / ${W?0.34:0.55})`),Y.addColorStop(0.5,`rgb(255 190 110 / ${W?0.08:0.16})`),Y.addColorStop(1,"rgb(255 190 110 / 0)"),Q.fillStyle=Y,Q.fillRect(0,0,$,Z),Q.translate($*0.92,-Z*0.12);for(let X=0;X<7;X++){let G=1.75+X*0.16+Math.sin(H*0.22+X)*0.035;Q.fillStyle=`rgb(255 220 160 / ${0.03+0.018*Math.sin(H*0.5+X*2)})`,Q.beginPath(),Q.moveTo(0,0),Q.lineTo(Math.cos(G)*$*1.3,Math.sin(G)*$*1.3),Q.lineTo(Math.cos(G+0.07)*$*1.3,Math.sin(G+0.07)*$*1.3),Q.fill()}Q.setTransform(this.dots,0,0,this.dots,0,0)}for(let Y of this.things){let X=this.calm?0:J;if(K==="snow")Y.y+=(11+21*Y.z)*X,Y.x+=Math.sin(H*0.7+Y.p)*6*X,Q.fillStyle=W?`rgb(255 255 255 / ${0.22+0.5*Y.z})`:`rgb(90 130 190 / ${0.18+0.3*Y.z})`,Q.beginPath(),Q.arc(Y.x,Y.y,0.7+1.7*Y.z*Y.s,0,n8),Q.fill();else if(K==="blossom"||K==="autumn"){let G=K==="autumn";Y.y+=(13+16*Y.z)*X,Y.x+=(8+Math.sin(H*0.9+Y.p)*14)*X;let E=H*(0.5+Y.s*0.8)+Y.p;Q.save(),Q.translate(Y.x,Y.y),Q.rotate(E),Q.scale(1,0.35+0.65*Math.abs(Math.cos(E*1.3)));let N=(G?4.6:3.4)*(0.6+Y.z*0.7);if(Q.fillStyle=G?["#d9822b","#b9502a","#e0b04a"][Math.floor(Y.s*5.9)%3]:["#ffc6da","#ffb0cb","#ffe0ea"][Math.floor(Y.s*5.9)%3],Q.globalAlpha=0.45+0.45*Y.z,Q.beginPath(),G)Q.moveTo(-N*1.4,0),Q.quadraticCurveTo(0,-N*1.1,N*1.5,0),Q.quadraticCurveTo(0,N*1.1,-N*1.4,0);else Q.moveTo(-N,0),Q.bezierCurveTo(-N*0.6,-N,N*0.7,-N*0.9,N,-0.2*N),Q.lineTo(N*0.72,0),Q.lineTo(N,0.2*N),Q.bezierCurveTo(N*0.7,N*0.9,-N*0.6,N,-N,0);Q.fill(),Q.restore()}else if(K==="rain")Y.y+=(330+260*Y.z)*X,Y.x-=34*X,Q.strokeStyle=W?`rgb(190 220 255 / ${0.1+0.24*Y.z})`:`rgb(60 100 160 / ${0.12+0.22*Y.z})`,Q.lineWidth=0.5+0.6*Y.z,Q.beginPath(),Q.moveTo(Y.x,Y.y),Q.lineTo(Y.x+1.4,Y.y-9-12*Y.z),Q.stroke();else if(K==="sun")Y.y-=5*X*Y.s,Y.x+=Math.sin(H*0.4+Y.p)*5*X,Q.fillStyle=`rgb(255 226 170 / ${(0.18+0.34*Y.z)*(0.5+0.5*Math.sin(H*1.1+Y.p))})`,Q.beginPath(),Q.arc(Y.x,Y.y,0.8+Y.z*1.4,0,n8),Q.fill();else{Y.x+=(4+7*Y.z)*X;let G=90+90*Y.s,E=Y.x%($+G*2)-G,N=Z*(0.45+0.5*Y.z)+Math.sin(H*0.2+Y.p)*16,q=Q.createRadialGradient(E,N,0,E,N,G);q.addColorStop(0,Y.s>0.75?"rgb(96 230 160 / .12)":"rgb(140 110 230 / .14)"),q.addColorStop(1,"rgb(0 0 0 / 0)"),Q.fillStyle=q,Q.fillRect(E-G,N-G,G*2,G*2);continue}if(Y.y>Z+12)Y.y=-10,Y.x=f9($);if(Y.y<-14)Y.y=Z+8,Y.x=f9($);if(Y.x>$+12)Y.x=-8;if(Y.x<-12)Y.x=$+8}Q.restore()}}function g$(J,Q,$,Z,K=1,W=2){let H=document.createElement("canvas");H.width=J*W,H.height=Q*W;let U=H.getContext("2d");U.scale(W,W);let Y=U.createLinearGradient(0,0,J*0.4,Q);Y.addColorStop(0,YJ(Z.map((E)=>E*0.2))),Y.addColorStop(0.55,YJ(Z.map((E)=>E*0.55))),Y.addColorStop(1,YJ(Z.map((E)=>E*0.12))),U.fillStyle=Y,U.fillRect(0,0,J,Q);let X=K,G=()=>(X=X*16807%2147483647)/2147483647;G();for(let E=0;E<6;E++){let N=E/5,q=Q*(-0.02+N*0.92),F=Q*(0.34-0.22*G()),M=new Path2D,D=[-0.1*J,q+F*(G()-0.1)],O=[J*1.1,q-F*(G()-0.2)];M.moveTo(...D),M.bezierCurveTo(J*(0.22+0.2*G()),q-F*1.25,J*(0.5+0.2*G()),q+F*1.35,...O);let B=new Path2D(M);M.lineTo(J*1.1,Q*1.2),M.lineTo(-0.1*J,Q*1.2),M.closePath();let L=U.createLinearGradient(J*G()*0.5,q-F,J*(0.5+G()*0.5),q+Q*0.55),V=Z.map((C,R)=>C*(0.55+0.5*N)+$[R]*0.16*G());L.addColorStop(0,YJ(V,0.95)),L.addColorStop(0.35,YJ(V.map((C)=>C*0.5),0.92)),L.addColorStop(1,YJ(Z.map((C)=>C*0.08),0.96)),U.fillStyle=L,U.shadowColor="rgb(0 0 0 / .5)",U.shadowBlur=38*W,U.shadowOffsetY=-7*W,U.fill(M),U.shadowColor="transparent",U.shadowOffsetY=0;let z=U.createLinearGradient(0,0,J,0);z.addColorStop(0,YJ($,0)),z.addColorStop(0.25+0.4*G(),YJ($.map((C)=>C+(1-C)*0.4),0.85)),z.addColorStop(1,YJ($,0.05)),U.strokeStyle=z,U.globalCompositeOperation="lighter";for(let[C,R]of[[26,0.05],[9,0.11],[2.6,0.22],[0.9,0.8]])U.globalAlpha=R,U.lineWidth=C,U.stroke(B);U.globalAlpha=1,U.globalCompositeOperation="source-over"}return H}var zW=(J,Q,$)=>J+(Q-J)*$,p$=(J,Q,$=1.62,Z,K)=>_7(new FJ({color:J,roughness:0.5,clearcoat:0.22,clearcoatRoughness:0.42,envMapIntensity:0.5}),y$($,Z,K),Q),XX=(J,Q)=>_7(new FJ({color:J,roughness:0.38,clearcoat:0.55,clearcoatRoughness:0.22,envMapIntensity:0.8}),"float px = length(fwidth(at_)); vec2 q = at_.xz * 26. + at_.y * 17.; float s_ = step(.955, h_(floor(q))) * smoothstep(.34, .22, length(fract(q) - .5)); diffuseColor.rgb *= 1. - .5 * s_ * (1. - smoothstep(.01, .03, px)) - .10 * (m_(at_.xz * 2.4) - .5); rough_ = 1. + .5 * (m_(at_.xz * 5.) - .5);",Q),wJ=(J,Q,$,[Z,K,W]=[0,0,0],[H,U,Y]=[0,0,0],X=!0)=>{let G=new zJ(Q,$);return G.position.set(Z,K,W),G.rotation.set(H,U,Y),G.castShadow=X,G.receiveShadow=!0,J.add(G),G},CW=(J,Q=96)=>new p8(new Y6(J.map(($)=>new Z0(...$))).getPoints(J.length*7),Q),oF=(J,Q=96)=>new p8(J.map(($)=>new Z0(...$)),Q),GX=(J,Q,$)=>{let Z=document.createElement("canvas");Z.width=J,Z.height=Q,$(Z.getContext("2d"),J,Q);let K=new B9(Z);return K.colorSpace=x8,K.anisotropy=8,K};function aF(){let J=new kJ,Q=XX(14275528,"clay");wJ(J,CW([[0,0.035],[0.42,0.035],[0.62,0.055],[0.8,0.115],[0.835,0.135],[0.815,0.15],[0.6,0.09],[0.4,0.07],[0,0.07]]),Q),wJ(J,CW([[0,0.08],[0.24,0.08],[0.27,0.1],[0.36,0.24],[0.425,0.46],[0.44,0.66],[0.432,0.685],[0.418,0.67],[0.4,0.5],[0.33,0.27],[0.2,0.15],[0,0.14]]),Q);let $=new X6(0.155,0.042,16,40,Math.PI*1.16);wJ(J,$,Q,[0.43,0.43,0],[0,0,-Math.PI*0.58]);let Z=GX(512,512,(X,G)=>{let E=X.createRadialGradient(256,256,40,256,256,256);E.addColorStop(0,"#a5672f"),E.addColorStop(0.72,"#8a4d1e"),E.addColorStop(0.93,"#6b3812"),E.addColorStop(1,"#3c1d09"),X.fillStyle=E,X.fillRect(0,0,G,G),X.filter="blur(3px)",X.strokeStyle="#f0dcbd",X.lineCap="round";for(let N=0;N<6;N++){let q=372-N*42,F=150-N*21;X.lineWidth=19-N*1.4,X.beginPath(),X.moveTo(256-F,q-34+N*3),X.quadraticCurveTo(256-F*0.55,q+44-N*4,256,q),X.quadraticCurveTo(256+F*0.55,q+44-N*4,256+F,q-34+N*3),X.stroke()}X.fillStyle="#f3e2c6",X.beginPath(),X.moveTo(256,150),X.bezierCurveTo(206,96,186,146,256,196),X.bezierCurveTo(326,146,306,96,256,150),X.fill(),X.strokeStyle="#8a4d1e",X.lineWidth=7,X.beginPath(),X.moveTo(256,120),X.lineTo(256,410),X.stroke(),X.filter="none"});wJ(J,new Q8(0.408,64),new FJ({map:Z,roughness:0.26,clearcoat:0.5,clearcoatRoughness:0.12,envMapIntensity:0.7}),[0,0.59,0],[-Math.PI/2,0,0.5],!1);let K=new FJ({color:13225169,metalness:1,roughness:0.2,envMapIntensity:1.2}),W=new kJ,H=new V7(0.12,32,16,0,7,Math.PI*0.5,Math.PI*0.5);H.scale(1.5,0.42,1);let U=wJ(W,H,K,[-0.42,0.06,0]);U.material.side=yJ;let Y=new t6(0.022,0.78,6,16);return Y.rotateZ(Math.PI/2),Y.scale(1,0.6,1.2),wJ(W,Y,K,[0.14,0.062,0]),W.position.set(0.08,0.085,-0.56),W.rotation.y=-0.16,J.add(W),J}function rF(){let $=[],Z=[],K=[],W=(Y)=>(Math.sin(Y*127.1)*43758.5453%1+1)%1,H=(Y,X)=>Math.sin(Y*31+X*7)*0.4+Math.sin(Y*83-X*13)*0.3+Math.sin(Y*19+X*23)*0.3;for(let Y=0;Y<=150;Y++){let X=Y/150*2-1,G=X*1.72,E=Math.abs(X)*3.9+0.5,N=E%1,q=(0.285*Math.pow(Math.max(0,1-Math.abs(X)**2.1),0.62)+0.024)*(1.1-0.17*N),F=Math.sin(G)*0.66,M=-Math.cos(G)*0.66+0.34;for(let D=0;D<=44;D++){let O=D/44*Math.PI*2,B=1+0.022*H(X*1.6,O),L=q*B,V=Math.max(-0.2,Math.sin(O)*L*0.92),z=Math.cos(O)*L;$.push(F+Math.sin(G)*z,V+0.2,M-Math.cos(G)*z);let C=Math.max(0,Math.sin(O)),R=Math.exp(-(1-N)*7)+0.6*Math.exp(-N*9),I=0.3+0.55*C+0.35*R*C+0.1*(W(Y*7+D)-0.5)+0.12*H(X*3,O*2);Z.push(zW(0.7,0.27,I),zW(0.4,0.082,I),zW(0.15,0.016,I))}}for(let Y=0;Y<150;Y++)for(let X=0;X<44;X++){let G=Y*45+X,E=G+44+1;K.push(G,G+1,E,E,G+1,E+1)}let U=new PJ;return U.setAttribute("position",new u0($,3)),U.setAttribute("color",new u0(Z,3)),U.setIndex(K),U.computeVertexNormals(),new zJ(U,new FJ({vertexColors:!0,roughness:0.46,clearcoat:0.35,clearcoatRoughness:0.4,side:yJ,envMapIntensity:0.7}))}function tF(){let J=new kJ,Q=XX(12897228,"clay2");wJ(J,CW([[0,0.03],[0.8,0.03],[0.94,0.05],[1.3,0.16],[1.46,0.2],[1.475,0.215],[1.455,0.228],[1.28,0.19],[0.98,0.085],[0.85,0.07],[0,0.068]],128),Q);let $=rF();$.position.set(0.16,0.07,0.3),$.rotation.y=0.9,$.castShadow=$.receiveShadow=!0,J.add($);let Z=new $Q(0.016,0),K=new CJ({color:11760698,roughness:0.9}),W=5,H=()=>(W=W*16807%2147483647)/2147483647;for(let U=0;U<46;U++){let Y=H()*6.3,X=0.3+H()*0.75;wJ(J,Z,K,[Math.cos(Y)*X+0.1,0.075,Math.sin(Y)*X],[H()*3,H()*3,0]).scale.set(0.5+H()*1.4,0.35+H()*0.5,0.5+H()*1.2)}return J}function eF(){let J=new kJ,Q=_7(new CJ({color:9147552,roughness:0.96,side:yJ,envMapIntensity:0.35}),"float px = length(fwidth(at_.xy)); vec2 q = at_.xy * 88.; float w_ = (sin(q.x * 3.14159) * sin(q.y * 3.14159)) * .5 + .5; diffuseColor.rgb *= .88 + .10 * m_(at_.xy * vec2(3., 40.)) + .10 * m_(at_.xy * vec2(40., 3.)) + (w_ - .5) * .34 * (1. - smoothstep(.005, .016, px)); float hem = min(min(at_.x + 1.25, 1.25 - at_.x), min(at_.y + .92, .92 - at_.y)); diffuseColor.rgb *= 1. - .16 * smoothstep(.012, .0, abs(hem - .085));","linen");for(let[$,Z,K,W,H,U]of[[2.5,1.84,0.014,0,0,1],[2.46,1.8,0.034,0.02,-0.03,2]]){let Y=new TJ($,Z,90,70),X=Y.attributes.position;for(let G=0;G<X.count;G++){let E=X.getX(G),N=X.getY(G),q=Math.min($/2-Math.abs(E),Z/2-Math.abs(N));X.setZ(G,0.01*Math.sin(E*2.1+U)*Math.sin(N*2.7+U*2)+0.006*Math.sin(E*6+N*4+U)-(q<0.03?0.012:0))}Y.computeVertexNormals(),wJ(J,Y,Q,[W,K,H],[-Math.PI/2,0,0])}return J}function JD(){let J=new kJ,Q=GX(560,800,(Y,X,G)=>{Y.fillStyle="#0a1d4e",Y.fillRect(0,0,X,G);let E=3,N=()=>(E=E*16807%2147483647)/2147483647;for(let q=0;q<16000;q++)Y.fillStyle=`rgb(${N()>0.5?"255 255 255":"0 0 0"} / ${N()*0.05})`,Y.fillRect(N()*X,N()*G,1+N()*3,1+N()*2);Y.fillStyle=Y.strokeStyle="#cda65a",Y.textAlign="center",Y.font="600 50px Georgia, serif",Y.letterSpacing="7px",Y.fillText("PASSPORT",X/2+3,690),Y.save(),Y.translate(X/2-102,250),Y.scale(6,6),Y.fill(new Path2D(P9)),Y.restore(),Y.lineWidth=5,Y.beginPath(),Y.arc(X/2,352,146,0,7),Y.stroke(),Y.lineWidth=2,Y.beginPath(),Y.arc(X/2,352,158,0,7),Y.stroke()}),$=new FJ({color:529984,roughness:0.62,clearcoat:0.15}),Z=new CJ({color:13222578,roughness:0.95}),K=[-Math.PI/2,0,0];wJ(J,P8(0.965,1.365,0.012,0.055,0.004),$,[0,0.008,0],K),wJ(J,P8(0.93,1.33,0.036,0.05,0.004),Z,[-0.008,0.03,0],K),wJ(J,P8(0.965,1.365,0.012,0.055,0.004),$,[0,0.053,0],K);let W=wJ(J,new TJ(0.94,1.34),new FJ({map:Q,roughness:0.58,clearcoat:0.2,clearcoatRoughness:0.5,transparent:!0}),[0,0.0598,0],K,!1);W.renderOrder=1;let H=new CJ({color:14210508,roughness:0.8}),U=wJ(J,new c9(1.32,0.006,0.876),[H,H,new FJ({map:OW(),roughness:0.7,color:12170928}),H,H,H],[0.1,0.069,0.62],[0.004,0.16,0]);return U.castShadow=!0,J}function QD(){let J=new kJ,Q=p$(3942168,"chair",9),$=new CJ({color:2106925,roughness:0.97});wJ(J,P8(4.5,4.3,0.3,0.9,0.12),Q,[0,-3.3,0],[-Math.PI/2,0,0]),wJ(J,P8(4.2,4,0.34,0.85,0.16),$,[0,-3.06,0],[-Math.PI/2,0,0]);let Z=new j9(3.4,3.4,0.85,48,1,!0,-0.68,1.36),K=new X6(3.4,0.16,14,60,1.5);wJ(J,Z,new FJ({color:3350543,roughness:0.5,side:yJ,clearcoat:0.2}),[0,0.35,-1.15]),K.rotateX(Math.PI/2),K.rotateY(-Math.PI/2+0.75),wJ(J,K,Q,[0,0.8,-1.15]);for(let W of[-1.95,1.95])wJ(J,new j9(0.15,0.17,4.6,16),Q,[W,-1.5,1.68],[-0.05,0,0]);return J}class _W{constructor(J){let Q=this.scene=new h8;Q.environment=J,Q.environmentIntensity=0.34;let $=p$(4860951,"table",1.62,"at_.xz",{pores:0.08});wJ(Q,oF([[0,0],[6,0],[6.14,-0.02],[6.22,-0.09],[6.24,-0.2],[6.2,-0.32],[6,-0.4],[0,-0.42]],160),$),wJ(Q,new j9(0.75,0.9,8,32),p$(2825234,"leg",9),[0,-4.6,0],[0,0,0],!1);let Z=p$(1905936,"floor",2.1),K=new TJ(60,60);K.rotateX(-Math.PI/2),wJ(Q,K,Z,[0,-8.2,0],[0,0,0],!1);for(let[Y,X]of[[0.42,7.4],[2.25,7.9],[3.65,7.2],[5.35,7.8]]){let G=QD();G.position.set(Math.sin(Y)*X,0,-Math.cos(Y)*X),G.rotation.y=-Y,Q.add(G)}let W=(Y,X,G,E,N=0)=>{return Y.position.set(X,N,G),Y.rotation.y=E,Q.add(Y),Y};this.things={linen:W(eF(),-1.3,-1.62,0.22),plate:W(tF(),-1.04,-1.68,0.55,0.04),cup:W(aF(),1.02,-1.14,-0.55),passport:W(JD(),1.06,0.78,-0.13)},this.things.plate.scale.setScalar(0.66),this.things.cup.scale.setScalar(0.74),this.dark=C7(0.8,1.66,0.14,0.11,0.85),this.dark.position.y=0.003,this.dark.rotation.z=0.055,Q.add(this.dark);let H=this.lamp=new m8(16761470,0,0,0.44,1,1.5);H.position.set(-1.5,8.8,-2.3),H.target.position.set(0.1,0,-0.1),H.castShadow=!0,H.shadow.mapSize.set(2048,2048),H.shadow.camera.near=3,H.shadow.camera.far=22,H.shadow.radius=11,H.shadow.blurSamples=20,H.shadow.bias=-0.0006,H.shadow.normalBias=0.03;let U=this.moon=new m8(11125493,16,0,0.52,0.3,1.6);U.position.set(9.5,8.6,5.2),U.target.position.set(-0.4,0,-0.2),U.map=v$(),this.sky=new G6(8359856,3811868,0.14),this.small=new d8(10274559,0,2.6,1.8),this.small.position.set(0,0.45,0),this.shine=new d8(10274559,0,5,1.8),Q.add(H,H.target,U,U.target,this.sky,this.small,this.shine)}look({light:J,star:Q,lies:$}){if(this.lamp.intensity=78,this.small.color.copy(J),this.small.intensity=0.5*$,this.dark.material.uniforms.dark.value=0.85*$,Q)this.shine.position.copy(Q.at),this.shine.intensity=Q.much*4,this.shine.color.copy(Q.light);else this.shine.intensity=0}}var w7=(J,Q=0,$=1)=>Math.min($,Math.max(Q,J)),FQ=(J)=>J*J*(3-2*J),m$=(J,Q,$)=>w7((J-Q)/($-Q)),s8=(J,Q,$)=>J+(Q-J)*$,NX=(J)=>J*J*J*(J*(J*6-15)+10),qX=20,EX=Math.tan(qX*Math.PI/360),d$=()=>new cJ(qX,1,0.5,90),$D=new j(0,1.28,-1.3),ZD=new j(0,0.06,0);class u${constructor(J,Q,$){this.box=Q,this.light=new n0(0.55,0.8,1),this.shade={desk:2,table:2};let Z=()=>new w9({color:0,toneMapped:!1});this.mac=new BW(Z()),this.phone=new PW(Z()),this.stand=KX();let K=this.scene=new h8;if(K.background=this.dark=new n0(329484),this.camera=d$(),this.still={desk:d$(),table:d$()},K.add(this.mac.group,this.stand,this.phone.group),this.mac.open(1),this.home=new iJ,this.home.rotation.order="YXZ",this.lies=new iJ,this.lies.position.set(0,(h$/2+0.4)*f0,0),this.lies.rotation.set(-Math.PI/2,0,0.055),K.add(this.home),this.veil=new w9({color:1777705,colorWrite:!1,depthWrite:!1,side:yJ}),this.veils=[],J){let W=this.renderer=new EW({canvas:J,antialias:!0,powerPreference:"high-performance"});W.toneMapping=m6,W.toneMappingExposure=1.3,W.shadowMap.enabled=!0,W.shadowMap.type=v8,W.shadowMap.autoUpdate=!1,W.autoClear=!1,K.environment=this.softboxes(W),K.environmentIntensity=0.62,this.desk=new DW,this.papers=ZX(),K.add(this.desk.mesh,$X($.plaster),this.papers);let H=this.moon=new m8(12176885,430,0,0.46,0.2,1.7);H.position.set(-6.2,6.4,7.4),H.target.position.set(1,1.25,-2.4),H.map=v$(),H.castShadow=!0,H.shadow.mapSize.set(2048,2048),H.shadow.camera.near=4,H.shadow.camera.far=20,H.shadow.radius=7,H.shadow.blurSamples=20,H.shadow.bias=-0.0002,H.shadow.normalBias=0.02,this.sky=new G6(8359856,4863268,0.26),this.glow=new m8(10274559,0,7,1.15,1,1.6),this.glow.position.set(0,1.35,-1.25),this.glow.target.position.set(0,-0.1,0.9);let U=new d8(16757372,8,0,1.7);U.position.set(6.4,1.7,1.6),this.shine=new d8(10274559,0,5,1.8),K.add(H,H.target,this.sky,this.glow,this.glow.target,U,this.shine),this.table=new _W(K.environment),this.table.scene.background=this.dusk=new n0(328710),this.phone.group.traverse((Y)=>Y.layers.enable(1));for(let Y of[K,this.table.scene])Y.traverse((X)=>{if(X.isLight)X.layers.enable(1)})}else this.table={scene:new h8,things:[],bare:!0};this.table.camera=d$(),this.table.scene.add(this.lies),this.at={},this.resize()}softboxes(J){let Q=new h8,$=(W,H,U,Y,X,G,E)=>{let N=new zJ(new TJ(W,H),new w9({color:new n0(G).multiplyScalar(E),side:yJ}));N.position.set(U,Y,X),N.lookAt(0,0,0),Q.add(N)};Q.add(new zJ(new V7(20,32,16),new w9({color:724760,side:Q9}))),$(3,9,-9,4,5,12374783,9),$(12,1.6,1,9,-3,13622517,7),$(1.2,8,10,3,1,10467560,4),$(9,3,0,3,11,6122892,0.8),$(15,6,2,6.5,-10,9415126,1.15);let Z=new N6(J),K=Z.fromScene(Q,0.03).texture;return Z.dispose(),K}resize(){let J=this.w=this.box.clientWidth,Q=this.h=this.box.clientHeight;if(this.tall=J/Q<1.05,this.shade={desk:2,table:2},this.settle(),!this.renderer)return;this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.most??1.75)),this.renderer.setSize(J,Q,!1);let $=this.renderer.getDrawingBufferSize(new Z0);this.desk.target.setSize(Math.ceil($.x/3),Math.ceil($.y/3))}settle(){let J=this.tall,Q=J?[-2.16,0.7,0.28]:[-2.28,0.62,0.3];if(this.stand.position.set(Q[0],0,Q[1]),this.stand.rotation.y=Q[2],this.home.rotation.set(-0.235,Q[2],0),this.home.position.set(Q[0],0.985,Q[1]),this.papers)this.papers.position.set(J?1.55:2.62,0,J?1.95:1.02),this.papers.rotation.y=J?-0.36:-0.4;this.home.updateMatrixWorld(),this.lies.updateMatrixWorld()}async ready(){let{renderer:J,table:Q}=this;if(!J)return;this.aim({split:1,share:0.42,lean:[0,0],free:[76,150]}),Q.scene.updateMatrixWorld(),await J.compileAsync(Q.scene,Q.camera);let $=new $9(16,16);J.shadowMap.needsUpdate=!0,J.setRenderTarget($),J.render(Q.scene,Q.camera),J.setRenderTarget(null),$.dispose(),this.shade={desk:2,table:2},this.box.dispatchEvent(new Event("again"))}cast(){let J=new zJ(new TJ(1,1),this.veil);return J.castShadow=!0,J.visible=!1,this.scene.add(J),this.veils.push(J),J}plan({split:J,share:Q,free:$,words:Z=1}){let{w:K,h:W,tall:H}=this,[U,Y]=$,X=W-U-Y,G=H?W-Y*0.55:K,E=G*Q,N=E*J;if(!H){let D=s8(K*0.315*Z,E,J),O=K-D,B=Math.min(O*0.52/3.44,X*0.222);return{edge:N,E,desk:{x:D+O*0.5,y:U+X-B*1.98-4,u:B,left:D,wide:O,top:U,room:X},table:{x:N-E*0.5,y:U+X*0.5,u:Math.min(X*0.88/1.7,E*0.6/0.79)}}}let q=s8(U+X*0.34*Z,N+8,J),F=W-Y-q,M=Math.min(K*0.94/s8(4.62,3.9,J),F*0.4/1.8);return{edge:N,E,desk:{x:K*s8(0.6,0.54,J),y:q+F*0.6,u:M,left:0,wide:K,top:q,room:F},table:{x:K*0.5,y:N-E*0.5+U*0.36,u:Math.min((E-U-14)/1.62,K*0.6/0.79)}}}aim(J,Q=!0){let $=this.plan(J),{w:Z,h:K}=this,W=Q?J.lean:[0,0],H=(U,Y,{x:X,y:G,u:E},N,q)=>{let F=K/(2*E*EX);U.position.set(Y.x+F*Math.sin(N)*Math.cos(q),Y.y+F*Math.sin(q),Y.z+F*Math.cos(N)*Math.cos(q)),U.lookAt(Y),U.aspect=Z/K,U.setViewOffset(Z,K,Z/2-X,K/2-G,Z,K),U.updateProjectionMatrix(),U.updateMatrixWorld()};if(H(Q?this.camera:this.still.desk,$D,$.desk,W[0]*0.062-0.035*J.split,0.185+W[1]*0.018),J.split>0||!Q)H(Q?this.table.camera:this.still.table,ZD,{...$.table,u:$.table.u*s8(0.8,1,FQ(J.split))},W[0]*0.05-0.05,(this.tall?1.28:1.17)+W[1]*0.03);return $}look(J){let{mac:Q,phone:$,light:Z}=this,{split:K,carry:W,night:H}=J;this.split=K,this.carry=W;let U=this.laid=this.aim(J);this.edge=U.edge;let Y=W>0&&W<1,X=W<0.5?"desk":"table",G=X==="desk"?this.scene:this.table.scene;if($.group.parent!==G)G.add($.group),this.shade.desk=this.shade.table=2;if(Y||W!==this.carried)this.shade[X]=2,this.carried=W;if(this.hold(W,X),this.room=X,Q.face.material.color.copy(Z).multiplyScalar(0.1),Q.badge.emissive.copy(Z),Q.badge.emissiveIntensity=0.5,Q.aura.color.copy(Z),Q.aura.opacity=0.1,$.face.material.color.copy(Z).multiplyScalar(0.1),this.renderer){this.moon.intensity=130+300*H,this.glow.color.copy(Z),this.glow.intensity=5,Q.letters.opacity=0.86,Q.letters.color.setRGB(0.93,0.96,1),Q.under.opacity=0.05,Q.under.color.copy(Z);let E=J.star,N=E&&E.room==="table";if(this.shine.intensity=0,E&&!N)this.shine.position.copy(E.at),this.shine.intensity=E.much*6,this.shine.color.copy(E.light);if(K>0)this.table.look({...J,light:Z,star:N?E:null,lies:FQ(m$(W,0.8,1))})}if(this.scene.updateMatrixWorld(),K>0||X==="table")this.table.scene.updateMatrixWorld();return{mac:this.flat(Q.corners()),phone:this.flat($.corners(),X)}}hold(J,Q){let $=this.phone.group;if(J<=0||J>=1){let M=J<=0?this.home:this.lies;$.position.copy(M.position),$.quaternion.copy(M.quaternion);return}let Z=(M,D)=>{let O=M.position.clone().applyMatrix4(D.matrixWorldInverse),B=D.quaternion.clone().invert().multiply(M.quaternion),L=M.position.clone().project(D);return{x:(L.x+1)/2*this.w,y:(1-L.y)/2*this.h,k:1/-O.z,q:B}},K=Z(this.home,this.camera),W=Z(this.lies,this.table.camera),H=FQ(m$(J,0,0.22))*(1-NX(m$(J,0.55,1))),U=NX(m$(J,0.06,0.97)),Y=Math.sin(Math.PI*U),X=s8(K.k,W.k,U)*(1+0.1*H+0.2*Y),G=Q==="desk"?this.camera:this.table.camera,E=s8(K.x,W.x,U),N=s8(K.y,W.y,U)-this.h*(0.035*H+0.055*Y),q=K.q.clone().slerp(W.q,U),F=new V9().setFromEuler(new M9(-0.2*H-0.12*Y,0.42*Y,-0.1*H+0.16*Y));$.position.copy(this.under(E,N,1/X,G)),$.quaternion.copy(G.quaternion).multiply(F).multiply(q)}draw(){let{renderer:J,split:Q,w:$,h:Z,tall:K}=this;if(!J)return;let W=Math.round(this.edge),H=Q>0&&W>0,U=(Y,X,G,E,N,q,F)=>{if(this.shade[G]>0)J.shadowMap.needsUpdate=!0,this.shade[G]--;if(H)J.setScissorTest(!0),J.setScissor(E,Z-N-F,q,F);if(J.clear(),J.render(Y,X),H)J.setScissorTest(!1)};if(this.veil.colorWrite=!0,this.desk.reflect(J,this.scene,this.camera,[this.desk.mesh]),this.veil.colorWrite=!1,K?U(this.scene,this.camera,"desk",0,W,$,Z-W):U(this.scene,this.camera,"desk",W,0,$-W,Z),H)K?U(this.table.scene,this.table.camera,"table",0,0,$,W):U(this.table.scene,this.table.camera,"table",0,0,W,Z);if(this.carry>0&&this.carry<1){let Y=this.room==="table",X=Y?this.table.scene:this.scene,G=Y?this.table.camera:this.camera;X.background=null,G.layers.set(1),J.clearDepth(),J.render(X,G),G.layers.set(0),X.background=Y?this.dusk:this.dark}}cameraOf(J){return J==="table"?this.table.camera:this.camera}under(J,Q,$,Z=this.camera){let K=new j(J/this.w*2-1,1-Q/this.h*2,0.5).unproject(Z).sub(Z.position).normalize(),W=Z.getWorldDirection(new j);return K.multiplyScalar($/K.dot(W)).add(Z.position)}unit(J){return this.h/(2*J*EX)}flat(J,Q="desk"){let $=this.cameraOf(Q);return J.map((Z)=>{let K=Z.clone().project($);return[(K.x+1)/2*this.w,(1-K.y)/2*this.h]})}}function l$(J,Q,[$,Z,K,W]){let H=Z[0]-K[0],U=W[0]-K[0],Y=$[0]-Z[0]+K[0]-W[0],X=Z[1]-K[1],G=W[1]-K[1],E=$[1]-Z[1]+K[1]-W[1],N=H*G-U*X,q=(Y*G-U*E)/N,F=(H*E-Y*X)/N;return`matrix3d(${[(Z[0]-$[0]+q*Z[0])/J,(Z[1]-$[1]+q*Z[1])/J,0,q/J,(W[0]-$[0]+F*W[0])/Q,(W[1]-$[1]+F*W[1])/Q,0,F/Q,0,0,1,0,$[0],$[1],0,1].map((D)=>+D.toFixed(9)).join()})`}var c$=([J,Q,$])=>(Q[0]-J[0])*($[1]-Q[1])-(Q[1]-J[1])*($[0]-Q[0])>60;function n$(J,Q,[$,Z,K,W]){let H=Z[0]-K[0],U=W[0]-K[0],Y=$[0]-Z[0]+K[0]-W[0],X=Z[1]-K[1],G=W[1]-K[1],E=$[1]-Z[1]+K[1]-W[1],N=H*G-U*X,q=(Y*G-U*E)/N,F=(H*E-Y*X)/N,M=Z[0]-$[0]+q*Z[0],D=W[0]-$[0]+F*W[0],O=$[0],B=Z[1]-$[1]+q*Z[1],L=W[1]-$[1]+F*W[1],V=$[1];return{to:(z,C)=>{let R=z/J,I=C/Q,k=q*R+F*I+1;return[(M*R+D*I+O)/k,(B*R+L*I+V)/k]},from:(z,C)=>{let R=M-z*q,I=D-z*F,k=z-O,v=B-C*q,w=L-C*F,h=C-V,y=R*w-I*v;return[(k*w-I*h)/y*J,(R*h-k*v)/y*Q]}}}function P(J,Q={},...$){let[Z,...K]=J.split("."),W=document.createElement(Z||"div");if(K.length)W.className=K.join(" ");if(Z==="button")W.type="button";for(let[H,U]of Object.entries(Q??{})){if(U===void 0||U===null||U===!1)continue;if(H.startsWith("on"))W[H]=U;else if(H==="html")W.innerHTML=U;else if(H==="style"&&typeof U==="object")for(let[Y,X]of Object.entries(U))W.style.setProperty(Y,X);else W.setAttribute(H,U===!0?"":U)}return W.append(...$.flat(3).filter((H)=>H!==null&&H!==void 0&&H!==!1)),W}var VJ=(J)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${J}</svg>`,F9=(J,Q="0 0 24 24")=>`<svg viewBox="${Q}" fill="currentColor" aria-hidden="true">${J}</svg>`,KD={star:F9(`<path d="${P9}"/>`,"0 0 34 34"),again:VJ('<path d="M5 9.5A7.6 7.6 0 0 1 19 9M19 14.5A7.6 7.6 0 0 1 5 15"/><path d="M19.6 4.8V9h-4.2M4.4 19.2V15h4.2"/>'),clock:VJ('<circle cx="12" cy="12" r="8.6"/><path d="M12 7v5.2L8.6 14"/>'),gauge:VJ('<circle cx="12" cy="12" r="8.6"/><path d="M12 12 8.4 8.6"/><path d="M12 5.6v.01M18.4 12h.01M5.6 12h.01"/>'),half:F9('<path d="M12 2.6a9.4 9.4 0 1 0 0 18.8 9.4 9.4 0 0 0 0-18.8Zm0 1.8v15.2a7.6 7.6 0 1 1 0-15.2Z"/>'),wave:VJ('<path d="M4 10v4M8 7v10M12 4v16M16 7.5v9M20 10v4"/>'),brain:VJ('<path d="M12 5.2C10.6 3 7 3.5 6.7 6.3 4 6.7 3.2 10 5 11.6c-1.7 2 -.4 5 2.2 5.1.6 2.6 3.9 3 4.8 .9V5.2ZM12 5.2c1.4-2.2 5-1.7 5.3 1.1C20 6.7 20.8 10 19 11.6c1.7 2 .4 5-2.2 5.1-.6 2.6-3.9 3-4.8.9"/>'),phone:VJ('<rect x="7" y="2.8" width="10" height="18.4" rx="2.6"/><path d="M10.8 5.3h2.4"/>'),hand:VJ('<path d="M7.5 12.5V6.2a1.350 1.350 0 0 1 2.7 0v4.6V4.6a1.350 1.350 0 0 1 2.7 0v6.2V5.6a1.350 1.350 0 0 1 2.7 0v6.4l1.3-2a1.4 1.4 0 0 1 2.4 1.5l-2.9 5.7c-1 2-2.5 3.5-5.1 3.5-3.4 0-5-2-5-5l-1.7-3.1a1.3 1.3 0 0 1 2.2-1.3Z"/>'),eye:VJ('<path d="M3 12s3.2-6 9-6c1.5 0 2.8.4 4 1M21 12s-3.2 6-9 6c-1.5 0-2.8-.4-4-1"/><circle cx="12" cy="12" r="2.6"/><path d="m4.5 4.5 15 15"/>'),keys:VJ('<rect x="2.8" y="6" width="18.4" height="12" rx="2.6"/><path d="M6.5 9.7h.01M9.5 9.7h.01M12.5 9.7h.01M15.5 9.7h.01M17.8 9.7h.01M6.5 12h.01M9.5 12h.01M12.5 12h.01M15.5 12h.01M17.8 12h.01M8.5 14.6h7"/>'),info:VJ('<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5M12 8v.01"/>'),out:VJ('<path d="M7 17 17 7M9 7h8v8"/>'),mic:F9('<path d="M12 2.8a3.4 3.4 0 0 0-3.4 3.4v5.2a3.4 3.4 0 0 0 6.8 0V6.2A3.4 3.4 0 0 0 12 2.8Z"/><path d="M6 10.5v.9a6 6 0 0 0 5.1 5.9v2H9v1.7h6v-1.7h-2.1v-2A6 6 0 0 0 18 11.4v-.9h-1.7v.9a4.3 4.3 0 0 1-8.6 0v-.9Z"/>'),check:VJ('<path d="m5.5 12.8 4.2 4.2 8.8-10"/>'),cross:VJ('<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>'),stop:F9('<rect x="6.5" y="6.5" width="11" height="11" rx="2.2"/>'),lock:F9('<path d="M7 10V7.8a5 5 0 0 1 10 0V10a2 2 0 0 1 1.8 2v6.6a2 2 0 0 1-2 2H7.2a2 2 0 0 1-2-2V12A2 2 0 0 1 7 10Zm1.9 0h6.2V7.8a3.1 3.1 0 0 0-6.2 0Z"/>'),snow:VJ('<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.8 4.6 12 6.8l2.2-2.2M9.8 19.4 12 17.2l2.2 2.2"/>'),blossom:F9('<g transform="translate(12 12)"><path id="p" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(72)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(144)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(216)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(288)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/></g>'),autumn:F9('<path d="M20 3.5C9 3 3.5 8 5.2 15.3L3 20l1.5.8 2.2-4.2C14.5 18.5 20.5 13 20 3.5Zm-4 4.3c-3.5 1.8-6 4.3-7.9 7.5-.4-3.8 3.4-6.7 7.9-7.5Z"/>'),rain:VJ('<path d="M7 14.5a4 4 0 0 1 .3-8 5 5 0 0 1 9.5 1.2A3.5 3.5 0 0 1 17 14.5M8.5 17.5l-.8 2.5M12.5 17.5l-.8 2.5M16.5 17.5l-.8 2.5"/>'),sun:VJ('<circle cx="12" cy="12" r="3.9"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>'),eerie:VJ('<path d="M4 9.5c2.7-2 5.3 2 8 0s5.3 2 8 0M4 14c2.7-2 5.3 2 8 0s5.3 2 8 0M7 18.5c1.7-1.2 3.3 1.2 5 0s3.3 1.2 5 0"/>'),season:VJ('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 9.8h16M8.5 3v3.5M15.5 3v3.5"/>'),none:VJ('<circle cx="12" cy="12" r="8.4"/><path d="m6 18 12-12"/>'),search:VJ('<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.7 4.7"/>'),back:VJ('<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>'),next:VJ('<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>'),plus:VJ('<path d="M12 5v14M5 12h14"/>'),bin:VJ('<path d="M5 7h14M9.5 7V4.8h5V7M6.8 7l.8 12.2h8.8L17.2 7M10.3 10.5v5.5M13.7 10.5v5.5"/>'),send:F9('<path d="M3.5 4.2c-.3-.9.6-1.6 1.4-1.2l16 8c.8.4.8 1.5 0 1.9l-16 8c-.8.4-1.7-.4-1.4-1.2L6 13l8-1-8-1Z"/>'),wifi:VJ('<path d="M3.5 9.5a12.5 12.5 0 0 1 17 0M6.7 13a7.7 7.7 0 0 1 10.6 0M9.8 16.4a3.2 3.2 0 0 1 4.4 0M12 19.3v.01"/>'),warn:F9('<path d="M10.3 4 2.5 17.7A2 2 0 0 0 4.2 20.7h15.6a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0Zm.7 4.7h2v5.8h-2Zm0 7.3h2v2h-2Z"/>'),gear:VJ('<circle cx="12" cy="12" r="2.9"/><path d="M12 3.2v2.6M12 18.2v2.6M3.2 12h2.6M18.2 12h2.6M5.8 5.8l1.8 1.8M16.4 16.4l1.8 1.8M18.2 5.8l-1.8 1.8M7.6 16.4l-1.8 1.8"/><circle cx="12" cy="12" r="6.3"/>'),moon:F9('<path d="M20 14.2A8.5 8.5 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z"/>'),plane:F9('<path d="m21.5 4.8c-.8-1.2-2.4-1.2-3.4-.3L14.5 7.9 5.6 5.6 4 7.2l7 4.1-3.3 3.5-2.8-.5L3.5 15.7l3.3 1.5 1.5 3.3 1.4-1.4-.5-2.8 3.5-3.3 4.1 7 1.6-1.6-2.3-8.9 3.4-3.6c.9-1 1.4-2 1-2.9Z"/>'),pause:F9('<rect x="7" y="5.500" width="3.600" height="13" rx="1.200"/><rect x="13.400" y="5.500" width="3.600" height="13" rx="1.200"/>'),play:F9('<path d="M7.5 5v14l11.5-7Z"/>'),pin:F9('<path d="M12 2.5a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7Zm0 9.7a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z"/>')},fJ=(J)=>P("i.sign",{html:KD[J]??""}),FX={friday:`<rect width="64" height="64" fill="url(#f)"/><defs><radialGradient id="f" cx=".5" cy=".42" r=".75"><stop stop-color="#38629e"/><stop offset=".55" stop-color="#122142"/><stop offset="1" stop-color="#070b16"/></radialGradient></defs><g stroke="#a9d6ff" stroke-linecap="round" opacity=".75">${Array.from({length:24},(J,Q)=>{let $=Q/24*6.283,Z=Q%2?15:20;return`<path d="M${32+Math.cos($)*7} ${32+Math.sin($)*7}L${32+Math.cos($)*Z} ${32+Math.sin($)*Z}" stroke-width=".9"/>`}).join("")}</g><g transform="translate(15 15)" fill="#fff"><path d="${P9}"/></g>`,browser:`<rect width="64" height="64" fill="#f2f5f9"/><circle cx="32" cy="32" r="25" fill="url(#b)"/><defs><linearGradient id="b" x2="0" y2="1"><stop stop-color="#38c3ff"/><stop offset="1" stop-color="#1462e6"/></linearGradient></defs><g stroke="#fff" stroke-width="1.5" opacity=".75">${Array.from({length:24},(J,Q)=>{let $=Q/24*6.283;return`<path d="M${32+Math.cos($)*21} ${32+Math.sin($)*21}L${32+Math.cos($)*23.5} ${32+Math.sin($)*23.5}"/>`}).join("")}</g><path d="M46.5 17.5 35 35 29 29Z" fill="#ff4b3e"/><path d="M17.5 46.5 29 29l6 6Z" fill="#fff"/>`,calendar:'<rect width="64" height="64" fill="#fff"/><rect width="64" height="18" fill="#f0463c"/><text x="32" y="13.5" font-size="11" font-weight="600" fill="#fff" text-anchor="middle">MAR</text><text x="32" y="50" font-size="33" font-weight="400" fill="#20242c" text-anchor="middle">3</text>',notes:'<rect width="64" height="64" fill="#fbfaf5"/><rect width="64" height="19" fill="#ffce3f"/><g stroke="#c9c6ba" stroke-width="2"><path d="M10 31h44M10 41h44M10 51h28"/></g><g fill="#a87f12"><circle cx="12" cy="19" r="1.3"/><circle cx="20" cy="19" r="1.3"/><circle cx="28" cy="19" r="1.3"/><circle cx="36" cy="19" r="1.3"/><circle cx="44" cy="19" r="1.3"/><circle cx="52" cy="19" r="1.3"/></g>',reminders:'<rect width="64" height="64" fill="#fff"/><g fill="none" stroke-width="2.5"><circle cx="15" cy="17" r="4.5" stroke="#2f8cff"/><circle cx="15" cy="32" r="4.5" stroke="#ff5a4e"/><circle cx="15" cy="47" r="4.5" stroke="#ff9f1c"/></g><g fill="#2f8cff"><circle cx="15" cy="17" r="2"/></g><g fill="#ff5a4e"><circle cx="15" cy="32" r="2"/></g><g fill="#ff9f1c"><circle cx="15" cy="47" r="2"/></g><g stroke="#c4c8d0" stroke-width="2.5"><path d="M26 17h28M26 32h28M26 47h20"/></g>',whatsapp:'<rect width="64" height="64" fill="url(#w)"/><defs><linearGradient id="w" x2="0" y2="1"><stop stop-color="#5df07f"/><stop offset="1" stop-color="#17b648"/></linearGradient></defs><path d="M32 13a18.5 18.5 0 0 0-16 27.8L13.5 51l10.4-2.6A18.5 18.5 0 1 0 32 13Z" fill="#fff"/><path d="M26 23.5c-1 0-2.8 1.2-2.8 3.8 0 6.5 7.3 13.5 13.4 13.5 2.8 0 4.3-1.9 4.3-3.2 0-1-3.8-3-4.5-3s-1.5 2-2.2 2c-1.4 0-6.3-4.5-6.3-6 0-.8 1.6-1.5 1.6-2.5 0-.6-1.6-4.6-3.5-4.6Z" fill="#1fbf52"/>',files:'<rect width="64" height="64" fill="url(#fi)"/><defs><linearGradient id="fi" x2="0" y2="1"><stop stop-color="#fdfdfe"/><stop offset="1" stop-color="#dfe5ee"/></linearGradient><linearGradient id="fo" x2="0" y2="1"><stop stop-color="#6cc4ff"/><stop offset="1" stop-color="#2f8df0"/></linearGradient></defs><path d="M11 20a4 4 0 0 1 4-4h11l5 5h18a4 4 0 0 1 4 4v5H11Z" fill="#3b86d8"/><rect x="11" y="24.500" width="42" height="25" rx="4" fill="url(#fo)"/><path d="M15 25h34a4 4 0 0 1 4 4" stroke="#bfe5ff" stroke-width="1" fill="none" opacity=".8"/>',trash:'<defs><linearGradient id="tr"><stop stop-color="#cfd5df" stop-opacity=".75"/><stop offset=".5" stop-color="#f7f9fc" stop-opacity=".9"/><stop offset="1" stop-color="#b9c1ce" stop-opacity=".75"/></linearGradient></defs><path d="M13 15h38l-4.500 42a4 4 0 0 1-4 3.500h-21a4 4 0 0 1-4-3.500Z" fill="url(#tr)"/><ellipse cx="32" cy="15" rx="19.500" ry="4.600" fill="#7e8797"/><ellipse cx="32" cy="15" rx="19.500" ry="4.600" fill="none" stroke="#f2f5fa" stroke-width="1.800"/><g stroke="#8b94a4" stroke-width=".9" opacity=".6"><path d="M22 22l2.500 34M32 22.500V57M42 22l-2.500 34"/></g>',music:'<rect width="64" height="64" fill="url(#m)"/><defs><linearGradient id="m" x2="0" y2="1"><stop stop-color="#ff6273"/><stop offset="1" stop-color="#f32a4c"/></linearGradient></defs><path d="M25 44.5V20.5l22-4.5v24" fill="none" stroke="#fff" stroke-width="3.6"/><path d="M25 25.5 47 21" stroke="#fff" stroke-width="5"/><ellipse cx="20.5" cy="45" rx="6" ry="4.8" fill="#fff"/><ellipse cx="42.5" cy="40.5" rx="6" ry="4.8" fill="#fff"/>',clock:`<rect width="64" height="64" fill="#0b0c0f"/><circle cx="32" cy="32" r="24" fill="#f7f8fa"/><g stroke="#20242c" stroke-width="2" stroke-linecap="round">${Array.from({length:12},(J,Q)=>{let $=Q/12*6.283;return`<path d="M${32+Math.cos($)*19.5} ${32+Math.sin($)*19.5}L${32+Math.cos($)*21} ${32+Math.sin($)*21}"/>`}).join("")}<path d="M32 32V17M32 32l10 6" stroke-width="3"/></g><path d="M32 38V14" stroke="#ff9f1c" stroke-width="1.4"/><circle cx="32" cy="32" r="2" fill="#ff9f1c"/>`,weather:'<rect width="64" height="64" fill="url(#we)"/><defs><linearGradient id="we" x2="0" y2="1"><stop stop-color="#2b86ea"/><stop offset="1" stop-color="#7cc6fa"/></linearGradient></defs><circle cx="41" cy="24" r="10" fill="#ffd84a"/><path d="M21 48a9 9 0 0 1-.5-18 12 12 0 0 1 22.5 2.5A7.9 7.9 0 0 1 43 48Z" fill="#fff"/>',maps:'<rect width="64" height="64" fill="#e9e4d4"/><path d="M0 0h26v24H0Z" fill="#8fd08a"/><path d="M40 0h24v20H40Z" fill="#f4cf6d"/><path d="M0 50 64 26v14L0 64Z" fill="#fff"/><path d="M28 0h9v64h-9Z" fill="#fff"/><path d="M40 64V48l24-9v25Z" fill="#8cc4f5"/><path d="M44 12a9.5 9.5 0 0 0-9.5 9.5c0 7 9.5 16 9.5 16s9.5-9 9.5-16A9.5 9.5 0 0 0 44 12Z" fill="#f0463c"/><circle cx="44" cy="21.5" r="3.6" fill="#fff"/>',wallet:'<rect width="64" height="64" fill="#15171c"/><rect x="9" y="12" width="46" height="20" rx="5" fill="#3fa2ff"/><rect x="9" y="19" width="46" height="20" rx="5" fill="#ffc53d"/><rect x="9" y="26" width="46" height="20" rx="5" fill="#43cf6d"/><path d="M9 33h13c2 0 2 6 10 6s8-6 10-6h13v14a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5Z" fill="#d8dbe1"/>',settings:'<rect width="64" height="64" fill="url(#s)"/><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#a9afba"/><stop offset="1" stop-color="#5a606b"/></linearGradient></defs><g fill="none" stroke="#20242c"><circle cx="32" cy="32" r="18" stroke-width="5" stroke-dasharray="3.7 1.950"/><circle cx="32" cy="32" r="15.5" stroke-width="2.6"/><circle cx="32" cy="32" r="5" stroke-width="2.6"/><path d="M32 27V17M27.7 34.5 19 39.5M36.3 34.5 45 39.5" stroke-width="2.6"/></g>',you:'<rect width="64" height="64" fill="#2b3550"/><circle cx="32" cy="25" r="10" fill="#dfe8f8"/><path d="M12 56c1-13 9-19 20-19s19 6 20 19Z" fill="#dfe8f8"/>',iphone:'<rect width="64" height="64" fill="url(#ip)"/><defs><linearGradient id="ip" x2="0" y2="1"><stop stop-color="#8d4a54"/><stop offset="1" stop-color="#3a161c"/></linearGradient></defs><rect x="21" y="10" width="22" height="44" rx="6" fill="#0b0c10" stroke="#e8c9cd" stroke-width="1.6"/><rect x="28" y="14" width="8" height="2.8" rx="1.4" fill="#e8c9cd"/>',terminal:'<rect width="64" height="64" fill="url(#te)"/><defs><linearGradient id="te" x2="0" y2="1"><stop stop-color="#3a3d45"/><stop offset="1" stop-color="#101115"/></linearGradient></defs><rect x="3" y="3" width="58" height="58" rx="12" fill="#0c0d11"/><path d="m14 20 10 9-10 9" fill="none" stroke="#f2f4f8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M29 40h15" stroke="#f2f4f8" stroke-width="4" stroke-linecap="round"/>',code:'<rect width="64" height="64" fill="url(#co)"/><defs><linearGradient id="co" x2="0" y2="1"><stop stop-color="#7b6cf6"/><stop offset="1" stop-color="#3b2fb0"/></linearGradient></defs><path d="M23 20 11 32l12 12M41 20l12 12-12 12" fill="none" stroke="#fff" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/><path d="m36 16-8 32" stroke="#cfc8ff" stroke-width="4" stroke-linecap="round"/>',contacts:'<rect width="64" height="64" fill="url(#ct)"/><defs><linearGradient id="ct" x2="0" y2="1"><stop stop-color="#e8dcc8"/><stop offset="1" stop-color="#b9a68a"/></linearGradient></defs><rect x="12" y="8" width="40" height="48" rx="6" fill="#fbf8f1"/><circle cx="32" cy="26" r="7.500" fill="#8f7f68"/><path d="M18 46c1-9 7-13 14-13s13 4 14 13Z" fill="#8f7f68"/>',video:'<rect width="64" height="64" fill="url(#vi)"/><defs><linearGradient id="vi" x2="0" y2="1"><stop stop-color="#5fe489"/><stop offset="1" stop-color="#12a650"/></linearGradient></defs><rect x="11" y="20" width="29" height="24" rx="6.500" fill="#fff"/><path d="M43 29.500 53 23v18l-10-6.500Z" fill="#fff"/>',mac:'<rect width="64" height="64" fill="url(#ma)"/><defs><linearGradient id="ma" x2="0" y2="1"><stop stop-color="#5d6b85"/><stop offset="1" stop-color="#222a3a"/></linearGradient></defs><rect x="14" y="17" width="36" height="24" rx="3" fill="#0b0c10" stroke="#e6ebf4" stroke-width="1.6"/><path d="M9 44h46l-2 3.5H11Z" fill="#e6ebf4"/>'},WD=0,C8=(J,Q)=>{let $=++WD,Z=(FX[J]??FX.friday).replace(/id="(\w+)"/g,(K,W)=>`id="${W}${$}"`).replace(/url\(#(\w+)\)/g,(K,W)=>`url(#${W}${$})`);return P("i.tile",{html:`<svg viewBox="0 0 64 64" font-family="-apple-system, Inter, sans-serif" aria-hidden="true">${Z}</svg>`,style:Q?{"--size":Q+"px"}:{}})},DX={files:"Files",trash:"Trash",friday:"Friday",browser:"Browser",calendar:"Calendar",notes:"Notes",reminders:"Reminders",whatsapp:"WhatsApp",music:"Music",clock:"Clock",weather:"Weather",maps:"Maps",wallet:"Wallet",settings:"Settings",you:"You",iphone:"iPhone",mac:"Mac",terminal:"Terminal",code:"Editor",contacts:"Contacts",video:"Calls"};class DQ extends Error{constructor(){super("stopped");this.name="Stopped"}}class AW{constructor(){this.now=0,this.waits=[],this.speed=1,this.runs=!0}nap(J,Q){return new Promise(($,Z)=>{if(Q?.aborted)return Z(new DQ);let K={at:this.now+J,ok:$};if(Q){let W=()=>{this.waits=this.waits.filter((H)=>H!==K),Z(new DQ)};Q.addEventListener("abort",W,{once:!0}),K.free=()=>Q.removeEventListener("abort",W)}if(this.speed===1/0)K.free?.(),$();else this.waits.push(K)})}tick(J){if(!this.runs||this.speed===1/0)return;this.now+=J*1000*this.speed;for(let Q of this.waits.filter(($)=>$.at<=this.now))this.waits.splice(this.waits.indexOf(Q),1),Q.free?.(),Q.ok()}}class s${constructor(J,Q){this.clock=J,this.at=this.to=Q}go(J,Q,$=0){if(this.from=this.at,this.to=J,this.start=this.clock.now+$,this.long=Q,this.clock.speed===1/0||!Q)this.at=J}step(){if(this.at===this.to)return!1;let J=Math.min(1,Math.max(0,(this.clock.now-this.start)/this.long));return this.at=J>=1?this.to:this.from+(this.to-this.from)*J,!0}}var HD=(J)=>Math.min(1,Math.max(0,J)),OX=new Path2D(P9);class kW{constructor(J,Q,$){this.clock=$,this.way=[],this.flash=0,this.canvas=J,this.pen=J.getContext("2d"),this.box=Q,this.at=null,this.bits=[],this.much=0,this.calm=!1}resize(){let J=this.canvas;this.dots=Math.min(2,devicePixelRatio||1),J.width=this.box.clientWidth*this.dots,J.height=this.box.clientHeight*this.dots}spot(J){if(typeof J==="function")return J();let Q=J.getBoundingClientRect(),$=this.box.getBoundingClientRect();return[Q.left+Q.width/2-$.left,Q.top+Q.height/2-$.top]}show(J){this.at=this.spot(J),this.on=J,this.want=1}hide(){this.want=0}go(J,Q=430,$=0.16){if(!this.at||!this.want)this.at=this.at&&this.much>0.1?this.at:this.spot(J);this.want=1,this.path={from:[...this.at],to:J,start:performance.now(),long:Q,arc:$}}async touch(J,Q,{press:$=!0,long:Z=480,arc:K=0.2}={}){if(!J)return;let{clock:W}=this;if(W.speed===1/0){this.at=null,this.on=J;return}if(this.go(J,this.calm?1:Z,K),await W.nap(this.calm?60:Z+10,Q),this.flash=1,!$)return;this.ring=performance.now(),J.classList.add("pressed"),setTimeout(()=>J.classList.remove("pressed"),300),await W.nap(this.calm?40:150,Q)}draw(J,Q){let{pen:$,bits:Z,dots:K,box:W}=this;if(this.much+=((this.want??0)-this.much)*(1-Math.exp(-Q*11)),this.much<0.01&&!this.want&&!Z.length){if(this.used)$.setTransform(1,0,0,1,0,0),$.clearRect(0,0,this.canvas.width,this.canvas.height),this.used=!1;return null}if(!this.at)return null;this.used=!0,$.setTransform(K,0,0,K,0,0),$.clearRect(0,0,W.clientWidth,W.clientHeight),$.globalCompositeOperation="lighter";let H=X9[q9.theme].light,U=(F)=>`rgb(${H.map((M)=>Math.round(M*255)).join(" ")} / ${F})`,Y=this.path,X=0;if(Y){let F=HD((J-Y.start)/Y.long),M=F<0.5?4*F**3:1-(2-2*F)**3/2,D=Y.from,O=this.spot(Y.to),B=Math.hypot(O[0]-D[0],O[1]-D[1]),L=[(D[0]+O[0])/2,(D[1]+O[1])/2-B*Y.arc],V=(z)=>(1-M)**2*D[z]+2*M*(1-M)*L[z]+M*M*O[z];if(this.at=[V(0),V(1)],X=Math.sin(Math.PI*F)*Math.min(1,B/260),F>=1)this.on=Y.to,this.path=null}else if(this.on){let F=this.spot(this.on);this.at=[this.at[0]+(F[0]-this.at[0])*Math.min(1,Q*18),this.at[1]+(F[1]-this.at[1])*Math.min(1,Q*18)]}let[G,E]=this.at;this.flash*=Math.exp(-Q*4.2);let N=(15+17*X+15*this.flash)*(0.4+0.6*this.much);this.way.push({x:G,y:E,t:J});while(this.way.length&&J-this.way[0].t>420)this.way.shift();if(this.way.length>2&&!this.calm){$.lineCap="round";for(let F=1;F<this.way.length;F++){let M=this.way[F-1],D=this.way[F],O=F/this.way.length;if(Math.hypot(D.x-M.x,D.y-M.y)<0.3)continue;for(let[B,L]of[[9,0.1],[1.8,0.85]])$.strokeStyle=U(L*O*O*this.much),$.lineWidth=B*O,$.beginPath(),$.moveTo(M.x,M.y),$.lineTo(D.x,D.y),$.stroke()}}if(this.flash>0.03){$.globalAlpha=this.flash*this.much;for(let[F,M]of[[N*7.5,1.5],[1.3,N*3.6]]){let D=$.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,U(0.95)),D.addColorStop(1,U(0)),$.save(),$.translate(G,E),$.scale(F,M),$.fillStyle=D,$.beginPath(),$.arc(0,0,1,0,7),$.fill(),$.restore()}}if(X>0.05)for(let F=0;F<1+X*2.4;F++)Z.push({x:G+(Math.random()-0.5)*7,y:E+(Math.random()-0.5)*7,vx:(Math.random()-0.5)*34,vy:(Math.random()-0.3)*40,life:1,size:0.5+Math.random()*1.6});$.globalAlpha=this.much;let q=$.createRadialGradient(G,E,0,G,E,N*3.4);if(q.addColorStop(0,U(0.55)),q.addColorStop(0.25,U(0.18)),q.addColorStop(1,U(0)),$.fillStyle=q,$.beginPath(),$.arc(G,E,N*3.4,0,7),$.fill(),this.ring){let F=(J-this.ring)/480;if(F>1)this.ring=0;else $.strokeStyle=U((1-F)*0.9),$.lineWidth=1.6*(1-F)+0.4,$.beginPath(),$.arc(G,E,7+24*(1-(1-F)**3),0,7),$.stroke()}$.globalCompositeOperation="source-over",$.save(),$.translate(G,E),$.rotate(X*0.5),$.scale(N/17,N/17),$.translate(-17,-17),$.fillStyle="#fff",$.shadowColor="rgb(8 18 44 / .75)",$.shadowBlur=5*K,$.fill(OX),$.shadowColor=U(1),$.shadowBlur=13*K,$.fill(OX),$.restore(),$.globalCompositeOperation="lighter",$.globalAlpha=1;for(let F=Z.length-1;F>=0;F--){let M=Z[F];if(M.life-=Q*1.5,M.life<=0){Z.splice(F,1);continue}M.x+=M.vx*Q,M.y+=M.vy*Q,M.vy+=46*Q,$.fillStyle=U(M.life*0.9),$.beginPath(),$.arc(M.x,M.y,M.size*M.life,0,7),$.fill()}return{x:G,y:E,much:(0.3+0.7*Math.max(X,this.flash))*this.much}}}var i$=["x","y","z","rx","ry","rz","s","t","a","d"],TW={x:0,y:0,z:0,rx:0,ry:0,rz:0,s:0.0036,t:1,a:1,d:0},RX={s:0.000004,a:0.003,d:0.003},UD=new M9(0,0,0,"YXZ"),MX=new V9;class o${constructor(J,Q,$,{room:Z="desk",mesh:K=null}={}){this.el=J,this.w=Q,this.h=$,this.room=Z,this.mesh=K,this.now={...TW},this.want={...TW},this.speed=Object.fromEntries(i$.map((W)=>[W,0])),this.soft=0.5,this.wait=0,this.moves=!0,J.classList.add("float"),this.size(Q,$)}size(J,Q){if(this.w=J,this.h=Q,this.el.style.width=J+"px",this.el.style.height=Q?Q+"px":"auto",!Q)this.h=this.el.offsetHeight;this.moves=!0}set(J){Object.assign(this.now,TW,J),Object.assign(this.want,this.now);for(let Q of i$)this.speed[Q]=0;return this.moves=!0,this}to(J,{soft:Q=0.5,wait:$=0,then:Z=null}={}){if(this.next=J,this.wait=$,this.soft_=Q,this.then=Z,!$)this.go();return this}go(){Object.assign(this.want,YD(this.next)),this.next=null,this.soft=this.soft_,this.moves=!0}step(J,Q){if(this.next){if(this.wait-=J,this.wait>0&&!Q)return!1;this.go()}if(!this.moves)return!1;let $=!1,Z=6.283/Math.max(0.05,this.soft)*0.78,K=Math.exp(-Z*J);for(let W of i$){let H=this.now[W]-this.want[W],U=(this.speed[W]+Z*H)*J;if(Q){this.now[W]=this.want[W],this.speed[W]=0;continue}if(this.speed[W]=(this.speed[W]-Z*U)*K,this.now[W]=this.want[W]+(H+U)*K,Math.abs(H)>(RX[W]??0.0012)||Math.abs(this.speed[W])>(RX[W]??0.0012)*8)$=!0}if(!$){Object.assign(this.now,this.want);for(let H of i$)this.speed[H]=0;this.moves=!1;let W=this.then;this.then=null,W?.()}return!0}corners(){let{x:J,y:Q,z:$,rx:Z,ry:K,rz:W,s:H,t:U}=this.now,Y=this.w*H/2,X=this.h*H*U/2;return MX.setFromEuler(UD.set(Z,K,W)),[[-Y,X],[Y,X],[Y,-X],[-Y,-X]].map(([G,E])=>new j(G,E,0).applyQuaternion(MX).add({x:J,y:Q,z:$}))}lay(J){let{el:Q,now:$,mesh:Z}=this,K=$.a>0.004;if(K!==this.seen){if(this.seen=K,Q.style.visibility=K?"visible":"hidden",Z)Z.visible=!1}if(!K)return;let W=J.flat(this.corners(),this.room);if(!c$(W)){Q.style.visibility="hidden",this.seen=void 0;return}this.map=n$(this.w,this.h,W),Q.style.transform=l$(this.w,this.h,W),Q.style.opacity=$.a>0.996?"":$.a.toFixed(3),Q.style.setProperty("--dark",$.d.toFixed(3));let H=J.cameraOf(this.room).position,U=Math.hypot($.x-H.x,$.y-H.y,$.z-H.z);if(this.far=U,Q.style.zIndex=Math.round((40-U)*100),Z)Z.visible=$.a>0.5,Z.position.set($.x,$.y,$.z),Z.rotation.set($.rx,$.ry,$.rz,"YXZ"),Z.scale.set(this.w*$.s,this.h*$.s*$.t,1)}}var YD=(J)=>({rx:0,ry:0,rz:0,t:1,a:1,d:0,...J});var LX={A:0.17,B:-0.03,C:-0.22,D:0.22,E:-0.24,M:0};class SW{constructor(J,Q){this.stage=J,this.layer=Q,this.all=new Map,this.casts=[],this.now=null,this.before=null}spot(J,Q,$){let{stage:Z}=this,{w:K,h:W,tall:H}=Z,U=this.plan.desk,Y=W/(2*U.u*Math.tan(Math.PI/18));if(H){let C=Math.min((K-24)/Q.w,U.room*(this.target.split?0.62:0.56)/Q.h,1.12),R=$===1,I=C*(R?1:0.84),k=U.top+(this.target.split?8:0)+Q.h*C/2;return{x:K*0.5+(R?0:10),y:R?k:k-Q.h*C*0.1-8,k:I,far:Y-(R?1.9:1.1),a:$?1:0,ry:0}}let X=Math.min(U.wide/987,U.room/674),G=0.7*X,E=Math.min(G*1.44,1.16),N=U.left,q=N+U.wide,F=U.top,M=440*G,D=Q.w*G,O=Q.h*G,[B,L]={A:[N+U.wide*0.1+D/2,F+18*X+O/2],B:[N+U.wide*0.1+M+9+D/2,F+18*X+O/2],C:[q-14-D/2,F+66*X+O/2],D:[N+3+D/2,F+238*X+O/2],E:[q-9-D/2,F+(this.has("C")?296:252)*X+O/2],M:[U.x,U.y+20*X]}[J];if(!$)return{x:B,y:L,k:G,far:Y-0.2,a:1,ry:LX[J]};let V=Q.w*E/2+12,z=Q.h*E/2;return{x:w7(B+(U.x-B)*0.2,N+V,q-V),y:w7(L+(U.y-L)*0.24,F+14+z,F+U.room-z),k:E,far:Y-2.1,a:1,ry:LX[J]*0.32}}has(J){for(let Q of this.all.values())if(Q.slot===J&&!Q.leaves)return!0;return!1}pose(J,Q){let{stage:$}=this,Z=this.spot(J.slot,J.card,Q),K=$.under(Z.x,Z.y,Z.far,$.still.desk),W=this.cleared&&($.tall||J.slot==="D"||J.slot==="A"&&this.cleared===2);return{x:K.x,y:K.y,z:K.z,rx:Q?-0.17:-0.11,ry:Z.ry,s:Z.k/$.unit(Z.far),a:W?0:Z.a,d:Q?0:this.now?0.4:0.08}}deal(J,Q){for(let[Z,K]of this.all)K.leaves=!0,K.float.to({...K.float.want,s:K.float.want.s*0.86,a:0},{soft:0.3,then:()=>{if(K.float.el.remove(),K.float.mesh)K.float.mesh.visible=!1,this.casts.push(K.float.mesh);K.gone=!0}}),this.all.delete(Z),(this.old??=[]).push(K);this.now=this.before=null;let $=0;for(let[Z,[K,W]]of Object.entries(J)){let H=new o$(K.el,K.w,K.h,{mesh:this.casts.pop()??this.stage.cast()}),U={key:Z,card:K,slot:W,float:H};this.layer.append(K.el),this.all.set(Z,U),U.i=$++}for(let Z of this.all.values()){let K=this.pose(Z,0);Z.float.set({...K,y:K.y-0.5,z:K.z-0.6,s:K.s*0.72,a:0}).to(K,{soft:Q?0.01:0.62,wait:Q?0:0.12+Z.i*0.07})}}focus(J){if(J===this.now)return;if(this.now)this.before=this.now;this.now=J,this.go(0.52)}ask(J){if(!J){if(this.asks?.float.to({...this.asks.float.want,a:0,s:this.asks.float.want.s*0.94},{soft:0.24}),this.asks)this.asks.off=!0;return}if(!this.asks)this.asks={slot:"M",card:{w:400,h:0},float:new o$(J,400,0)},this.layer.append(J);this.asks.float.size(400,0),this.asks.card.h=this.asks.float.h,this.asks.off=!1;let Q=this.pose(this.asks,1);this.asks.float.set({...Q,s:Q.s*0.94,a:0}).to(Q,{soft:0.34})}clear(J){this.cleared=J,this.go(0.34)}state(J){return J===this.asks||J.key===this.now?1:this.stage.tall&&J.key===this.before?0.5:0}aim(J){this.target=J,this.plan=this.stage.aim(J,!1);for(let Q of this.all.values())this.carry(Q);if(this.asks)this.carry(this.asks)}carry(J){let{float:Q}=J,$=this.pose(J,this.state(J));for(let Z of["x","y","z","s"])if(Q.now[Z]+=$[Z]-Q.want[Z],Q.want[Z]=$[Z],Q.next)Q.next[Z]=$[Z];Q.moves=!0}go(J){if(!this.plan)return;for(let Q of this.all.values())Q.float.to(this.pose(Q,this.state(Q)),{soft:J});if(this.asks&&!this.asks.off)this.asks.float.to(this.pose(this.asks,1),{soft:J})}step(J,Q){let $=!1;for(let Z of this.each())$=Z.float.step(J,Q)||$;if(this.old)this.old=this.old.filter((Z)=>!Z.gone);return $}lay(){for(let J of this.each())J.float.lay(this.stage)}*each(){if(yield*this.all.values(),this.asks)yield this.asks;if(this.old)yield*this.old}}var XJ=(J,Q=1.55)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${Q}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${J}</svg>`,G9=(J)=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${J}</svg>`,XD={sidebar:XJ('<rect x="3" y="5" width="18" height="14" rx="3.4"/><path d="M9.300 5v14M5.600 8.400h1.200M5.600 11h1.200"/>'),back:XJ('<path d="m14.500 5-7 7 7 7"/>',1.8),next:XJ('<path d="m9.500 5 7 7-7 7"/>',1.8),down:XJ('<path d="m6 9.500 6 6 6-6"/>',1.8),reload:XJ('<path d="M19.300 12a7.300 7.300 0 1 1-2.300-5.300"/><path d="m13.700 6.900 3.700 0 0-3.700"/>'),share:XJ('<path d="M12 14.500V3.500M8.200 7 12 3.200 15.800 7"/><path d="M8.500 10H7.300A2.300 2.300 0 0 0 5 12.300v6A2.300 2.300 0 0 0 7.300 20.600h9.400a2.300 2.300 0 0 0 2.300-2.300v-6A2.300 2.300 0 0 0 16.700 10h-1.200"/>'),plus:XJ('<path d="M12 4.500v15M4.500 12h15"/>'),tabs:XJ('<rect x="3.500" y="7.500" width="13" height="13" rx="2.800"/><path d="M8 4.600A2.500 2.500 0 0 1 9.700 3.500h7.800a3 3 0 0 1 3 3v7.800a2.500 2.500 0 0 1-1.100 1.700"/>'),lock:G9('<path d="M8 10.300V8a4 4 0 0 1 8 0v2.300a1.900 1.900 0 0 1 1.700 1.900v5.500a2 2 0 0 1-2 2H8.300a2 2 0 0 1-2-2v-5.500A1.900 1.900 0 0 1 8 10.300Zm1.500 0h5V8a2.500 2.500 0 0 0-5 0Z"/>'),search:XJ('<circle cx="10.500" cy="10.500" r="6.300"/><path d="m15.200 15.200 5.300 5.300"/>'),compose:XJ('<path d="M12.500 4.500H7A3 3 0 0 0 4 7.500V17a3 3 0 0 0 3 3h9.500a3 3 0 0 0 3-3v-5.500"/><path d="m10 14 .6-2.700L18.900 3a1.500 1.500 0 0 1 2.100 2.100l-8.300 8.300Z"/>'),letters:XJ('<path d="m2.500 18 4.700-12.300L12 18M4.200 14h6"/><circle cx="17.200" cy="14.300" r="3.700"/><path d="M20.900 10.400V18"/>'),ticks:XJ('<circle cx="5.500" cy="7" r="2"/><path d="M11 7h9.500M11 12h9.500M11 17h9.500"/><circle cx="5.500" cy="12" r="2"/><circle cx="5.500" cy="17" r="2"/>'),grid:XJ('<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><path d="M3.500 9.700h17M3.500 14.300h17M9.200 5v14M14.800 5v14"/>'),picture:XJ('<rect x="3.500" y="5" width="17" height="14" rx="3"/><circle cx="8.500" cy="9.500" r="1.500"/><path d="m4 17 5-4.300 3.300 2.800 3.700-4 4.500 4.700"/>'),trash:XJ('<path d="M4.500 6.700h15M9.300 6.500V5a1.300 1.300 0 0 1 1.300-1.300h2.800A1.300 1.300 0 0 1 14.700 5v1.500M6.300 6.700l.8 11.800a2 2 0 0 0 2 1.800h5.800a2 2 0 0 0 2-1.800l.8-11.800M10 10.300l.2 6.500M14 10.300l-.2 6.500"/>'),dots:G9('<circle cx="6" cy="12" r="1.600"/><circle cx="12" cy="12" r="1.600"/><circle cx="18" cy="12" r="1.600"/>'),sort:XJ('<path d="M4 7.500h16M7 12h10M10 16.500h4"/>'),video:XJ('<rect x="2.500" y="6.500" width="12.500" height="11" rx="3"/><path d="m15.300 10.900 4.300-2.600c.7-.4 1.500 0 1.500.8v5.800c0 .8-.8 1.200-1.500.8l-4.300-2.600"/>'),call:XJ('<path d="M6.900 3.900 8.600 3.500c.6-.1 1.100.2 1.300.7l1.200 2.900c.2.500.1 1-.3 1.300L9 9.900c1 2.200 2.800 4 5.100 5.100l1.500-1.800c.3-.4.800-.5 1.300-.3l2.900 1.200c.500.2.8.7.7 1.300l-.4 1.700c-.300 1.500-1.600 2.500-3.100 2.400C9.900 19.100 4.900 14.100 4.500 7c-.1-1.500.9-2.800 2.400-3.100Z"/>'),smile:XJ('<circle cx="12" cy="12" r="8.500"/><path d="M8.300 14.200c1.700 2.500 5.700 2.500 7.400 0M9 9.600v.4M15 9.600v.4"/>'),mic:XJ('<rect x="8.900" y="3" width="6.200" height="11" rx="3.100"/><path d="M5.700 11a6.300 6.300 0 0 0 12.600 0M12 17.300V21"/>'),send:G9('<path d="M3.600 4.300c-.3-.9.600-1.600 1.400-1.200l15.800 8c.8.4.8 1.500 0 1.900l-15.800 8c-.8.4-1.700-.4-1.400-1.200L6.100 13.200l7.600-1.200-7.600-1.200Z"/>'),chats:G9('<path d="M12 3.500c-5 0-9 3.500-9 7.900 0 2.200 1 4.100 2.600 5.600-.1 1.100-.6 2.100-1.400 3 1.700 0 3.200-.6 4.400-1.500 1 .3 2.200.5 3.400.5 5 0 9-3.300 9-7.600s-4-7.900-9-7.900Z"/>'),ring:XJ('<circle cx="12" cy="12" r="8.200" stroke-dasharray="12.200 5"/><circle cx="12" cy="12" r="4.200"/>'),archive:XJ('<rect x="3.500" y="4.500" width="17" height="4.300" rx="1.500"/><path d="M5 8.800v8.700a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.800M9.500 12.500h5"/>'),gear:XJ('<circle cx="12" cy="12" r="3"/><path d="M12 3.500v2.300M12 18.200v2.300M3.500 12h2.300M18.200 12h2.300M6 6l1.600 1.600M16.400 16.400 18 18M18 6l-1.600 1.600M7.600 16.400 6 18"/>'),today:G9('<path d="M7 3.500h10A3.500 3.500 0 0 1 20.500 7v10a3.500 3.500 0 0 1-3.500 3.500H7A3.500 3.500 0 0 1 3.500 17V7A3.500 3.500 0 0 1 7 3.500ZM5.500 9.200V17A1.500 1.500 0 0 0 7 18.500h10a1.500 1.500 0 0 0 1.500-1.500V9.200Z"/><rect x="8" y="11.300" width="3.600" height="3.600" rx=".8"/>'),dates:G9('<path d="M7 3.500h10A3.500 3.500 0 0 1 20.500 7v10a3.500 3.500 0 0 1-3.500 3.500H7A3.500 3.500 0 0 1 3.500 17V7A3.500 3.500 0 0 1 7 3.500ZM5.500 9.200V17A1.500 1.500 0 0 0 7 18.500h10a1.500 1.500 0 0 0 1.500-1.500V9.200Z"/><path d="M7.700 11h2v2h-2Zm3.300 0h2v2h-2Zm3.300 0h2v2h-2Zm-6.600 3.200h2v2h-2Zm3.300 0h2v2h-2Z"/>'),tray:G9('<path d="M6.800 4.500h10.400a2 2 0 0 1 1.900 1.400L21.500 13v4.500a2.500 2.500 0 0 1-2.500 2.500H5a2.500 2.500 0 0 1-2.500-2.500V13l2.400-7.100a2 2 0 0 1 1.900-1.400Zm.3 1.900L4.900 13H9c.3 1.700 1.500 2.800 3 2.800s2.700-1.100 3-2.800h4.100l-2.200-6.600Z"/>'),flag:G9('<path d="M5.500 3.500a.9.900 0 0 1 .9.900v.3c3.400-1.700 6.600 1.900 10.800.2.700-.300 1.300.1 1.300.8v7.800c0 .4-.2.700-.6.900-4.200 1.900-7.500-1.500-11.500.1v5.600a.9.900 0 0 1-1.800 0V4.400a.9.900 0 0 1 .9-.9Z"/>'),rows:G9('<circle cx="5.500" cy="7" r="1.500"/><circle cx="5.500" cy="12" r="1.500"/><circle cx="5.500" cy="17" r="1.500"/><path d="M9.500 6.100h10v1.800h-10Zm0 5h10v1.800h-10Zm0 5h10v1.800h-10Z"/>'),person:G9('<circle cx="12" cy="8.600" r="4.300"/><path d="M3.600 21c.5-4.900 3.800-7.300 8.400-7.300s7.900 2.400 8.400 7.300Z"/>'),group:G9('<circle cx="9" cy="9.300" r="3.500"/><path d="M2.300 19.500c.3-3.900 2.900-5.900 6.700-5.900s6.400 2 6.700 5.900Z"/><circle cx="16.700" cy="9.800" r="2.800"/><path d="M17.300 19.500h4.500c-.2-3.400-2.100-5.200-5.200-5.200-.7 0-1.300.1-1.900.3 1.500 1.100 2.400 2.800 2.600 4.900Z"/>'),folder:G9('<path d="M3 7.300A2.300 2.300 0 0 1 5.300 5h3.500c.6 0 1.200.3 1.600.7l1 1h7.300A2.300 2.300 0 0 1 21 9v8.200a2.300 2.300 0 0 1-2.300 2.300H5.300A2.300 2.300 0 0 1 3 17.200Z"/>'),folderline:XJ('<path d="M3.500 7.300A1.800 1.800 0 0 1 5.300 5.500h3.500c.5 0 .9.200 1.200.5l1.200 1.200h7.500a1.800 1.800 0 0 1 1.800 1.800v8.200a1.800 1.800 0 0 1-1.800 1.800H5.300a1.800 1.800 0 0 1-1.800-1.800Z"/><path d="M3.500 10.300h17"/>'),desktop:XJ('<rect x="3" y="5" width="18" height="11.500" rx="2.300"/><path d="M8.500 20h7M12 16.500V20"/>'),page:XJ('<path d="M7 3.500h6.500L18.500 8.500V18.500a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/><path d="M13.300 3.700v5h5"/>'),get:XJ('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500v8.500M8.700 12.900 12 16.200l3.300-3.300"/>'),clock:XJ('<circle cx="12" cy="12" r="8.500"/><path d="M12 6.800V12l3.300 2.300"/>'),apps:XJ('<path d="M8 17.500 14 6.500M16 17.500l-3.300-6M11.300 8.700 10 6.500M4.500 14.500h8M16.500 14.500h3"/>'),star:G9('<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.300 2.800 1.100-5.900-4.300-4.100 5.900-.8Z"/>'),check:XJ('<path d="m5 12.800 4.500 4.500L19 6.800"/>',2),bed:XJ('<path d="M3 18.500v-12M3 15.500h18v3M21 15.500v-2.300a3 3 0 0 0-3-3h-7.500v5.300"/><circle cx="6.800" cy="11.300" r="1.700"/>'),plane:G9('<path d="M21.300 4.900c-.8-1.100-2.300-1.100-3.300-.2l-3.500 3.200-8.700-2.200-1.500 1.500 6.700 4.100-3.100 3.400-2.700-.5-1.300 1.200 3.200 1.500 1.500 3.200 1.300-1.300-.5-2.700 3.400-3.100 4.100 6.700 1.500-1.500-2.200-8.700 3.300-3.500c.9-.9 1.300-1.900.8-2.600Z"/>'),car:XJ('<path d="M4.500 12.500 6.300 7.700A2 2 0 0 1 8.200 6.400h7.600a2 2 0 0 1 1.900 1.300l1.800 4.800M4 12.500h16v5H4ZM6 17.500v1.500M18 17.500v1.500M7.300 15h.1M16.600 15h.1"/>'),swap:XJ('<path d="M4.500 8.500h14M15.500 5l3.500 3.500L15.500 12M19.500 15.500h-14M8.500 12 5 15.500 8.500 19"/>'),pin:G9('<path d="M12 2.800a6.700 6.700 0 0 0-6.700 6.700c0 4.700 6.700 11.700 6.700 11.700s6.700-7 6.700-11.700A6.700 6.700 0 0 0 12 2.800Zm0 9.300a2.600 2.600 0 1 1 0-5.200 2.600 2.600 0 0 1 0 5.200Z"/>')},sJ=(J,Q="")=>P("i.ic"+Q,{html:XD[J]??""}),wW={};function L6(J,Q=96,$=Q){let Z=J+Q+$;if(wW[Z])return wW[Z];let K=document.createElement("canvas");K.width=Q,K.height=$;let W=K.getContext("2d"),H=(N,q=0,F=$)=>{let M=W.createLinearGradient(0,q,0,F);return N.forEach(([D,O])=>M.addColorStop(D,O)),M},U=(N,q,F,M)=>{let D=W.createRadialGradient(N,q,0,N,q,F);D.addColorStop(0,M),D.addColorStop(1,"transparent"),W.fillStyle=D,W.fillRect(0,0,Q,$)},Y=J.length*7+3,X=()=>(Y=Y*16807%2147483647)/2147483647,G=(N,q,F,M=5)=>{W.fillStyle=F,W.beginPath(),W.moveTo(0,$);let D=N*$,O=X()*6,B=X()*6;for(let L=0;L<=Q;L++){let V=L/Q;D=(N-q*(0.5+0.5*Math.sin(V*4+O))*(0.6+0.4*Math.sin(V*9+B))-q*0.1*Math.sin(V*31+O*3))*$+(X()-0.5)*M*$/300,W.lineTo(L,D)}W.lineTo(Q,$),W.fill()};if(J==="sea"){W.fillStyle=H([[0,"#33476f"],[0.32,"#a9788f"],[0.52,"#f0a878"],[0.6,"#ffd9a0"],[0.61,"#8c6f78"],[1,"#1c2a40"]]),W.fillRect(0,0,Q,$),U(Q*0.6,$*0.55,Q*0.42,"rgba(255,238,196,.95)");for(let N=0;N<70;N++){let q=$*(0.62+0.38*X()**1.4),F=(q/$-0.6)*1.4;W.fillStyle=`rgba(255,214,160,${0.42*X()*(1-F)})`,W.fillRect(Q*(0.6+(X()-0.5)*(0.12+F)),q,Q*(0.03+0.1*X()),1)}}else if(J==="hills")W.fillStyle=H([[0,"#7fa3c4"],[0.5,"#d6dfe2"],[1,"#e6e2d4"]]),W.fillRect(0,0,Q,$),G(0.6,0.34,"#8fa7b7"),W.fillStyle="rgba(230,235,234,.5)",W.fillRect(0,$*0.45,Q,$*0.25),G(0.72,0.22,"#5f7f82"),G(0.88,0.16,"#38564c"),G(1.02,0.14,"#1e3329");else if(J==="leaf"){W.fillStyle="#24382b",W.fillRect(0,0,Q,$);for(let N=0;N<26;N++){W.save(),W.translate(X()*Q,X()*$),W.rotate(X()*6.3);let q=Q*(0.16+0.2*X()),F=W.createLinearGradient(0,-q*0.3,0,q*0.3),M=90+X()*80;F.addColorStop(0,`rgb(${M*0.62} ${M} ${M*0.5})`),F.addColorStop(1,`rgb(${M*0.3} ${M*0.55} ${M*0.34})`),W.fillStyle=F,W.beginPath(),W.moveTo(-q,0),W.quadraticCurveTo(0,-q*0.55,q,0),W.quadraticCurveTo(0,q*0.55,-q,0),W.fill(),W.restore()}U(Q*0.25,$*0.15,Q*0.7,"rgba(255,246,205,.38)")}let E=W.getImageData(0,0,Q,$);for(let N=0;N<E.data.length;N+=4){let q=(X()-0.5)*13;E.data[N]+=q,E.data[N+1]+=q,E.data[N+2]+=q}return W.putImageData(E,0,0),wW[Z]=`url(${K.toDataURL("image/jpeg",0.9)})`}var GD=()=>P("i.lights3",{"aria-hidden":"true"},P("i"),P("i"),P("i")),a$=()=>P("i.gap"),i9=(J,Q,$,Z,...K)=>({kind:J,w:Q,h:$,el:P("section.pane."+J,{"aria-hidden":"true"},P("header",{},GD(),Z),P("div.inside",{},K))}),j7=(J)=>{return J.classList.add("fresh"),J},VX={"Blue Air":["#1457c7","M3 14c6 1 9-3 18-8-3 8-9 13-18 11Z"],Northline:["#c8102e","M4 17 12 6l8 11h-4.5L12 12l-3.5 5Z"],Vela:["#0b7d6e","M12 4v13H4ZM13.5 8v9H20Z"]},ND=(J)=>P("i.airline",{html:`<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="${VX[J][0]}"/><path d="${VX[J][1]}" fill="#fff" transform="translate(3.600 3.600) scale(.7)"/></svg>`}),i8=(J,...Q)=>P("div.top",{},P("b",{},J),Q),ED=(J,Q)=>`<svg viewBox="0 0 80 80"><ellipse cx="40" cy="71" rx="19" ry="3.5" fill="#000" opacity=".16"/><path d="${J}" fill="${Q}"/><path d="${J}" fill="url(#v)"/><defs><linearGradient id="v"><stop stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".30"/></linearGradient></defs></svg>`,BX={start:()=>[P("h5",{},"Favorites"),P("div.liked",{},[["News","#d9534a"],["Mail","#2f7cf0"],["Music","#8b5cf0"],["Recipes","#e8912d"],["Photos","#1fa968"]].map(([J,Q])=>P("span",{},P("i",{style:{background:Q}},J[0]),J)))],flights:()=>[i8("meridian",P("span.on",{},sJ("plane"),"Flights"),P("span",{},sJ("bed"),"Hotels")),P("div.rows",{},[["6:15","9:55","Northline",142],["9:40","13:20","Blue Air",118],["14:15","17:55","Blue Air",96],["20:45","0:25","Vela",88]].map(([J,Q,$,Z])=>P("p.row",{"data-key":J},ND($),P("span",{},P("b",{},`${J} – ${Q}`),P("small",{},$)),P("em",{},"€"+Z))))],hotels:()=>[i8("meridian",P("span",{},sJ("plane"),"Flights"),P("span.on",{},sJ("bed"),"Hotels")),P("div.stays",{},[["Hôtel du Quai","8.9",128],["Maison Lune","8.6",114],["Le Petit Pont","8.2",97]].map(([J,Q,$],Z)=>P("figure",{"data-key":J},P("i.photo",{style:{"background-image":`url(assets/room-${Z+1}.webp)`}}),P("b",{},J),P("span",{},P("u",{},Q),P("em",{},"€"+$)))))],louvre:()=>[i8("Louvre",P("span",{},"Visit"),P("span",{},"Works")),P("h5",{},"Opening hours"),P("div.hours",{},[["Wednesday","9:00 – 21:00"],["Thursday","9:00 – 18:00"],["Friday","9:00 – 21:00"],["Saturday","9:00 – 18:00"]].map(([J,Q])=>P("p",{"data-key":J},J,P("b",{},Q))))],train:()=>[i8("lignes",P("span.on",{},"Trains")),P("h5",{},"Paris to Versailles"),P("div.way",{"data-key":"way"},P("b",{},"Paris"),P("i.rail",{},P("em",{},"RER C, 40 min")),P("b",{},"Versailles")),P("div.hours",{},[["9:12","9:52"],["9:42","10:22"]].map(([J,Q])=>P("p",{"data-key":J},J,P("b",{},Q))))],dentist:()=>[P("div.hero",{},P("small",{},"Family dentist since 1998"),P("h5",{},"Bright Street Dental"),P("p",{"data-key":"hours"},P("i.dot"),"Open today until 19:00"),P("button.main",{"data-key":"book",tabindex:-1},"Book online"))],kinds:()=>[i8("Bright Street Dental",P("span.count",{},"1 of 3")),P("div.rows",{},[["Check-up","30 min"],["Cleaning","45 min"],["Toothache","20 min"]].map(([J,Q])=>P("p.row.pick",{"data-key":J},P("i.radio"),P("b",{},J),P("em",{},Q))))],times:()=>[i8("Bright Street Dental",P("span.count",{},"2 of 3")),P("div.times",{},[["Mon","9:20","11:00"],["Tue","10:40","17:30"],["Wed","8:40","17:10"],["Thu","12:00","17:40"],["Fri","9:00"]].map(([J,...Q])=>P("div",{},P("small",{},J),Q.map(($)=>P("i",{"data-key":`${J} ${$}`,"data-late":parseInt($)>=17||null},$)))))],form:()=>[i8("Bright Street Dental",P("span.count",{},"3 of 3")),P("div.form",{},[["name","Name"],["phone","Phone"],["why","Reason"]].map(([J,Q])=>P("label",{},Q,P("i.field",{"data-key":J}))),P("button.main",{"data-key":"press",tabindex:-1},"Book"))],booked:(J)=>[P("div.hero.good",{},P("i.tick",{},sJ("check")),P("h5",{},"You're booked in"),P("p",{"data-key":"when"},J),P("small",{},"Check-up, Bright Street Dental"))],shop:()=>[P("div.shop",{},P("div.top",{},P("b",{},"Loom & Clay"),P("span",{},"Vases"),P("span",{},"Bowls"),P("i.moon",{"data-key":"moon"},fJ("moon"))),P("div.goods",{},[["M29 12h22c-1 9 13 17 13 34 0 15-9 25-24 25s-24-10-24-25c0-17 14-25 13-34Z","#c26e4a","Terra",48],["M33 10h14v16c12 6 15 15 13 27-2 11-9 18-20 18s-18-7-20-18c-2-12 1-21 13-27Z","#6f8a7a","Sage",62],["M24 24c0-9 32-9 32 0 2 16 6 20 5 31-1 10-10 16-21 16s-20-6-21-16c-1-11 3-15 5-31Z","#d8c5a2","Sand",39]].map(([J,Q,$,Z])=>P("figure",{},P("i",{html:ED(J,Q)}),P("b",{},$),P("em",{},"€"+Z)))))],merge:()=>[i8("code.example",P("span",{},"shop")),P("div.pull",{},P("h5",{},"Dark mode"),P("p",{},P("u",{},"Open"),"dark-mode into main"),P("p.ok",{"data-key":"checks"},sJ("check"),P("b",{},"42 of 42 tests pass")),P("p.ok",{},sJ("check"),P("b",{},"3 commits, 4 files")))]};function OQ(){let J=P("span",{},"Search"),Q=P("div.page",{},BX.start()),$=i9("web",440,306,P("div.where2",{},sJ("lock"),J),Q),Z=(K)=>Q.querySelector(`[data-key="${K}"]`);return Object.assign($,{find:Z,page:Q,go(K,W,...H){return J.textContent=K,$.el.dataset.page=W,Q.replaceChildren(...BX[W](...H)),Q.classList.remove("comes"),Q.offsetWidth,Q.classList.add("comes"),Q.firstChild},pick(K){Q.querySelector(".picked")?.classList.remove("picked");let W=Z(K);return W.classList.add("picked"),W},only(K){for(let W of Q.querySelectorAll(K))W.classList.add("out")},dark(K){Q.querySelector(".shop").classList.toggle("dark",K)}})}function r$(J,Q,$=[]){let Z=Q.map(([G,E])=>P("div.day",{},P("small",{},G),P("b",{},E),P("i.track"))),K=P("div.all2"),W=P("div.grid2",{},Z),H=i9("cal2",440,306,[P("b",{},J),a$(),P("span.week",{},"Week")],W,K),U=(G)=>(G-8)/12*100,Y=(G)=>`${Math.floor(G)}:${String(Math.round(G%1*60)).padStart(2,"0")}`,X=Object.assign(H,{cols:Z,add(G,E,N,q,F="blue",M=!0){let D=P("div.what",{"data-tone":F,style:{top:U(E)+"%","--high":(N-E)/12*100+"%"}},P("b",{},q),N-E>1.6?P("small",{},Y(E)):null);return Z[G].lastChild.append(D),M?j7(D):D},long(G,E,N){let q=P("div.whole2",{style:{"--from":G,"--many":E}},N);return K.append(q),W.classList.add("down"),j7(q)},light(G,E="lit2"){return Z.forEach((N,q)=>N.classList.toggle(E,G.includes(q))),Z[G[0]]}});for(let G of $)X.add(...G,!1);return X}function IX(J){let Q=P("div.sheet2",{}),$=i9("note2",340,316,[sJ("ticks"),a$(),sJ("compose")],Q),Z=Object.assign($,{page:Q,clear(){Q.replaceChildren()},title(K=""){let W=P("h5",{},K);return Q.append(W),W},line(K,W=""){let H=P("p",{},K?P("em",{},K):P("i.bullet"),P("span",{},W));return Q.append(H),Q.scrollTop=9999,H.lastChild}});if(J)Z.title(J[0]),J.slice(1).forEach((K)=>Z.line(null,K));return Z}function jW(J=[]){let Q=P("div.todo"),$=P("em"),Z=i9("rem2",340,226,null,P("h5",{},"Reminders",$),Q),K=Object.assign(Z,{add(W,H,U=!0){let Y=P("p",{},P("i.ring2"),P("span",{},P("b",{},W),P("small",{},H)));return Q.append(Y),$.textContent=Q.childElementCount,Q.scrollTop=9999,U?j7(Y):Y}});for(let W of J)K.add(...W,!1);return K}var qD='<svg viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"><path d="m1 5.800 3.300 3.5L10.500 1.700M8 9.200 14.600 1.700"/></svg>';function vW(J,Q=[]){let $=P("div.talk2"),Z=P("span.write2",{},P("i.type2")),K=P("i.go2",{},sJ("send")),W=i9("chat2",370,372,[P("i.face2",{style:{"background-image":L6("sea")}}),P("span",{},P("b",{},J),P("small",{},"online")),a$(),sJ("video"),sJ("call")],$,P("div.foot2",{},Z,K)),H=(U,Y,X)=>{let G=P("p",{"data-side":U},Y,P("small",{},X,U==="out"?P("i",{html:qD}):null));return $.append(G),G};for(let U of Q)H(...U);return Object.assign(W,{go:K,box:Z,say:(...U)=>j7(H(...U)),put(U){return Z.firstChild.textContent=U,W.el.classList.toggle("typed",!!U),Z}})}function PX(J){let Q=P("div.lines2"),$=i9("term",450,300,P("b",{},J),Q);return Object.assign($,{page:Q,line(Z,K="",W=""){let H=P("p",{"data-tone":K},W?P("i",{},W):null,P("span",{},Z));return Q.append(H),Q.scrollTop=9999,H.lastChild}})}function zX(){let J=P("b"),Q=P("span.sum"),$=P("div.lines2"),Z=i9("term.edit",450,300,[J,a$(),Q],$);return Object.assign(Z,{page:$,file(K,W,H){return J.textContent=K,Q.replaceChildren(P("i",{"data-tone":"good"},"+"+W),H?P("i",{"data-tone":"bad"},"−"+H):""),$.replaceChildren(),J},line(K,W=""){let H=P("p",{"data-tone":W},P("i",{},W==="good"?"+":W==="bad"?"−":""),P("span",{},K));return $.append(H),H.lastChild}})}function CX(){let J=P("div.todo"),Q=i9("rem2.check2",340,226,null,P("h5",{},"Tests"),J);return Object.assign(Q,{add($,Z){let K=P("p",{"data-good":String(Z)},P("i.ring2",{},fJ(Z?"check":"cross")),P("span",{},P("b",{},$)));return J.append(K),j7(K)},clear(){J.replaceChildren()}})}function _X(){let J=P("div.person"),Q=i9("who2",340,240,null,P("div.find2",{},sJ("search"),P("i.type2")),J);return Object.assign(Q,{card:J,seek($){return Q.el.querySelector(".type2").textContent=$,J},show($,Z,K){let W=P("div",{},P("i.face2.big2",{style:{"background-image":L6("hills")}}),P("b",{},$),P("small",{},Z),P("small.mail",{},K));return J.replaceChildren(W),j7(W)}})}function AX(){let J=P("p.link"),Q=i9("call2",350,236,P("b",{},"Call"),P("div.two",{},P("i.face2.big2",{style:{"background-image":L6("hills")}}),P("i.face2.big2.me2",{},"You")),J);return Object.assign(Q,{link:J,make($){return J.replaceChildren(sJ("video"),$),j7(J)}})}function kX(){let J=P("i.slot",{},"who"),Q=P("i.slot",{},"when"),$=i9("mem",440,270,[P("i.star2",{},fJ("star")),P("b",{},"Learned")],P("div.plan",{"data-key":"plan"},P("p",{},"Set up a meeting with ",J," on ",Q),P("small",{},"Learned on 12 February. 8 steps, no AI")),P("div.plan.old",{},P("p",{},"WhatsApp ",P("i.slot",{},"who"),": ",P("i.slot",{},"what"))),P("div.plan.old",{},P("p",{},"Make a note: ",P("i.slot",{},"what"))));return Object.assign($,{plan:$.el.querySelector(".plan"),fill(Z,K){J.textContent=Z,Q.textContent=K;for(let W of[J,Q])W.classList.add("full");return $.el.querySelector(".plan").classList.add("picked"),J}})}var P0=(J,Q,$,Z,K,W={})=>({app:J,on:Q,words:$,see:Z,act:K,...W}),b9=(J,Q)=>({app:"you",on:"phone",words:Q.words??J,ask:{line:J,...Q},see:Q.see??(($)=>$===!1?"You said no":"You said yes")}),DD=[["Wed","3"],["Thu","4"],["Fri","5"],["Sat","6"],["Sun","7"]],TX=[["Mon","8"],["Tue","9"],["Wed","10"],["Thu","11"],["Fri","12"]],o8=(J)=>J.said.flight??"9:40",jX=(J)=>o8(J)==="9:40"?"13:20":"17:55",x9=(J)=>J.said.visit??"Wed 17:10",SX=(J)=>{let[Q,$]=J.split(":").map(Number);return Q+$/60},OD=(J)=>["Mon","Tue","Wed","Thu","Fri"].indexOf(x9(J).slice(0,3)),RQ=(J)=>({Mon:"Monday",Tue:"Tuesday",Wed:"Wednesday",Thu:"Thursday",Fri:"Friday"})[J],v7=(J)=>x9(J).slice(4),wX=(J)=>v7(J)==="17:10"?"16:45":"17:15",yW=(J)=>`Paris, 3 to 7 March! I land at ${jX(J)}. Coming?`,fW=(J)=>`Dentist on ${RQ(x9(J).slice(0,3))}, so I'm home at ${v7(J)==="17:10"?"six":"half past six"}.`,U8=[{id:"france",name:"France vacation",short:"France",from:"mac",said:"Plan our France vacation, 3 to 7 March, and tell Maya.",truth:"Made-up example. This is new, and not tried with real apps yet.",end:(J)=>J.said.maya===!1?"France is planned. Maya doesn't know yet":"France is planned, and Maya knows",cards:()=>({web:[OQ(),"A"],cal:[r$("March",DD,[[1,17,18,"Call","gray"]]),"B"],note:[IX(["Shopping","Coffee beans","Lemons","Light bulbs"]),"C"],todo:[jW([["Water the plants","Today"]]),"D"],chat:[vW("Maya",[["in","Any plans for March?","9:02"]]),"E"]}),steps:[P0("browser","web","Search flights to Paris","4 found",async(J)=>{J.web.go("meridian.example/flights","flights"),await J.nap(420)}),P0("browser","web","Compare times and prices","2 fit your day",async(J)=>{for(let Q of["9:40","14:15"])await J.touch(J.web.find(Q),{press:!1,long:300}),J.web.find(Q).classList.add("good");J.web.only(".row:not(.good)")}),Object.assign(b9("Which flight to Paris?",{words:"Which flight?",text:"Wednesday, 3 March",options:[["9:40","Blue Air, €118"],["14:15","Blue Air, €96"]],key:"flight",see:(J)=>`You said ${J}`}),{take:!0}),P0("browser","web",(J)=>`Pick the ${o8(J)}`,"Picked, not booked",async(J)=>{await J.touch(J.web.find(o8(J))),J.web.pick(o8(J))}),P0("browser","web","Search hotels by the Seine","3 found",async(J)=>{J.web.go("meridian.example/hotels","hotels"),await J.nap(420)}),Object.assign(b9("Which hotel?",{text:"Five nights by the Seine",options:[["Hôtel du Quai","8.9, €128"],["Maison Lune","8.6, €114"]],key:"hotel",see:(J)=>J}),{}),P0("browser","web",(J)=>`Save ${J.said.hotel??"Hôtel du Quai"}`,"On your list",async(J)=>{let Q=J.said.hotel??"Hôtel du Quai";await J.touch(J.web.find(Q)),J.web.pick(Q)}),P0("calendar","cal","Check your five days","One call, on Thursday",async(J)=>{for(let Q=0;Q<5;Q++)J.cal.light([Q]),await J.nap(90);J.cal.light([])}),P0("calendar","cal","Block the five days","Wednesday to Sunday",async(J)=>{await J.touch(J.cal.long(0,5,"France"))}),P0("calendar","cal","Add the flight out",(J)=>`3 March, ${o8(J)}`,async(J)=>{let Q=SX(o8(J));await J.touch(J.cal.add(0,Q,Q+3.6,"To Paris"))}),P0("calendar","cal","Add the flight home","7 March, 16:30",async(J)=>{await J.touch(J.cal.add(4,16.5,20,"Home"))}),P0("browser","web","Look up the Louvre","Thursday from 9:00",async(J)=>{J.web.go("louvre.example","louvre"),await J.nap(300),await J.touch(J.web.find("Thursday"),{press:!1}),J.web.pick("Thursday")}),P0("calendar","cal","Louvre on Thursday","4 March, 9:00",async(J)=>{await J.touch(J.cal.add(1,9,12.5,"Louvre","gold"))}),P0("browser","web","Find a train to Versailles","9:12, 40 minutes",async(J)=>{J.web.go("lignes.example","train"),await J.nap(300),await J.touch(J.web.find("9:12"),{press:!1}),J.web.pick("9:12")}),P0("calendar","cal","Versailles on Friday","5 March, 9:12",async(J)=>{await J.touch(J.cal.add(2,9.2,14,"Versailles","green"))}),P0("notes","note","Make a new note","It is empty",async(J)=>{await J.touch(J.note.el.querySelector("header .ic:last-child")),J.note.clear();let Q=J.note.title();await J.type("France, 3 to 7 March",($)=>Q.textContent=$)}),P0("notes","note","Write a plan for each day","5 days in the note",async(J)=>{for(let[Q,$]of[["Wed",`Land at ${jX(J)}, walk by the river`],["Thu","The Louvre at 9"],["Fri","Versailles by train"],["Sat","Bikes, then dinner"],["Sun","Market, home at 16:30"]]){let Z=J.note.line(Q);await J.type($,(K)=>Z.textContent=K,9)}},{long:!0}),P0("notes","note","Read it once more","All 5 are right",async(J)=>{for(let Q of J.note.page.querySelectorAll("p"))Q.classList.add("read"),await J.nap(90)}),P0("reminders","todo","Remind you of the passport","20 February",async(J)=>{await J.touch(J.todo.add("Check the passport","20 February"))}),P0("reminders","todo","Remind you to check in","2 March",async(J)=>{await J.touch(J.todo.add("Check in online","2 March"))}),P0("maps","phone","Save the map of Paris","It works offline",async(J)=>{J.phone.open("maps"),J.phone.map("paris"),await J.nap(500),await J.touch(J.phone.save),await J.phone.fill(J,"Paris is saved")}),P0("clock","phone","Set an alarm for the flight",(J)=>o8(J)==="9:40"?"3 March, 6:15":"3 March, 9:30",async(J)=>{J.phone.open("clock"),await J.nap(420),await J.touch(J.phone.alarm(o8(J)==="9:40"?"6:15":"9:30","3 March, flight to Paris"))}),P0("weather","phone","Look at the weather","11 degrees, rain on Friday",async(J)=>{J.phone.open("weather"),await J.nap(900)}),P0("reminders","todo","Add: pack an umbrella","2 March",async(J)=>{await J.touch(J.todo.add("Pack an umbrella","2 March"))}),P0("whatsapp","chat","Open Maya's chat","The title says Maya",async(J)=>{await J.touch(J.chat.el.querySelector("header b"),{press:!1})}),P0("whatsapp","chat","Write the message","The box says exactly that",async(J)=>{await J.touch(J.chat.box),await J.type(yW(J),(Q)=>J.chat.put(Q),14)},{long:!0}),b9("Send this to Maya?",{text:(J)=>yW(J),yes:"Send",key:"maya",no:{skip:1,words:"The message wasn't sent"}}),P0("whatsapp","chat","Send it, once","It is in the chat",async(J)=>{await J.touch(J.chat.go),J.chat.put(""),J.chat.say("out",yW(J),"9:14")})]},{id:"dentist",name:"Dentist appointment",short:"Dentist",from:"phone",away:!0,said:"Book me a dentist appointment next week, after five.",truth:"Made-up example. This is new, and not tried with real apps yet.",end:(J)=>J.said.book===!1?"Nothing was booked":`You're booked in for ${RQ(x9(J).slice(0,3))} at ${v7(J)}`,cards:()=>({web:[OQ(),"A"],cal:[r$("March",TX,[[0,9,10,"Team","gray"],[1,18,19.5,"Football","green"],[2,10,11,"Call","gray"],[3,14,15,"Review","gray"]]),"B"],todo:[jW([["Buy bread","Today"]]),"D"],chat:[vW("Sam",[["in","Dinner on Wednesday?","8:40"]]),"E"]}),steps:[P0("calendar","cal","Look at your next week","4 evenings are free",async(J)=>{for(let Q=0;Q<5;Q++)J.cal.light([Q]),await J.nap(100);J.cal.light([0,2,3,4]),await J.nap(260),J.cal.light([])}),P0("browser","web","Find your dentist","Bright Street Dental",async(J)=>{J.web.go("brightstreet.example","dentist"),await J.nap(420)}),P0("browser","web","Check that it is open","Until 19:00",async(J)=>{await J.touch(J.web.find("hours"),{press:!1})}),P0("browser","web","Open the online booking","It asks for a reason",async(J)=>{await J.touch(J.web.find("book")),J.web.go("brightstreet.example/book","kinds")}),P0("browser","web","Choose a check-up","30 minutes",async(J)=>{await J.touch(J.web.find("Check-up")),J.web.pick("Check-up")}),P0("browser","web","Read the free times","9 found",async(J)=>{J.web.go("brightstreet.example/times","times"),await J.nap(480)}),P0("browser","web","Keep those after five","3 left",async(J)=>{await J.nap(160),J.web.only(".times i:not([data-late])"),await J.nap(300)}),P0("calendar","cal","Compare them with your week","Football on Tuesday",async(J)=>{J.cal.light([1]),await J.touch(J.cal.cols[1].querySelector(".what"),{press:!1}),J.web.find("Tue 17:30").classList.add("out"),J.cal.light([])}),b9("Which time is better?",{words:"Which time?",text:"Both are free in your calendar",options:[["Wed 17:10","10 March"],["Thu 17:40","11 March"]],key:"visit",see:(J)=>`You said ${J}`}),P0("browser","web",(J)=>`Take ${x9(J)}`,"It is still free",async(J)=>{await J.touch(J.web.find(x9(J))),J.web.pick(x9(J))}),P0("browser","web","Fill in your name","Alex Morgan",async(J)=>{J.web.go("brightstreet.example/details","form");let Q=J.web.find("name");await J.touch(Q),await J.type("Alex Morgan",($)=>Q.textContent=$)}),P0("browser","web","Fill in your number","555 0134",async(J)=>{let Q=J.web.find("phone");await J.touch(Q),await J.type("555 0134",($)=>Q.textContent=$)}),P0("browser","web","Fill in the reason","Check-up",async(J)=>{let Q=J.web.find("why");await J.touch(Q),await J.type("Check-up, no pain",($)=>Q.textContent=$)}),P0("browser","web","Read the form once more","All 3 are right",async(J)=>{for(let Q of["name","phone","why"])J.web.find(Q).classList.add("good"),await J.nap(140)}),b9("Book this?",{text:(J)=>`Check-up at Bright Street Dental, ${RQ(x9(J).slice(0,3))} at ${v7(J)}`,yes:"Book",key:"book",no:{skip:99,words:"Nothing was booked"}}),P0("browser","web","Press Book, once","The page changed",async(J)=>{await J.touch(J.web.find("press")),J.web.go("brightstreet.example/done","booked",`${RQ(x9(J).slice(0,3))}, ${x9(J).startsWith("Wed")?10:11} March, ${v7(J)}`)}),P0("browser","web","Read the confirmation",(J)=>`It says ${v7(J)}`,async(J)=>{await J.touch(J.web.find("when"),{press:!1})}),P0("calendar","cal","Put it in your calendar",(J)=>x9(J),async(J)=>{let Q=SX(v7(J));await J.touch(J.cal.add(OD(J),Q,Q+1,"Dentist","red"))}),P0("reminders","todo","Remind you when to leave",(J)=>`At ${wX(J)}`,async(J)=>{await J.touch(J.todo.add("Leave for the dentist",`${RQ(x9(J).slice(0,3))}, ${wX(J)}`))}),P0("maps","phone","Get the way there","18 minutes on foot",async(J)=>{J.phone.open("maps"),J.phone.map("clinic"),await J.nap(500),await J.touch(J.phone.save),await J.phone.fill(J,"18 min on foot")}),P0("whatsapp","chat","Open Sam's chat","The title says Sam",async(J)=>{await J.touch(J.chat.el.querySelector("header b"),{press:!1})}),P0("whatsapp","chat","Write the message","The box says exactly that",async(J)=>{await J.touch(J.chat.box),await J.type(fW(J),(Q)=>J.chat.put(Q),14)},{long:!0}),b9("Send this to Sam?",{text:(J)=>fW(J),yes:"Send",key:"sam",no:{skip:1,words:"The message wasn't sent"}}),P0("whatsapp","chat","Send it, once","It is in the chat",async(J)=>{await J.touch(J.chat.go),J.chat.put(""),J.chat.say("out",fW(J),"9:21")})]},{id:"claude",name:"Claude Code, from the kitchen",short:"Claude Code",from:"mac",said:"Let Claude Code add a dark mode to my shop. Ask me on my iPhone.",truth:"Not built yet, but this is the plan. Today Friday can only start Claude Code, and that isn't checked for real.",end:(J)=>J.said.push===!1?"Dark mode is ready. It stays on your Mac":"Dark mode is ready for review",cards:()=>({term:[PX("shop"),"A"],code:[zX(),"B"],test:[CX(),"D"],web:[OQ(),"E"]}),steps:[P0("terminal","term","Open the shop's folder","14 files",async(J)=>{let Q=J.term.line("","","$");await J.type("cd ~/work/shop",($)=>Q.textContent=$)}),P0("terminal","term","Start Claude Code","It is ready",async(J)=>{let Q=J.term.line("","","$");await J.type("claude",($)=>Q.textContent=$),await J.nap(200),J.term.line("Ready","dim")}),P0("terminal","term","Tell it what you want","It started",async(J)=>{let Q=J.term.line("","you","›");await J.type("Add a dark mode to the shop",($)=>Q.textContent=$)}),P0("terminal","term","Claude reads the code","14 of 14 files",async(J)=>{let Q=J.term.line("Reading 0 of 14","dim");for(let $=1;$<=14;$++)Q.textContent=`Reading ${$} of 14`,await J.nap(42)}),P0("terminal","term","Claude makes a plan","3 changes",async(J)=>{for(let Q of["Colors in one place","A switch in the header","It remembers your choice"])J.term.line(Q,"plan","•"),await J.nap(170)}),Object.assign(b9("Is this plan fine?",{text:"Colors in one place, a switch in the header, and it remembers your choice",yes:"Start",no:{skip:99,words:"Claude Code stopped. Nothing changed"},key:"plan"}),{take:!0}),b9("May Claude run this?",{code:"git switch -c dark-mode",yes:"Allow",no:{skip:99,words:"Claude Code stopped. Nothing changed"},key:"branch"}),P0("terminal","term","Make a branch for it","dark-mode",async(J)=>{J.term.line("git switch -c dark-mode","","$"),await J.nap(200),J.term.line("On branch dark-mode","good","✓")}),P0("code","code","Put the colors in one place","colors.css, 18 lines",async(J)=>{J.code.file("colors.css",18,6);for(let[Q,$]of[[":root {",""],["  --page: white;","bad"],["  --page: light-dark(white, #15171c);","good"],["  --words: light-dark(#1b1d22, #eee);","good"],["}",""]]){let Z=J.code.line("",$);await J.type(Q,(K)=>Z.textContent=K,5)}},{long:!0}),P0("code","code","Add the switch","header.js, 24 lines",async(J)=>{J.code.file("header.js",24,0);for(let[Q,$]of[["<header>",""],["  <Moon onClick={turn} />","good"],["</header>",""]]){let Z=J.code.line("",$);await J.type(Q,(K)=>Z.textContent=K,6)}}),P0("code","code","Remember the choice","settings.js, 9 lines",async(J)=>{J.code.file("settings.js",9,1);for(let[Q,$]of[['const saved = read("look");',"good"],["page.dataset.look = saved;","good"]]){let Z=J.code.line("",$);await J.type(Q,(K)=>Z.textContent=K,6)}}),b9("May Claude run this?",{code:"npm test",yes:"Allow",no:{skip:99,words:"Claude Code stopped before the tests"},key:"test"}),P0("terminal","term","Run the tests","40 of 42 pass",async(J)=>{J.term.line("npm test","","$");let Q=J.term.line("0 of 42","dim");for(let $=3;$<=42;$+=3)Q.textContent=`${$} of 42`,await J.nap(36)}),P0("code","test","Read what failed","2 failed",async(J)=>{J.test.add("The switch works",!0),await J.nap(160),J.test.add("Prices are readable",!1),await J.nap(160),await J.touch(J.test.add("Links are readable",!1),{press:!1})}),P0("code","code","Fix the two colors","colors.css, 2 lines",async(J)=>{J.code.file("colors.css",2,2);for(let[Q,$]of[["  --price: #7a7f8a;","bad"],["  --price: light-dark(#5b606b, #c3c9d6);","good"],["  --link: light-dark(#0a5bd3, #8ab8ff);","good"]]){let Z=J.code.line("",$);await J.type(Q,(K)=>Z.textContent=K,5)}}),P0("terminal","term","Run the tests again","42 of 42 pass",async(J)=>{let Q=J.term.line("0 of 42","dim");for(let $=3;$<=42;$+=3)Q.textContent=`${$} of 42`,await J.nap(30);Q.parentNode.dataset.tone="good",J.test.clear();for(let $ of["The switch works","Prices are readable","Links are readable"])J.test.add($,!0)}),P0("browser","web","Open the shop","It loads",async(J)=>{J.web.go("localhost:3000","shop"),await J.nap(420)}),P0("browser","web","Turn on the dark mode","It is dark",async(J)=>{await J.touch(J.web.find("moon")),J.web.dark(!0),await J.nap(420)}),b9("Does it look right?",{picture:()=>{let J=OQ();return J.go("localhost:3000","shop"),J.dark(!0),J.page},text:"The shop, a moment ago on your Mac",yes:"Looks good",noWords:"Not yet",no:{skip:99,words:"It stays on your Mac, not finished"},key:"look"}),P0("terminal","term","Save the work","3 commits",async(J)=>{for(let Q of["Colors in one place","A switch in the header","Remember the choice"])J.term.line(Q,"good","✓"),await J.nap(150)}),b9("May Claude upload it?",{code:"git push origin dark-mode",text:"To code.example/shop",yes:"Allow",no:{skip:2,words:"It stays on your Mac"},key:"push"}),P0("terminal","term","Upload the branch","It is there",async(J)=>{J.term.line("git push origin dark-mode","","$"),await J.nap(380),J.term.line("Uploaded","good","✓")}),P0("browser","web","Ask for a review","42 of 42 pass",async(J)=>{J.web.go("code.example/shop","merge"),await J.nap(300),await J.touch(J.web.find("checks"),{press:!1})}),P0("friday","phone","Tell you that it's ready","On your iPhone",async(J)=>{J.phone.open("friday"),J.phone.note("Dark mode is ready","3 commits, 42 tests pass"),await J.nap(1500)})]},{id:"learned",name:"Meeting, with no AI",short:"No AI",from:"mac",fast:!0,said:"Set up a meeting with the head of engineering on Thursday at 3.",truth:"Made-up example. Repeats without AI work today in WhatsApp and Notes, but the calendar isn't tried yet.",end:(J)=>J.said.send===!1?"It is in your calendar. Lena isn't invited":"Lena is invited. No AI was needed",cards:()=>({mem:[kX(),"A"],cal:[r$("March",TX,[[0,9,10,"Team","gray"],[1,11,12,"Lunch","green"],[3,10,11,"Review","gray"]]),"B"],who:[_X(),"D"],call:[AX(),"E"]}),steps:[P0("friday","mem","Find the steps it learned","Learned on 12 February",async(J)=>{await J.touch(J.mem.plan,{press:!1}),J.mem.fill("head of engineering","Thursday at 3")}),P0("contacts","who","Look up the head of engineering","Lena Vogt",async(J)=>{await J.type("head of engineering",(Q)=>J.who.seek(Q),8),J.who.show("Lena Vogt","Head of engineering","lena@example.com")}),P0("calendar","cal","Look at Thursday","15:00 is free",async(J)=>{J.cal.light([3]),await J.nap(260)}),P0("calendar","cal","Add the meeting","Thursday, 15:00",async(J)=>{J.cal.light([]),J.event=J.cal.add(3,15,16,"Lena"),await J.touch(J.event)}),P0("video","call","Make a link for the call","It works",async(J)=>{await J.touch(J.call.make("call.example/lena"))}),P0("calendar","cal","Put the link in","It is in the event",async(J)=>{await J.touch(J.event),J.event.classList.add("linked")}),b9("Send the invitation to Lena?",{text:"Thursday, 11 March, 15:00 to 16:00",yes:"Send",key:"send",no:{skip:1,words:"Lena wasn't invited"}}),P0("calendar","cal","Send it, once","Lena is invited",async(J)=>{await J.touch(J.event),J.event.classList.add("sent")})]}],y7=(J,Q)=>typeof J==="function"?J(Q):J;var RD=new Path2D(P9),V6=(J,Q=0,$=1)=>Math.min($,Math.max(Q,J));class f7{constructor({w:J,h:Q,gap:$,high:Z,size:K,big:W=K*2.3,dots:H=2}){this.el=P("canvas",{"aria-hidden":"true"}),this.pen=this.el.getContext("2d"),this.whole=P("i.zigzag",{},this.el),Object.assign(this,{w:J,h:Q,gap:$,high:Z,size:K,big:W,dots:H,at:0,want:0,from:0,lines:[],flash:0}),this.fit(J)}fit(J){let Q=this.pad=Math.round(this.big*1.7);this.w=J,this.el.width=Math.round((J+Q*2)*this.dots),this.el.height=Math.round((this.h+Q*2)*this.dots),this.el.style.width=J+Q*2+"px",this.el.style.height=this.h+Q*2+"px",this.el.style.margin=-Q+"px",this.key=""}y(J){return this.h/2+(J%2?-1:1)*this.high*(0.52+0.48*Math.abs(Math.sin(J*2.3+1)))}show(J,Q,$){if(J!==this.lines)this.lines=J,this.at=this.from=0,this.born=0;if(Q!==this.want&&Q>this.want)this.flash=1;if(this.want=Q,$)this.at=Q,this.born=1}draw(J){let{pen:Q,dots:$,w:Z,h:K,lines:W,gap:H}=this,U=W.length,Y=1-Math.exp(-J*9);if(this.at+=(this.want-this.at)*Y,Math.abs(this.want-this.at)<0.002)this.at=this.want;this.born=Math.min(1,(this.born??1)+J*1.3),this.flash*=Math.exp(-J*4);let X=(U-1)*H,G=Z-this.big*1.6,E=this.big*0.8,N=X<=G?(Z-X)/2-0:E-V6(this.at*H-G*0.5,0,X-G),q=[this.at.toFixed(3),this.born.toFixed(3),this.flash.toFixed(2),W.map((L)=>L.state[0]).join(""),q9.theme].join();if(q===this.key)return;this.key=q;let{pad:F}=this;if(Q.setTransform(1,0,0,1,0,0),Q.clearRect(0,0,this.el.width,this.el.height),Q.setTransform($,0,0,$,F*$,F*$),!U)return;let M=X9[q9.theme].light,D=(L)=>N+L*H,O=(L)=>V6(this.born*(U+6)-L,0,1),B=(L)=>X<=G?1:V6((L-2)/26)*V6((Z-2-L)/26);Q.lineCap="round";for(let L=0;L<U-1;L++){let V=O(L+1)*B(D(L+0.5));if(!V)continue;let z=V6(this.at-L),[C,R,I,k]=[D(L),this.y(L),D(L+1),this.y(L+1)];if(Q.lineWidth=Math.max(0.7,this.size*0.13),Q.strokeStyle=`rgb(255 255 255 / ${0.2*V})`,Q.beginPath(),Q.moveTo(C,R),Q.lineTo(I,k),Q.stroke(),z)Q.strokeStyle=YJ(M,0.85*V),Q.lineWidth=Math.max(1,this.size*0.17),Q.beginPath(),Q.moveTo(C,R),Q.lineTo(C+(I-C)*z,R+(k-R)*z),Q.stroke()}for(let L=0;L<U;L++){let V=W[L],z=O(L)*B(D(L));if(!z)continue;let C=D(L),R=this.y(L),I=V6(1-Math.abs(this.at-L))*(V.state==="wait"?0:1),k=V.app==="you",v=V.state==="skipped"?[0.6,0.64,0.72]:k?uJ.asks:M,w=v.map((y)=>y+(1-y)*(k?0.2:0.72));if(V.state==="wait"){Q.fillStyle=k?YJ(uJ.asks,0.62*z):`rgb(255 255 255 / ${0.42*z})`,Q.beginPath(),Q.arc(C,R,this.size*(k?0.21:0.16),0,7),Q.fill();continue}let h=this.size+(this.big-this.size)*I*(V.state==="done"&&this.at===this.want&&this.at===U-1?0.35:1);if(I>0.02){let y=h*(1.5+this.flash*1.4),x=Q.createRadialGradient(C,R,0,C,R,y);x.addColorStop(0,YJ(v,0.7*I*z)),x.addColorStop(0.35,YJ(v,0.22*I*z)),x.addColorStop(1,YJ(v,0)),Q.fillStyle=x,Q.beginPath(),Q.arc(C,R,y,0,7),Q.fill()}Q.save(),Q.translate(C,R),Q.scale(h/34,h/34),Q.translate(-17,-17),Q.fillStyle=YJ(w,z*(V.state==="skipped"?0.4:1)),Q.fill(RD),Q.restore()}}}var a8=290,yX=630.5,vX={light:[0.98,0.66,0.7],deep:[0.46,0.13,0.18]},bW='font-family="-apple-system, Inter, sans-serif"',MD={paris:`<rect width="290" height="631" fill="#eeebe2"/><path d="M0 0h130v150L40 200 0 160Z" fill="#cfe6bf"/><path d="M210 430h80v120l-60 30-50-60Z" fill="#cfe6bf"/><g stroke="#fff" fill="none"><path d="M-10 120 300 40M-10 250 300 170M-10 460 300 520M40-10 110 640M170-10 210 640M250-10 220 640" stroke-width="8"/><path d="M-10 180 300 100M-10 540 300 600M80-10 150 640M-10 60 300-20M130-10 180 640M-10 400 300 450" stroke-width="3.500"/></g><path d="M-20 390C60 400 70 300 140 290s90 60 170 10" stroke="#9fd0f5" stroke-width="32" fill="none"/><path d="M-10 330C90 330 120 220 300 230" stroke="#f8d680" stroke-width="7" fill="none"/><g ${bW} font-size="13" font-weight="500" fill="#5a6270"><text x="20" y="106">Montmartre</text><text x="184" y="372">Le Marais</text><text x="20" y="456">Saint-Germain</text></g><text x="106" y="256" font-size="27" font-weight="700" fill="#2b313c" ${bW}>Paris</text>`,clinic:`<rect width="290" height="631" fill="#eeebe2"/><path d="M150 60h160v130l-90 40-90-60Z" fill="#cfe6bf"/><g stroke="#fff" fill="none"><path d="M-10 150 300 210M-10 300 300 340M-10 430 300 470M50-10 30 640M150-10 130 640M240-10 236 640" stroke-width="13"/><path d="M-10 225 300 275M-10 370 300 400M100-10 80 640M196-10 186 640" stroke-width="5"/></g><path class="route" pathLength="1" d="M42 436 47 306 137 319 144 184 238 201" stroke="#1d7bf6" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" fill="none"/><circle cx="42" cy="436" r="10" fill="#1d7bf6" stroke="#fff" stroke-width="4"/><path d="M238 160a17 17 0 0 0-17 17c0 12 17 28 17 28s17-16 17-28a17 17 0 0 0-17-17Z" fill="#f0463c"/><circle cx="238" cy="177" r="6.500" fill="#fff"/><g ${bW} font-size="13.500" font-weight="600" fill="#3b4250"><text x="136" y="142">Bright Street</text><text x="136" y="158">Dental</text></g>`};function MQ(J,Q,$,Z){let K=typeof Q.text==="function"?Q.text($):Q.text,W=(U,Y,X,G)=>P("button",{class:G?"yes":"",onclick:()=>Z(U)},P("b",{},Y),X?P("small",{},X):null),H=Q.options?Q.options.map(([U,Y],X)=>W(U,U,Y,X===0)):[W(!0,Q.yes,null,!0),W(!1,Q.noWords??"Don't",null,!1)];return J.dataset.many=Q.options?"rows":"two",J.setAttribute("aria-label",Q.line),J.replaceChildren(...[P("div.over",{},P("i.istar",{},fJ("star")),"Friday asks"),P("h3",{},Q.line),Q.picture?P("div.shot",{},Q.picture()):null,Q.code?P("code",{},Q.code):null,K?P("p",{},K):null,P("div.foot",{},H)].filter(Boolean)),H[0]}class xW{constructor(){this.wall=g$(a8,631,vX.light,vX.deep,23,2),this.wall.className="wall",this.canvas=P("canvas.sky"),this.sky=new S7(this.canvas,a8,631),this.sky.weather="none",this.line=new f7({w:262,h:62,gap:17,high:12,size:12,big:34,dots:2.4}),this.time=P("b"),this.head=P("h3"),this.sub=P("p"),this.count=P("p.many"),this.home=P("div.app.fri2",{},this.canvas,P("div.head",{},this.head,this.sub),P("div.now2",{},this.count,this.line.whole)),this.mapbox=P("div.map"),this.find=P("span"),this.save=P("button.save",{tabindex:-1},P("i"),P("span")),this.list=P("div.alarms"),this.screens={friday:this.home,maps:P("div.app.maps",{},this.mapbox,P("div.find",{},fJ("search"),this.find),this.save),clock:P("div.app.clock",{},P("h4",{},"Alarms"),this.list),weather:P("div.app.sky2",{},P("h4",{},"Paris"),P("em",{},"11°"),P("p",{},"Partly cloudy"),P("div.days",{},[["Wed","sun",12],["Thu","sun",13],["Fri","rain",9],["Sat","sun",11],["Sun","sun",12]].map(([Q,$,Z])=>P("span",{"data-kind":$},Q,fJ($),P("b",{},Z+"°")))))},this.island=P("div.island",{"aria-hidden":"true"},P("i.istar",{},fJ("star")),P("b"),P("i.lens")),this.card=P("div.asks2",{role:"group"}),this.body=P("div.screen",{},Object.values(this.screens));for(let Q of Object.values(this.screens))Q.hidden=!0;this.el=P("div.ios",{},this.wall,this.body,P("div.status",{},this.time,P("span.gap"),P("i.bars",{},P("i"),P("i"),P("i"),P("i")),fJ("wifi"),P("i.battery",{},P("i"))),this.island,P("i.homebar"),this.card);let J=()=>this.time.textContent=new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"});J(),setInterval(J,5000),this.el.style.setProperty("--light",YJ(X9[q9.theme].light)),this.reset(),this.open("friday")}reset(){this.list.replaceChildren(),this.alarm("7:00","Weekdays",!1),this.said=null,this.save.removeAttribute("data-state")}open(J){if(this.now===J)return;let Q=this.screens[this.now],$=this.screens[J];if(this.now=J,this.el.dataset.app=J,$.hidden=!1,Q)Q.hidden=!0;if(Q&&!this.calm)$.animate(J==="friday"?[{opacity:0},{opacity:1}]:[{opacity:0,transform:"scale(.84)",borderRadius:"60px"},{opacity:1,transform:"none",borderRadius:"44px"}],{duration:360,easing:"cubic-bezier(.23,1,.32,1)"})}map(J){this.mapbox.innerHTML=`<svg viewBox="0 0 290 631" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${MD[J]}</svg>`,this.find.textContent=J==="paris"?"Paris":"Bright Street Dental",this.save.removeAttribute("data-state"),this.save.style.setProperty("--much",0),this.save.lastChild.textContent=J==="paris"?"Save this map":"Show the way",this.mapbox.dataset.kind=J,this.mapbox.classList.remove("lit")}async fill(J,Q){this.save.dataset.state="going",this.mapbox.classList.add("lit");for(let $=0;$<=10;$++)this.save.style.setProperty("--much",$/10),await J.nap(64);this.save.dataset.state="done",this.save.lastChild.textContent=Q}alarm(J,Q,$=!0){let Z=P("div.alarm",{},P("span",{},P("b",{},J),P("small",{},Q)),P("i.switch",{"aria-checked":String($)},P("i")));if(this.list.prepend(Z),$)Z.classList.add("fresh");return Z.lastChild}note(J,Q){this.said=[J,Q],this.head.textContent=J,this.sub.textContent=Q,this.sky.burst()}show(J){let Q=J.act?.from==="phone",$=J.phase==="asks",Z=$&&J.where==="phone",K=["done","stopped"].includes(J.phase);if(this.el.dataset.state=J.phase,this.el.classList.toggle("asking",Z),!Z)this.card.inert=!0;else this.card.inert=!1;if(($||K||J.phase==="hear"||J.phase==="think")&&this.now!=="friday")this.open("friday");let W=J.lines.length,H=J.lines.filter((X)=>X.state==="done").length,U=["work","asks","think","moves"].includes(J.phase)&&W>0;if(J.phase!=="work")this.said=null;if(!this.said)this.head.textContent=J.phase==="hear"?Q?J.heard||"I'm listening":"Your Mac listens":J.phase==="think"?"Thinking":K?J.words:U?J.step??"On your Mac":"Hey Friday",this.sub.textContent=J.phase==="hear"?Q?"I'm listening":"":U?J.where==="phone"?"On your iPhone":"On your Mac":K?"":"Say what you want";if(this.count.textContent=U||K?`${H} of ${W}`:"",this.home.classList.toggle("lists",U||K),this.sky.at=Z?{x:a8/2,y:152,size:150}:U||K?{x:a8/2,y:196,size:150}:{x:a8/2,y:228,size:190},this.sky.light=$?uJ.asks:J.phase==="done"?uJ.done:J.phase==="stopped"?uJ.stopped:X9[q9.theme].light,this.sky.energy={hear:1,think:0.7,work:0.5}[J.phase]??0.42,this.line.show(J.lines,Math.max(0,J.at),J.calm),J.phase==="done"&&this.was!=="done")this.sky.burst();this.was=J.phase;let Y=this.now!=="friday"&&U;this.island.dataset.wide=Y?"small":"",this.island.children[1].textContent=Y?`${H}/${W}`:""}draw(J){if(this.now==="friday"){if(this.sky.draw(J),this.home.classList.contains("lists"))this.line.draw(J)}}}class hW{constructor({clock:J,star:Q,phone:$,screen:Z,pill:K,deck:W,spots:H}){Object.assign(this,{clock:J,star:Q,phone:$,screen:Z,pill:K,deck:W,spots:H}),this.state={phase:"rest",act:U8[0],lines:[],at:-1,words:"",under:"",heard:"",step:"",where:"mac"},this.ears=[],this.away=!1,this.calm=!1,this.split=new s$(J,0),this.carry=new s$(J,0),this.share=0.42,this.card=P("div.asks2.desk",{role:"group"})}tell(J){Object.assign(this.state,J),this.state.calm=this.calm||this.clock.speed===1/0;for(let Q of this.ears)Q(this.state)}nap(J){return this.clock.nap(this.calm?Math.min(J,420):J,this.stop?.signal)}async start(J,Q=-1){this.stop?.abort();let $=this.stop=new AbortController,Z=U8[J];this.i=J,this.clock.speed=Q>=0?1/0:1,this.clock.runs=!0,this.star.hide(),this.deck.ask(null),this.answer=null;try{if(await this.run(Z,Q),await this.nap(this.calm?6000:4300),this.stop===$)this.start((J+1)%U8.length)}catch(K){if(!(K instanceof DQ))throw K}}async run(J,Q){let $=this.world={said:{},phone:this.phone,nap:(Y)=>this.nap(Y),touch:(Y,X)=>this.star.touch(Y,this.stop.signal,X),type:async(Y,X,G=22)=>{if(this.calm||this.clock.speed===1/0)return X(Y);for(let E=1;E<=Y.length;E++)X(Y.slice(0,E)),await this.nap(G)}};this.phone.reset();let Z=J.cards();for(let[Y,[X]]of Object.entries(Z))$[Y]=X;this.deck.deal(Z,this.calm||Q>=0);let K=J.steps.map((Y)=>({app:Y.app,words:"",state:"wait",see:""}));if(this.tell({phase:"hear",act:J,lines:[],at:-1,heard:"",words:"“Hey Friday”",under:J.from==="mac"?"You talk to your Mac":"You talk to your iPhone",where:J.from,step:""}),J.away)await this.take();else if(this.away)await this.bring();else await this.nap(500);let W=J.said.split(" ");this.want(J.away?0.47:this.share),this.tell({phase:"hear",words:"I'm listening",under:J.from==="mac"?"You talk to your Mac":"You talk to your iPhone"});for(let Y=1;Y<=W.length;Y++)this.tell({heard:W.slice(0,Y).join(" ")}),await this.nap(J.fast?92:118);await this.nap(420),this.tell({phase:"think",lines:K,at:-1,words:J.fast?"I know this one":"Thinking once",under:J.fast?"No AI, no waiting":`${K.length} steps`}),await this.nap(J.fast?520:1250),this.star.show(this.spots.pill);let H="done",U=0;for(let Y=0;Y<J.steps.length;Y++){if(Y===Q)this.clock.speed=1,this.star.hide(),this.star.show(this.spots.pill);let X=J.steps[Y],G=K[Y];if(U>0){U--,G.state="skipped",G.words=y7(X.words,$);continue}if(X.take&&!this.away)await this.take();if(G.words=y7(X.words,$),G.state=X.ask?"asks":"going",X.ask){if(await this.ask(X,G,Y,$)===!1){if(U=X.ask.no.skip,U>90)H="stopped"}}else await this.do_(X,G,Y,$,J);if(this.clock.speed===1/0&&Q===Y)this.clock.speed=1}if(this.clock.speed=1,this.star.hide(),this.deck.focus(null),this.tell({phase:H,at:K.length-1,words:J.end($),under:H==="stopped"?"Friday stopped where you said no":`${K.filter((Y)=>Y.state==="done").length} steps, each one checked`,step:""}),this.away)await this.nap(2300),await this.bring(!0)}async do_(J,Q,$,Z,K){let W=J.on==="phone",H=K.fast?0.52:1;if(this.want(W?0.47:0.4),!W){if(this.deck.focus(J.on),this.phone.now!=="friday"&&this.phone.now)this.phone.open("friday")}if(this.tell({phase:"work",at:$,words:Q.words,step:Q.words,where:W?"phone":"mac",under:`Step ${$+1} of ${this.state.lines.length}`}),!W)await this.star.touch(Z[J.on].el.querySelector("header"),this.stop.signal,{press:!1,long:(this.last===J.on?260:600)*(K.fast?0.7:1),arc:this.last===J.on?0.1:0.24});else if(this.last!=="phone")await this.star.touch(this.spots.phone,this.stop.signal,{press:!1,long:760,arc:0.12});this.last=J.on,await J.act(Z),Q.see=y7(J.see,Z),Q.state="done",this.tell({under:Q.see}),await this.nap((J.long?420:330)*H)}async ask(J,Q,$,Z){let K=J.ask,W=this.away;this.want(0.47);let H=new Promise((E)=>this.answer=(N)=>{if(this.answer=null,!this.clock.runs)this.pause(!1);E(N)});if(W)this.deck.focus(null);let U=W?MQ(this.phone.card,K,Z,(E)=>this.answer?.(E)):MQ(this.card,K,Z,(E)=>this.answer?.(E));if(!W)this.deck.ask(this.card);this.tell({phase:"asks",at:$,words:Q.words,step:Q.words,where:W?"phone":"mac",under:W?"Waiting for you, on your iPhone":"Waiting for you",asked:K.line}),this.last="phone";let Y=(W?this.phone.card:this.card).querySelector(".over");await this.star.touch(Y,this.stop.signal,{press:!1,long:820,arc:0.12}),this.star.hide();let X=(async()=>{if(await this.nap(K.picture?3600:2700),!this.answer)return;return this.star.show(Y),await this.star.touch(U,this.stop.signal,{long:420}),K.options?K.options[0][0]:!0})(),G=await Promise.race([H,X.then((E)=>E===void 0?H:E)]);if(this.answer=null,K.key)Z.said[K.key]=G;if(Q.see=J.see(G),Q.state=G===!1?"skipped":"done",G===!1)Q.words=K.no.words;if(!W)this.deck.ask(null);this.star.show(U),this.tell({phase:"work",under:Q.see,words:G===!1?K.no.words:Q.words,step:Q.words}),await this.nap(420)}want(J){if(this.away&&this.shared!==J)this.shared=J,this.aims?.()}async take(){this.away=!0,this.shared=0.47,this.star.hide(),this.deck.focus(null),this.deck.clear(2),this.tell({phase:this.state.phase==="hear"?"hear":"moves",words:"You take your iPhone along",under:"To the kitchen",step:""}),this.aims?.(),this.split.go(1,this.calm?0:1500),this.carry.go(1,this.calm?0:1950,240),this.cut?.(),await this.nap(1900),this.deck.clear(0),await this.nap(320),this.star.show(this.spots.pill)}async bring(J){if(this.star.hide(),this.deck.focus(null),this.deck.clear(2),!J)this.tell({phase:"hear",words:"You come back to your desk",under:"With your iPhone"});this.carry.go(0,this.calm?0:1900),this.split.go(0,this.calm?0:1450,620),this.away=!1,this.aims?.(),this.cut?.(),await this.nap(2100),this.deck.clear(0),await this.nap(200)}pause(J=this.clock.runs){this.clock.runs=!J,this.pill.paused(J)}}class gW{constructor({pause:J}){this.canvas=P("canvas.spark",{"aria-hidden":"true"}),this.sky=new S7(this.canvas,96,76),this.sky.at={x:48,y:38,size:50},this.sky.dots=3,this.sky.sparks=!1,this.icon=P("i.icon"),this.words=P("b"),this.under=P("small"),this.line=new f7({w:330,h:54,gap:11.4,high:9.5,size:8.2,big:25}),this.halt=P("button.halt",{onclick:J},fJ("stop")),this.el=P("div.pill",{},this.canvas,this.icon,P("span.tells",{},this.words,this.under),this.line.whole,this.halt)}fit(J){let Q=J<700;this.line.gap=Q?15:11.4,this.line.fit(Q?Math.min(J-24,520)-40:J<1100?250:338)}show(J){this.state=J.phase;let Q=J.lines[J.at],$=`${J.phase} ${J.words} ${Q?.app}`;if(this.sky.light=J.phase==="asks"?uJ.asks:J.phase==="done"?uJ.done:J.phase==="stopped"?uJ.stopped:X9[q9.theme].light,this.sky.energy={hear:1,think:0.7,asks:0.6,moves:0.7}[J.phase]??0.45,this.el.dataset.state=J.phase,$!==this.mark){if(this.mark=$,this.words.textContent=J.words,!J.calm&&J.phase!=="hear")this.words.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:240,easing:"cubic-bezier(.23,1,.32,1)"});let Z=["work","asks"].includes(J.phase)?Q?.app:J.phase==="hear"?J.act.from==="mac"?"mac":"iphone":J.phase==="moves"?"iphone":"friday";if(Z!==this.app)this.app=Z,this.icon.replaceChildren(C8(Z))}this.under.textContent=J.under,this.line.show(J.lines,Math.max(0,J.at),J.calm)}paused(J){this.halt.replaceChildren(fJ(J?"play":"pause")),this.halt.setAttribute("aria-label",J?"Play":"Pause"),this.el.classList.toggle("still",J)}draw(J){this.sky.draw(J),this.line.draw(J)}}var IQ=U8[0],B6=IQ.steps.length,VD=[...new Set(IQ.steps.map((J)=>J.app))],b7=(J,Q=0,$=1)=>Math.min($,Math.max(Q,J)),BQ=(J)=>J*J*(3-2*J),BD=(J)=>document.querySelector(J),z9={flight:"9:40",hotel:"Hôtel du Quai",maya:!0},t$={said:z9},xX=()=>z9.flight==="9:40",pW=()=>xX()?"13:20":"17:55",x7=[],r8=(J,Q,$={})=>{let Z=P(J,$),K=()=>{let W=Q();if(Z.textContent!==W)Z.textContent=W};return x7.push(K),K(),Z},D9=(J,Q,$,...Z)=>P(J,{"data-z":Q,"data-n":$},...Z),LQ=(J,Q,...$)=>P(J,{"data-n":Q},...$),mW=(J,Q)=>{let $=P("div.asks2.free",{role:"group"}),Z=IQ.steps[J],K=Z.ask.options?Z.ask.options.map((U)=>U[0]):[!0,!1],W=()=>[...$.querySelectorAll("button")].forEach((U,Y)=>{let X=K[Y]===z9[Q];U.setAttribute("aria-pressed",String(X)),U.classList.toggle("yes",X)});return(()=>{MQ($,Z.ask,t$,(U)=>{z9[Q]=U;for(let Y of x7)Y();hX.now()}),W()})(),x7.push(()=>{let U=$.querySelector("p");if(U&&typeof Z.ask.text==="function")U.textContent=Z.ask.text(t$);W()}),$},VQ=(J,Q)=>P(J,{"aria-hidden":"true",html:Q}),uW=(J)=>J.map(([Q,$,Z=5])=>`<path class="st" transform="translate(${Q-Z} ${$-Z}) scale(${Z/17})" d="${P9}"/>`).join(""),fX=[["6:15","9:55","Northline",142],["9:40","13:20","Blue Air",118],["14:15","17:55","Blue Air",96],["20:45","0:25","Vela",88]],ID=[[60,330],[360,40],[660,330],[160,233],[260,137],[460,137],[560,233],[260,330],[460,330],[360,233]],bX="M60 330 360 40 660 330ZM160 233 260 330 460 137M560 233 460 330 260 137M260 330 360 233 460 330M160 233h400M260 137h200",PD=[{n:4,tall:150,make:()=>{let J=fX.map(([W,H,U,Y])=>P("p",{"data-fits":U==="Blue Air"?"":null},P("b",{},W),P("i"),P("b",{},H),P("span",{},U),P("em",{},"€"+Y))),Q=D9("div.board",0.02,1,J);x7.push(()=>J.forEach((W,H)=>W.classList.toggle("mine",fX[H][0]===z9.flight)));let $=VQ("div.arc",`<svg viewBox="0 0 700 210" fill="none"><path class="faint" d="M20 190Q350-60 680 190" pathLength="1"/><path class="line" d="M20 190Q350-60 680 190" pathLength="1"/>${uW([[20,190,9],[680,190,9]])}</svg>`),Z=P("i.plane",{html:sJ("plane").innerHTML});$.append(Z);let K=$.querySelector(".line");return{el:[D9("h3",0.05,0,"Four flights. Two fit your day."),Q,P("div.pair",{},P("span",{"data-z":0.16},mW(2,"flight"))),P("div.fly",{"data-z":0.1,"data-n":3},$,P("div.times2",{},r8("b",()=>z9.flight),r8("b",pW)),P("p.sub",{},"Picked for you, and not booked."))],move:(W)=>{let H=BQ(b7((W-2.2)/1.3)),U=20+660*H,Y=190*(1-H)**2+-120*H*(1-H)+190*H*H,X=Math.atan2(2*(1-H)*-250+2*H*250,660)*57.3;K.style.strokeDashoffset=1-H,Z.style.left=U/7+"%",Z.style.top=Y/2.1+"%",Z.style.rotate=X+45+"deg"}}}},{n:3,tall:172,make:()=>{let J=[["Hôtel du Quai","8.9",128,0.04],["Maison Lune","8.6",114,0.2],["Le Petit Pont","8.2",97,0.1]].map(([Q,$,Z,K],W)=>{let H=P("figure.stay.s"+(W+1),{"data-z":K,"data-n":4},P("img",{src:`assets/room-${W+1}.webp`,alt:"",width:900,height:608,loading:"lazy",decoding:"async"}),P("figcaption",{},P("b",{},Q),P("span",{},`${$}, €${Z} a night`)));return x7.push(()=>H.classList.toggle("mine",Q===z9.hotel)),H});return{el:[D9("h3",0.05,4,"Three rooms by the Seine."),P("div.stays2",{},J),P("div.over2",{"data-z":0.16},mW(5,"hotel")),D9("p.sub",0.08,6,r8("b",()=>z9.hotel)," is on your list.")]}}},{n:4,tall:88,make:()=>{let J=($,Z,...K)=>P("div",{},P("small",{},$),P("b",{},Z),K),Q=($,Z,K)=>LQ("p",$,typeof Z==="function"?r8("b",Z):P("b",{},Z),K);return{el:[D9("h3",0.05,7,"The week is free. Now it is taken."),D9("div.week2",0.08,7,P("i.france",{"data-n":8},P("span",{},"France")),J("Wed",3,Q(9,()=>z9.flight,"To Paris")),J("Thu",4,Q(7,"17:00","Call")),J("Fri",5),J("Sat",6),J("Sun",7,Q(10,"16:30","Home")))]}}},{n:4,tall:134,make:()=>{let J=VQ("div.louvre",`<svg viewBox="0 0 720 370" fill="none"><path class="faint" d="${bX}"/><path class="line" d="${bX}" pathLength="1"/>${uW(ID.map(([W,H],U)=>[W,H,U===1?15:7]))}</svg>`),Q=J.querySelector(".line"),$=[0,0.22,0.41,0.63,0.82,1],Z=P("i.train"),K=P("div.rail2",{},P("i.way2"),P("i.gone2"),$.map((W)=>P("i.stop",{style:{left:W*100+"%"}})),Z,P("div.ends",{},P("span",{},P("b",{},"9:12"),"Paris"),P("span",{},P("b",{},"9:52"),"Versailles")));return{el:[P("div",{"data-z":0.14,"data-n":11},J),D9("h3",0.04,11,"The Louvre, Thursday at 9."),LQ("p.sub",12,"Open until 18:00. It is in your calendar."),P("div.ride",{"data-z":0.1,"data-n":13},K),D9("h3",0.04,13,"Versailles, Friday by train."),LQ("p.sub",14,"40 minutes with the RER C. That is in your calendar too.")],move:(W)=>{Q.style.strokeDashoffset=1-BQ(b7((W-10.2)/1.5));let H=BQ(b7((W-12.7)/1.6));Z.style.left=H*100+"%",K.style.setProperty("--gone",H)}}}},{n:3,tall:96,make:()=>{let J=[["Wed",()=>`Land at ${pW()}, walk by the river`],["Thu",()=>"The Louvre at 9"],["Fri",()=>"Versailles by train"],["Sat",()=>"Bikes, then dinner"],["Sun",()=>"Market, home at 16:30"]].map(([Q,$])=>P("p",{},P("em",{},Q),r8("span",$),fJ("check")));return{el:[D9("h3.serif",0.05,15,"France, 3 to 7 March"),D9("div.paper",0.1,17,J)],move:(Q)=>J.forEach(($,Z)=>{let K=Q>15.25+Z*0.17,W=Q>16.7+Z*0.12;if($.on!==K)$.classList.toggle("on",$.on=K);if($.read!==W)$.classList.toggle("read",$.read=W)})}}},{n:2,tall:62,make:()=>({el:[D9("h3",0.05,18,"It thinks of the days before."),P("div.ticks2",{"data-z":0.12},dW(18,"Check the passport","20 February"),dW(19,"Check in online","2 March"))]})},{n:2,tall:140,make:()=>({el:[P("div.city2",{"data-z":0.05,"data-n":20},VQ("div",AD)),D9("h3",0.12,20,"Paris, saved on your iPhone."),LQ("p.sub",20,"The map works without a connection."),P("div.ring3",{"data-z":0.16,"data-n":21},r8("b",()=>xX()?"6:15":"9:30"),P("i.switch"),P("p.sub",{},"3 March, flight to Paris"))]})},{n:2,tall:84,make:()=>({el:[D9("h3",0.05,22,"Rain on Friday."),D9("div.sky3",0.12,22,[["Wed","sun",12],["Thu","sun",13],["Fri","rain",9],["Sat","sun",11],["Sun","sun",12]].map(([J,Q,$])=>P("span",{"data-kind":Q},P("small",{},J),VQ("i.wea",Q==="sun"?zD:CD),P("b",{},$+"°")))),P("div.ticks2",{"data-z":0.16},dW(23,"Pack an umbrella","2 March"))]})},{n:4,tall:158,make:()=>{let J=()=>`Paris, 3 to 7 March! I land at ${pW()}. Coming?`,Q=P("span"),$=P("span.rest"),Z=P("div.bubble",{"data-z":0.06},Q,$),K=P("div.bubble.sent",{"data-z":0.1},r8("span",J),P("small",{},"9:14",P("i.ic",{html:_D}))),W=r8("p.sub",()=>z9.maya?"It went out once, after your yes.":"Nothing went out. The message waits in the box.",{"data-n":27,"data-z":0.06}),H=0,U=(Y)=>{H=Y;let X=J(),G=Math.round(X.length*Y);Q.textContent=X.slice(0,G),$.textContent=X.slice(G)};return U(0),x7.push(()=>U(H),()=>K.classList.toggle("held",!z9.maya)),{el:[P("div.maya",{"data-z":0.04,"data-n":24},P("i",{style:{"background-image":L6("sea",240)}}),P("h3",{},"Maya")),Z,P("div.pair",{},P("span",{"data-z":0.18},mW(26,"maya"))),K,W],move:(Y)=>{let X=Math.round(b7((Y-24.3)/1)*100)/100;if(X!==H)U(X);let G=Y>=26.9;if(K.on!==G)K.classList.toggle("on",K.on=G)}}}}],dW=(J,Q,$)=>LQ("p",J,P("i.ring4",{},fJ("check")),P("span",{},P("b",{},Q),P("small",{},$))),zD='<svg viewBox="0 0 100 100"><defs><radialGradient id="su1" cx=".4" cy=".34" r=".75"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffd25c"/><stop offset="1" stop-color="#ff9d2e"/></radialGradient><radialGradient id="su2"><stop offset=".45" stop-color="#ffc860" stop-opacity=".55"/><stop offset="1" stop-color="#ffb040" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#su2)"/><circle cx="50" cy="50" r="27" fill="url(#su1)"/></svg>',CD='<svg viewBox="0 0 100 100"><defs><linearGradient id="ra1" x2="0" y2="1"><stop offset="0" stop-color="#fbfdff"/><stop offset="1" stop-color="#93a8c8"/></linearGradient><linearGradient id="ra2" x2="0" y2="1"><stop offset="0" stop-color="#b9cbe6"/><stop offset="1" stop-color="#6f86ac"/></linearGradient></defs><path d="M38 22a19 19 0 0 1 35 8 14 14 0 0 1 3 27H40Z" fill="url(#ra2)"/><path d="M28 64a16 16 0 0 1-1-32 21 21 0 0 1 39-3 17.500 17.500 0 0 1 2 35Z" fill="url(#ra1)"/><g stroke="#69b6ff" stroke-width="4" stroke-linecap="round"><path d="m32 73-4 11M46 73l-6 16M60 73l-4 11M72 71l-5 14"/></g></svg>',_D='<svg viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="m1 5.800 3.300 3.500L10.500 1.700M8 9.200 14.600 1.700"/></svg>',AD=(()=>{let J=[250,190],Q=[];for(let Z=0;Z<12;Z++){let K=Z*Math.PI/6+0.18,W=120+Z*53%90;Q.push(`M${J[0]+16*Math.cos(K)} ${J[1]+16*Math.sin(K)}L${J[0]+W*Math.cos(K)} ${J[1]+W*Math.sin(K)}`)}let $=[];for(let Z=0;Z<15;Z++)$.push(`M${-40+Z*66} -20L${60+Z*62+Z*37%60} 620`);for(let Z=0;Z<11;Z++)$.push(`M-20 ${20+Z*58}L860 ${-60+Z*62+Z*29%50}`);return`<svg viewBox="0 0 820 600" fill="none"><g class="small3">${$.map((Z)=>`<path d="${Z}"/>`).join("")}</g><g class="big3">${Q.map((Z)=>`<path d="${Z}"/>`).join("")}<circle cx="250" cy="190" r="16"/><circle cx="250" cy="190" r="86"/><path d="M262 200 560 330 800 372M300 40 420 330 470 600"/></g><path class="seine" d="M-20 470C90 520 150 420 250 392S420 300 520 372s170 90 320 60"/>${uW([[250,190,12],[196,404,12],[470,338,12],[640,180,9],[560,480,9]])}<g class="names3"><text x="276" y="182">Arc de Triomphe</text><text x="150" y="434">Tour Eiffel</text><text x="488" y="330">Louvre</text><text x="654" y="184">Montmartre</text><text x="576" y="486">Quartier Latin</text></g></svg>`})(),hX=null;class lW{constructor(J){hX=this;let Q=this.box=BD(".steps");this.city=new GQ(Q.querySelector(".paris canvas")),this.at=-2,this.lean=[0,0],this.rows=IQ.steps.map((K,W)=>{let H=P("b"),U=P("small");return{el:P("li",{"data-app":K.app,style:{"--a":VD.indexOf(K.app)}},P("button",{onclick:()=>J(this.top+this.ats[W]-innerHeight*0.56)},P("em",{},W+1),H,P("i.node",{title:DX[K.app]??"You"},C8(K.app)),U)),what:H,see:U,step:K}}),this.gone=P("i.gone3"),this.star=VQ("i.flyer3",`<svg viewBox="0 0 34 34"><path d="${P9}"/></svg>`),this.list=P("ol",{},P("i.path3",{"aria-hidden":"true"}),this.gone,this.rows.map((K)=>K.el),this.star),this.view=P("div.in3",{},this.list),Q.querySelector(".list3").append(this.view),this.tally=Q.querySelector(".tally b");let $=Q.querySelector(".flow"),Z=0;this.parts=PD.map((K)=>{let W=K.make(),H=P("div.part",{style:{"--tall":K.tall}},W.el);$.append(H);let U={el:H,from:Z,n:K.n,move:W.move};return Z+=K.n,U}),$.append(P("div.part.last",{},P("h3",{"data-z":0.05},"28 steps. Each one checked."),P("p.sub",{"data-z":0.05},"It booked nothing and paid nothing. And it asked you before it sent anything."),P("p.truth2",{},IQ.truth))),this.free=[...Q.querySelectorAll("[data-z]")].map((K)=>({el:K,z:+K.dataset.z})),this.lit=[...Q.querySelectorAll(".flow [data-n]")].map((K)=>({el:K,n:+K.dataset.n}));for(let K of x7)K();this.now()}resize(J){this.calm=J;let Q=scrollY,$=this.box.getBoundingClientRect();this.top=$.top+Q,this.tall=$.height;for(let G of this.free)G.el.style.transform="";let Z=$.top;this.ats=[];for(let G of this.parts){let E=G.el.getBoundingClientRect();G.top=E.top-Z,G.tall=E.height;for(let N=0;N<G.n;N++)this.ats.push(G.top+E.height*(0.1+0.8*(N+0.5)/G.n))}for(let G of this.free){let E=G.el.getBoundingClientRect();G.y=E.top-Z,G.h=E.height}let K=this.rows[0].el,W=this.R=K.offsetHeight,H=this.rows.map((G,E)=>{let N=G.el.querySelector(".node");return[N.offsetLeft+N.offsetWidth/2,(E+0.5)*W]});this.nodes=H,this.whole=W*B6,this.room=this.view.clientHeight;let U=H.map(([G,E],N)=>{if(!N)return`M${G} ${E}`;let[q,F]=H[N-1],M=(E-F)/3;return`C${q} ${F+M} ${G} ${E-M} ${G} ${E}`}).join(""),Y=this.list.clientWidth,X=`<svg width="${Y}" height="${this.whole}" fill="none"><path d="${U}"/></svg>`;this.list.querySelector(".path3").innerHTML=X,this.gone.innerHTML=X,this.at=-2,this.key=""}now(){let J=z9.maya===!1;this.rows.forEach((Q,$)=>{let Z=Q.step,K=$===B6-1;Q.what.textContent=K&&J?"Send nothing":y7(Z.words,t$),Q.see.textContent=Z.ask?Z.see(z9[["flight","hotel","maya"][[2,5,26].indexOf($)]]):K&&J?"You said no":y7(Z.see,t$),Q.el.classList.toggle("not",K&&J)})}place(J){let{ats:Q}=this;if(J<Q[0])return Math.max(-1,(J-Q[0])/(innerHeight*0.3));for(let $=1;$<B6;$++)if(J<Q[$])return $-1+(J-Q[$-1])/(Q[$]-Q[$-1]);return B6-1}frame(J,Q){let $=innerHeight,Z=this.top-scrollY;if(Z>$||Z+this.tall<-40)return;let K=this.place($*0.58-Z),W=Math.floor(K+0.001),H=[K.toFixed(4),Z.toFixed(1),Q.map((V)=>V.toFixed(3))].join();if(H===this.key)return;if(this.key=H,W!==this.at){this.at=W,this.rows.forEach((V,z)=>{let C=z<W?"done":z===W?"now":"wait";if(V.s!==C)V.el.dataset.s=V.s=C});for(let V of this.lit){let z=V.n<=W;if(z!==V.on)V.el.classList.toggle("on",V.on=z)}this.tally.textContent=W+1}let U=b7(K,0,B6-1),Y=Math.min(B6-2,U|0),X=U-Y,[G,E]=this.nodes[Y],[N,q]=this.nodes[Y+1],F=G+(N-G)*BQ(X),M=E+(q-E)*X,D=18,O=Math.max(0,this.whole+D*2-this.room)*(M/this.whole)-D;this.list.style.transform=`translate3d(0, ${-O.toFixed(2)}px, 0)`,this.gone.style.clipPath=`inset(0 0 ${(this.whole-(K<0?0:M)).toFixed(1)}px 0)`,this.star.style.transform=`translate3d(${F.toFixed(2)}px, ${M.toFixed(2)}px, 0) scale(${(0.72+0.28*Math.sin(Math.PI*X)).toFixed(3)})`,this.star.style.opacity=b7(K+1);for(let V of this.free){let z=V.y+Z,C=z+V.h/2-$/2;if(Math.abs(C)>$*1.3+V.h/2)continue;if(!V.seen&&z<$*0.94)V.seen=!0,V.el.classList.add("seen");if(!this.calm)V.el.style.transform=`translate3d(${(Q[0]*V.z*-46).toFixed(2)}px, ${(C*V.z+Q[1]*V.z*-30).toFixed(2)}px, 0)`}for(let V of this.parts)if(V.move&&V.top+Z<$*1.2&&V.top+V.tall+Z>-$*0.2)V.move(K);let B=b7(-Z/Math.max(1,this.tall-$)),L=B<0.6?0.2*B/0.6:B<0.8?0.2+0.5*BQ((B-0.6)/0.2):0.7+0.3*(B-0.8)/0.2;this.city.draw({day:this.calm?0.1:L,soft:this.calm?0.8:0.5+0.5*Math.sin(B*Math.PI),lean:this.calm?[0,0]:Q,far:B})}}var cW=1000,gX=649.4;class nW{constructor(){let J=X9[q9.theme];this.wall=g$(cW,650,J.light,J.deep,7,1.5),this.wall.className="wall",this.canvas=P("canvas.sky"),this.sky=new S7(this.canvas,860,480),this.sky.at={x:430,y:190,size:200},this.sky.dots=1.5,this.sky.weather="none",this.line=new f7({w:790,h:104,gap:27.5,high:22,size:17,big:50,dots:1.6}),this.clock=P("span"),this.said=P("p.said2"),this.count=P("p.count2"),this.apps=P("div.apps2"),this.win=P("section.fwin",{},this.canvas,P("i.lights3",{},P("i"),P("i"),P("i")),P("div.in",{},this.said,this.count,this.line.whole,this.apps)),this.el=P("div.os",{},this.wall,P("div.menu2",{},fJ("star"),P("b",{},"Friday"),P("span",{},"File"),P("span",{},"Edit"),P("span",{},"Window"),P("i.gap"),fJ("wifi"),P("i.battery",{},P("i")),this.clock),P("i.notch"),this.win,P("div.dock2",{},["files","browser","calendar","notes","reminders","whatsapp","terminal","friday"].map(($)=>C8($))));let Q=()=>this.clock.textContent=new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"});Q(),setInterval(Q,5000),this.el.style.setProperty("--light",YJ(J.light))}show(J){let Q=J.lines.length>0&&!["hear"].includes(J.phase),$=J.act?.from==="mac";this.win.dataset.state=J.phase,this.win.classList.toggle("lists",Q),this.said.textContent=J.phase==="rest"?"Say it":J.phase==="hear"?J.heard:`“${J.act.said}”`;let Z=J.lines.filter((W)=>W.state==="done").length,K=J.lines.length;if(this.count.textContent=J.phase==="rest"?"“Hey Friday”":J.phase==="hear"?$?"I'm listening":"From your iPhone":J.phase==="think"?J.act.fast?"I know this one":`${K} steps`:J.phase==="done"||J.phase==="stopped"?J.words:`${Z} of ${K} done`,this.sky.light=J.phase==="asks"?uJ.asks:J.phase==="done"?uJ.done:J.phase==="stopped"?uJ.stopped:X9[q9.theme].light,this.sky.at=Q?{x:430,y:74,size:96}:{x:430,y:170,size:230},this.sky.energy={hear:1,think:0.7}[J.phase]??0.45,J.phase==="done"&&this.was!=="done")this.sky.burst();if(this.was=J.phase,J.lines!==this.lines){this.lines=J.lines;let W=[...new Set(J.lines.map((H)=>H.app))];this.apps.replaceChildren(...W.map((H,U)=>P("span",{"data-app":H,style:{"--n":U}},C8(H),P("i.much"))))}for(let W of this.apps.children){let H=J.lines.filter((Y)=>Y.app===W.dataset.app),U=H.filter((Y)=>Y.state!=="wait"&&Y.state!=="going"&&Y.state!=="asks").length;W.classList.toggle("now",["work","asks"].includes(J.phase)&&J.lines[J.at]?.app===W.dataset.app),W.classList.toggle("ok",U===H.length),W.lastChild.replaceChildren(U===H.length?fJ("check"):`${U}/${H.length}`)}this.line.show(J.lines,Math.max(0,J.at),J.calm)}draw(J){if(this.sky.draw(J),this.win.classList.contains("lists"))this.line.draw(J)}}var N9=(J)=>document.querySelector(J),oW=new URLSearchParams(location.search),Y8=N9(".stage"),_8=matchMedia("(prefers-reduced-motion: reduce)").matches,TD=()=>innerWidth<700;document.documentElement.classList.toggle("plain",oW.has("plain"));document.documentElement.classList.toggle("calm",_8);class lX{constructor(J,Q){this.at=this.want=J,this.long=Q}step(J){if(this.at===this.want)return;if(this.at+=(this.want-this.at)*(_8?1:1-Math.exp(-J*4.6/this.long)),Math.abs(this.at-this.want)<0.0008)this.at=this.want}}var e$=new AW,zQ=new kW(N9("#star"),Y8,e$),CQ=new nW,I6=new xW,h7=new lX(0.42,0.75),BJ={lean:[0,0],aim:[0,0],cover:0};zQ.calm=I6.calm=_8;var _Q={mac:{el:P("div.lay.on-mac",{"aria-hidden":"true"},CQ.el),w:cW,h:gX},phone:{el:P("div.lay.on-phone",{},I6.el),w:a8,h:yX}},eW=P("div.room"),JH=P("div.room.hand"),cX=P("div.around");for(let J of Object.values(_Q))J.el.style.width=J.w+"px",J.el.style.height=J.h+"px";eW.append(_Q.mac.el,cX);JH.append(_Q.phone.el);N9(".screens").append(eW,JH);var e8=new gW({pause:()=>aJ.pause()});N9(".bar").append(e8.el);var jJ=null,aJ=null,t8=new n0(...X9.midnight.light),PQ=new n0,nX=U8.map((J,Q)=>P("button",{"aria-pressed":"false",onclick:()=>aJ.start(Q)},P("i.much"),P("b",{},P("span.long",{},J.name),P("span.short",{},J.short)),P("small",{},`${J.steps.length} steps`)));N9(".tabs").append(...nX);var pX=N9(".truth"),mX=N9(".said");function SD(J){CQ.show(J),I6.show(J),e8.show(J);let Q=J.lines.length,$=J.phase==="done"?1:Q?J.lines.filter((K)=>K.state==="done"||K.state==="skipped").length/Q:0;if(nX.forEach((K,W)=>{let H=U8[W]===J.act;if(K.on!==H)K.on=H,K.setAttribute("aria-pressed",String(H));K.firstChild.style.transform=`scaleX(${H?$:0})`}),pX.textContent!==J.act.truth)pX.textContent=J.act.truth;let Z=J.phase==="asks"?J.asked:J.phase==="done"||J.phase==="stopped"?J.words:"";if(Z&&mX.textContent!==Z)mX.textContent=Z}var aW=_8?null:new LH({lerp:0.1}),dX=N9("#steps"),sX=(J,Q=1.5)=>aW?aW.scrollTo(J,{duration:Q}):scrollTo({top:typeof J==="number"?J:N9(J).offsetTop}),iX=[...document.querySelectorAll(".sections a")];function oX(){BJ.cover=w7(1-dX.getBoundingClientRect().top/innerHeight);for(let $ of[Y8,dX])$.style.setProperty("--cover",BJ.cover.toFixed(4));let J=($)=>N9($).getBoundingClientRect().top<innerHeight*0.5,Q=J("#get")?"get":J("#steps")?"steps":"top";for(let $ of iX)$.toggleAttribute("aria-current",$.dataset.to===Q)}addEventListener("scroll",oX,{passive:!0});for(let J of[...iX,N9(".logo")])J.onclick=(Q)=>{Q.preventDefault();let $=J.dataset.to??"top";sX($==="top"?0:"#"+$)};addEventListener("pointermove",(J)=>{if(J.pointerType!=="touch")BJ.aim=[J.clientX/innerWidth*2-1,J.clientY/innerHeight*2-1]},{passive:!0});var rW=performance.now(),tW="",sW=0,P6=[76,150],uX=(J,Q,$)=>{if(J[Q]!==$)J[Q]=$,J.style.setProperty(Q,$)};function wD(J){let Q=Math.min(0.05,(J-rW)/1000);rW=J;let $=1-Math.exp(-Q*4);for(let q of[0,1]){let F=_8?0:BJ.aim[q];if(BJ.lean[q]+=(F-BJ.lean[q])*$,Math.abs(F-BJ.lean[q])<0.002)BJ.lean[q]=F}QH.frame(Q,BJ.lean);let Z=BJ.cover>=1;if(Z!==BJ.gone)BJ.gone=Z,Y8.style.visibility=Z?"hidden":"";if(Z)return;e$.tick(Q),h7.step(Q),aJ.split.step(),aJ.carry.step();let{phase:K}=aJ.state;if(PQ.setRGB(...K==="asks"?uJ.asks:K==="done"?uJ.done:K==="stopped"?uJ.stopped:X9.midnight.light),t8.lerp(PQ,1-Math.exp(-Q*4)),Math.abs(t8.r-PQ.r)+Math.abs(t8.b-PQ.b)<0.004)t8.copy(PQ);let W=aJ.split.at,H=W*W*W*(W*(W*6-15)+10),U=aJ.carry.at,Y=zQ.draw(J,Q),X=`${H} ${h7.at}`;if(X!==BJ.shape)BJ.shape=X,g7.aim({split:H,share:h7.at,free:P6,lean:[0,0]});let G=g7.step(Q,_8);uX(Y8,"--words",(1-FQ(w7(H*2.2))).toFixed(3));let E=[H,U,h7.at,BJ.lean.map((q)=>q.toFixed(3)),t8.getHexString(),jJ.w,jJ.h,jJ.shade.desk>0||H&&jJ.shade.table>0||G||Y?J:0].join();if(E!==tW){tW=E,sW=0;let q=Y&&H>0&&(jJ.tall?Y.y:Y.x)<jJ.edge,F=q?"table":"desk",M=Y&&jJ.cameraOf(F),D=jJ.look({split:H,carry:U,share:h7.at,free:P6,lean:BJ.lean,night:1,light:t8,star:Y&&{room:F,at:jJ.under(Y.x,Y.y,M.position.length()*(q?0.92:0.8),M),much:Y.much,light:t8}});jJ.draw();for(let[L,V]of Object.entries(_Q)){let z=D[L],C=c$(z);if(C!==V.seen)V.seen=C,V.el.classList.toggle("there",C);if(C)V.map=n$(V.w,V.h,z),V.el.style.transform=l$(V.w,V.h,z)}g7.lay();let O=Math.round(jJ.edge);if(O!==BJ.edge||jJ.tall!==BJ.tall)BJ.edge=O,BJ.tall=jJ.tall,uX(Y8,"--edge",O+"px"),Y8.classList.toggle("split",H>0),eW.style.clipPath=H>0?jJ.tall?`inset(${O}px 0 0 0)`:`inset(0 0 0 ${O}px)`:"";let B=U>0;if(B!==BJ.up)BJ.up=B,JH.classList.toggle("up",B)}else sW+=Q;let N=sW<0.14;if(N!==BJ.moving)BJ.moving=N,Y8.classList.toggle("moving",N);CQ.draw(Q),I6.draw(Q),e8.draw(Q)}var g7=null,QH=new lW((J)=>sX(J,1.1));function iW(){zQ.resize(),P6[0]=TD()?64:76,P6[1]=Math.round(Y8.clientHeight-N9(".below").offsetTop)+6,e8.fit(innerWidth),jJ.resize(),h7.want=aX(),BJ.shape="",oX(),QH.resize(_8),tW=""}var aX=()=>{let J=(aJ.shared??0.42)>0.43;return jJ.tall?J?0.6:0.4:J?0.45:0.385},jD=(J)=>new Promise((Q,$)=>new z$().load(J,Q,void 0,$));async function vD(){try{if(oW.has("flat"))throw 0;jJ=new u$(N9("#room"),Y8,{plaster:await jD("assets/plaster.webp")})}catch(K){if(K)console.info("No 3D here:",K.message);jJ=new u$(null,Y8),document.documentElement.classList.add("flat")}g7=new SW(jJ,cX);let J=(K,W,H)=>()=>K.map?K.map.to(W,H):[innerWidth/2,innerHeight/2];aJ=new hW({clock:e$,star:zQ,phone:I6,screen:CQ,pill:e8,deck:g7,spots:{pill:e8.canvas,phone:J(_Q.phone,a8/2,40)}}),aJ.calm=_8,aJ.ears.push(SD),aJ.aims=()=>{h7.want=aX()},g7.aim({split:0,share:0.42,free:P6,lean:[0,0]}),jJ.look({split:0,carry:0,share:0.42,free:P6,lean:[0,0],night:1,light:t8}),aJ.tell({}),e8.paused(!1),addEventListener("resize",iW),iW();let Q=new ResizeObserver(iW);Q.observe(N9(".below")),Q.observe(N9(".flow")),document.documentElement.classList.add("lit"),window.friday={page:BJ,clock:e$,show:aJ,star:zQ,stage:jJ,deck:g7,phone:I6,screen:CQ,pill:e8,acts:U8,steps:QH},setTimeout(()=>jJ.ready(),500);let $=+(oW.get("task")??1)-1;if(_8)aJ.start($,7).then(()=>{}),aJ.pause(!0);else setTimeout(()=>aJ.start($),900);let Z=(K)=>{aW?.raf(K),wD(K),requestAnimationFrame(Z)};rW=performance.now(),requestAnimationFrame(Z)}vD();
