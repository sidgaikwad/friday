var yH="1.3.32";function gH(J,Q,Z){return Math.max(J,Math.min(Q,Z))}function OG(J,Q,Z){return(1-Z)*J+Z*Q}function RG(J,Q,Z,$){return OG(J,Q,1-Math.exp(-Z*$))}function fH(J,Q){return(J%Q+Q)%Q}var MG=0.05,VG=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(J){if(!this.isRunning)return;let Q=!1;if(this.duration&&this.easing){this.currentTime+=J;let Z=gH(0,this.currentTime/this.duration,1);Q=Z>=1;let $=Q?1:this.easing(Z);this.value=this.from+(this.to-this.from)*$}else if(this.lerp){if(this.value=RG(this.value,this.to,this.lerp*60,J),Math.abs(this.to-this.value)<MG)this.value=this.to,Q=!0}else this.value=this.to,Q=!0;if(Q)this.stop();this.onUpdate?.(this.value,Q)}stop(){this.isRunning=!1}fromTo(J,Q,{lerp:Z,duration:$,easing:K,onStart:W,onUpdate:H}){this.from=this.value=J,this.to=Q,this.lerp=Z,this.duration=$,this.easing=K,this.currentTime=0,this.isRunning=!0,W?.(),this.onUpdate=H}};function LG(J,Q){let Z;return function(...$){clearTimeout(Z),Z=setTimeout(()=>{Z=void 0,J.apply(this,$)},Q)}}var BG=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(J,Q,{autoResize:Z=!0,debounce:$=250}={}){if(this.wrapper=J,this.content=Q,Z){if(this.debouncedResize=LG(this.resize,$),this.wrapper instanceof Window)window.addEventListener("resize",this.debouncedResize);else this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper);this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)}this.resize()}destroy(){if(this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize)window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{if(this.wrapper instanceof Window)this.width=window.innerWidth,this.height=window.innerHeight;else this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight};onContentResize=()=>{if(this.wrapper instanceof Window)this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth;else this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},pH=class{events={};emit(J,...Q){let Z=this.events[J]||[];for(let $=0,K=Z.length;$<K;$++)Z[$]?.(...Q)}on(J,Q){if(this.events[J])this.events[J].push(Q);else this.events[J]=[Q];return()=>{this.events[J]=this.events[J]?.filter((Z)=>Q!==Z)}}off(J,Q){this.events[J]=this.events[J]?.filter((Z)=>Q!==Z)}destroy(){this.events={}}},xH=40,IG=0.875,PG=new Set(["button","checkbox","image","reset","submit"]);function zG(J,Q){if(!(J instanceof HTMLElement))return!1;if(J.matches("button, summary")||J instanceof HTMLInputElement&&PG.has(J.type))return Q===" ";return J.isContentEditable||J.matches("input, textarea, select, video, audio, embed, object")||J.localName.includes("-")&&!J.shadowRoot}function CG({key:J,shiftKey:Q},Z,$,K){if(Q&&J!==" ")return;let W=Z*IG;if(J==="ArrowUp")return{deltaX:0,deltaY:-40};if(J==="ArrowDown")return{deltaX:0,deltaY:xH};if(J==="ArrowLeft")return{deltaX:-40,deltaY:0};if(J==="ArrowRight")return{deltaX:xH,deltaY:0};if(J==="PageUp")return{deltaX:0,deltaY:-W};if(J==="PageDown")return{deltaX:0,deltaY:W};if(J===" ")return{deltaX:0,deltaY:Q?-W:W};if(J==="Home")return{deltaX:0,deltaY:-$};if(J==="End")return{deltaX:0,deltaY:K-$}}var _G=16.666666666666668,r8={passive:!1};function bH(J,Q){if(J===1)return _G;if(J===2)return Q;return 1}var AG=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new pH;constructor(J,Q={wheelMultiplier:1,touchMultiplier:1}){this.element=J,this.options=Q,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,r8),this.element.addEventListener("touchstart",this.onTouchStart,r8),this.element.addEventListener("touchmove",this.onTouchMove,r8),this.element.addEventListener("touchend",this.onTouchEnd,r8)}on(J,Q){return this.emitter.on(J,Q)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,r8),this.element.removeEventListener("touchstart",this.onTouchStart,r8),this.element.removeEventListener("touchmove",this.onTouchMove,r8),this.element.removeEventListener("touchend",this.onTouchEnd,r8)}onTouchStart=(J)=>{let{clientX:Q,clientY:Z}=J.targetTouches?J.targetTouches[0]:J;this.touchStart.x=Q,this.touchStart.y=Z,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:J})};onTouchMove=(J)=>{let{clientX:Q,clientY:Z}=J.targetTouches?J.targetTouches[0]:J,$=-(Q-this.touchStart.x)*this.options.touchMultiplier,K=-(Z-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=Q,this.touchStart.y=Z,this.lastDelta={x:$,y:K},this.emitter.emit("scroll",{deltaX:$,deltaY:K,event:J})};onTouchEnd=(J)=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:J})};onWheel=(J)=>{let{deltaMode:Q}=J,{deltaX:Z,deltaY:$}=J,K=bH(Q,this.window.width),W=bH(Q,this.window.height);Z*=K,$*=W,Z*=this.options.wheelMultiplier,$*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:Z,deltaY:$,event:J})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},hH=(J)=>Math.min(1,1.001-2**(-10*J)),i7=new WeakMap,mH=class J{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new VG;emitter=new pH;dimensions;virtualScroll;static get(Q){return i7.get(Q)}constructor({wrapper:Q=window,content:Z=document.documentElement,eventsTarget:$=Q,smoothWheel:K=!0,syncTouch:W=!1,syncTouchLerp:H=0.075,touchInertiaExponent:U=1.7,duration:X,easing:Y,lerp:G=0.1,infinite:N=!1,orientation:E="vertical",gestureOrientation:q=E==="horizontal"?"both":"vertical",touchMultiplier:F=1,wheelMultiplier:M=1,autoResize:D=!0,prevent:O,virtualScroll:B,overscroll:L=!0,autoRaf:I=!1,anchors:C=!1,autoToggle:P=!1,allowNestedScroll:V=!1,__experimental__naiveDimensions:z=!1,naiveDimensions:T=z,stopInertiaOnNavigate:j=!1,respectReducedMotion:S=!0,smoothKeyboard:h=!1}={}){if(window.lenisVersion=yH,!window.lenis)window.lenis={};if(window.lenis.version=yH,E==="horizontal")window.lenis.horizontal=!0;if(W===!0)window.lenis.touch=!0;if(this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),!Q||Q===document.documentElement)Q=window;if(typeof X==="number"&&typeof Y!=="function")Y=hH;else if(typeof Y==="function"&&typeof X!=="number")X=1;if(this.options={wrapper:Q,content:Z,eventsTarget:$,smoothWheel:K,syncTouch:W,syncTouchLerp:H,touchInertiaExponent:U,duration:X,easing:Y,lerp:G,infinite:N,gestureOrientation:q,orientation:E,touchMultiplier:F,wheelMultiplier:M,autoResize:D,prevent:O,virtualScroll:B,overscroll:L,autoRaf:I,anchors:C,autoToggle:P,allowNestedScroll:V,naiveDimensions:T,stopInertiaOnNavigate:j,respectReducedMotion:S,smoothKeyboard:h},this.dimensions=new BG(Q,Z,{autoResize:D}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.addEventListener("click",this.onClick);if(this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new AG($,{touchMultiplier:F,wheelMultiplier:M}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard)window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0});if(this.options.autoToggle)this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd);i7.set(this.rootElement,this)}destroy(){for(let Q of this.nestedInstances)Q.destroy();if(this.nestedInstances.clear(),i7.get(this.rootElement)===this)i7.delete(this.rootElement);if(this.emitter.destroy(),this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),this.options.anchors||this.options.stopInertiaOnNavigate)this.options.wrapper.removeEventListener("click",this.onClick);if(this.options.smoothKeyboard)window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0});if(this.options.autoToggle)this.rootElement.removeEventListener("transitionend",this.onTransitionEnd);if(this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId)cancelAnimationFrame(this._rafId)}on(Q,Z){return this.emitter.on(Q,Z)}off(Q,Z){return this.emitter.off(Q,Z)}onScrollEnd=(Q)=>{if(!(Q instanceof CustomEvent)){if(this.isScrolling==="smooth"||this.isScrolling===!1)Q.stopPropagation()}};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let Q=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[Q]}checkOverflow(){if(["hidden","clip"].includes(this.overflow))this.internalStop();else this.internalStart()}onTransitionEnd=(Q)=>{if(Q.propertyName?.includes("overflow")&&Q.target===this.rootElement)this.checkOverflow()};setScroll(Q){if(this.isHorizontal)this.options.wrapper.scrollTo({left:Q,behavior:"instant"});else this.options.wrapper.scrollTo({top:Q,behavior:"instant"})}onClick=(Q)=>{let Z=Q.composedPath().flatMap((K)=>{if(!(K instanceof HTMLAnchorElement&&K.href))return[];try{return[new URL(K.href)]}catch{return[]}}),$=new URL(window.location.href);if(this.options.anchors){let K=Z.find((W)=>$.host===W.host&&$.pathname===W.pathname&&W.hash);if(K){let W=typeof this.options.anchors==="object"&&this.options.anchors?this.options.anchors:void 0,{hash:H}=K,U=document.getElementById(H.slice(1))?H:H.replace(/(?:%[\da-f]{2})+/gi,(X)=>{try{return decodeURIComponent(X)}catch{return X}});this.scrollTo(U,W);return}}if(this.options.stopInertiaOnNavigate){if(Z.some((K)=>$.host===K.host&&$.pathname!==K.pathname)){this.internalReset();return}}};onPointerDown=(Q)=>{if(Q.button===1)this.internalReset()};onPress=(Q)=>{if(Q.target instanceof Node)this._pressedNode=new WeakRef(Q.target)};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=(Q)=>{if(Q.defaultPrevented||Q.isComposing||Q.ctrlKey||Q.altKey||Q.metaKey)return;let Z=Q.composedPath();if(zG(Z[0],Q.key))return;let $=this._pressedNode?.deref();if(Z[0]===document.body&&$?.isConnected){Z=[];for(let W=$;W;W=W.parentNode??W.host??null)Z.push(W)}if(!Z.includes(this.rootElement))return;if(this.prefersReducedMotion)return;let K=CG(Q,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?fH(this.targetScroll,this.limit):this.targetScroll,this.limit);if(!K)return;this.onVirtualScroll({...K,event:Q},Z)};isTouchOnSelectionHandle(Q){let Z=window.getSelection();if(!Z||Z.isCollapsed||Z.rangeCount===0)return!1;let $=Q.targetTouches[0]??Q.changedTouches[0];if(!$)return!1;let K=Z.getRangeAt(0).getClientRects();if(K.length===0)return!1;let W=K[0],H=K[K.length-1],U=40,X=Math.hypot($.clientX-W.left,$.clientY-W.top)<=U,Y=Math.hypot($.clientX-H.right,$.clientY-H.bottom)<=U;return X||Y}onVirtualScroll=(Q,Z=Q.event.composedPath())=>{if(typeof this.options.virtualScroll==="function"&&this.options.virtualScroll(Q)===!1)return;let{deltaX:$,deltaY:K,event:W}=Q;if(this.emitter.emit("virtual-scroll",{deltaX:$,deltaY:K,event:W}),W.ctrlKey)return;if(W.lenisStopPropagation)return;let H=W.type.includes("touch"),U=W.type.includes("wheel"),X=W.type==="keydown";if(H&&this.isIos){if(W.type==="touchstart")this._isDraggingSelection=this.isTouchOnSelectionHandle(W);if(this._isDraggingSelection){if(W.type==="touchend")this._isDraggingSelection=!1;return}}this.isTouching=W.type==="touchstart"||W.type==="touchmove";let Y=$===0&&K===0;if(this.options.syncTouch&&H&&W.type==="touchstart"&&Y&&!this.isStopped&&!this.isLocked){this.internalReset();return}let G=this.options.gestureOrientation==="vertical"&&K===0||this.options.gestureOrientation==="horizontal"&&$===0,N=this.options.allowNestedScroll==="smooth";if(Y)return;if(G&&!N)return;let E=Math.abs($)>=Math.abs(K)?"horizontal":"vertical";if(this._adopter&&E!==(this.isHorizontal?"horizontal":"vertical"))return;let q=Z.slice(0,Z.indexOf(this.rootElement)),F=this.options.prevent,M=(P)=>typeof F==="function"&&F?.(P)||P.hasAttribute?.("data-lenis-prevent")||E==="vertical"&&P.hasAttribute?.("data-lenis-prevent-vertical")||E==="horizontal"&&P.hasAttribute?.("data-lenis-prevent-horizontal")||H&&P.hasAttribute?.("data-lenis-prevent-touch")||U&&P.hasAttribute?.("data-lenis-prevent-wheel")||X&&P.hasAttribute?.("data-lenis-prevent-keyboard"),D=q.find((P)=>P instanceof HTMLElement&&(M(P)||(this.options.allowNestedScroll||X)&&this.hasNestedScroll(P,{deltaX:$,deltaY:K})));if(D){if(N&&(U&&this.options.smoothWheel||H&&this.options.syncTouch)&&!q.slice(q.indexOf(D)).some((P)=>P instanceof HTMLElement&&M(P))&&this.isNestedAdoptable(D))this.adoptNestedScroller(D,Q);return}if(G)return;let O=this.options.syncTouch&&H||this.options.smoothWheel&&U||X,B=!O&&W.type==="touchmove"&&!W.cancelable;if(this.isStopped||this.isLocked&&!B){if(W.cancelable)W.preventDefault();return}if(!O){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),W.lenisStopPropagation=!0;return}let L=K;if(this.options.gestureOrientation==="both")L=Math.abs(K)>Math.abs($)?K:$;else if(this.options.gestureOrientation==="horizontal")L=$;if(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?L:K)>0||this.animatedScroll===this.limit&&(this._adopter?L:K)<0))W.lenisStopPropagation=!0;if(W.cancelable)W.preventDefault();let I=H&&this.options.syncTouch,C=H&&W.type==="touchend";if(C)L=Math.sign(L)*Math.abs(this.velocity)**this.options.touchInertiaExponent;this.scrollTo(this.targetScroll+L,{programmatic:!1,...I?{lerp:C?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null;if(this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let Q=this.animatedScroll;if(this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-Q,this.direction=Math.sign(this.animatedScroll-Q),!this.isStopped)this.isScrolling="native";this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){if(this._resetVelocityTimeout!==null)clearTimeout(this._resetVelocityTimeout);this._resetVelocityTimeout=setTimeout(()=>{if(this._resetVelocityTimeout=null,this.isScrolling==="smooth")return;if(this.isScrolling===!1&&this.velocity===0)return;this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(!this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}internalStart(){if(!this.isStopped)return;this.internalReset(),this.isStopped=!1,this.emit()}stop(){if(this.isStopped)return;if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}internalStop(){if(this.isStopped)return;this.internalReset(),this.isStopped=!0,this.emit()}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=(Q)=>{let Z=this.time||Q;if(this.time=Q,this.animate.advance((Q-Z)*0.001),this.nestedInstances.size>0){for(let $ of this.nestedInstances)$.time=Z,$.raf(Q);if(++this._nestedSweepFrame>=60)this._nestedSweepFrame=0,this.sweepNestedInstances()}if(this.options.autoRaf)this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null};get isAnimating(){if(this.animate.isRunning)return!0;for(let Q of this.nestedInstances)if(Q.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();if(!this.options.autoRaf||this._rafId!==null)return;this._rafId=requestAnimationFrame((Q)=>{this.time=Q-16.666666666666668,this.raf(Q)})}scrollTo(Q,{offset:Z=0,immediate:$=!1,lock:K=!1,programmatic:W=!0,lerp:H=W?this.options.lerp:void 0,duration:U=W?this.options.duration:void 0,easing:X=W?this.options.easing:void 0,onStart:Y,onComplete:G,force:N=!1,userData:E}={}){if(this.prefersReducedMotion)if(W)$=!0;else H=1,U=void 0,X=void 0;if((this.isStopped||this._isLocked)&&!N)return;let q=Q,F=Z;if(typeof q==="string"&&["top","left","start","#"].includes(q))q=0;else if(typeof q==="string"&&["bottom","right","end"].includes(q))q=this.limit;else{let M=null;if(typeof q==="string"){if(M=q.startsWith("#")?document.getElementById(q.slice(1)):document.querySelector(q),!M)if(q==="#top")q=0;else console.warn("Lenis: Target not found",q)}else if(q instanceof Element)M=q;if(M){if(this.options.wrapper!==window){let C=this.rootElement.getBoundingClientRect();F-=this.isHorizontal?C.left:C.top}let D=M.getBoundingClientRect(),O=getComputedStyle(M),B=this.isHorizontal?Number.parseFloat(O.scrollMarginLeft):Number.parseFloat(O.scrollMarginTop),L=getComputedStyle(this.rootElement),I=this.isHorizontal?Number.parseFloat(L.scrollPaddingLeft):Number.parseFloat(L.scrollPaddingTop);q=(this.isHorizontal?D.left:D.top)+this.animatedScroll-(Number.isNaN(B)?0:B)-(Number.isNaN(I)?0:I)}}if(typeof q!=="number")return;if(q+=F,this.options.infinite){if(W){this.targetScroll=this.animatedScroll=this.scroll;let M=q-this.animatedScroll;if(M>this.limit/2)q-=this.limit;else if(M<-this.limit/2)q+=this.limit}}else q=gH(0,q,this.limit);if(q===this.targetScroll){Y?.(this),G?.(this);return}if(this.userData=E??{},$){this.animatedScroll=this.targetScroll=q,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),G?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}if(!W)this.targetScroll=q;if(typeof U==="number"&&typeof X!=="function")X=hH;else if(typeof X==="function"&&typeof U!=="number")U=1;this.animate.fromTo(this.animatedScroll,q,{duration:U,easing:X,lerp:H,onStart:()=>{if(K)this.isLocked=!0;this.isScrolling="smooth",Y?.(this)},onUpdate:(M,D)=>{if(this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=M-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=M,this.setScroll(this.scroll),W)this.targetScroll=M;if(!D)this.emit();if(D)this.internalReset(),this.emit(),G?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent()}}),this.startRaf()}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let Q of this.nestedInstances)if(!Q.rootElement.isConnected)this.nestedInstances.delete(Q),Q.destroy()}isNestedAdoptable(Q){if(i7.has(Q))return!1;if(Q instanceof HTMLInputElement||Q instanceof HTMLTextAreaElement||Q instanceof HTMLSelectElement||Q.isContentEditable)return!1;return!0}adoptNestedScroller(Q,Z){let $=getComputedStyle(Q),K=["auto","overlay","scroll"].includes($.overflowX)&&Q.scrollWidth>Q.clientWidth,W=["auto","overlay","scroll"].includes($.overflowY)&&Q.scrollHeight>Q.clientHeight,H=K&&!W?"horizontal":"vertical",U=window.lenis?.horizontal,X=new J({wrapper:Q,content:Q.firstElementChild??Q,eventsTarget:Q,orientation:H,gestureOrientation:H,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});if(X._adopter=this,window.lenis)window.lenis.horizontal=U;if(this.nestedInstances.add(X),Z.event.type.includes("touch"))X.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,X.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,X.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,X.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y;X.onVirtualScroll(Z)}hasNestedScroll(Q,{deltaX:Z,deltaY:$}){let K=Date.now();if(!Q._lenis)Q._lenis={};let W=Q._lenis,H,U,X,Y,G,N,E,q,F,M;if(K-(W.time??0)>2000){W.time=Date.now();let V=window.getComputedStyle(Q);if(W.computedStyle=V,H=["auto","overlay","scroll"].includes(V.overflowX),U=["auto","overlay","scroll"].includes(V.overflowY),G=["auto"].includes(V.overscrollBehaviorX),N=["auto"].includes(V.overscrollBehaviorY),W.hasOverflowX=H,W.hasOverflowY=U,!(H||U))return!1;E=Q.scrollWidth,q=Q.scrollHeight,F=Q.clientWidth,M=Q.clientHeight,X=E>F,Y=q>M,W.isScrollableX=X,W.isScrollableY=Y,W.scrollWidth=E,W.scrollHeight=q,W.clientWidth=F,W.clientHeight=M,W.hasOverscrollBehaviorX=G,W.hasOverscrollBehaviorY=N}else X=W.isScrollableX,Y=W.isScrollableY,H=W.hasOverflowX,U=W.hasOverflowY,E=W.scrollWidth,q=W.scrollHeight,F=W.clientWidth,M=W.clientHeight,G=W.hasOverscrollBehaviorX,N=W.hasOverscrollBehaviorY;if(!(H&&X||U&&Y))return!1;let D=Math.abs(Z)>=Math.abs($)?"horizontal":"vertical",O,B,L,I,C,P;if(D==="horizontal")O=Math.round(Q.scrollLeft),B=E-F,L=Z,I=H,C=X,P=G;else if(D==="vertical")O=Math.round(Q.scrollTop),B=q-M,L=$,I=U,C=Y,P=N;else return!1;if(!P&&(O>=B||O<=0))return!0;return(L>0?O<B:O>0)&&I&&C}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){if(this.options.naiveDimensions){if(this.isHorizontal)return this.rootElement.scrollWidth-this.rootElement.clientWidth;return this.rootElement.scrollHeight-this.rootElement.clientHeight}return this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let Q=this.options.wrapper;return this.isHorizontal?Q.scrollX??Q.scrollLeft:Q.scrollY??Q.scrollTop}get scroll(){return this.options.infinite?fH(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(Q){if(this._isScrolling!==Q)this._isScrolling=Q,this.updateClassName()}get isStopped(){return this._isStopped}set isStopped(Q){if(this._isStopped!==Q)this._isStopped=Q,this.updateClassName()}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(Q){if(this._isLocked!==Q)this._isLocked=Q,this.updateClassName()}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let Q="lenis";if(this.options.autoToggle)Q+=" lenis-autoToggle";if(this.isStopped)Q+=" lenis-stopped";if(this.isLocked)Q+=" lenis-locked";if(this.isScrolling)Q+=" lenis-scrolling";if(this.isScrolling==="smooth")Q+=" lenis-smooth";return Q}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach((Q)=>{this.rootElement.classList.add(Q)})}cleanUpClassName(){for(let Q of Array.from(this.rootElement.classList))if(Q==="lenis"||Q.startsWith("lenis-"))this.rootElement.classList.remove(Q)}};var TG=(J,Q)=>Q>0?J.scrollTop+J.clientHeight<J.scrollHeight-1:J.scrollTop>0;function uH(J,Q){let Z=null,$=0,K=0,W=!1,H=()=>{let U=K-Z.scrollTop;Z.scrollTop+=Math.abs(U)<1.5?U:U*0.3;let X=Z.scrollTop;if(Math.abs(K-X)<1||Math.abs(U)<1.5)return void(W=!1);requestAnimationFrame(H)};J.addEventListener("wheel",(U)=>{if(U.ctrlKey||Math.abs(U.deltaX)>Math.abs(U.deltaY))return;let X=U.deltaY*(U.deltaMode===1?18:U.deltaMode===2?innerHeight*0.8:1),Y=U.timeStamp-$>160;if($=U.timeStamp,Y){Z=null;for(let G=U.target.closest?.(".scroll, .list, .page, .talk, .body, .steps");G;G=G.parentElement?.closest(".scroll, .list, .page, .talk, .body, .steps"))if(TG(G,X)){Z=G;break}if(W=!1,Z)K=Z.scrollTop}if(!Z?.isConnected)return;if(U.preventDefault(),U.stopPropagation(),K=Math.min(Z.scrollHeight-Z.clientHeight,Math.max(0,(W?K:Z.scrollTop)+X)),Q)Z.scrollTop=K;else if(!W)W=!0,requestAnimationFrame(H)},{passive:!1,capture:!0})}var PU="188";var zU=0,WK=1,CU=2;var UQ=1,_U=2,Z6=3,C7=0,q9=1,sJ=2,y6=0,XQ=1,YQ=2,HK=3,UK=4,AU=5;var _7=100,TU=101,kU=102,SU=103,wU=104,jU=200,vU=201,yU=202,fU=203,xU=204,bU=205,hU=206,gU=207,pU=208,mU=209,uU=210,dU=211,lU=212,cU=213,nU=214,sU=0,iU=1,oU=2,XK=3,aU=4,rU=5,tU=6,eU=7,JX=0,QX=1,ZX=2,O8=0,YK=1,GK=2,EK=3,NK=4,qK=5,GQ=6,FK=7;var f6=301,$6=302,EQ=303,NQ=304,A7=1000,BZ=1001,$X=1002,S9=1003,IZ=1004;var DK=1005;var b9=1006,KX=1007;var K6=1008;var $8=1009,WX=1010,HX=1011,qQ=1012,OK=1013,W6=1014,h9=1015,g9=1016,RK=1017,MK=1018,x6=1020,UX=35902,XX=35899,YX=1021,GX=1022,v8=1023,b6=1026,y8=1027,EX=1028,VK=1029,h6=1030,LK=1031;var BK=1033,PZ=33776,zZ=33777,CZ=33778,_Z=33779,IK=35840,PK=35841,zK=35842,CK=35843,_K=36196,AK=37492,TK=37496,kK=37488,SK=37489,AZ=37490,wK=37491,jK=37808,vK=37809,yK=37810,fK=37811,xK=37812,bK=37813,hK=37814,gK=37815,pK=37816,mK=37817,uK=37818,dK=37819,lK=37820,cK=37821,nK=36492,sK=36494,iK=36495,oK=36283,aK=36284,TZ=36285,rK=36286;var tK=0,NX=1,f8="",H6="srgb",eK="srgb-linear",JW="linear",PJ="srgb";var qX=512,FX=513,DX=514,QW=515,OX=516,RX=517,ZW=518,$W=519;var KW="300 es",WW=2000;function kG(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var SG={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")SG.Float16Array=Float16Array;function wG(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function B7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function MX(){let J=B7("canvas");return J.style.display="block",J}var dH={},I7=null;function HW(...J){let Q="THREE."+J.shift();if(I7)I7("log",Q,...J);else console.log(Q,...J)}function VX(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let Z=J[1];if(Z&&Z.isStackTrace)J[0]+=" "+Z.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function d0(...J){J=VX(J);let Q="THREE."+J.shift();if(I7)I7("warn",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.warn(Z.getError(Q));else console.warn(Q,...J)}}function u0(...J){J=VX(J);let Q="THREE."+J.shift();if(I7)I7("error",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.error(Z.getError(Q));else console.error(Q,...J)}}function x9(...J){let Q=J.join(" ");if(Q in dH)return;dH[Q]=!0,d0(...J)}function LX(J,Q,Z){return new Promise(function($,K){function W(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:K();break;case J.TIMEOUT_EXPIRED:setTimeout(W,Z);break;default:$()}}setTimeout(W,Z)})}var BX={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class x8{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let $=Z[J];if($!==void 0){let K=$.indexOf(Q);if(K!==-1)$.splice(K,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let $=Z.slice(0);for(let K=0,W=$.length;K<W;K++)$[K].call(this,J);J.target=null}}}var E9=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lH=1234567,JQ=Math.PI/180,w6=180/Math.PI;function g6(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(E9[J&255]+E9[J>>8&255]+E9[J>>16&255]+E9[J>>24&255]+"-"+E9[Q&255]+E9[Q>>8&255]+"-"+E9[Q>>16&15|64]+E9[Q>>24&255]+"-"+E9[Z&63|128]+E9[Z>>8&255]+"-"+E9[Z>>16&255]+E9[Z>>24&255]+E9[$&255]+E9[$>>8&255]+E9[$>>16&255]+E9[$>>24&255]).toLowerCase()}function JJ(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function UW(J,Q){return(J%Q+Q)%Q}function jG(J,Q,Z,$,K){return $+(J-Q)*(K-$)/(Z-Q)}function vG(J,Q,Z){if(J!==Q)return(Z-J)/(Q-J);else return 0}function QQ(J,Q,Z){return(1-Z)*J+Z*Q}function yG(J,Q,Z,$){return QQ(J,Q,1-Math.exp(-Z*$))}function fG(J,Q=1){return Q-Math.abs(UW(J,Q*2)-Q)}function xG(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*(3-2*J)}function bG(J,Q,Z){if(J<=Q)return 0;if(J>=Z)return 1;return J=(J-Q)/(Z-Q),J*J*J*(J*(J*6-15)+10)}function hG(J,Q){return J+Math.floor(Math.random()*(Q-J+1))}function gG(J,Q){return J+Math.random()*(Q-J)}function pG(J){return J*(0.5-Math.random())}function mG(J){if(J!==void 0)lH=J;let Q=lH+=1831565813;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}function uG(J){return J*JQ}function dG(J){return J*w6}function lG(J){return J>0&&Number.isInteger(J)&&2**Math.round(Math.log2(J))===J}function cG(J){return Math.pow(2,Math.ceil(Math.log2(J)))}function FQ(J){return Math.pow(2,Math.floor(Math.log2(J)))}function nG(J,Q,Z,$,K){let{cos:W,sin:H}=Math,U=W(Z/2),X=H(Z/2),Y=W((Q+$)/2),G=H((Q+$)/2),N=W((Q-$)/2),E=H((Q-$)/2),q=W(($-Q)/2),F=H(($-Q)/2);switch(K){case"XYX":J.set(U*G,X*N,X*E,U*Y);break;case"YZY":J.set(X*E,U*G,X*N,U*Y);break;case"ZXZ":J.set(X*N,X*E,U*G,U*Y);break;case"XZX":J.set(U*G,X*F,X*q,U*Y);break;case"YXY":J.set(X*q,U*G,X*F,U*Y);break;case"ZYZ":J.set(X*F,X*q,U*G,U*Y);break;default:d0("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+K)}}function XW(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function IX(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let Z=XW(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/Z,-1)}function PX(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let Z=XW(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*Z)}var DQ={DEG2RAD:JQ,RAD2DEG:w6,generateUUID:g6,clamp:JJ,euclideanModulo:UW,mapLinear:jG,inverseLerp:vG,lerp:QQ,damp:yG,pingpong:fG,smoothstep:xG,smootherstep:bG,randInt:hG,randFloat:gG,randFloatSpread:pG,seededRandom:mG,degToRad:uG,radToDeg:dG,isPowerOfTwo:lG,ceilPowerOfTwo:cG,floorPowerOfTwo:FQ,setQuaternionFromProperEuler:nG,normalize:PX,denormalize:IX};class $0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,$=J.elements;return this.x=$[0]*Q+$[3]*Z+$[6],this.y=$[1]*Q+$[4]*Z+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(JJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(JJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),$=Math.sin(Q),K=this.x-J.x,W=this.y-J.y;return this.x=K*Z-W*$+J.x,this.y=K*$+W*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class K8{constructor(J=0,Q=0,Z=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=$}static slerpFlat(J,Q,Z,$,K,W,H){let U=Z[$+0],X=Z[$+1],Y=Z[$+2],G=Z[$+3],N=K[W+0],E=K[W+1],q=K[W+2],F=K[W+3];if(G!==F||U!==N||X!==E||Y!==q){let M=U*N+X*E+Y*q+G*F;if(M<0)N=-N,E=-E,q=-q,F=-F,M=-M;let D=1-H;if(M<0.9995){let O=Math.acos(M),B=Math.sin(O);D=Math.sin(D*O)/B,H=Math.sin(H*O)/B,U=U*D+N*H,X=X*D+E*H,Y=Y*D+q*H,G=G*D+F*H}else{U=U*D+N*H,X=X*D+E*H,Y=Y*D+q*H,G=G*D+F*H;let O=1/Math.sqrt(U*U+X*X+Y*Y+G*G);U*=O,X*=O,Y*=O,G*=O}}J[Q]=U,J[Q+1]=X,J[Q+2]=Y,J[Q+3]=G}static multiplyQuaternionsFlat(J,Q,Z,$,K,W){let H=Z[$],U=Z[$+1],X=Z[$+2],Y=Z[$+3],G=K[W],N=K[W+1],E=K[W+2],q=K[W+3];return J[Q]=H*q+Y*G+U*E-X*N,J[Q+1]=U*q+Y*N+X*G-H*E,J[Q+2]=X*q+Y*E+H*N-U*G,J[Q+3]=Y*q-H*G-U*N-X*E,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,$){return this._x=J,this._y=Q,this._z=Z,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:$,_z:K,_order:W}=J,H=Math.cos,U=Math.sin,X=H(Z/2),Y=H($/2),G=H(K/2),N=U(Z/2),E=U($/2),q=U(K/2);switch(W){case"XYZ":this._x=N*Y*G+X*E*q,this._y=X*E*G-N*Y*q,this._z=X*Y*q+N*E*G,this._w=X*Y*G-N*E*q;break;case"YXZ":this._x=N*Y*G+X*E*q,this._y=X*E*G-N*Y*q,this._z=X*Y*q-N*E*G,this._w=X*Y*G+N*E*q;break;case"ZXY":this._x=N*Y*G-X*E*q,this._y=X*E*G+N*Y*q,this._z=X*Y*q+N*E*G,this._w=X*Y*G-N*E*q;break;case"ZYX":this._x=N*Y*G-X*E*q,this._y=X*E*G+N*Y*q,this._z=X*Y*q-N*E*G,this._w=X*Y*G+N*E*q;break;case"YZX":this._x=N*Y*G+X*E*q,this._y=X*E*G+N*Y*q,this._z=X*Y*q-N*E*G,this._w=X*Y*G-N*E*q;break;case"XZY":this._x=N*Y*G-X*E*q,this._y=X*E*G-N*Y*q,this._z=X*Y*q+N*E*G,this._w=X*Y*G+N*E*q;break;default:d0("Quaternion: .setFromEuler() encountered an unknown order: "+W)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,$=Math.sin(Z);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],$=Q[4],K=Q[8],W=Q[1],H=Q[5],U=Q[9],X=Q[2],Y=Q[6],G=Q[10],N=Z+H+G;if(N>0){let E=0.5/Math.sqrt(N+1);this._w=0.25/E,this._x=(Y-U)*E,this._y=(K-X)*E,this._z=(W-$)*E}else if(Z>H&&Z>G){let E=2*Math.sqrt(1+Z-H-G);this._w=(Y-U)/E,this._x=0.25*E,this._y=($+W)/E,this._z=(K+X)/E}else if(H>G){let E=2*Math.sqrt(1+H-Z-G);this._w=(K-X)/E,this._x=($+W)/E,this._y=0.25*E,this._z=(U+Y)/E}else{let E=2*Math.sqrt(1+G-Z-H);this._w=(W-$)/E,this._x=(K+X)/E,this._y=(U+Y)/E,this._z=0.25*E}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(JJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let $=Math.min(1,Q/Z);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:$,_z:K,_w:W}=J,H=Q._x,U=Q._y,X=Q._z,Y=Q._w;return this._x=Z*Y+W*H+$*X-K*U,this._y=$*Y+W*U+K*H-Z*X,this._z=K*Y+W*X+Z*U-$*H,this._w=W*Y-Z*H-$*U-K*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:Z,_y:$,_z:K,_w:W}=J,H=this.dot(J);if(H<0)Z=-Z,$=-$,K=-K,W=-W,H=-H;let U=1-Q;if(H<0.9995){let X=Math.acos(H),Y=Math.sin(X);U=Math.sin(U*X)/Y,Q=Math.sin(Q*X)/Y,this._x=this._x*U+Z*Q,this._y=this._y*U+$*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this._onChangeCallback()}else this._x=this._x*U+Z*Q,this._y=this._y*U+$*Q,this._z=this._z*U+K*Q,this._w=this._w*U+W*Q,this.normalize();return this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),$=Math.sqrt(1-Z),K=Math.sqrt(Z);return this.set($*Math.sin(J),$*Math.cos(J),K*Math.sin(Q),K*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class v{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,Z=0){this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(cH.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(cH.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,$=this.z,K=J.elements;return this.x=K[0]*Q+K[3]*Z+K[6]*$,this.y=K[1]*Q+K[4]*Z+K[7]*$,this.z=K[2]*Q+K[5]*Z+K[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,$=this.z,K=J.elements,W=1/(K[3]*Q+K[7]*Z+K[11]*$+K[15]);return this.x=(K[0]*Q+K[4]*Z+K[8]*$+K[12])*W,this.y=(K[1]*Q+K[5]*Z+K[9]*$+K[13])*W,this.z=(K[2]*Q+K[6]*Z+K[10]*$+K[14])*W,this}applyQuaternion(J){let Q=this.x,Z=this.y,$=this.z,K=J.x,W=J.y,H=J.z,U=J.w,X=2*(W*$-H*Z),Y=2*(H*Q-K*$),G=2*(K*Z-W*Q);return this.x=Q+U*X+W*G-H*Y,this.y=Z+U*Y+H*X-K*G,this.z=$+U*G+K*Y-W*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,$=this.z,K=J.elements;return this.x=K[0]*Q+K[4]*Z+K[8]*$,this.y=K[1]*Q+K[5]*Z+K[9]*$,this.z=K[2]*Q+K[6]*Z+K[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this.z=JJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this.z=JJ(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(JJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:$,z:K}=J,W=Q.x,H=Q.y,U=Q.z;return this.x=$*U-K*H,this.y=K*W-Z*U,this.z=Z*H-$*W,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return w$.copy(this).projectOnVector(J),this.sub(w$)}reflect(J){return this.sub(w$.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(JJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,$=this.z-J.z;return Q*Q+Z*Z+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let $=Math.sin(Q)*J;return this.x=$*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=$*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=$,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var w$=new v,cH=new K8;class a0{static{this.prototype.isMatrix3=!0}constructor(J,Q,Z,$,K,W,H,U,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,$,K,W,H,U,X)}set(J,Q,Z,$,K,W,H,U,X){let Y=this.elements;return Y[0]=J,Y[1]=$,Y[2]=H,Y[3]=Q,Y[4]=K,Y[5]=U,Y[6]=Z,Y[7]=W,Y[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,$=Q.elements,K=this.elements,W=Z[0],H=Z[3],U=Z[6],X=Z[1],Y=Z[4],G=Z[7],N=Z[2],E=Z[5],q=Z[8],F=$[0],M=$[3],D=$[6],O=$[1],B=$[4],L=$[7],I=$[2],C=$[5],P=$[8];return K[0]=W*F+H*O+U*I,K[3]=W*M+H*B+U*C,K[6]=W*D+H*L+U*P,K[1]=X*F+Y*O+G*I,K[4]=X*M+Y*B+G*C,K[7]=X*D+Y*L+G*P,K[2]=N*F+E*O+q*I,K[5]=N*M+E*B+q*C,K[8]=N*D+E*L+q*P,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],K=J[3],W=J[4],H=J[5],U=J[6],X=J[7],Y=J[8];return Q*W*Y-Q*H*X-Z*K*Y+Z*H*U+$*K*X-$*W*U}invert(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],K=J[3],W=J[4],H=J[5],U=J[6],X=J[7],Y=J[8],G=Y*W-H*X,N=H*U-Y*K,E=X*K-W*U,q=Q*G+Z*N+$*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0);let F=1/q;return J[0]=G*F,J[1]=($*X-Y*Z)*F,J[2]=(H*Z-$*W)*F,J[3]=N*F,J[4]=(Y*Q-$*U)*F,J[5]=($*K-H*Q)*F,J[6]=E*F,J[7]=(Z*U-X*Q)*F,J[8]=(W*Q-Z*K)*F,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,$,K,W,H){let U=Math.cos(K),X=Math.sin(K);return this.set(Z*U,Z*X,-Z*(U*W+X*H)+W+J,-$*X,$*U,-$*(-X*W+U*H)+H+Q,0,0,1),this}scale(J,Q){return x9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(j$.makeScale(J,Q)),this}rotate(J){return x9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(j$.makeRotation(-J)),this}translate(J,Q){return x9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(j$.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let $=0;$<9;$++)if(Q[$]!==Z[$])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var j$=new a0,nH=new a0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),sH=new a0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function sG(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(K,W,H){if(this.enabled===!1||W===H||!W||!H)return K;if(this.spaces[W].transfer==="srgb")K.r=j8(K.r),K.g=j8(K.g),K.b=j8(K.b);if(this.spaces[W].primaries!==this.spaces[H].primaries)K.applyMatrix3(this.spaces[W].toXYZ),K.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")K.r=L7(K.r),K.g=L7(K.g),K.b=L7(K.b);return K},workingToColorSpace:function(K,W){return this.convert(K,this.workingColorSpace,W)},colorSpaceToWorking:function(K,W){return this.convert(K,W,this.workingColorSpace)},getPrimaries:function(K){return this.spaces[K].primaries},getTransfer:function(K){if(K==="")return"linear";return this.spaces[K].transfer},getToneMappingMode:function(K){return this.spaces[K].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(K,W=this.workingColorSpace){return K.fromArray(this.spaces[W].luminanceCoefficients)},define:function(K){Object.assign(this.spaces,K)},_getMatrix:function(K,W,H){return K.copy(this.spaces[H].fromXYZ).multiply(this.spaces[W].toXYZ)},_getDrawingBufferColorSpace:function(K){return this.spaces[K].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(K=this.workingColorSpace){return this.spaces[K].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],$=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:$,transfer:"linear",toXYZ:nH,fromXYZ:sH,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:$,transfer:"srgb",toXYZ:nH,fromXYZ:sH,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var GJ=sG();function j8(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function L7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var H7;class YW{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(H7===void 0)H7=B7("canvas");H7.width=J.width,H7.height=J.height;let $=H7.getContext("2d");if(J instanceof ImageData)$.putImageData(J,0,0);else $.drawImage(J,0,0,J.width,J.height);Z=H7}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=B7("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let $=Z.getImageData(0,0,J.width,J.height),K=$.data;for(let W=0;W<K.length;W++)K[W]=j8(K[W]/255)*255;return Z.putImageData($,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(j8(Q[Z]/255)*255);else Q[Z]=j8(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return d0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var iG=0;class OQ{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:iG++}),this.uuid=g6(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},$=this.data;if($!==null){let K;if(Array.isArray($)){K=[];for(let W=0,H=$.length;W<H;W++)if($[W].isDataTexture)K.push(v$($[W].image));else K.push(v$($[W]))}else K=v$($);Z.url=K}if(!Q)J.images[this.uuid]=Z;return Z}}function v$(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return YW.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return d0("Texture: Unable to serialize Texture."),{}}var oG=0,y$=new v;class K9 extends x8{constructor(J=K9.DEFAULT_IMAGE,Q=K9.DEFAULT_MAPPING,Z=1001,$=1001,K=1006,W=1008,H=1023,U=1009,X=K9.DEFAULT_ANISOTROPY,Y=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:oG++}),this.uuid=g6(),this.name="",this.source=new OQ(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=$,this.magFilter=K,this.minFilter=W,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=U,this.offset=new $0(0,0),this.repeat=new $0(1,1),this.center=new $0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new a0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(y$).x}get height(){return this.source.getSize(y$).y}get depth(){return this.source.getSize(y$).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){d0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){d0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if($&&Z&&($.isVector2&&Z.isVector2))$.copy(Z);else if($&&Z&&($.isVector3&&Z.isVector3))$.copy(Z);else if($&&Z&&($.isMatrix3&&Z.isMatrix3))$.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}K9.DEFAULT_IMAGE=null;K9.DEFAULT_MAPPING=300;K9.DEFAULT_ANISOTROPY=1;class _J{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,Z=0,$=1){this.x=J,this.y=Q,this.z=Z,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,$){return this.x=J,this.y=Q,this.z=Z,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,$=this.z,K=this.w,W=J.elements;return this.x=W[0]*Q+W[4]*Z+W[8]*$+W[12]*K,this.y=W[1]*Q+W[5]*Z+W[9]*$+W[13]*K,this.z=W[2]*Q+W[6]*Z+W[10]*$+W[14]*K,this.w=W[3]*Q+W[7]*Z+W[11]*$+W[15]*K,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=JJ(J.w,-1,1);this.w=2*Math.acos(Q);let Z=Math.sqrt(1-Q*Q);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,$,K,W=0.01,H=0.1,U=J.elements,X=U[0],Y=U[4],G=U[8],N=U[1],E=U[5],q=U[9],F=U[2],M=U[6],D=U[10];if(Math.abs(Y-N)<0.01&&Math.abs(G-F)<0.01&&Math.abs(q-M)<0.01){if(Math.abs(Y+N)<0.1&&Math.abs(G+F)<0.1&&Math.abs(q+M)<0.1&&Math.abs(X+E+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let B=(X+1)/2,L=(E+1)/2,I=(D+1)/2,C=(Y+N)/4,P=(G+F)/4,V=(q+M)/4;if(B>L&&B>I)if(B<0.01)Z=0,$=0.707106781,K=0.707106781;else Z=Math.sqrt(B),$=C/Z,K=P/Z;else if(L>I)if(L<0.01)Z=0.707106781,$=0,K=0.707106781;else $=Math.sqrt(L),Z=C/$,K=V/$;else if(I<0.01)Z=0.707106781,$=0.707106781,K=0;else K=Math.sqrt(I),Z=P/K,$=V/K;return this.set(Z,$,K,Q),this}let O=Math.sqrt((M-q)*(M-q)+(G-F)*(G-F)+(N-Y)*(N-Y));if(Math.abs(O)<0.001)O=1;return this.x=(M-q)/O,this.y=(G-F)/O,this.z=(N-Y)/O,this.w=Math.acos((X+E+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this.z=JJ(this.z,J.z,Q.z),this.w=JJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this.z=JJ(this.z,J,Q),this.w=JJ(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(JJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class GW extends x8{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new _J(0,0,J,Q),this.scissorTest=!1,this.viewport=new _J(0,0,J,Q),this.textures=[];let $=Z.count;for(let K=0;K<$;K++)this.textures[K]=new K9({width:J,height:Q,depth:Z.depth}),this.textures[K].isRenderTargetTexture=!0,this.textures[K].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveColorBuffer=Z.resolveColorBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.storeMultisampledColorBuffer=Z.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Z.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Z.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview,this.useArrayDepthTexture=Z.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let K=0,W=this.textures.length;K<W;K++){let H=this.textures[K],U=H.images?H.images[0]:H.image;if(U.width=J,U.height=Q,U.depth=Z,H.isData3DTexture!==!0)H.isArrayTexture=U.depth>1}let $=this._depthTexture;if(this.textures.length===0&&$!==null&&$.renderTarget===this)$.image.width=J,$.image.height=Q,$.image.depth=Z;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let $=Object.assign({},J.textures[Q].image);this.textures[Q].source=new OQ($)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class F9 extends GW{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class kZ extends K9{constructor(J=null,Q=1,Z=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class EW extends K9{constructor(J=null,Q=1,Z=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class IJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,Z,$,K,W,H,U,X,Y,G,N,E,q,F,M){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,$,K,W,H,U,X,Y,G,N,E,q,F,M)}set(J,Q,Z,$,K,W,H,U,X,Y,G,N,E,q,F,M){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=Z,D[12]=$,D[1]=K,D[5]=W,D[9]=H,D[13]=U,D[2]=X,D[6]=Y,D[10]=G,D[14]=N,D[3]=E,D[7]=q,D[11]=F,D[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new IJ().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),Z.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,Z=J.elements,$=1/U7.setFromMatrixColumn(J,0).length(),K=1/U7.setFromMatrixColumn(J,1).length(),W=1/U7.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*$,Q[1]=Z[1]*$,Q[2]=Z[2]*$,Q[3]=0,Q[4]=Z[4]*K,Q[5]=Z[5]*K,Q[6]=Z[6]*K,Q[7]=0,Q[8]=Z[8]*W,Q[9]=Z[9]*W,Q[10]=Z[10]*W,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,$=J.y,K=J.z,W=Math.cos(Z),H=Math.sin(Z),U=Math.cos($),X=Math.sin($),Y=Math.cos(K),G=Math.sin(K);if(J.order==="XYZ"){let N=W*Y,E=W*G,q=H*Y,F=H*G;Q[0]=U*Y,Q[4]=-U*G,Q[8]=X,Q[1]=E+q*X,Q[5]=N-F*X,Q[9]=-H*U,Q[2]=F-N*X,Q[6]=q+E*X,Q[10]=W*U}else if(J.order==="YXZ"){let N=U*Y,E=U*G,q=X*Y,F=X*G;Q[0]=N+F*H,Q[4]=q*H-E,Q[8]=W*X,Q[1]=W*G,Q[5]=W*Y,Q[9]=-H,Q[2]=E*H-q,Q[6]=F+N*H,Q[10]=W*U}else if(J.order==="ZXY"){let N=U*Y,E=U*G,q=X*Y,F=X*G;Q[0]=N-F*H,Q[4]=-W*G,Q[8]=q+E*H,Q[1]=E+q*H,Q[5]=W*Y,Q[9]=F-N*H,Q[2]=-W*X,Q[6]=H,Q[10]=W*U}else if(J.order==="ZYX"){let N=W*Y,E=W*G,q=H*Y,F=H*G;Q[0]=U*Y,Q[4]=q*X-E,Q[8]=N*X+F,Q[1]=U*G,Q[5]=F*X+N,Q[9]=E*X-q,Q[2]=-X,Q[6]=H*U,Q[10]=W*U}else if(J.order==="YZX"){let N=W*U,E=W*X,q=H*U,F=H*X;Q[0]=U*Y,Q[4]=F-N*G,Q[8]=q*G+E,Q[1]=G,Q[5]=W*Y,Q[9]=-H*Y,Q[2]=-X*Y,Q[6]=E*G+q,Q[10]=N-F*G}else if(J.order==="XZY"){let N=W*U,E=W*X,q=H*U,F=H*X;Q[0]=U*Y,Q[4]=-G,Q[8]=X*Y,Q[1]=N*G+F,Q[5]=W*Y,Q[9]=E*G-q,Q[2]=q*G-E,Q[6]=H*Y,Q[10]=F*G+N}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(aG,J,rG)}lookAt(J,Q,Z){let $=this.elements;if(T9.subVectors(J,Q),T9.lengthSq()===0)T9.z=1;if(T9.normalize(),t8.crossVectors(Z,T9),t8.lengthSq()===0){if(Math.abs(Z.z)===1)T9.x+=0.0001;else T9.z+=0.0001;T9.normalize(),t8.crossVectors(Z,T9)}return t8.normalize(),sQ.crossVectors(T9,t8),$[0]=t8.x,$[4]=sQ.x,$[8]=T9.x,$[1]=t8.y,$[5]=sQ.y,$[9]=T9.y,$[2]=t8.z,$[6]=sQ.z,$[10]=T9.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,$=Q.elements,K=this.elements,W=Z[0],H=Z[4],U=Z[8],X=Z[12],Y=Z[1],G=Z[5],N=Z[9],E=Z[13],q=Z[2],F=Z[6],M=Z[10],D=Z[14],O=Z[3],B=Z[7],L=Z[11],I=Z[15],C=$[0],P=$[4],V=$[8],z=$[12],T=$[1],j=$[5],S=$[9],h=$[13],y=$[2],b=$[6],d=$[10],s=$[14],g=$[3],t=$[7],c=$[11],o=$[15];return K[0]=W*C+H*T+U*y+X*g,K[4]=W*P+H*j+U*b+X*t,K[8]=W*V+H*S+U*d+X*c,K[12]=W*z+H*h+U*s+X*o,K[1]=Y*C+G*T+N*y+E*g,K[5]=Y*P+G*j+N*b+E*t,K[9]=Y*V+G*S+N*d+E*c,K[13]=Y*z+G*h+N*s+E*o,K[2]=q*C+F*T+M*y+D*g,K[6]=q*P+F*j+M*b+D*t,K[10]=q*V+F*S+M*d+D*c,K[14]=q*z+F*h+M*s+D*o,K[3]=O*C+B*T+L*y+I*g,K[7]=O*P+B*j+L*b+I*t,K[11]=O*V+B*S+L*d+I*c,K[15]=O*z+B*h+L*s+I*o,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],$=J[8],K=J[12],W=J[1],H=J[5],U=J[9],X=J[13],Y=J[2],G=J[6],N=J[10],E=J[14],q=J[3],F=J[7],M=J[11],D=J[15],O=U*E-X*N,B=H*E-X*G,L=H*N-U*G,I=W*E-X*Y,C=W*N-U*Y,P=W*G-H*Y;return Q*(F*O-M*B+D*L)-Z*(q*O-M*I+D*C)+$*(q*B-F*I+D*P)-K*(q*L-F*C+M*P)}determinantAffine(){let J=this.elements,Q=J[0],Z=J[4],$=J[8],K=J[1],W=J[5],H=J[9],U=J[2],X=J[6],Y=J[10];return Q*(W*Y-H*X)-Z*(K*Y-H*U)+$*(K*X-W*U)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Q,$[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],$=J[2],K=J[3],W=J[4],H=J[5],U=J[6],X=J[7],Y=J[8],G=J[9],N=J[10],E=J[11],q=J[12],F=J[13],M=J[14],D=J[15],O=Q*H-Z*W,B=Q*U-$*W,L=Q*X-K*W,I=Z*U-$*H,C=Z*X-K*H,P=$*X-K*U,V=Y*F-G*q,z=Y*M-N*q,T=Y*D-E*q,j=G*M-N*F,S=G*D-E*F,h=N*D-E*M,y=O*h-B*S+L*j+I*T-C*z+P*V;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/y;return J[0]=(H*h-U*S+X*j)*b,J[1]=($*S-Z*h-K*j)*b,J[2]=(F*P-M*C+D*I)*b,J[3]=(N*C-G*P-E*I)*b,J[4]=(U*T-W*h-X*z)*b,J[5]=(Q*h-$*T+K*z)*b,J[6]=(M*L-q*P-D*B)*b,J[7]=(Y*P-N*L+E*B)*b,J[8]=(W*S-H*T+X*V)*b,J[9]=(Z*T-Q*S-K*V)*b,J[10]=(q*C-F*L+D*O)*b,J[11]=(G*L-Y*C-E*O)*b,J[12]=(H*z-W*j-U*V)*b,J[13]=(Q*j-Z*z+$*V)*b,J[14]=(F*B-q*I-M*O)*b,J[15]=(Y*I-G*B+N*O)*b,this}scale(J){let Q=this.elements,Z=J.x,$=J.y,K=J.z;return Q[0]*=Z,Q[4]*=$,Q[8]*=K,Q[1]*=Z,Q[5]*=$,Q[9]*=K,Q[2]*=Z,Q[6]*=$,Q[10]*=K,Q[3]*=Z,Q[7]*=$,Q[11]*=K,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,$))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),$=Math.sin(Q),K=1-Z,W=J.x,H=J.y,U=J.z,X=K*W,Y=K*H;return this.set(X*W+Z,X*H-$*U,X*U+$*H,0,X*H+$*U,Y*H+Z,Y*U-$*W,0,X*U-$*H,Y*U+$*W,K*U*U+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,$,K,W){return this.set(1,Z,K,0,J,1,W,0,Q,$,1,0,0,0,0,1),this}compose(J,Q,Z){let $=this.elements,K=Q._x,W=Q._y,H=Q._z,U=Q._w,X=K+K,Y=W+W,G=H+H,N=K*X,E=K*Y,q=K*G,F=W*Y,M=W*G,D=H*G,O=U*X,B=U*Y,L=U*G,I=Z.x,C=Z.y,P=Z.z;return $[0]=(1-(F+D))*I,$[1]=(E+L)*I,$[2]=(q-B)*I,$[3]=0,$[4]=(E-L)*C,$[5]=(1-(N+D))*C,$[6]=(M+O)*C,$[7]=0,$[8]=(q+B)*P,$[9]=(M-O)*P,$[10]=(1-(N+F))*P,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Q,Z){let $=this.elements;J.x=$[12],J.y=$[13],J.z=$[14];let K=this.determinantAffine();if(K===0)return Z.set(1,1,1),Q.identity(),this;let W=U7.set($[0],$[1],$[2]).length(),H=U7.set($[4],$[5],$[6]).length(),U=U7.set($[8],$[9],$[10]).length();if(K<0)W=-W;r9.copy(this);let X=1/W,Y=1/H,G=1/U;return r9.elements[0]*=X,r9.elements[1]*=X,r9.elements[2]*=X,r9.elements[4]*=Y,r9.elements[5]*=Y,r9.elements[6]*=Y,r9.elements[8]*=G,r9.elements[9]*=G,r9.elements[10]*=G,Q.setFromRotationMatrix(r9),Z.x=W,Z.y=H,Z.z=U,this}makePerspective(J,Q,Z,$,K,W,H=2000,U=!1){let X=this.elements,Y=2*K/(Q-J),G=2*K/(Z-$),N=(Q+J)/(Q-J),E=(Z+$)/(Z-$),q,F;if(U)q=K/(W-K),F=W*K/(W-K);else if(H===2000)q=-(W+K)/(W-K),F=-2*W*K/(W-K);else if(H===2001)q=-W/(W-K),F=-W*K/(W-K);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=Y,X[4]=0,X[8]=N,X[12]=0,X[1]=0,X[5]=G,X[9]=E,X[13]=0,X[2]=0,X[6]=0,X[10]=q,X[14]=F,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,Z,$,K,W,H=2000,U=!1){let X=this.elements,Y=2/(Q-J),G=2/(Z-$),N=-(Q+J)/(Q-J),E=-(Z+$)/(Z-$),q,F;if(U)q=1/(W-K),F=W/(W-K);else if(H===2000)q=-2/(W-K),F=-(W+K)/(W-K);else if(H===2001)q=-1/(W-K),F=-K/(W-K);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=Y,X[4]=0,X[8]=0,X[12]=N,X[1]=0,X[5]=G,X[9]=0,X[13]=E,X[2]=0,X[6]=0,X[10]=q,X[14]=F,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let $=0;$<16;$++)if(Q[$]!==Z[$])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var U7=new v,r9=new IJ,aG=new v(0,0,0),rG=new v(1,1,1),t8=new v,sQ=new v,T9=new v,iH=new IJ,oH=new K8;class Z8{constructor(J=0,Q=0,Z=0,$=Z8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,$=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let $=J.elements,K=$[0],W=$[4],H=$[8],U=$[1],X=$[5],Y=$[9],G=$[2],N=$[6],E=$[10];switch(Q){case"XYZ":if(this._y=Math.asin(JJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-Y,E),this._z=Math.atan2(-W,K);else this._x=Math.atan2(N,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-JJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._y=Math.atan2(H,E),this._z=Math.atan2(U,X);else this._y=Math.atan2(-G,K),this._z=0;break;case"ZXY":if(this._x=Math.asin(JJ(N,-1,1)),Math.abs(N)<0.9999999)this._y=Math.atan2(-G,E),this._z=Math.atan2(-W,X);else this._y=0,this._z=Math.atan2(U,K);break;case"ZYX":if(this._y=Math.asin(-JJ(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(N,E),this._z=Math.atan2(U,K);else this._x=0,this._z=Math.atan2(-W,X);break;case"YZX":if(this._z=Math.asin(JJ(U,-1,1)),Math.abs(U)<0.9999999)this._x=Math.atan2(-Y,X),this._y=Math.atan2(-G,K);else this._x=0,this._y=Math.atan2(H,E);break;case"XZY":if(this._z=Math.asin(-JJ(W,-1,1)),Math.abs(W)<0.9999999)this._x=Math.atan2(N,X),this._y=Math.atan2(H,K);else this._x=Math.atan2(-Y,E),this._y=0;break;default:d0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return iH.makeRotationFromQuaternion(J),this.setFromRotationMatrix(iH,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return oH.setFromEuler(this),this.setFromQuaternion(oH,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Z8.DEFAULT_ORDER="XYZ";class SZ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var tG=0,aH=new v,X7=new K8,_8=new IJ,iQ=new v,o7=new v,eG=new v,J5=new K8,rH=new v(1,0,0),tH=new v(0,1,0),eH=new v(0,0,1),JU={type:"added"},Q5={type:"removed"},Y7={type:"childadded",child:null},f$={type:"childremoved",child:null},x$=!0,b$=!0;class C9 extends x8{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:tG++}),this.uuid=g6(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=C9.DEFAULT_UP.clone();let J=new v,Q=new Z8,Z=new K8,$=new v(1,1,1);function K(){Z.setFromEuler(Q,!1)}function W(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(K),Z._onChange(W),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new IJ},normalMatrix:{value:new a0}}),this.matrix=new IJ,this.matrixWorld=new IJ,this.matrixAutoUpdate=x$,this.matrixWorldAutoUpdate=b$,this.matrixWorldNeedsUpdate=!1,this.layers=new SZ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return X7.setFromAxisAngle(J,Q),this.quaternion.multiply(X7),this}rotateOnWorldAxis(J,Q){return X7.setFromAxisAngle(J,Q),this.quaternion.premultiply(X7),this}rotateX(J){return this.rotateOnAxis(rH,J)}rotateY(J){return this.rotateOnAxis(tH,J)}rotateZ(J){return this.rotateOnAxis(eH,J)}translateOnAxis(J,Q){return aH.copy(J).applyQuaternion(this.quaternion),this.position.add(aH.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(rH,J)}translateY(J){return this.translateOnAxis(tH,J)}translateZ(J){return this.translateOnAxis(eH,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(_8.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)iQ.copy(J);else iQ.set(J,Q,Z);let $=this.parent;if(this.updateWorldMatrix(!0,!1),o7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)_8.lookAt(o7,iQ,this.up);else _8.lookAt(iQ,o7,this.up);if(this.quaternion.setFromRotationMatrix(_8),$)_8.extractRotation($.matrixWorld),X7.setFromRotationMatrix(_8),this.quaternion.premultiply(X7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return u0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(JU),Y7.child=J,this.dispatchEvent(Y7),Y7.child=null;else u0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(Q5),f$.child=J,this.dispatchEvent(f$),f$.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),_8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),_8.multiply(J.parent.matrixWorld);return J.applyMatrix4(_8),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(JU),Y7.child=J,this.dispatchEvent(Y7),Y7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,$=this.children.length;Z<$;Z++){let W=this.children[Z].getObjectByProperty(J,Q);if(W!==void 0)return W}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let $=this.children;for(let K=0,W=$.length;K<W;K++)$[K].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(o7,J,eG),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(o7,J5,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:Z,z:$}=J,K=this.matrix.elements;K[12]+=Q-K[0]*Q-K[4]*Z-K[8]*$,K[13]+=Z-K[1]*Q-K[5]*Z-K[9]*$,K[14]+=$-K[2]*Q-K[6]*Z-K[10]*$}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,$=Q.length;Z<$;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q,Z=!1){let $=this.parent;if(J===!0&&$!==null){if($.updateWorldMatrix(!0,!1)===!0)Z=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Z){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Z=!0}if(Q===!0){let K=this.children;for(let W=0,H=K.length;W<H;W++)K[W].updateWorldMatrix(!1,!0,Z)}return Z}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,$.name=this.name,$.castShadow=this.castShadow,$.receiveShadow=this.receiveShadow,$.visible=this.visible,$.frustumCulled=this.frustumCulled,$.renderOrder=this.renderOrder,$.static=this.static,$.matrixAutoUpdate=this.matrixAutoUpdate,$.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.pivot!==null)$.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)$.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)$.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)$.count=this.count;if(this.isInstancedMesh){if($.type="InstancedMesh",$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)$.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),$.instanceInfo=this._instanceInfo.map((H)=>({...H})),$.availableInstanceIds=this._availableInstanceIds.slice(),$.availableGeometryIds=this._availableGeometryIds.slice(),$.nextIndexStart=this._nextIndexStart,$.nextVertexStart=this._nextVertexStart,$.geometryCount=this._geometryCount,$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.matricesTexture=this._matricesTexture.toJSON(J),$.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)$.boundingBox=this.boundingBox.toJSON()}function K(H,U){if(H[U.uuid]===void 0)H[U.uuid]=U.toJSON(J);return U.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=K(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let U=H.shapes;if(Array.isArray(U))for(let X=0,Y=U.length;X<Y;X++){let G=U[X];K(J.shapes,G)}else K(J.shapes,U)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)K(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let U=0,X=this.material.length;U<X;U++)H.push(K(J.materials,this.material[U]));$.material=H}else $.material=K(J.materials,this.material);if(this.children.length>0){$.children=[];for(let H=0;H<this.children.length;H++)$.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let H=0;H<this.animations.length;H++){let U=this.animations[H];$.animations.push(K(J.animations,U))}}if(Q){let H=W(J.geometries),U=W(J.materials),X=W(J.textures),Y=W(J.images),G=W(J.shapes),N=W(J.skeletons),E=W(J.animations),q=W(J.nodes);if(H.length>0)Z.geometries=H;if(U.length>0)Z.materials=U;if(X.length>0)Z.textures=X;if(Y.length>0)Z.images=Y;if(G.length>0)Z.shapes=G;if(N.length>0)Z.skeletons=N;if(E.length>0)Z.animations=E;if(q.length>0)Z.nodes=q}return Z.object=$,Z;function W(H){let U=[];for(let X in H){let Y=H[X];delete Y.metadata,U.push(Y)}return U}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let $=J.children[Z];this.add($.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return x9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),x$}static set DEFAULT_MATRIX_AUTO_UPDATE(J){x9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),x$=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return x9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),b$}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){x9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),b$=J}}C9.DEFAULT_UP=new v(0,1,0);class hJ extends C9{constructor(){super();this.isGroup=!0,this.type="Group"}}var Z5={type:"move"};class RQ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new hJ,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new hJ,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new hJ,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let $=null,K=null,W=null,H=this._targetRay,U=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){W=!0;for(let F of J.hand.values()){let M=Q.getJointPose(F,Z),D=this._getHandJoint(X,F);if(M!==null)D.matrix.fromArray(M.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=M.radius;D.visible=M!==null}let Y=X.joints["index-finger-tip"],G=X.joints["thumb-tip"],N=Y.position.distanceTo(G.position),E=0.02,q=0.005;if(X.inputState.pinching&&N>E+q)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&N<=E-q)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(U!==null&&J.gripSpace){if(K=Q.getPose(J.gripSpace,Z),K!==null){if(U.matrix.fromArray(K.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.matrixWorldNeedsUpdate=!0,K.linearVelocity)U.hasLinearVelocity=!0,U.linearVelocity.copy(K.linearVelocity);else U.hasLinearVelocity=!1;if(K.angularVelocity)U.hasAngularVelocity=!0,U.angularVelocity.copy(K.angularVelocity);else U.hasAngularVelocity=!1;if(U.eventsEnabled)U.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if($=Q.getPose(J.targetRaySpace,Z),$===null&&K!==null)$=K;if($!==null){if(H.matrix.fromArray($.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,$.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy($.linearVelocity);else H.hasLinearVelocity=!1;if($.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy($.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent(Z5)}}}if(H!==null)H.visible=$!==null;if(U!==null)U.visible=K!==null;if(X!==null)X.visible=W!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new hJ;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}var zX={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},t9={h:0,s:0,l:0},_6={h:0,s:0,l:0};function h$(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class l0{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,GJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,$=GJ.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,GJ.colorSpaceToWorking(this,$),this}setHSL(J,Q,Z,$=GJ.workingColorSpace){if(J=UW(J,1),Q=JJ(Q,0,1),Z=JJ(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let K=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,W=2*Z-K;this.r=h$(W,K,J+0.3333333333333333),this.g=h$(W,K,J),this.b=h$(W,K,J-0.3333333333333333)}return GJ.colorSpaceToWorking(this,$),this}setStyle(J,Q="srgb"){function Z(K){if(K===void 0)return;if(parseFloat(K)<1)d0("Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let K,W=$[1],H=$[2];switch(W){case"rgb":case"rgba":if(K=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return Z(K[4]),this.setRGB(Math.min(255,parseInt(K[1],10))/255,Math.min(255,parseInt(K[2],10))/255,Math.min(255,parseInt(K[3],10))/255,Q);if(K=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return Z(K[4]),this.setRGB(Math.min(100,parseFloat(K[1]))/100,Math.min(100,parseFloat(K[2]))/100,Math.min(100,parseFloat(K[3]))/100,Q);break;case"hsl":case"hsla":if(K=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return Z(K[4]),this.setHSL(parseFloat(K[1])/360,parseFloat(K[2])/100,parseFloat(K[3])/100,Q);break;default:d0("Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let K=$[1],W=K.length;if(W===3)return this.setRGB(parseInt(K.charAt(0),16)/15,parseInt(K.charAt(1),16)/15,parseInt(K.charAt(2),16)/15,Q);else if(W===6)return this.setHex(parseInt(K,16),Q);else d0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=zX[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else d0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=j8(J.r),this.g=j8(J.g),this.b=j8(J.b),this}copyLinearToSRGB(J){return this.r=L7(J.r),this.g=L7(J.g),this.b=L7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return GJ.workingToColorSpace(N9.copy(this),J),Math.round(JJ(N9.r*255,0,255))*65536+Math.round(JJ(N9.g*255,0,255))*256+Math.round(JJ(N9.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=GJ.workingColorSpace){GJ.workingToColorSpace(N9.copy(this),Q);let{r:Z,g:$,b:K}=N9,W=Math.max(Z,$,K),H=Math.min(Z,$,K),U,X,Y=(H+W)/2;if(H===W)U=0,X=0;else{let G=W-H;switch(X=Y<=0.5?G/(W+H):G/(2-W-H),W){case Z:U=($-K)/G+($<K?6:0);break;case $:U=(K-Z)/G+2;break;case K:U=(Z-$)/G+4;break}U/=6}return J.h=U,J.s=X,J.l=Y,J}getRGB(J,Q=GJ.workingColorSpace){return GJ.workingToColorSpace(N9.copy(this),Q),J.r=N9.r,J.g=N9.g,J.b=N9.b,J}getStyle(J="srgb"){GJ.workingToColorSpace(N9.copy(this),J);let{r:Q,g:Z,b:$}=N9;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round($*255)})`}offsetHSL(J,Q,Z){return this.getHSL(t9),this.setHSL(t9.h+J,t9.s+Q,t9.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){if(this.getHSL(t9),J.getHSL(_6),t9.s===0)t9.h=_6.h;if(_6.s===0)_6.h=t9.h;let Z=QQ(t9.h,_6.h,Q),$=QQ(t9.s,_6.s,Q),K=QQ(t9.l,_6.l,Q);return this.setHSL(Z,$,K),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,$=this.b,K=J.elements;return this.r=K[0]*Q+K[3]*Z+K[6]*$,this.g=K[1]*Q+K[4]*Z+K[7]*$,this.b=K[2]*Q+K[5]*Z+K[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var N9=new l0;l0.NAMES=zX;class U6 extends C9{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Z8,this.environmentIntensity=1,this.environmentRotation=new Z8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var e9=new v,A8=new v,g$=new v,T8=new v,G7=new v,E7=new v,QU=new v,p$=new v,m$=new v,u$=new v,d$=new _J,l$=new _J,c$=new _J;class w8{constructor(J=new v,Q=new v,Z=new v){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,$){$.subVectors(Z,Q),e9.subVectors(J,Q),$.cross(e9);let K=$.lengthSq();if(K>0)return $.multiplyScalar(1/Math.sqrt(K));return $.set(0,0,0)}static getBarycoord(J,Q,Z,$,K){e9.subVectors($,Q),A8.subVectors(Z,Q),g$.subVectors(J,Q);let W=e9.dot(e9),H=e9.dot(A8),U=e9.dot(g$),X=A8.dot(A8),Y=A8.dot(g$),G=W*X-H*H;if(G===0)return K.set(0,0,0),null;let N=1/G,E=(X*U-H*Y)*N,q=(W*Y-H*U)*N;return K.set(1-E-q,q,E)}static containsPoint(J,Q,Z,$){if(this.getBarycoord(J,Q,Z,$,T8)===null)return!1;return T8.x>=0&&T8.y>=0&&T8.x+T8.y<=1}static getInterpolation(J,Q,Z,$,K,W,H,U){if(this.getBarycoord(J,Q,Z,$,T8)===null){if(U.x=0,U.y=0,"z"in U)U.z=0;if("w"in U)U.w=0;return null}return U.setScalar(0),U.addScaledVector(K,T8.x),U.addScaledVector(W,T8.y),U.addScaledVector(H,T8.z),U}static getInterpolatedAttribute(J,Q,Z,$,K,W){return d$.setScalar(0),l$.setScalar(0),c$.setScalar(0),d$.fromBufferAttribute(J,Q),l$.fromBufferAttribute(J,Z),c$.fromBufferAttribute(J,$),W.setScalar(0),W.addScaledVector(d$,K.x),W.addScaledVector(l$,K.y),W.addScaledVector(c$,K.z),W}static isFrontFacing(J,Q,Z,$){return e9.subVectors(Z,Q),A8.subVectors(J,Q),e9.cross(A8).dot($)<0}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,$){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Q,Z,$){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return e9.subVectors(this.c,this.b),A8.subVectors(this.a,this.b),e9.cross(A8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return w8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return w8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,$,K){return w8.getInterpolation(J,this.a,this.b,this.c,Q,Z,$,K)}containsPoint(J){return w8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return w8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,$=this.b,K=this.c,W,H;G7.subVectors($,Z),E7.subVectors(K,Z),p$.subVectors(J,Z);let U=G7.dot(p$),X=E7.dot(p$);if(U<=0&&X<=0)return Q.copy(Z);m$.subVectors(J,$);let Y=G7.dot(m$),G=E7.dot(m$);if(Y>=0&&G<=Y)return Q.copy($);let N=U*G-Y*X;if(N<=0&&U>=0&&Y<=0&&U-Y>0)return W=U/(U-Y),Q.copy(Z).addScaledVector(G7,W);u$.subVectors(J,K);let E=G7.dot(u$),q=E7.dot(u$);if(q>=0&&E<=q)return Q.copy(K);let F=E*X-U*q;if(F<=0&&X>=0&&q<=0)return H=X/(X-q),Q.copy(Z).addScaledVector(E7,H);let M=Y*q-E*G;if(M<=0&&G-Y>=0&&E-q>=0)return QU.subVectors(K,$),H=(G-Y)/(G-Y+(E-q)),Q.copy($).addScaledVector(QU,H);let D=1/(M+F+N);return W=F*D,H=N*D,Q.copy(Z).addScaledVector(G7,W).addScaledVector(E7,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class p6{constructor(J=new v(1/0,1/0,1/0),Q=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(J8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(J8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=J8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let K=Z.getAttribute("position");if(Q===!0&&K!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let W=0,H=K.count;W<H;W++){if(J.isMesh===!0)J.getVertexPosition(W,J8);else J8.fromBufferAttribute(K,W);J8.applyMatrix4(J.matrixWorld),this.expandByPoint(J8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();oQ.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();oQ.copy(Z.boundingBox)}oQ.applyMatrix4(J.matrixWorld),this.union(oQ)}}let $=J.children;for(let K=0,W=$.length;K<W;K++)this.expandByObject($[K],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,J8),J8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(a7),aQ.subVectors(this.max,a7),N7.subVectors(J.a,a7),q7.subVectors(J.b,a7),F7.subVectors(J.c,a7),!n$($5,N7,q7,F7,aQ))return!1;e8.subVectors(q7,N7),J6.subVectors(F7,q7),A6.subVectors(N7,F7);let Q=[0,-e8.z,e8.y,0,-J6.z,J6.y,0,-A6.z,A6.y,e8.z,0,-e8.x,J6.z,0,-J6.x,A6.z,0,-A6.x,-e8.y,e8.x,0,-J6.y,J6.x,0,-A6.y,A6.x,0];if(!n$(Q,N7,q7,F7,aQ))return!1;return rQ.crossVectors(e8,J6),Q=[rQ.x,rQ.y,rQ.z],n$(Q,N7,q7,F7,aQ)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,J8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(J8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return k8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),k8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),k8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),k8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),k8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),k8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),k8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),k8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(k8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var k8=[new v,new v,new v,new v,new v,new v,new v,new v],J8=new v,oQ=new p6,N7=new v,q7=new v,F7=new v,e8=new v,J6=new v,A6=new v,a7=new v,aQ=new v,rQ=new v,T6=new v,$5=[1,0,0,0,1,0,0,0,1];function n$(J,Q,Z,$,K){for(let W=0,H=J.length-3;W<=H;W+=3){T6.fromArray(J,W);let U=K.x*Math.abs(T6.x)+K.y*Math.abs(T6.y)+K.z*Math.abs(T6.z),X=Q.dot(T6),Y=Z.dot(T6),G=$.dot(T6);if(Math.max(-Math.max(X,Y,G),Math.min(X,Y,G))>U)return!1}return!0}var oJ=new v,tQ=new $0,K5=0;class Q8 extends x8{constructor(J,Q,Z=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K5++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?XW(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let $=0,K=this.itemSize;$<K;$++)this.array[J+$]=Q.array[Z+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)tQ.fromBufferAttribute(this,Q),tQ.applyMatrix3(J),this.setXY(Q,tQ.x,tQ.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)oJ.fromBufferAttribute(this,Q),oJ.applyMatrix3(J),this.setXYZ(Q,oJ.x,oJ.y,oJ.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)oJ.fromBufferAttribute(this,Q),oJ.applyMatrix4(J),this.setXYZ(Q,oJ.x,oJ.y,oJ.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)oJ.fromBufferAttribute(this,Q),oJ.applyNormalMatrix(J),this.setXYZ(Q,oJ.x,oJ.y,oJ.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)oJ.fromBufferAttribute(this,Q),oJ.transformDirection(J),this.setXYZ(Q,oJ.x,oJ.y,oJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=$,this}setXYZW(J,Q,Z,$,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),$=this._normalize($),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=$,this.array[J+3]=K,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):IX(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):PX(J,this.array)}}class MQ extends Q8{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class VQ extends Q8{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class s0 extends Q8{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var W5=new p6,r7=new v,s$=new v;class LQ{constructor(J=new v,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else W5.setFromPoints(J).getCenter(Z);let $=0;for(let K=0,W=J.length;K<W;K++)$=Math.max($,Z.distanceToSquared(J[K]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;r7.subVectors(J,this.center);let Q=r7.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),$=(Z-this.radius)*0.5;this.center.addScaledVector(r7,$/Z),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else s$.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(r7.copy(J.center).add(s$)),this.expandByPoint(r7.copy(J.center).sub(s$));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var H5=0,f9=new IJ,i$=new C9,D7=new v,k9=new p6,t7=new p6,N8=new v,eQ=new v,JZ=new v;class kJ extends x8{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H5++}),this.uuid=g6(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((kG(J))?VQ:MQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let K=new a0().getNormalMatrix(J);Z.applyNormalMatrix(K),Z.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return f9.makeRotationFromQuaternion(J),this.applyMatrix4(f9),this}rotateX(J){return f9.makeRotationX(J),this.applyMatrix4(f9),this}rotateY(J){return f9.makeRotationY(J),this.applyMatrix4(f9),this}rotateZ(J){return f9.makeRotationZ(J),this.applyMatrix4(f9),this}translate(J,Q,Z){return f9.makeTranslation(J,Q,Z),this.applyMatrix4(f9),this}scale(J,Q,Z){return f9.makeScale(J,Q,Z),this.applyMatrix4(f9),this}lookAt(J){return i$.lookAt(J),i$.updateMatrix(),this.applyMatrix4(i$.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(D7).negate(),this.translate(D7.x,D7.y,D7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let $=0,K=J.length;$<K;$++){let W=J[$];Z.push(W.x,W.y,W.z||0)}this.setAttribute("position",new s0(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let $=0;$<Z;$++){let K=J[$];Q.setXYZ($,K.x,K.y,K.z||0)}if(J.length>Q.count)d0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new p6;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){u0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,$=Q.length;Z<$;Z++){let K=Q[Z];if(k9.setFromBufferAttribute(K),this.morphTargetsRelative)eQ.addVectors(this.boundingBox.min,k9.min),JZ.addVectors(this.boundingBox.max,k9.max),this.boundingBox.expandByPoint(eQ),this.boundingBox.expandByPoint(JZ);else this.boundingBox.expandByPoint(k9.min),this.boundingBox.expandByPoint(k9.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))u0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new LQ;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){u0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(J){let Z=this.boundingSphere.center;if(k9.setFromBufferAttribute(J),Q)for(let K=0,W=Q.length;K<W;K++){let H=Q[K];if(t7.setFromBufferAttribute(H),this.morphTargetsRelative)eQ.addVectors(k9.min,t7.min),JZ.addVectors(k9.max,t7.max),k9.expandByPoint(eQ),k9.expandByPoint(JZ);else k9.expandByPoint(t7.min),k9.expandByPoint(t7.max)}k9.getCenter(Z);let $=0;for(let K=0,W=J.count;K<W;K++)N8.fromBufferAttribute(J,K),$=Math.max($,Z.distanceToSquared(N8));if(Q)for(let K=0,W=Q.length;K<W;K++){let H=Q[K],U=this.morphTargetsRelative;for(let X=0,Y=H.count;X<Y;X++){if(N8.fromBufferAttribute(H,X),U)D7.fromBufferAttribute(J,X),N8.add(D7);$=Math.max($,Z.distanceToSquared(N8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))u0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){u0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:$,uv:K}=Q,W=this.getAttribute("tangent");if(W===void 0||W.count!==Z.count)W=new Q8(new Float32Array(4*Z.count),4),this.setAttribute("tangent",W);let H=[],U=[],X=new Uint8Array(Z.count);for(let z=0;z<Z.count;z++)H[z]=new v,U[z]=new v;let Y=new v,G=new v,N=new v,E=new $0,q=new $0,F=new $0,M=new v,D=new v;function O(z,T,j){X[z]=X[T]=X[j]=1,Y.fromBufferAttribute(Z,z),G.fromBufferAttribute(Z,T),N.fromBufferAttribute(Z,j),E.fromBufferAttribute(K,z),q.fromBufferAttribute(K,T),F.fromBufferAttribute(K,j),G.sub(Y),N.sub(Y),q.sub(E),F.sub(E);let S=1/(q.x*F.y-F.x*q.y);if(!isFinite(S))return;M.copy(G).multiplyScalar(F.y).addScaledVector(N,-q.y).multiplyScalar(S),D.copy(N).multiplyScalar(q.x).addScaledVector(G,-F.x).multiplyScalar(S),H[z].add(M),H[T].add(M),H[j].add(M),U[z].add(D),U[T].add(D),U[j].add(D)}let B=this.groups;if(B.length===0)B=[{start:0,count:J.count}];for(let z=0,T=B.length;z<T;++z){let j=B[z],S=j.start,h=j.count;for(let y=S,b=Math.min(J.count,S+h);y<b;y+=3)O(J.getX(y+0),J.getX(y+1),J.getX(y+2))}let L=new v,I=new v,C=new v,P=new v;function V(z){C.fromBufferAttribute($,z),P.copy(C);let T=H[z];if(L.copy(T),L.sub(C.multiplyScalar(C.dot(T))).normalize(),L.lengthSq()===0){if(Math.abs(P.x)<0.9)L.set(1,0,0);else L.set(0,1,0);L.crossVectors(P,L).normalize()}I.crossVectors(P,T);let S=I.dot(U[z])<0?-1:1;W.setXYZW(z,L.x,L.y,L.z,S)}for(let z=0,T=Z.count;z<T;++z)if(X[z])V(z);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0||Z.count!==Q.count)Z=new Q8(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let N=0,E=Z.count;N<E;N++)Z.setXYZ(N,0,0,0);let $=new v,K=new v,W=new v,H=new v,U=new v,X=new v,Y=new v,G=new v;if(J)for(let N=0,E=J.count;N<E;N+=3){let q=J.getX(N+0),F=J.getX(N+1),M=J.getX(N+2);$.fromBufferAttribute(Q,q),K.fromBufferAttribute(Q,F),W.fromBufferAttribute(Q,M),Y.subVectors(W,K),G.subVectors($,K),Y.cross(G),H.fromBufferAttribute(Z,q),U.fromBufferAttribute(Z,F),X.fromBufferAttribute(Z,M),H.add(Y),U.add(Y),X.add(Y),Z.setXYZ(q,H.x,H.y,H.z),Z.setXYZ(F,U.x,U.y,U.z),Z.setXYZ(M,X.x,X.y,X.z)}else for(let N=0,E=Q.count;N<E;N+=3)$.fromBufferAttribute(Q,N+0),K.fromBufferAttribute(Q,N+1),W.fromBufferAttribute(Q,N+2),Y.subVectors(W,K),G.subVectors($,K),Y.cross(G),Z.setXYZ(N+0,Y.x,Y.y,Y.z),Z.setXYZ(N+1,Y.x,Y.y,Y.z),Z.setXYZ(N+2,Y.x,Y.y,Y.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)N8.fromBufferAttribute(J,Q),N8.normalize(),J.setXYZ(Q,N8.x,N8.y,N8.z)}toNonIndexed(){function J(H,U){let{array:X,itemSize:Y,normalized:G}=H,N=new X.constructor(U.length*Y),E=0,q=0;for(let F=0,M=U.length;F<M;F++){if(H.isInterleavedBufferAttribute)E=U[F]*H.data.stride+H.offset;else E=U[F]*Y;for(let D=0;D<Y;D++)N[q++]=X[E++]}return new Q8(N,Y,G)}if(this.index===null)return d0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new kJ,Z=this.index.array,$=this.attributes;for(let H in $){let U=$[H],X=J(U,Z);Q.setAttribute(H,X)}let K=this.morphAttributes;for(let H in K){let U=[],X=K[H];for(let Y=0,G=X.length;Y<G;Y++){let N=X[Y],E=J(N,Z);U.push(E)}Q.morphAttributes[H]=U}Q.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;for(let H=0,U=W.length;H<U;H++){let X=W[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let U=this.parameters;for(let X in U)if(U[X]!==void 0)J[X]=U[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let U in Z){let X=Z[U];J.data.attributes[U]=X.toJSON(J.data)}let $={},K=!1;for(let U in this.morphAttributes){let X=this.morphAttributes[U],Y=[];for(let G=0,N=X.length;G<N;G++){let E=X[G];Y.push(E.toJSON(J.data))}if(Y.length>0)$[U]=Y,K=!0}if(K)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let W=this.groups;if(W.length>0)J.data.groups=JSON.parse(JSON.stringify(W));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let $=J.attributes;for(let X in $){let Y=$[X];this.setAttribute(X,Y.clone(Q))}let K=J.morphAttributes;for(let X in K){let Y=[],G=K[X];for(let N=0,E=G.length;N<E;N++)Y.push(G[N].clone(Q));this.morphAttributes[X]=Y}this.morphTargetsRelative=J.morphTargetsRelative;let W=J.groups;for(let X=0,Y=W.length;X<Y;X++){let G=W[X];this.addGroup(G.start,G.count,G.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let U=J.boundingSphere;if(U!==null)this.boundingSphere=U.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var o$=new v,U5=new v,X5=new a0;class F8{constructor(J=new v(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,$){return this.normal.set(J,Q,Z),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let $=o$.subVectors(Z,Q).cross(U5.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,Z=!0){let $=J.delta(o$),K=this.normal.dot($);if(K===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/K;if(Z===!0&&(W<0||W>1))return null;return Q.copy(J.start).addScaledVector($,W)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||X5.getNormalMatrix(J),$=this.coplanarPoint(o$).applyMatrix4(J),K=this.normal.applyMatrix3(Z).normalize();return this.constant=-$.dot(K),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var Y5=0;class m6 extends x8{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y5++}),this.uuid=g6(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new l0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){d0(`Material: parameter '${Q}' has value of undefined.`);continue}let $=this[Q];if($===void 0){d0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Z);else if($&&$.isVector2&&(Z&&Z.isVector2)||$&&$.isEuler&&(Z&&Z.isEuler)||$&&$.isVector3&&(Z&&Z.isVector3))$.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,Z.blending=this.blending,Z.side=this.side,Z.shadowSide=this.shadowSide,Z.vertexColors=this.vertexColors,Z.opacity=this.opacity,Z.transparent=this.transparent,Z.blendSrc=this.blendSrc,Z.blendDst=this.blendDst,Z.blendEquation=this.blendEquation,Z.blendSrcAlpha=this.blendSrcAlpha,Z.blendDstAlpha=this.blendDstAlpha,Z.blendEquationAlpha=this.blendEquationAlpha,Z.blendColor=this.blendColor.getHex(),Z.blendAlpha=this.blendAlpha,Z.depthFunc=this.depthFunc,Z.depthTest=this.depthTest,Z.depthWrite=this.depthWrite,Z.colorWrite=this.colorWrite,Z.clipIntersection=this.clipIntersection,Z.clipShadows=this.clipShadows,Z.stencilWriteMask=this.stencilWriteMask,Z.stencilFunc=this.stencilFunc,Z.stencilRef=this.stencilRef,Z.stencilFuncMask=this.stencilFuncMask,Z.stencilFail=this.stencilFail,Z.stencilZFail=this.stencilZFail,Z.stencilZPass=this.stencilZPass,Z.stencilWrite=this.stencilWrite,Z.polygonOffset=this.polygonOffset,Z.polygonOffsetFactor=this.polygonOffsetFactor,Z.polygonOffsetUnits=this.polygonOffsetUnits,Z.dithering=this.dithering,Z.alphaTest=this.alphaTest,Z.alphaHash=this.alphaHash,Z.alphaToCoverage=this.alphaToCoverage,Z.premultipliedAlpha=this.premultipliedAlpha,Z.forceSinglePass=this.forceSinglePass,Z.allowOverride=this.allowOverride,Z.visible=this.visible,Z.toneMapped=this.toneMapped,Z.name=this.name,this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Z.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Z.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Z.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Z.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Z.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Z.clippingPlanes=this.clippingPlanes.map((K)=>K.toJSON());if(this.rotation!==void 0)Z.rotation=this.rotation;if(this.depthPacking!==void 0)Z.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Z.linewidth=this.linewidth;if(this.linecap!==void 0)Z.linecap=this.linecap;if(this.linejoin!==void 0)Z.linejoin=this.linejoin;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.wireframe!==void 0)Z.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Z.flatShading=this.flatShading;if(this.fog!==void 0)Z.fog=this.fog;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function $(K){let W=[];for(let H in K){let U=K[H];delete U.metadata,W.push(U)}return W}if(Q){let K=$(J.textures),W=$(J.images);if(K.length>0)Z.textures=K;if(W.length>0)Z.images=W}return Z}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new l0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((Z)=>new F8().fromJSON(Z));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let Z=J.normalScale;if(Array.isArray(Z)===!1)Z=[Z,Z];this.normalScale=new $0().fromArray(Z)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new $0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let $=Q.length;Z=Array($);for(let K=0;K!==$;++K)Z[K]=Q[K].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var S8=new v,a$=new v,QZ=new v,ZZ=new v;class NW{constructor(J=new v,Q=new v(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,S8)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=S8.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return S8.copy(this.origin).addScaledVector(this.direction,Q),S8.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,$){a$.copy(J).add(Q).multiplyScalar(0.5),QZ.copy(Q).sub(J).normalize(),ZZ.copy(this.origin).sub(a$);let K=J.distanceTo(Q)*0.5,W=-this.direction.dot(QZ),H=ZZ.dot(this.direction),U=-ZZ.dot(QZ),X=ZZ.lengthSq(),Y=Math.abs(1-W*W),G,N,E,q;if(Y>0)if(G=W*U-H,N=W*H-U,q=K*Y,G>=0)if(N>=-q)if(N<=q){let F=1/Y;G*=F,N*=F,E=G*(G+W*N+2*H)+N*(W*G+N+2*U)+X}else N=K,G=Math.max(0,-(W*N+H)),E=-G*G+N*(N+2*U)+X;else N=-K,G=Math.max(0,-(W*N+H)),E=-G*G+N*(N+2*U)+X;else if(N<=-q)G=Math.max(0,-(-W*K+H)),N=G>0?-K:Math.min(Math.max(-K,-U),K),E=-G*G+N*(N+2*U)+X;else if(N<=q)G=0,N=Math.min(Math.max(-K,-U),K),E=N*(N+2*U)+X;else G=Math.max(0,-(W*K+H)),N=G>0?K:Math.min(Math.max(-K,-U),K),E=-G*G+N*(N+2*U)+X;else N=W>0?-K:K,G=Math.max(0,-(W*N+H)),E=-G*G+N*(N+2*U)+X;if(Z)Z.copy(this.origin).addScaledVector(this.direction,G);if($)$.copy(a$).addScaledVector(QZ,N);return E}intersectSphere(J,Q){if(J.radius<0)return null;S8.subVectors(J.center,this.origin);let Z=S8.dot(this.direction),$=S8.dot(S8)-Z*Z,K=J.radius*J.radius;if($>K)return null;let W=Math.sqrt(K-$),H=Z-W,U=Z+W;if(U<0)return null;if(H<0)return this.at(U,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,$,K,W,H,U,X=1/this.direction.x,Y=1/this.direction.y,G=1/this.direction.z,N=this.origin;if(X>=0)Z=(J.min.x-N.x)*X,$=(J.max.x-N.x)*X;else Z=(J.max.x-N.x)*X,$=(J.min.x-N.x)*X;if(Y>=0)K=(J.min.y-N.y)*Y,W=(J.max.y-N.y)*Y;else K=(J.max.y-N.y)*Y,W=(J.min.y-N.y)*Y;if(Z>W||K>$)return null;if(K>Z||isNaN(Z))Z=K;if(W<$||isNaN($))$=W;if(G>=0)H=(J.min.z-N.z)*G,U=(J.max.z-N.z)*G;else H=(J.max.z-N.z)*G,U=(J.min.z-N.z)*G;if(Z>U||H>$)return null;if(H>Z||Z!==Z)Z=H;if(U<$||$!==$)$=U;if($<0)return null;return this.at(Z>=0?Z:$,Q)}intersectsBox(J){return this.intersectBox(J,S8)!==null}intersectTriangle(J,Q,Z,$,K){let W=this.origin,H=this.direction,U=H.x,X=H.y,Y=H.z,G=J.x-W.x,N=J.y-W.y,E=J.z-W.z,q=Q.x-W.x,F=Q.y-W.y,M=Q.z-W.z,D=Z.x-W.x,O=Z.y-W.y,B=Z.z-W.z,L=Math.abs(U),I=Math.abs(X),C=Math.abs(Y),P,V,z,T,j,S,h,y,b,d,s,g;if(L>=I&&L>=C)if(z=U,S=G,b=q,g=D,U>=0)P=X,V=Y,T=N,j=E,h=F,y=M,d=O,s=B;else P=Y,V=X,T=E,j=N,h=M,y=F,d=B,s=O;else if(I>=C)if(z=X,S=N,b=F,g=O,X>=0)P=Y,V=U,T=E,j=G,h=M,y=q,d=B,s=D;else P=U,V=Y,T=G,j=E,h=q,y=M,d=D,s=B;else if(z=Y,S=E,b=M,g=B,Y>=0)P=U,V=X,T=G,j=N,h=q,y=F,d=D,s=O;else P=X,V=U,T=N,j=G,h=F,y=q,d=O,s=D;if(z===0)return null;let t=P/z,c=V/z,o=1/z,I0=T-t*S,N0=j-c*S,r=h-t*b,K0=y-c*b,z0=d-t*g,v0=s-c*g,j0=z0*K0-v0*r,U0=I0*v0-N0*z0,n0=r*N0-K0*I0;if($){if(j0<0||U0<0||n0<0)return null}else if((j0<0||U0<0||n0<0)&&(j0>0||U0>0||n0>0))return null;let o0=j0+U0+n0;if(o0===0)return null;let g0=o*(j0*S+U0*b+n0*g);if(o0>0?g0<0:g0>0)return null;return this.at(g0/o0,K)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class p9 extends m6{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new l0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Z8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var ZU=new IJ,k6=new NW,$Z=new LQ,$U=new v,KZ=new v,WZ=new v,HZ=new v,KU=new v,WU=new v,HU=new v,UZ=new $0,XZ=new $0,YZ=new $0,r$=new _J,GZ=new _J,UU=new v,EZ=new v;class SJ extends C9{constructor(J=new kJ,Q=new p9){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let $=Q[Z[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let K=0,W=$.length;K<W;K++){let H=$[K].name||String(K);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=K}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,Z){let $=this.geometry,K=$.attributes[J],W=$.morphAttributes[J],H=$.morphTargetsRelative;Z.fromBufferAttribute(K,Q);let U=this.morphTargetInfluences;if(W&&U){GZ.setScalar(0);for(let X=0,Y=W.length;X<Y;X++){let G=U[X];if(G===0)continue;if(r$.fromBufferAttribute(W[X],Q),H)GZ.addScaledVector(r$,G);else GZ.addScaledVector(r$.sub(Z),G)}Z.add(GZ)}return Z}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,$=this.material,K=this.matrixWorld;if($===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if($Z.copy(Z.boundingSphere),$Z.applyMatrix4(K),k6.copy(J.ray).recast(J.near),$Z.containsPoint(k6.origin)===!1){if(k6.intersectSphere($Z,$U)===null)return;if(k6.origin.distanceToSquared($U)>(J.far-J.near)**2)return}if(ZU.copy(K).invert(),k6.copy(J.ray).applyMatrix4(ZU),Z.boundingBox!==null){if(k6.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,k6)}_computeIntersections(J,Q,Z){let $,K=this.geometry,W=this.material,H=K.index,U=K.attributes.position,X=K.attributes.uv,Y=K.attributes.uv1,G=K.attributes.normal,N=K.groups,E=K.drawRange;if(H!==null)if(Array.isArray(W))for(let q=0,F=N.length;q<F;q++){let M=N[q],D=W[M.materialIndex],O=Math.max(M.start,E.start),B=Math.min(H.count,Math.min(M.start+M.count,E.start+E.count));for(let L=O,I=B;L<I;L+=3){let C=H.getX(L),P=H.getX(L+1),V=H.getX(L+2);if($=NZ(this,D,J,Z,X,Y,G,C,P,V),$)$.faceIndex=Math.floor(L/3),$.face.materialIndex=M.materialIndex,Q.push($)}}else{let q=Math.max(0,E.start),F=Math.min(H.count,E.start+E.count);for(let M=q,D=F;M<D;M+=3){let O=H.getX(M),B=H.getX(M+1),L=H.getX(M+2);if($=NZ(this,W,J,Z,X,Y,G,O,B,L),$)$.faceIndex=Math.floor(M/3),Q.push($)}}else if(U!==void 0)if(Array.isArray(W))for(let q=0,F=N.length;q<F;q++){let M=N[q],D=W[M.materialIndex],O=Math.max(M.start,E.start),B=Math.min(U.count,Math.min(M.start+M.count,E.start+E.count));for(let L=O,I=B;L<I;L+=3){let C=L,P=L+1,V=L+2;if($=NZ(this,D,J,Z,X,Y,G,C,P,V),$)$.faceIndex=Math.floor(L/3),$.face.materialIndex=M.materialIndex,Q.push($)}}else{let q=Math.max(0,E.start),F=Math.min(U.count,E.start+E.count);for(let M=q,D=F;M<D;M+=3){let O=M,B=M+1,L=M+2;if($=NZ(this,W,J,Z,X,Y,G,O,B,L),$)$.faceIndex=Math.floor(M/3),Q.push($)}}}}function G5(J,Q,Z,$,K,W,H,U){let X;if(Q.side===1)X=$.intersectTriangle(H,W,K,!0,U);else X=$.intersectTriangle(K,W,H,Q.side===0,U);if(X===null)return null;EZ.copy(U),EZ.applyMatrix4(J.matrixWorld);let Y=Z.ray.origin.distanceTo(EZ);if(Y<Z.near||Y>Z.far)return null;return{distance:Y,point:EZ.clone(),object:J}}function NZ(J,Q,Z,$,K,W,H,U,X,Y){J.getVertexAttribute("position",U,KZ),J.getVertexAttribute("position",X,WZ),J.getVertexAttribute("position",Y,HZ);let G=G5(J,Q,Z,$,KZ,WZ,HZ,UU);if(G){let N=new v;if(w8.getBarycoord(UU,KZ,WZ,HZ,N),K)J.getVertexAttribute("uv",U,UZ),J.getVertexAttribute("uv",X,XZ),J.getVertexAttribute("uv",Y,YZ),G.uv=new $0().addScaledVector(UZ,N.x).addScaledVector(XZ,N.y).addScaledVector(YZ,N.z);if(W)J.getVertexAttribute("uv1",U,UZ),J.getVertexAttribute("uv1",X,XZ),J.getVertexAttribute("uv1",Y,YZ),G.uv1=new $0().addScaledVector(UZ,N.x).addScaledVector(XZ,N.y).addScaledVector(YZ,N.z);if(H){if(J.getVertexAttribute("normal",U,KU),J.getVertexAttribute("normal",X,WU),J.getVertexAttribute("normal",Y,HU),G.normal=new v().addScaledVector(KU,N.x).addScaledVector(WU,N.y).addScaledVector(HU,N.z),G.normal.dot($.direction)>0)G.normal.multiplyScalar(-1)}let E={a:U,b:X,c:Y,normal:new v,materialIndex:0};w8.getNormal(KZ,WZ,HZ,E.normal),G.face=E,G.barycoord=N}return G}class qW extends K9{constructor(J=null,Q=1,Z=1,$,K,W,H,U,X=1003,Y=1003,G,N){super(null,W,H,U,X,Y,$,K,G,N);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var S6=new LQ,E5=new $0(0.5,0.5),qZ=new v;class j6{constructor(J=new F8,Q=new F8,Z=new F8,$=new F8,K=new F8,W=new F8){this.planes=[J,Q,Z,$,K,W]}set(J,Q,Z,$,K,W){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy(Z),H[3].copy($),H[4].copy(K),H[5].copy(W),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let $=this.planes,K=J.elements,W=K[0],H=K[1],U=K[2],X=K[3],Y=K[4],G=K[5],N=K[6],E=K[7],q=K[8],F=K[9],M=K[10],D=K[11],O=K[12],B=K[13],L=K[14],I=K[15];if($[0].setComponents(X-W,E-Y,D-q,I-O).normalize(),$[1].setComponents(X+W,E+Y,D+q,I+O).normalize(),$[2].setComponents(X+H,E+G,D+F,I+B).normalize(),$[3].setComponents(X-H,E-G,D-F,I-B).normalize(),Z)$[4].setComponents(U,N,M,L).normalize(),$[5].setComponents(X-U,E-N,D-M,I-L).normalize();else if($[4].setComponents(X-U,E-N,D-M,I-L).normalize(),Q===2000)$[5].setComponents(X+U,E+N,D+M,I+L).normalize();else if(Q===2001)$[5].setComponents(U,N,M,L).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();S6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();S6.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(S6)}intersectsSprite(J){S6.center.set(0,0,0);let Q=E5.distanceTo(J.center);return S6.radius=0.7071067811865476+Q,S6.applyMatrix4(J.matrixWorld),this.intersectsSphere(S6)}intersectsSphere(J){let Q=this.planes,Z=J.center,$=-J.radius;for(let K=0;K<6;K++)if(Q[K].distanceToPoint(Z)<$)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let $=Q[Z];if(qZ.x=$.normal.x>0?J.max.x:J.min.x,qZ.y=$.normal.y>0?J.max.y:J.min.y,qZ.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(qZ)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var XU=new IJ;class wZ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,Z=this._frustums;for(let $=0;$<Q.length;$++){let K=Q[$];if(XU.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Z[$]===void 0)Z[$]=new j6;Z[$].setFromProjectionMatrix(XU,K.coordinateSystem,K.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,Z=J._frustums;for(let $=0;$<J._count;$++){if(Q[$]===void 0)Q[$]=new j6;Q[$].copy(Z[$])}return this._count=J._count,this}clone(){return new wZ().copy(this)}}class jZ extends K9{constructor(J=[],Q=301,Z,$,K,W,H,U,X,Y){super(J,Q,Z,$,K,W,H,U,X,Y);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class w9 extends K9{constructor(J,Q,Z,$,K,W,H,U,X){super(J,Q,Z,$,K,W,H,U,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class X6 extends K9{constructor(J,Q,Z=1014,$,K,W,H=1003,U=1003,X,Y=1026,G=1){if(Y!==1026&&Y!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let N={width:J,height:Q,depth:G};super(N,$,K,W,H,U,Y,Z,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new OQ(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class vZ extends X6{constructor(J,Q=1014,Z=301,$,K,W=1003,H=1003,U,X=1026){let Y={width:J,height:J,depth:1},G=[Y,Y,Y,Y,Y,Y];super(J,J,Q,Z,$,K,W,H,U,X);this.image=G,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class yZ extends K9{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class W8 extends kJ{constructor(J=1,Q=1,Z=1,$=1,K=1,W=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:$,heightSegments:K,depthSegments:W};let H=this;$=Math.floor($),K=Math.floor(K),W=Math.floor(W);let U=[],X=[],Y=[],G=[],N=0,E=0;q("z","y","x",-1,-1,Z,Q,J,W,K,0),q("z","y","x",1,-1,Z,Q,-J,W,K,1),q("x","z","y",1,1,J,Z,Q,$,W,2),q("x","z","y",1,-1,J,Z,-Q,$,W,3),q("x","y","z",1,-1,J,Q,Z,$,K,4),q("x","y","z",-1,-1,J,Q,-Z,$,K,5),this.setIndex(U),this.setAttribute("position",new s0(X,3)),this.setAttribute("normal",new s0(Y,3)),this.setAttribute("uv",new s0(G,2));function q(F,M,D,O,B,L,I,C,P,V,z){let T=L/P,j=I/V,S=L/2,h=I/2,y=C/2,b=P+1,d=V+1,s=0,g=0,t=new v;for(let c=0;c<d;c++){let o=c*j-h;for(let I0=0;I0<b;I0++){let N0=I0*T-S;t[F]=N0*O,t[M]=o*B,t[D]=y,X.push(t.x,t.y,t.z),t[F]=0,t[M]=0,t[D]=C>0?1:-1,Y.push(t.x,t.y,t.z),G.push(I0/P),G.push(1-c/V),s+=1}}for(let c=0;c<V;c++)for(let o=0;o<P;o++){let I0=N+o+b*c,N0=N+o+b*(c+1),r=N+(o+1)+b*(c+1),K0=N+(o+1)+b*c;U.push(I0,N0,K0),U.push(N0,r,K0),g+=6}H.addGroup(E,g,z),E+=g,N+=s}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class BQ extends kJ{constructor(J=1,Q=1,Z=4,$=8,K=1){super();this.type="CapsuleGeometry",this.parameters={radius:J,height:Q,capSegments:Z,radialSegments:$,heightSegments:K},Q=Math.max(0,Q),Z=Math.max(1,Math.floor(Z)),$=Math.max(3,Math.floor($)),K=Math.max(1,Math.floor(K));let W=[],H=[],U=[],X=[],Y=Q/2,G=Math.PI/2*J,N=Q,E=2*G+N,q=Z*2+K,F=$+1,M=new v,D=new v;for(let O=0;O<=q;O++){let B=0,L=0,I=0,C=0;if(O<=Z){let z=O/Z,T=z*Math.PI/2;L=-Y-J*Math.cos(T),I=J*Math.sin(T),C=-J*Math.cos(T),B=z*G}else if(O<=Z+K){let z=(O-Z)/K;L=-Y+z*Q,I=J,C=0,B=G+z*N}else{let z=(O-Z-K)/Z,T=z*Math.PI/2;L=Y+J*Math.sin(T),I=J*Math.cos(T),C=J*Math.sin(T),B=G+N+z*G}let P=Math.max(0,Math.min(1,B/E)),V=0;if(O===0)V=-0.5/$;else if(O===q)V=0.5/$;for(let z=0;z<=$;z++){let T=z/$,j=T*Math.PI*2,S=Math.sin(j),h=Math.cos(j);D.x=-I*h,D.y=L,D.z=I*S,H.push(D.x,D.y,D.z),M.set(-I*h,C,I*S),M.normalize(),U.push(M.x,M.y,M.z),X.push(T+V,P)}if(O>0){let z=(O-1)*F;for(let T=0;T<$;T++){let j=z+T,S=z+T+1,h=O*F+T,y=O*F+T+1;W.push(j,S,h),W.push(S,y,h)}}}this.setIndex(W),this.setAttribute("position",new s0(H,3)),this.setAttribute("normal",new s0(U,3)),this.setAttribute("uv",new s0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new BQ(J.radius,J.height,J.capSegments,J.radialSegments,J.heightSegments)}}class R8 extends kJ{constructor(J=1,Q=32,Z=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Q,thetaStart:Z,thetaLength:$},Q=Math.max(3,Q);let K=[],W=[],H=[],U=[],X=new v,Y=new $0;W.push(0,0,0),H.push(0,0,1),U.push(0.5,0.5);for(let G=0,N=3;G<=Q;G++,N+=3){let E=Z+G/Q*$;X.x=J*Math.cos(E),X.y=J*Math.sin(E),W.push(X.x,X.y,X.z),H.push(0,0,1),Y.x=(W[N]/J+1)/2,Y.y=(W[N+1]/J+1)/2,U.push(Y.x,Y.y)}for(let G=1;G<=Q;G++)K.push(G,G+1,0);this.setIndex(K),this.setAttribute("position",new s0(W,3)),this.setAttribute("normal",new s0(H,3)),this.setAttribute("uv",new s0(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R8(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class m9 extends kJ{constructor(J=1,Q=1,Z=1,$=32,K=1,W=!1,H=0,U=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:$,heightSegments:K,openEnded:W,thetaStart:H,thetaLength:U};let X=this;$=Math.floor($),K=Math.floor(K);let Y=[],G=[],N=[],E=[],q=0,F=[],M=Z/2,D=0;if(O(),W===!1){if(J>0)B(!0);if(Q>0)B(!1)}this.setIndex(Y),this.setAttribute("position",new s0(G,3)),this.setAttribute("normal",new s0(N,3)),this.setAttribute("uv",new s0(E,2));function O(){let L=new v,I=new v,C=0,P=(Q-J)/Z;for(let V=0;V<=K;V++){let z=[],T=V/K,j=T*(Q-J)+J;for(let S=0;S<=$;S++){let h=S/$,y=h*U+H,b=Math.sin(y),d=Math.cos(y);I.x=j*b,I.y=-T*Z+M,I.z=j*d,G.push(I.x,I.y,I.z),L.set(b,P,d).normalize(),N.push(L.x,L.y,L.z),E.push(h,1-T),z.push(q++)}F.push(z)}for(let V=0;V<$;V++)for(let z=0;z<K;z++){let T=F[z][V],j=F[z+1][V],S=F[z+1][V+1],h=F[z][V+1];if(J>0||z!==0)Y.push(T,j,h),C+=3;if(Q>0||z!==K-1)Y.push(j,S,h),C+=3}X.addGroup(D,C,0),D+=C}function B(L){let I=q,C=new $0,P=new v,V=0,z=L===!0?J:Q,T=L===!0?1:-1;for(let S=1;S<=$;S++)G.push(0,M*T,0),N.push(0,T,0),E.push(0.5,0.5),q++;let j=q;for(let S=0;S<=$;S++){let y=S/$*U+H,b=Math.cos(y),d=Math.sin(y);P.x=z*d,P.y=M*T,P.z=z*b,G.push(P.x,P.y,P.z),N.push(0,T,0),C.x=b*0.5+0.5,C.y=d*0.5*T+0.5,E.push(C.x,C.y),q++}for(let S=0;S<$;S++){let h=I+S,y=j+S;if(L===!0)Y.push(y,y+1,h);else Y.push(y+1,y,h);V+=3}X.addGroup(D,V,L===!0?1:2),D+=V}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new m9(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class fZ extends kJ{constructor(J=[],Q=[],Z=1,$=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:Z,detail:$};let K=[],W=[];if(H($),X(Z),Y(),this.setAttribute("position",new s0(K,3)),this.setAttribute("normal",new s0(K.slice(),3)),this.setAttribute("uv",new s0(W,2)),$===0)this.computeVertexNormals();else this.normalizeNormals();function H(O){let B=new v,L=new v,I=new v;for(let C=0;C<Q.length;C+=3)E(Q[C+0],B),E(Q[C+1],L),E(Q[C+2],I),U(B,L,I,O)}function U(O,B,L,I){let C=I+1,P=[];for(let V=0;V<=C;V++){P[V]=[];let z=O.clone().lerp(L,V/C),T=B.clone().lerp(L,V/C),j=C-V;for(let S=0;S<=j;S++)if(S===0&&V===C)P[V][S]=z;else P[V][S]=z.clone().lerp(T,S/j)}for(let V=0;V<C;V++)for(let z=0;z<2*(C-V)-1;z++){let T=Math.floor(z/2);if(z%2===0)N(P[V][T+1]),N(P[V+1][T]),N(P[V][T]);else N(P[V][T+1]),N(P[V+1][T+1]),N(P[V+1][T])}}function X(O){let B=new v;for(let L=0;L<K.length;L+=3)B.x=K[L+0],B.y=K[L+1],B.z=K[L+2],B.normalize().multiplyScalar(O),K[L+0]=B.x,K[L+1]=B.y,K[L+2]=B.z}function Y(){let O=new v;for(let B=0;B<K.length;B+=3){O.x=K[B+0],O.y=K[B+1],O.z=K[B+2];let L=M(O)/2/Math.PI+0.5,I=D(O)/Math.PI+0.5;W.push(L,1-I)}q(),G()}function G(){for(let O=0;O<W.length;O+=6){let B=W[O+0],L=W[O+2],I=W[O+4],C=Math.max(B,L,I),P=Math.min(B,L,I);if(C>0.9&&P<0.1){if(B<0.2)W[O+0]+=1;if(L<0.2)W[O+2]+=1;if(I<0.2)W[O+4]+=1}}}function N(O){K.push(O.x,O.y,O.z)}function E(O,B){let L=O*3;B.x=J[L+0],B.y=J[L+1],B.z=J[L+2]}function q(){let O=new v,B=new v,L=new v,I=new v,C=new $0,P=new $0,V=new $0;for(let z=0,T=0;z<K.length;z+=9,T+=6){O.set(K[z+0],K[z+1],K[z+2]),B.set(K[z+3],K[z+4],K[z+5]),L.set(K[z+6],K[z+7],K[z+8]),C.set(W[T+0],W[T+1]),P.set(W[T+2],W[T+3]),V.set(W[T+4],W[T+5]),I.copy(O).add(B).add(L).divideScalar(3);let j=M(I);F(C,T+0,O,j),F(P,T+2,B,j),F(V,T+4,L,j)}}function F(O,B,L,I){if(I<0&&O.x===1)W[B]=O.x-1;if(L.x===0&&L.z===0)W[B]=I/2/Math.PI+0.5}function M(O){return Math.atan2(O.z,-O.x)}function D(O){return Math.atan2(-O.y,Math.sqrt(O.x*O.x+O.z*O.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new fZ(J.vertices,J.indices,J.radius,J.detail)}}class u9{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){d0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let Z=this.getUtoTmapping(J);return this.getPoint(Z,Q)}getPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));return Q}getSpacedPoints(J=5){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPointAt(Z/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],Z,$=this.getPoint(0),K=0;Q.push(0);for(let W=1;W<=J;W++)Z=this.getPoint(W/J),K+=Z.distanceTo($),Q.push(K),$=Z;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let Z=this.getLengths(),$=0,K=Z.length,W;if(Q)W=Q;else W=J*Z[K-1];let H=0,U=K-1,X;while(H<=U)if($=Math.floor(H+(U-H)/2),X=Z[$]-W,X<0)H=$+1;else if(X>0)U=$-1;else{U=$;break}if($=U,Z[$]===W)return $/(K-1);let Y=Z[$],N=Z[$+1]-Y,E=(W-Y)/N;return($+E)/(K-1)}getTangent(J,Q){let $=J-0.0001,K=J+0.0001;if($<0)$=0;if(K>1)K=1;let W=this.getPoint($),H=this.getPoint(K),U=Q||(W.isVector2?new $0:new v);return U.copy(H).sub(W).normalize(),U}getTangentAt(J,Q){let Z=this.getUtoTmapping(J);return this.getTangent(Z,Q)}computeFrenetFrames(J,Q=!1){let Z=new v,$=[],K=[],W=[],H=new v,U=new IJ;for(let E=0;E<=J;E++){let q=E/J;$[E]=this.getTangentAt(q,new v)}K[0]=new v,W[0]=new v;let X=Number.MAX_VALUE,Y=Math.abs($[0].x),G=Math.abs($[0].y),N=Math.abs($[0].z);if(Y<=X)X=Y,Z.set(1,0,0);if(G<=X)X=G,Z.set(0,1,0);if(N<=X)Z.set(0,0,1);H.crossVectors($[0],Z).normalize(),K[0].crossVectors($[0],H),W[0].crossVectors($[0],K[0]);for(let E=1;E<=J;E++){if(K[E]=K[E-1].clone(),W[E]=W[E-1].clone(),H.crossVectors($[E-1],$[E]),H.length()>Number.EPSILON){H.normalize();let q=Math.acos(JJ($[E-1].dot($[E]),-1,1));K[E].applyMatrix4(U.makeRotationAxis(H,q))}W[E].crossVectors($[E],K[E])}if(Q===!0){let E=Math.acos(JJ(K[0].dot(K[J]),-1,1));if(E/=J,$[0].dot(H.crossVectors(K[0],K[J]))>0)E=-E;for(let q=1;q<=J;q++)K[q].applyMatrix4(U.makeRotationAxis($[q],E*q)),W[q].crossVectors($[q],K[q])}return{tangents:$,normals:K,binormals:W}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class IQ extends u9{constructor(J=0,Q=0,Z=1,$=1,K=0,W=Math.PI*2,H=!1,U=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=Z,this.yRadius=$,this.aStartAngle=K,this.aEndAngle=W,this.aClockwise=H,this.aRotation=U}getPoint(J,Q=new $0){let Z=Q,$=Math.PI*2,K=this.aEndAngle-this.aStartAngle,W=Math.abs(K)<Number.EPSILON;while(K<0)K+=$;while(K>$)K-=$;if(K<Number.EPSILON)if(W)K=0;else K=$;if(this.aClockwise===!0&&!W)if(K===$)K=-$;else K=K-$;let H=this.aStartAngle+J*K,U=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let Y=Math.cos(this.aRotation),G=Math.sin(this.aRotation),N=U-this.aX,E=X-this.aY;U=N*Y-E*G+this.aX,X=N*G+E*Y+this.aY}return Z.set(U,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class FW extends IQ{constructor(J,Q,Z,$,K,W){super(J,Q,Z,Z,$,K,W);this.isArcCurve=!0,this.type="ArcCurve"}}function DW(){let J=0,Q=0,Z=0,$=0;function K(W,H,U,X){J=W,Q=U,Z=-3*W+3*H-2*U-X,$=2*W-2*H+U+X}return{initCatmullRom:function(W,H,U,X,Y){K(H,U,Y*(U-W),Y*(X-H))},initNonuniformCatmullRom:function(W,H,U,X,Y,G,N){let E=(H-W)/Y-(U-W)/(Y+G)+(U-H)/G,q=(U-H)/G-(X-H)/(G+N)+(X-U)/N;E*=G,q*=G,K(H,U,E,q)},calc:function(W){let H=W*W,U=H*W;return J+Q*W+Z*H+$*U}}}var YU=new v,GU=new v,t$=new DW,e$=new DW,JK=new DW;class OW extends u9{constructor(J=[],Q=!1,Z="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=Z,this.tension=$}getPoint(J,Q=new v){let Z=Q,$=this.points,K=$.length,W=(K-(this.closed?0:1))*J,H=Math.floor(W),U=W-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/K)+1)*K;else if(U===0&&H===K-1)H=K-2,U=1;let X,Y;if(this.closed||H>0)X=$[(H-1)%K];else GU.subVectors($[0],$[1]).add($[0]),X=GU;let G=$[H%K],N=$[(H+1)%K];if(this.closed||H+2<K)Y=$[(H+2)%K];else YU.subVectors($[K-1],$[K-2]).add($[K-1]),Y=YU;if(this.curveType==="centripetal"||this.curveType==="chordal"){let E=this.curveType==="chordal"?0.5:0.25,q=Math.pow(X.distanceToSquared(G),E),F=Math.pow(G.distanceToSquared(N),E),M=Math.pow(N.distanceToSquared(Y),E);if(F<0.0001)F=1;if(q<0.0001)q=F;if(M<0.0001)M=F;t$.initNonuniformCatmullRom(X.x,G.x,N.x,Y.x,q,F,M),e$.initNonuniformCatmullRom(X.y,G.y,N.y,Y.y,q,F,M),JK.initNonuniformCatmullRom(X.z,G.z,N.z,Y.z,q,F,M)}else if(this.curveType==="catmullrom")t$.initCatmullRom(X.x,G.x,N.x,Y.x,this.tension),e$.initCatmullRom(X.y,G.y,N.y,Y.y,this.tension),JK.initCatmullRom(X.z,G.z,N.z,Y.z,this.tension);return Z.set(t$.calc(U),e$.calc(U),JK.calc(U)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let $=this.points[Q];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push(new v().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function EU(J,Q,Z,$,K){let W=($-Q)*0.5,H=(K-Z)*0.5,U=J*J,X=J*U;return(2*Z-2*$+W+H)*X+(-3*Z+3*$-2*W-H)*U+W*J+Z}function N5(J,Q){let Z=1-J;return Z*Z*Q}function q5(J,Q){return 2*(1-J)*J*Q}function F5(J,Q){return J*J*Q}function ZQ(J,Q,Z,$){return N5(J,Q)+q5(J,Z)+F5(J,$)}function D5(J,Q){let Z=1-J;return Z*Z*Z*Q}function O5(J,Q){let Z=1-J;return 3*Z*Z*J*Q}function R5(J,Q){return 3*(1-J)*J*J*Q}function M5(J,Q){return J*J*J*Q}function $Q(J,Q,Z,$,K){return D5(J,Q)+O5(J,Z)+R5(J,$)+M5(J,K)}class xZ extends u9{constructor(J=new $0,Q=new $0,Z=new $0,$=new $0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=Z,this.v3=$}getPoint(J,Q=new $0){let Z=Q,$=this.v0,K=this.v1,W=this.v2,H=this.v3;return Z.set($Q(J,$.x,K.x,W.x,H.x),$Q(J,$.y,K.y,W.y,H.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class RW extends u9{constructor(J=new v,Q=new v,Z=new v,$=new v){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z,this.v3=$}getPoint(J,Q=new v){let Z=Q,$=this.v0,K=this.v1,W=this.v2,H=this.v3;return Z.set($Q(J,$.x,K.x,W.x,H.x),$Q(J,$.y,K.y,W.y,H.y),$Q(J,$.z,K.z,W.z,H.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class bZ extends u9{constructor(J=new $0,Q=new $0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new $0){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new $0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class MW extends u9{constructor(J=new v,Q=new v){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new v){let Z=Q;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new v){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class hZ extends u9{constructor(J=new $0,Q=new $0,Z=new $0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new $0){let Z=Q,$=this.v0,K=this.v1,W=this.v2;return Z.set(ZQ(J,$.x,K.x,W.x),ZQ(J,$.y,K.y,W.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class VW extends u9{constructor(J=new v,Q=new v,Z=new v){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=Z}getPoint(J,Q=new v){let Z=Q,$=this.v0,K=this.v1,W=this.v2;return Z.set(ZQ(J,$.x,K.x,W.x),ZQ(J,$.y,K.y,W.y),ZQ(J,$.z,K.z,W.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class T7 extends u9{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new $0){let Z=Q,$=this.points,K=($.length-1)*J,W=Math.floor(K),H=K-W,U=$[W===0?W:W-1],X=$[W],Y=$[W>$.length-2?$.length-1:W+1],G=$[W>$.length-3?$.length-1:W+2];return Z.set(EU(H,U.x,X.x,Y.x,G.x),EU(H,U.y,X.y,Y.y,G.y)),Z}copy(J){super.copy(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,Z=this.points.length;Q<Z;Q++){let $=this.points[Q];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,Z=J.points.length;Q<Z;Q++){let $=J.points[Q];this.points.push(new $0().fromArray($))}return this}}var ZK=Object.freeze({__proto__:null,ArcCurve:FW,CatmullRomCurve3:OW,CubicBezierCurve:xZ,CubicBezierCurve3:RW,EllipseCurve:IQ,LineCurve:bZ,LineCurve3:MW,QuadraticBezierCurve:hZ,QuadraticBezierCurve3:VW,SplineCurve:T7});class LW extends u9{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let Z=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ZK[Z](Q,J))}return this}getPoint(J,Q){let Z=J*this.getLength(),$=this.getCurveLengths(),K=0;while(K<$.length){if($[K]>=Z){let W=$[K]-Z,H=this.curves[K],U=H.getLength(),X=U===0?0:1-W/U;return H.getPointAt(X,Q)}K++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let Z=0,$=this.curves.length;Z<$;Z++)Q+=this.curves[Z].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let Z=0;Z<=J;Z++)Q.push(this.getPoint(Z/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],Z;for(let $=0,K=this.curves;$<K.length;$++){let W=K[$],H=W.isEllipseCurve?J*2:W.isLineCurve||W.isLineCurve3?1:W.isSplineCurve?J*W.points.length:J,U=W.getPoints(H);for(let X=0;X<U.length;X++){let Y=U[X];if(Z&&Z.equals(Y))continue;Q.push(Y),Z=Y}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,Z=J.curves.length;Q<Z;Q++){let $=J.curves[Q];this.curves.push($.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,Z=this.curves.length;Q<Z;Q++){let $=this.curves[Q];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,Z=J.curves.length;Q<Z;Q++){let $=J.curves[Q];this.curves.push(new ZK[$.type]().fromJSON($))}return this.cacheLengths=null,this}}class P7 extends LW{constructor(J){super();if(this.type="Path",this.currentPoint=new $0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,Z=J.length;Q<Z;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let Z=new bZ(this.currentPoint.clone(),new $0(J,Q));return this.curves.push(Z),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,Z,$){let K=new hZ(this.currentPoint.clone(),new $0(J,Q),new $0(Z,$));return this.curves.push(K),this.currentPoint.set(Z,$),this}bezierCurveTo(J,Q,Z,$,K,W){let H=new xZ(this.currentPoint.clone(),new $0(J,Q),new $0(Z,$),new $0(K,W));return this.curves.push(H),this.currentPoint.set(K,W),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),Z=new T7(Q);return this.curves.push(Z),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,Z,$,K,W){let H=this.currentPoint.x,U=this.currentPoint.y;return this.absarc(J+H,Q+U,Z,$,K,W),this}absarc(J,Q,Z,$,K,W){return this.absellipse(J,Q,Z,Z,$,K,W),this}ellipse(J,Q,Z,$,K,W,H,U){let X=this.currentPoint.x,Y=this.currentPoint.y;return this.absellipse(J+X,Q+Y,Z,$,K,W,H,U),this}absellipse(J,Q,Z,$,K,W,H,U){let X=new IQ(J,Q,Z,$,K,W,H,U);if(this.curves.length>0){let G=X.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(X);let Y=X.getPoint(1);return this.currentPoint.copy(Y),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class M8 extends P7{constructor(J){super(J);this.uuid=g6(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let Z=0,$=this.holes.length;Z<$;Z++)Q[Z]=this.holes[Z].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,Z=J.holes.length;Q<Z;Q++){let $=J.holes[Q];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,Z=this.holes.length;Q<Z;Q++){let $=this.holes[Q];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,Z=J.holes.length;Q<Z;Q++){let $=J.holes[Q];this.holes.push(new P7().fromJSON($))}return this}}function V5(J,Q,Z=2){let $=Q&&Q.length,K=$?Q[0]*Z:J.length,W=CX(J,0,K,Z,!0),H=[];if(!W||W.next===W.prev)return H;let U,X,Y;if($)W=z5(J,Q,W,Z);if(J.length>80*Z){U=J[0],X=J[1];let G=U,N=X;for(let E=Z;E<K;E+=Z){let q=J[E],F=J[E+1];if(q<U)U=q;if(F<X)X=F;if(q>G)G=q;if(F>N)N=F}Y=Math.max(G-U,N-X),Y=Y!==0?32767/Y:0}return KQ(W,H,Z,U,X,Y,0),H}function CX(J,Q,Z,$,K){let W;if(K===f5(J,Q,Z,$)>0)for(let H=Q;H<Z;H+=$)W=NU(H/$|0,J[H],J[H+1],W);else for(let H=Z-$;H>=Q;H-=$)W=NU(H/$|0,J[H],J[H+1],W);if(W&&z7(W,W.next))HQ(W),W=W.next;return W}function v6(J,Q){if(!J)return J;if(!Q)Q=J;let Z=J,$;do if($=!1,!Z.steiner&&(z7(Z,Z.next)||bJ(Z.prev,Z,Z.next)===0)){if(HQ(Z),Z=Q=Z.prev,Z===Z.next)break;$=!0}else Z=Z.next;while($||Z!==Q);return Q}function KQ(J,Q,Z,$,K,W,H){if(!J)return;if(!H&&W)k5(J,$,K,W);let U=J;while(J.prev!==J.next){let{prev:X,next:Y}=J;if(W?B5(J,$,K,W):L5(J)){Q.push(X.i,J.i,Y.i),HQ(J),J=Y.next,U=Y.next;continue}if(J=Y,J===U){if(!H)KQ(v6(J),Q,Z,$,K,W,1);else if(H===1)J=I5(v6(J),Q),KQ(J,Q,Z,$,K,W,2);else if(H===2)P5(J,Q,Z,$,K,W);break}}}function L5(J){let Q=J.prev,Z=J,$=J.next;if(bJ(Q,Z,$)>=0)return!1;let K=Q.x,W=Z.x,H=$.x,U=Q.y,X=Z.y,Y=$.y,G=Math.min(K,W,H),N=Math.min(U,X,Y),E=Math.max(K,W,H),q=Math.max(U,X,Y),F=$.next;while(F!==Q){if(F.x>=G&&F.x<=E&&F.y>=N&&F.y<=q&&e7(K,U,W,X,H,Y,F.x,F.y)&&bJ(F.prev,F,F.next)>=0)return!1;F=F.next}return!0}function B5(J,Q,Z,$){let K=J.prev,W=J,H=J.next;if(bJ(K,W,H)>=0)return!1;let U=K.x,X=W.x,Y=H.x,G=K.y,N=W.y,E=H.y,q=Math.min(U,X,Y),F=Math.min(G,N,E),M=Math.max(U,X,Y),D=Math.max(G,N,E),O=$K(q,F,Q,Z,$),B=$K(M,D,Q,Z,$),L=J.prevZ,I=J.nextZ;while(L&&L.z>=O&&I&&I.z<=B){if(L.x>=q&&L.x<=M&&L.y>=F&&L.y<=D&&L!==K&&L!==H&&e7(U,G,X,N,Y,E,L.x,L.y)&&bJ(L.prev,L,L.next)>=0)return!1;if(L=L.prevZ,I.x>=q&&I.x<=M&&I.y>=F&&I.y<=D&&I!==K&&I!==H&&e7(U,G,X,N,Y,E,I.x,I.y)&&bJ(I.prev,I,I.next)>=0)return!1;I=I.nextZ}while(L&&L.z>=O){if(L.x>=q&&L.x<=M&&L.y>=F&&L.y<=D&&L!==K&&L!==H&&e7(U,G,X,N,Y,E,L.x,L.y)&&bJ(L.prev,L,L.next)>=0)return!1;L=L.prevZ}while(I&&I.z<=B){if(I.x>=q&&I.x<=M&&I.y>=F&&I.y<=D&&I!==K&&I!==H&&e7(U,G,X,N,Y,E,I.x,I.y)&&bJ(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function I5(J,Q){let Z=J;do{let $=Z.prev,K=Z.next.next;if(!z7($,K)&&AX($,Z,Z.next,K)&&WQ($,K)&&WQ(K,$))Q.push($.i,Z.i,K.i),HQ(Z),HQ(Z.next),Z=J=K;Z=Z.next}while(Z!==J);return v6(Z)}function P5(J,Q,Z,$,K,W){let H=J;do{let U=H.next.next;while(U!==H.prev){if(H.i!==U.i&&j5(H,U)){let X=TX(H,U);H=v6(H,H.next),X=v6(X,X.next),KQ(H,Q,Z,$,K,W,0),KQ(X,Q,Z,$,K,W,0);return}U=U.next}H=H.next}while(H!==J)}function z5(J,Q,Z,$){let K=[];for(let W=0,H=Q.length;W<H;W++){let U=Q[W]*$,X=W<H-1?Q[W+1]*$:J.length,Y=CX(J,U,X,$,!1);if(Y===Y.next)Y.steiner=!0;K.push(w5(Y))}K.sort(C5);for(let W=0;W<K.length;W++)Z=_5(K[W],Z);return Z}function C5(J,Q){let Z=J.x-Q.x;if(Z===0){if(Z=J.y-Q.y,Z===0){let $=(J.next.y-J.y)/(J.next.x-J.x),K=(Q.next.y-Q.y)/(Q.next.x-Q.x);Z=$-K}}return Z}function _5(J,Q){let Z=A5(J,Q);if(!Z)return Q;let $=TX(Z,J);return v6($,$.next),v6(Z,Z.next)}function A5(J,Q){let Z=Q,$=J.x,K=J.y,W=-1/0,H;if(z7(J,Z))return Z;do{if(z7(J,Z.next))return Z.next;else if(K<=Z.y&&K>=Z.next.y&&Z.next.y!==Z.y){let N=Z.x+(K-Z.y)*(Z.next.x-Z.x)/(Z.next.y-Z.y);if(N<=$&&N>W){if(W=N,H=Z.x<Z.next.x?Z:Z.next,N===$)return H}}Z=Z.next}while(Z!==Q);if(!H)return null;let U=H,X=H.x,Y=H.y,G=1/0;Z=H;do{if($>=Z.x&&Z.x>=X&&$!==Z.x&&_X(K<Y?$:W,K,X,Y,K<Y?W:$,K,Z.x,Z.y)){let N=Math.abs(K-Z.y)/($-Z.x);if(WQ(Z,J)&&(N<G||N===G&&(Z.x>H.x||Z.x===H.x&&T5(H,Z))))H=Z,G=N}Z=Z.next}while(Z!==U);return H}function T5(J,Q){return bJ(J.prev,J,Q.prev)<0&&bJ(Q.next,J,J.next)<0}function k5(J,Q,Z,$){let K=J;do{if(K.z===0)K.z=$K(K.x,K.y,Q,Z,$);K.prevZ=K.prev,K.nextZ=K.next,K=K.next}while(K!==J);K.prevZ.nextZ=null,K.prevZ=null,S5(K)}function S5(J){let Q,Z=1;do{let $=J,K;J=null;let W=null;Q=0;while($){Q++;let H=$,U=0;for(let Y=0;Y<Z;Y++)if(U++,H=H.nextZ,!H)break;let X=Z;while(U>0||X>0&&H){if(U!==0&&(X===0||!H||$.z<=H.z))K=$,$=$.nextZ,U--;else K=H,H=H.nextZ,X--;if(W)W.nextZ=K;else J=K;K.prevZ=W,W=K}$=H}W.nextZ=null,Z*=2}while(Q>1);return J}function $K(J,Q,Z,$,K){return J=(J-Z)*K|0,Q=(Q-$)*K|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function w5(J){let Q=J,Z=J;do{if(Q.x<Z.x||Q.x===Z.x&&Q.y<Z.y)Z=Q;Q=Q.next}while(Q!==J);return Z}function _X(J,Q,Z,$,K,W,H,U){return(K-H)*(Q-U)>=(J-H)*(W-U)&&(J-H)*($-U)>=(Z-H)*(Q-U)&&(Z-H)*(W-U)>=(K-H)*($-U)}function e7(J,Q,Z,$,K,W,H,U){return!(J===H&&Q===U)&&_X(J,Q,Z,$,K,W,H,U)}function j5(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!v5(J,Q)&&(WQ(J,Q)&&WQ(Q,J)&&y5(J,Q)&&(bJ(J.prev,J,Q.prev)||bJ(J,Q.prev,Q))||z7(J,Q)&&bJ(J.prev,J,J.next)>0&&bJ(Q.prev,Q,Q.next)>0)}function bJ(J,Q,Z){return(Q.y-J.y)*(Z.x-Q.x)-(Q.x-J.x)*(Z.y-Q.y)}function z7(J,Q){return J.x===Q.x&&J.y===Q.y}function AX(J,Q,Z,$){let K=DZ(bJ(J,Q,Z)),W=DZ(bJ(J,Q,$)),H=DZ(bJ(Z,$,J)),U=DZ(bJ(Z,$,Q));if(K!==W&&H!==U)return!0;if(K===0&&FZ(J,Z,Q))return!0;if(W===0&&FZ(J,$,Q))return!0;if(H===0&&FZ(Z,J,$))return!0;if(U===0&&FZ(Z,Q,$))return!0;return!1}function FZ(J,Q,Z){return Q.x<=Math.max(J.x,Z.x)&&Q.x>=Math.min(J.x,Z.x)&&Q.y<=Math.max(J.y,Z.y)&&Q.y>=Math.min(J.y,Z.y)}function DZ(J){return J>0?1:J<0?-1:0}function v5(J,Q){let Z=J;do{if(Z.i!==J.i&&Z.next.i!==J.i&&Z.i!==Q.i&&Z.next.i!==Q.i&&AX(Z,Z.next,J,Q))return!0;Z=Z.next}while(Z!==J);return!1}function WQ(J,Q){return bJ(J.prev,J,J.next)<0?bJ(J,Q,J.next)>=0&&bJ(J,J.prev,Q)>=0:bJ(J,Q,J.prev)<0||bJ(J,J.next,Q)<0}function y5(J,Q){let Z=J,$=!1,K=(J.x+Q.x)/2,W=(J.y+Q.y)/2;do{if(Z.y>W!==Z.next.y>W&&Z.next.y!==Z.y&&K<(Z.next.x-Z.x)*(W-Z.y)/(Z.next.y-Z.y)+Z.x)$=!$;Z=Z.next}while(Z!==J);return $}function TX(J,Q){let Z=KK(J.i,J.x,J.y),$=KK(Q.i,Q.x,Q.y),K=J.next,W=Q.prev;return J.next=Q,Q.prev=J,Z.next=K,K.prev=Z,$.next=Z,Z.prev=$,W.next=$,$.prev=W,$}function NU(J,Q,Z,$){let K=KK(J,Q,Z);if(!$)K.prev=K,K.next=K;else K.next=$.next,K.prev=$,$.next.prev=K,$.next=K;return K}function HQ(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function KK(J,Q,Z){return{i:J,x:Q,y:Z,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function f5(J,Q,Z,$){let K=0;for(let W=Q,H=Z-$;W<Z;W+=$)K+=(J[H]-J[W])*(J[W+1]+J[H+1]),H=W;return K}class kX{static triangulate(J,Q,Z=2){return V5(J,Q,Z)}}class D8{static area(J){let Q=J.length,Z=0;for(let $=Q-1,K=0;K<Q;$=K++)Z+=J[$].x*J[K].y-J[K].x*J[$].y;return Z*0.5}static isClockWise(J){return D8.area(J)<0}static triangulateShape(J,Q){let Z=[],$=[],K=[];qU(J),FU(Z,J);let W=J.length;Q.forEach(qU);for(let U=0;U<Q.length;U++)$.push(W),W+=Q[U].length,FU(Z,Q[U]);let H=kX.triangulate(Z,$);for(let U=0;U<H.length;U+=3)K.push(H.slice(U,U+3));return K}}function qU(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function FU(J,Q){for(let Z=0;Z<Q.length;Z++)J.push(Q[Z].x),J.push(Q[Z].y)}class PQ extends kJ{constructor(J=new M8([new $0(0.5,0.5),new $0(-0.5,0.5),new $0(-0.5,-0.5),new $0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let Z=this,$=[],K=[];for(let H=0,U=J.length;H<U;H++){let X=J[H];W(X)}this.setAttribute("position",new s0($,3)),this.setAttribute("uv",new s0(K,2)),this.computeVertexNormals();function W(H){let U=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,Y=Q.steps!==void 0?Q.steps:1,G=Q.depth!==void 0?Q.depth:1,N=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,E=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,q=Q.bevelSize!==void 0?Q.bevelSize:E-0.1,F=Q.bevelOffset!==void 0?Q.bevelOffset:0,M=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,O=Q.UVGenerator!==void 0?Q.UVGenerator:x5,B,L=!1,I,C,P,V;if(D){B=D.getSpacedPoints(Y),L=!0,N=!1;let J0=D.isCatmullRomCurve3?D.closed:!1;I=D.computeFrenetFrames(Y,J0),C=new v,P=new v,V=new v}if(!N)M=0,E=0,q=0,F=0;let z=H.extractPoints(X),T=z.shape,j=z.holes;if(!D8.isClockWise(T))T=T.reverse();for(let J0=0,H0=j.length;J0<H0;J0++){let Y0=j[J0];if(D8.isClockWise(Y0))j[J0]=Y0.reverse()}function h(J0){let P0=J0[0];for(let C0=1;C0<=J0.length;C0++){let x0=C0%J0.length,y0=J0[x0],HJ=y0.x-P0.x,$J=y0.y-P0.y,OJ=HJ*HJ+$J*$J,x=Math.max(Math.abs(y0.x),Math.abs(y0.y),Math.abs(P0.x),Math.abs(P0.y)),rJ=0.000000000000000000010000000000000001*x*x;if(OJ<=rJ){J0.splice(x0,1),C0--;continue}P0=y0}}h(T),j.forEach(h);let y=j.length,b=T;for(let J0=0;J0<y;J0++){let H0=j[J0];T=T.concat(H0)}function d(J0,H0,Y0){if(!H0)u0("ExtrudeGeometry: vec does not exist");return J0.clone().addScaledVector(H0,Y0)}let s=T.length;function g(J0,H0,Y0){let P0,C0,x0,y0=J0.x-H0.x,HJ=J0.y-H0.y,$J=Y0.x-J0.x,OJ=Y0.y-J0.y,x=y0*y0+HJ*HJ,rJ=y0*OJ-HJ*$J;if(Math.abs(rJ)>Number.EPSILON){let t0=Math.sqrt(x),nJ=Math.sqrt($J*$J+OJ*OJ),q0=H0.x-HJ/t0,VJ=H0.y+y0/t0,m0=Y0.x-OJ/nJ,i0=Y0.y+$J/nJ,tJ=((m0-q0)*OJ-(i0-VJ)*$J)/(y0*OJ-HJ*$J);P0=q0+y0*tJ-J0.x,C0=VJ+HJ*tJ-J0.y;let k=P0*P0+C0*C0;if(k<=2)return new $0(P0,C0);else x0=Math.sqrt(k/2)}else{let t0=!1;if(y0>Number.EPSILON){if($J>Number.EPSILON)t0=!0}else if(y0<-Number.EPSILON){if($J<-Number.EPSILON)t0=!0}else if(Math.sign(HJ)===Math.sign(OJ))t0=!0;if(t0)P0=-HJ,C0=y0,x0=Math.sqrt(x);else P0=y0,C0=HJ,x0=Math.sqrt(x/2)}return new $0(P0/x0,C0/x0)}let t=[];for(let J0=0,H0=b.length,Y0=H0-1,P0=J0+1;J0<H0;J0++,Y0++,P0++){if(Y0===H0)Y0=0;if(P0===H0)P0=0;t[J0]=g(b[J0],b[Y0],b[P0])}let c=[],o,I0=t.concat();for(let J0=0,H0=y;J0<H0;J0++){let Y0=j[J0];o=[];for(let P0=0,C0=Y0.length,x0=C0-1,y0=P0+1;P0<C0;P0++,x0++,y0++){if(x0===C0)x0=0;if(y0===C0)y0=0;o[P0]=g(Y0[P0],Y0[x0],Y0[y0])}c.push(o),I0=I0.concat(o)}let N0;if(M===0)N0=D8.triangulateShape(b,j);else{let J0=[],H0=[];for(let Y0=0;Y0<M;Y0++){let P0=Y0/M,C0=E*Math.cos(P0*Math.PI/2),x0=q*Math.sin(P0*Math.PI/2)+F;for(let y0=0,HJ=b.length;y0<HJ;y0++){let $J=d(b[y0],t[y0],x0);if(U0($J.x,$J.y,-C0),P0===0)J0.push($J)}for(let y0=0,HJ=y;y0<HJ;y0++){let $J=j[y0];o=c[y0];let OJ=[];for(let x=0,rJ=$J.length;x<rJ;x++){let t0=d($J[x],o[x],x0);if(U0(t0.x,t0.y,-C0),P0===0)OJ.push(t0)}if(P0===0)H0.push(OJ)}}N0=D8.triangulateShape(J0,H0)}let r=N0.length,K0=q+F;for(let J0=0;J0<s;J0++){let H0=N?d(T[J0],I0[J0],K0):T[J0];if(!L)U0(H0.x,H0.y,0);else P.copy(I.normals[0]).multiplyScalar(H0.x),C.copy(I.binormals[0]).multiplyScalar(H0.y),V.copy(B[0]).add(P).add(C),U0(V.x,V.y,V.z)}for(let J0=1;J0<=Y;J0++)for(let H0=0;H0<s;H0++){let Y0=N?d(T[H0],I0[H0],K0):T[H0];if(!L)U0(Y0.x,Y0.y,G/Y*J0);else P.copy(I.normals[J0]).multiplyScalar(Y0.x),C.copy(I.binormals[J0]).multiplyScalar(Y0.y),V.copy(B[J0]).add(P).add(C),U0(V.x,V.y,V.z)}for(let J0=M-1;J0>=0;J0--){let H0=J0/M,Y0=E*Math.cos(H0*Math.PI/2),P0=q*Math.sin(H0*Math.PI/2)+F;for(let C0=0,x0=b.length;C0<x0;C0++){let y0=d(b[C0],t[C0],P0);U0(y0.x,y0.y,G+Y0)}for(let C0=0,x0=j.length;C0<x0;C0++){let y0=j[C0];o=c[C0];for(let HJ=0,$J=y0.length;HJ<$J;HJ++){let OJ=d(y0[HJ],o[HJ],P0);if(!L)U0(OJ.x,OJ.y,G+Y0);else U0(OJ.x,OJ.y+B[Y-1].y,B[Y-1].x+Y0)}}}z0(),v0();function z0(){let J0=$.length/3;if(N){let H0=0,Y0=s*H0;for(let P0=0;P0<r;P0++){let C0=N0[P0];n0(C0[2]+Y0,C0[1]+Y0,C0[0]+Y0)}H0=Y+M*2,Y0=s*H0;for(let P0=0;P0<r;P0++){let C0=N0[P0];n0(C0[0]+Y0,C0[1]+Y0,C0[2]+Y0)}}else{for(let H0=0;H0<r;H0++){let Y0=N0[H0];n0(Y0[2],Y0[1],Y0[0])}for(let H0=0;H0<r;H0++){let Y0=N0[H0];n0(Y0[0]+s*Y,Y0[1]+s*Y,Y0[2]+s*Y)}}Z.addGroup(J0,$.length/3-J0,0)}function v0(){let J0=$.length/3,H0=0;j0(b,H0),H0+=b.length;for(let Y0=0,P0=j.length;Y0<P0;Y0++){let C0=j[Y0];j0(C0,H0),H0+=C0.length}Z.addGroup(J0,$.length/3-J0,1)}function j0(J0,H0){let Y0=J0.length;while(--Y0>=0){let P0=Y0,C0=Y0-1;if(C0<0)C0=J0.length-1;for(let x0=0,y0=Y+M*2;x0<y0;x0++){let HJ=s*x0,$J=s*(x0+1),OJ=H0+P0+HJ,x=H0+C0+HJ,rJ=H0+C0+$J,t0=H0+P0+$J;o0(OJ,x,rJ,t0)}}}function U0(J0,H0,Y0){U.push(J0),U.push(H0),U.push(Y0)}function n0(J0,H0,Y0){g0(J0),g0(H0),g0(Y0);let P0=$.length/3,C0=O.generateTopUV(Z,$,P0-3,P0-2,P0-1);XJ(C0[0]),XJ(C0[1]),XJ(C0[2])}function o0(J0,H0,Y0,P0){g0(J0),g0(H0),g0(P0),g0(H0),g0(Y0),g0(P0);let C0=$.length/3,x0=O.generateSideWallUV(Z,$,C0-6,C0-3,C0-2,C0-1);XJ(x0[0]),XJ(x0[1]),XJ(x0[3]),XJ(x0[1]),XJ(x0[2]),XJ(x0[3])}function g0(J0){$.push(U[J0*3+0]),$.push(U[J0*3+1]),$.push(U[J0*3+2])}function XJ(J0){K.push(J0.x),K.push(J0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,Z=this.parameters.options;return b5(Q,Z,J)}static fromJSON(J,Q){let Z=[];for(let K=0,W=J.shapes.length;K<W;K++){let H=Q[J.shapes[K]];Z.push(H)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new ZK[$.type]().fromJSON($);return new PQ(Z,J.options)}}var x5={generateTopUV:function(J,Q,Z,$,K){let W=Q[Z*3],H=Q[Z*3+1],U=Q[$*3],X=Q[$*3+1],Y=Q[K*3],G=Q[K*3+1];return[new $0(W,H),new $0(U,X),new $0(Y,G)]},generateSideWallUV:function(J,Q,Z,$,K,W){let H=Q[Z*3],U=Q[Z*3+1],X=Q[Z*3+2],Y=Q[$*3],G=Q[$*3+1],N=Q[$*3+2],E=Q[K*3],q=Q[K*3+1],F=Q[K*3+2],M=Q[W*3],D=Q[W*3+1],O=Q[W*3+2];if(Math.abs(U-G)<Math.abs(H-Y))return[new $0(H,1-X),new $0(Y,1-N),new $0(E,1-F),new $0(M,1-O)];else return[new $0(U,1-X),new $0(G,1-N),new $0(q,1-F),new $0(D,1-O)]}};function b5(J,Q,Z){if(Z.shapes=[],Array.isArray(J))for(let $=0,K=J.length;$<K;$++){let W=J[$];Z.shapes.push(W.uuid)}else Z.shapes.push(J.uuid);if(Z.options=Object.assign({},Q),Q.extrudePath!==void 0)Z.options.extrudePath=Q.extrudePath.toJSON();return Z}class zQ extends fZ{constructor(J=1,Q=0){let Z=(1+Math.sqrt(5))/2,$=[-1,Z,0,1,Z,0,-1,-Z,0,1,-Z,0,0,-1,Z,0,1,Z,0,-1,-Z,0,1,-Z,Z,0,-1,Z,0,1,-Z,0,-1,-Z,0,1],K=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super($,K,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new zQ(J.radius,J.detail)}}class k7 extends kJ{constructor(J=[new $0(0,-0.5),new $0(0.5,0),new $0(0,0.5)],Q=12,Z=0,$=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:Z,phiLength:$},Q=Math.floor(Q),$=JJ($,0,Math.PI*2);let K=[],W=[],H=[],U=[],X=[],Y=1/Q,G=new v,N=new $0,E=new v,q=new v,F=new v,M=0,D=0;for(let O=0;O<=J.length-1;O++)switch(O){case 0:M=J[O+1].x-J[O].x,D=J[O+1].y-J[O].y,E.x=D*1,E.y=-M,E.z=D*0,F.copy(E),E.normalize(),U.push(E.x,E.y,E.z);break;case J.length-1:F.normalize(),U.push(F.x,F.y,F.z);break;default:M=J[O+1].x-J[O].x,D=J[O+1].y-J[O].y,E.x=D*1,E.y=-M,E.z=D*0,q.copy(E),E.x+=F.x,E.y+=F.y,E.z+=F.z,E.normalize(),U.push(E.x,E.y,E.z),F.copy(q)}for(let O=0;O<=Q;O++){let B=Z+O*Y*$,L=Math.sin(B),I=Math.cos(B);for(let C=0;C<=J.length-1;C++){G.x=J[C].x*L,G.y=J[C].y,G.z=J[C].x*I,W.push(G.x,G.y,G.z),N.x=O/Q,N.y=C/(J.length-1),H.push(N.x,N.y);let P=U[3*C+0]*L,V=U[3*C+1],z=U[3*C+0]*I;X.push(P,V,z)}}for(let O=0;O<Q;O++)for(let B=0;B<J.length-1;B++){let L=B+O*J.length,I=L,C=L+J.length,P=L+J.length+1,V=L+1;K.push(I,C,V),K.push(P,V,C)}this.setIndex(K),this.setAttribute("position",new s0(W,3)),this.setAttribute("uv",new s0(H,2)),this.setAttribute("normal",new s0(X,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new k7(J.points,J.segments,J.phiStart,J.phiLength)}}class gJ extends kJ{constructor(J=1,Q=1,Z=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:$};let K=J/2,W=Q/2,H=Math.floor(Z),U=Math.floor($),X=H+1,Y=U+1,G=J/H,N=Q/U,E=[],q=[],F=[],M=[];for(let D=0;D<Y;D++){let O=D*N-W;for(let B=0;B<X;B++){let L=B*G-K;q.push(L,-O,0),F.push(0,0,1),M.push(B/H),M.push(1-D/U)}}for(let D=0;D<U;D++)for(let O=0;O<H;O++){let B=O+X*D,L=O+X*(D+1),I=O+1+X*(D+1),C=O+1+X*D;E.push(B,L,C),E.push(L,I,C)}this.setIndex(E),this.setAttribute("position",new s0(q,3)),this.setAttribute("normal",new s0(F,3)),this.setAttribute("uv",new s0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new gJ(J.width,J.height,J.widthSegments,J.heightSegments)}}class u6 extends kJ{constructor(J=0.5,Q=1,Z=32,$=1,K=0,W=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Q,thetaSegments:Z,phiSegments:$,thetaStart:K,thetaLength:W},Z=Math.max(3,Z),$=Math.max(1,$);let H=[],U=[],X=[],Y=[],G=J,N=(Q-J)/$,E=new v,q=new $0;for(let F=0;F<=$;F++){for(let M=0;M<=Z;M++){let D=K+M/Z*W;E.x=G*Math.cos(D),E.y=G*Math.sin(D),U.push(E.x,E.y,E.z),X.push(0,0,1),q.x=(E.x/Q+1)/2,q.y=(E.y/Q+1)/2,Y.push(q.x,q.y)}G+=N}for(let F=0;F<$;F++){let M=F*(Z+1);for(let D=0;D<Z;D++){let O=D+M,B=O,L=O+Z+1,I=O+Z+2,C=O+1;H.push(B,L,C),H.push(L,I,C)}}this.setIndex(H),this.setAttribute("position",new s0(U,3)),this.setAttribute("normal",new s0(X,3)),this.setAttribute("uv",new s0(Y,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new u6(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class d6 extends kJ{constructor(J=new M8([new $0(0,0.5),new $0(-0.5,-0.5),new $0(0.5,-0.5)]),Q=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Q};let Z=[],$=[],K=[],W=[],H=0,U=0;if(Array.isArray(J)===!1)X(J);else for(let Y=0;Y<J.length;Y++)X(J[Y]),this.addGroup(H,U,Y),H+=U,U=0;this.setIndex(Z),this.setAttribute("position",new s0($,3)),this.setAttribute("normal",new s0(K,3)),this.setAttribute("uv",new s0(W,2));function X(Y){let G=$.length/3,N=Y.extractPoints(Q),E=N.shape,q=N.holes;if(D8.isClockWise(E)===!1)E=E.reverse();for(let M=0,D=q.length;M<D;M++){let O=q[M];if(D8.isClockWise(O)===!0)q[M]=O.reverse()}let F=D8.triangulateShape(E,q);for(let M=0,D=q.length;M<D;M++){let O=q[M];E=E.concat(O)}for(let M=0,D=E.length;M<D;M++){let O=E[M];$.push(O.x,O.y,0),K.push(0,0,1),W.push(O.x,O.y)}for(let M=0,D=F.length;M<D;M++){let O=F[M],B=O[0]+G,L=O[1]+G,I=O[2]+G;Z.push(B,L,I),U+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes;return h5(Q,J)}static fromJSON(J,Q){let Z=[];for(let $=0,K=J.shapes.length;$<K;$++){let W=Q[J.shapes[$]];Z.push(W)}return new d6(Z,J.curveSegments)}}function h5(J,Q){if(Q.shapes=[],Array.isArray(J))for(let Z=0,$=J.length;Z<$;Z++){let K=J[Z];Q.shapes.push(K.uuid)}else Q.shapes.push(J.uuid);return Q}class l6 extends kJ{constructor(J=1,Q=32,Z=16,$=0,K=Math.PI*2,W=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:Z,phiStart:$,phiLength:K,thetaStart:W,thetaLength:H},Q=Math.max(3,Math.floor(Q)),Z=Math.max(2,Math.floor(Z));let U=Math.min(W+H,Math.PI),X=0,Y=[],G=new v,N=new v,E=[],q=[],F=[],M=[];for(let D=0;D<=Z;D++){let O=[],B=D/Z,L=W+B*H,I=J*Math.cos(L),C=Math.sqrt(J*J-I*I),P=0;if(D===0&&W===0)P=0.5/Q;else if(D===Z&&U===Math.PI)P=-0.5/Q;for(let V=0;V<=Q;V++){let z=V/Q,T=$+z*K;G.x=-C*Math.cos(T),G.y=I,G.z=C*Math.sin(T),q.push(G.x,G.y,G.z),N.copy(G).normalize(),F.push(N.x,N.y,N.z),M.push(z+P,1-B),O.push(X++)}Y.push(O)}for(let D=0;D<Z;D++)for(let O=0;O<Q;O++){let B=Y[D][O+1],L=Y[D][O],I=Y[D+1][O],C=Y[D+1][O+1];if(D!==0||W>0)E.push(B,L,C);if(D!==Z-1||U<Math.PI)E.push(L,I,C)}this.setIndex(E),this.setAttribute("position",new s0(q,3)),this.setAttribute("normal",new s0(F,3)),this.setAttribute("uv",new s0(M,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new l6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class S7 extends kJ{constructor(J=1,Q=0.4,Z=12,$=48,K=Math.PI*2,W=0,H=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Q,radialSegments:Z,tubularSegments:$,arc:K,thetaStart:W,thetaLength:H},Z=Math.floor(Z),$=Math.floor($);let U=[],X=[],Y=[],G=[],N=new v,E=new v,q=new v;for(let F=0;F<=Z;F++){let M=W+F/Z*H;for(let D=0;D<=$;D++){let O=D/$*K;E.x=(J+Q*Math.cos(M))*Math.cos(O),E.y=(J+Q*Math.cos(M))*Math.sin(O),E.z=Q*Math.sin(M),X.push(E.x,E.y,E.z),N.x=J*Math.cos(O),N.y=J*Math.sin(O),q.subVectors(E,N).normalize(),Y.push(q.x,q.y,q.z),G.push(D/$),G.push(F/Z)}}for(let F=1;F<=Z;F++)for(let M=1;M<=$;M++){let D=($+1)*F+M-1,O=($+1)*(F-1)+M-1,B=($+1)*(F-1)+M,L=($+1)*F+M;U.push(D,O,L),U.push(O,B,L)}this.setIndex(U),this.setAttribute("position",new s0(X,3)),this.setAttribute("normal",new s0(Y,3)),this.setAttribute("uv",new s0(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S7(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc,J.thetaStart,J.thetaLength)}}function c6(J){let Q={};for(let Z in J){Q[Z]={};for(let $ in J[Z]){let K=J[Z][$];if(DU(K))if(K.isRenderTargetTexture)d0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][$]=null;else Q[Z][$]=K.clone();else if(Array.isArray(K))if(DU(K[0])){let W=[];for(let H=0,U=K.length;H<U;H++)W[H]=K[H].clone();Q[Z][$]=W}else Q[Z][$]=K.slice();else Q[Z][$]=K}}return Q}function D9(J){let Q={};for(let Z=0;Z<J.length;Z++){let $=c6(J[Z]);for(let K in $)Q[K]=$[K]}return Q}function DU(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function g5(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function BW(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return GJ.workingColorSpace}var SX={clone:c6,merge:D9},p5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class H8 extends m6{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p5,this.fragmentShader=m5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=c6(J.uniforms),this.uniformsGroups=g5(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let $ in this.uniforms){let W=this.uniforms[$].value;if(W&&W.isTexture)Q.uniforms[$]={type:"t",value:W.toJSON(J).uuid};else if(W&&W.isColor)Q.uniforms[$]={type:"c",value:W.getHex()};else if(W&&W.isVector2)Q.uniforms[$]={type:"v2",value:W.toArray()};else if(W&&W.isVector3)Q.uniforms[$]={type:"v3",value:W.toArray()};else if(W&&W.isVector4)Q.uniforms[$]={type:"v4",value:W.toArray()};else if(W&&W.isMatrix3)Q.uniforms[$]={type:"m3",value:W.toArray()};else if(W&&W.isMatrix4)Q.uniforms[$]={type:"m4",value:W.toArray()};else Q.uniforms[$]={value:W}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let $ in this.extensions)if(this.extensions[$]===!0)Z[$]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let Z in J.uniforms){let $=J.uniforms[Z];switch(this.uniforms[Z]={},$.type){case"t":this.uniforms[Z].value=Q[$.value]||null;break;case"c":this.uniforms[Z].value=new l0().setHex($.value);break;case"v2":this.uniforms[Z].value=new $0().fromArray($.value);break;case"v3":this.uniforms[Z].value=new v().fromArray($.value);break;case"v4":this.uniforms[Z].value=new _J().fromArray($.value);break;case"m3":this.uniforms[Z].value=new a0().fromArray($.value);break;case"m4":this.uniforms[Z].value=new IJ().fromArray($.value);break;default:this.uniforms[Z].value=$.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let Z in J.extensions)this.extensions[Z]=J.extensions[Z];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class IW extends H8{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wJ extends m6{constructor(J){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new l0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new l0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new $0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Z8,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class jJ extends wJ{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $0(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new l0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new l0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new l0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(J){if(this._diffuseRoughness>0!==J>0)this.version++;this._diffuseRoughness=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get dispersion(){return this._dispersion}set dispersion(J){if(this._dispersion>0!==J>0)this.version++;this._dispersion=J}get reflectivity(){return JJ(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(J){this.ior=(1+0.4*J)/(1-0.4*J)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(J){if(this._retroreflectivity>0!==J>0)this.version++;this._retroreflectivity=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}get iridescenceThicknessRange(){return x9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(J){x9('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=J[0],this.iridescenceThicknessMaximum=J[1]}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.diffuseRoughness=J.diffuseRoughness,this.diffuseRoughnessMap=J.diffuseRoughnessMap,this.dispersion=J.dispersion,this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum,this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.retroreflectivity=J.retroreflectivity,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class PW extends m6{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class zW extends m6{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function O7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function OZ(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class n6{constructor(J,Q,Z,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,$=Q[Z],K=Q[Z-1];Z:{J:{let W;Q:{$:if(!(J<$)){for(let H=Z+2;;){if($===void 0){if(J<K)break $;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===H)break;if(K=$,$=Q[++Z],J<$)break J}W=Q.length;break Q}if(!(J>=K)){let H=Q[1];if(J<H)Z=2,K=H;for(let U=Z-2;;){if(K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===U)break;if($=K,K=Q[--Z-1],J>=K)break J}W=Z,Z=0;break Q}break Z}while(Z<W){let H=Z+W>>>1;if(J<Q[H])W=H;else Z=H+1}if($=Q[Z],K=Q[Z-1],K===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,K,$)}return this.interpolate_(Z,K,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,$=this.valueSize,K=J*$;for(let W=0;W!==$;++W)Q[W]=Z[K+W];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class CW extends n6{constructor(J,Q,Z,$){super(J,Q,Z,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let $=this.parameterPositions,K=J-2,W=J+1,H=$[K],U=$[W];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:K=J,H=2*Q-Z;break;case 2402:K=$.length-2,H=Q+$[K]-$[K+1];break;default:K=J,H=Z}if(U===void 0)switch(this.getSettings_().endingEnd){case 2401:W=J,U=2*Z-Q;break;case 2402:W=1,U=Z+$[1]-$[0];break;default:W=J-1,U=Q}let X=(Z-Q)*0.5,Y=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(U-Z),this._offsetPrev=K*Y,this._offsetNext=W*Y}interpolate_(J,Q,Z,$){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=J*H,X=U-H,Y=this._offsetPrev,G=this._offsetNext,N=this._weightPrev,E=this._weightNext,q=(Z-Q)/($-Q),F=q*q,M=F*q,D=-N*M+2*N*F-N*q,O=(1+N)*M+(-1.5-2*N)*F+(-0.5+N)*q+1,B=(-1-E)*M+(1.5+E)*F+0.5*q,L=E*M-E*F;for(let I=0;I!==H;++I)K[I]=D*W[Y+I]+O*W[X+I]+B*W[U+I]+L*W[G+I];return K}}class _W extends n6{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J,Q,Z,$){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=J*H,X=U-H,Y=(Z-Q)/($-Q),G=1-Y;for(let N=0;N!==H;++N)K[N]=W[X+N]*G+W[U+N]*Y;return K}}class AW extends n6{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class TW extends n6{interpolate_(J,Q,Z,$){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=J*H,X=U-H,Y=this.inTangents,G=this.outTangents;if(!Y||!G){let q=(Z-Q)/($-Q),F=1-q;for(let M=0;M!==H;++M)K[M]=W[X+M]*F+W[U+M]*q;return K}let N=H*2,E=J-1;for(let q=0;q!==H;++q){let F=W[X+q],M=W[U+q],D=E*N+q*2,O=G[D],B=G[D+1],L=J*N+q*2,I=Y[L],C=Y[L+1],P=d5(Z,Q,O,I,$);K[q]=wX(P,F,B,C,M)}return K}}function wX(J,Q,Z,$,K){let W=1-J;return W*W*W*Q+3*W*W*J*Z+3*W*J*J*$+J*J*J*K}function u5(J,Q,Z,$,K){let W=1-J;return 3*W*W*(Z-Q)+6*W*J*($-Z)+3*J*J*(K-$)}function d5(J,Q,Z,$,K){let W=(J-Q)/(K-Q);for(let H=0;H<8;H++){let U=wX(W,Q,Z,$,K)-J;if(Math.abs(U)<0.0000000001)break;let X=u5(W,Q,Z,$,K);if(Math.abs(X)<0.0000000001)break;W=Math.max(0,Math.min(1,W-U/X))}return W}class d9{constructor(J,Q,Z,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=O7(Q,this.TimeBufferType),this.values=O7(Z,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:O7(J.times,Array),values:O7(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Z.interpolation=$;if(OZ(J.settings))Z.settings={inTangents:O7(J.settings.inTangents,Array),outTangents:O7(J.settings.outTangents,Array)}}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new AW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new _W(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new CW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new TW(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return d0("KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,$=Q.length;Z!==$;++Z)Q[Z]+=J;if(OZ(this.settings))OU(this.settings.inTangents,J),OU(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,$=Q.length;Z!==$;++Z)Q[Z]*=J;if(OZ(this.settings))RU(this.settings.inTangents,J),RU(this.settings.outTangents,J)}return this}trim(J,Q){let Z=this.times,$=Z.length,K=0,W=$-1;while(K!==$&&Z[K]<J)++K;while(W!==-1&&Z[W]>Q)--W;if(++W,K!==0||W!==$){if(K>=W)W=Math.max(W,1),K=W-1;let H=this.getValueSize();this.times=Z.slice(K,W),this.values=this.values.slice(K*H,W*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)u0("KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,$=this.values,K=Z.length;if(K===0)u0("KeyframeTrack: Track is empty.",this),J=!1;let W=null;for(let H=0;H!==K;H++){let U=Z[H];if(typeof U==="number"&&isNaN(U)){u0("KeyframeTrack: Time is not a valid number.",this,H,U),J=!1;break}if(W!==null&&W>U){u0("KeyframeTrack: Out of order keys.",this,H,U,W),J=!1;break}W=U}if($!==void 0){if(wG($))for(let H=0,U=$.length;H!==U;++H){let X=$[H];if(isNaN(X)){u0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),$=this.getInterpolation()===2302,K=J.length-1,W=1;for(let H=1;H<K;++H){let U=!1,X=J[H],Y=J[H+1];if(X!==Y&&(H!==1||X!==J[0]))if(!$){let G=H*Z,N=G-Z,E=G+Z;for(let q=0;q!==Z;++q){let F=Q[G+q];if(F!==Q[N+q]||F!==Q[E+q]){U=!0;break}}}else U=!0;if(U){if(H!==W){J[W]=J[H];let G=H*Z,N=W*Z;for(let E=0;E!==Z;++E)Q[N+E]=Q[G+E]}++W}}if(K>0){J[W]=J[K];for(let H=K*Z,U=W*Z,X=0;X!==Z;++X)Q[U+X]=Q[H+X];++W}if(W!==J.length)this.times=J.slice(0,W),this.values=Q.slice(0,W*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),$=new this.constructor(this.name,J,Q);if($.createInterpolant=this.createInterpolant,OZ(this.settings))$.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return $}}function OU(J,Q){for(let Z=0,$=J.length;Z!==$;Z+=2)J[Z]+=Q}function RU(J,Q){for(let Z=0,$=J.length;Z!==$;Z+=2)J[Z]*=Q}d9.prototype.ValueTypeName="";d9.prototype.TimeBufferType=Float32Array;d9.prototype.ValueBufferType=Float32Array;d9.prototype.DefaultInterpolation=2301;class s6 extends d9{constructor(J,Q,Z){super(J,Q,Z)}}s6.prototype.ValueTypeName="bool";s6.prototype.ValueBufferType=Array;s6.prototype.DefaultInterpolation=2300;s6.prototype.InterpolantFactoryMethodLinear=void 0;s6.prototype.InterpolantFactoryMethodSmooth=void 0;class kW extends d9{constructor(J,Q,Z,$){super(J,Q,Z,$)}}kW.prototype.ValueTypeName="color";class SW extends d9{constructor(J,Q,Z,$){super(J,Q,Z,$)}}SW.prototype.ValueTypeName="number";class wW extends n6{constructor(J,Q,Z,$){super(J,Q,Z,$)}interpolate_(J,Q,Z,$){let K=this.resultBuffer,W=this.sampleValues,H=this.valueSize,U=(Z-Q)/($-Q),X=J*H;for(let Y=X+H;X!==Y;X+=4)K8.slerpFlat(K,0,W,X-H,W,X,U);return K}}class gZ extends d9{constructor(J,Q,Z,$){super(J,Q,Z,$)}InterpolantFactoryMethodLinear(J){return new wW(this.times,this.values,this.getValueSize(),J)}}gZ.prototype.ValueTypeName="quaternion";gZ.prototype.InterpolantFactoryMethodSmooth=void 0;class i6 extends d9{constructor(J,Q,Z){super(J,Q,Z)}}i6.prototype.ValueTypeName="string";i6.prototype.ValueBufferType=Array;i6.prototype.DefaultInterpolation=2300;i6.prototype.InterpolantFactoryMethodLinear=void 0;i6.prototype.InterpolantFactoryMethodSmooth=void 0;class jW extends d9{constructor(J,Q,Z,$){super(J,Q,Z,$)}}jW.prototype.ValueTypeName="vector";var LZ={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(MU(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(MU(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function MU(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class vW{constructor(J,Q,Z){let $=this,K=!1,W=0,H=0,U=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this._abortController=null,this.itemStart=function(Y){if(H++,K===!1){if($.onStart!==void 0)$.onStart(Y,W,H)}K=!0},this.itemEnd=function(Y){if(W++,$.onProgress!==void 0)$.onProgress(Y,W,H);if(W===H){if(K=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(Y){if($.onError!==void 0)$.onError(Y)},this.resolveURL=function(Y){if(Y=Y.normalize("NFC"),U)return U(Y);return Y},this.setURLModifier=function(Y){return U=Y,this},this.addHandler=function(Y,G){return X.push(Y,G),this},this.removeHandler=function(Y){let G=X.indexOf(Y);if(G!==-1)X.splice(G,2);return this},this.getHandler=function(Y){for(let G=0,N=X.length;G<N;G+=2){let E=X[G],q=X[G+1];if(E.global)E.lastIndex=0;if(E.test(Y))return q}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var jX=new vW;class CQ{constructor(J){if(this.manager=J!==void 0?J:jX,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let Z=this;return new Promise(function($,K){Z.load(J,$,Q,K)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}CQ.DEFAULT_MATERIAL_NAME="__DEFAULT";var R7=new WeakMap;class yW extends CQ{constructor(J){super(J)}load(J,Q,Z,$){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let K=this,W=LZ.get(`image:${J}`);if(W!==void 0){if(W.complete===!0)K.manager.itemStart(J),setTimeout(function(){if(Q)Q(W);K.manager.itemEnd(J)},0);else{let G=R7.get(W);if(G===void 0)G=[],R7.set(W,G);G.push({onLoad:Q,onError:$})}return W}let H=B7("img");function U(){if(Y(),Q)Q(this);let G=R7.get(this)||[];for(let N=0;N<G.length;N++){let E=G[N];if(E.onLoad)E.onLoad(this)}R7.delete(this),K.manager.itemEnd(J)}function X(G){if(Y(),$)$(G);LZ.remove(`image:${J}`);let N=R7.get(this)||[];for(let E=0;E<N.length;E++){let q=N[E];if(q.onError)q.onError(G)}R7.delete(this),K.manager.itemError(J),K.manager.itemEnd(J)}function Y(){H.removeEventListener("load",U,!1),H.removeEventListener("error",X,!1)}if(H.addEventListener("load",U,!1),H.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)H.crossOrigin=this.crossOrigin}return LZ.add(`image:${J}`,H),K.manager.itemStart(J),H.fetchPriority=this.priority,H.src=J,H}}class pZ extends CQ{constructor(J){super(J)}load(J,Q,Z,$){let K=new K9,W=new yW(this.manager);return W.setPriority(this.priority),W.setCache(this.cache),W.setCrossOrigin(this.crossOrigin),W.setPath(this.path),W.load(J,function(H){if(K.image=H,K.needsUpdate=!0,Q!==void 0)Q(K)},Z,$),K}}class _Q extends C9{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new l0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class w7 extends _Q{constructor(J,Q,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(C9.DEFAULT_UP),this.updateMatrix(),this.groundColor=new l0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var QK=new IJ,VU=new v,LU=new v;class mZ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new IJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new j6,this._frameExtents=new $0(1,1),this._viewportCount=1,this._viewports=[new _J(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;VU.setFromMatrixPosition(J.matrixWorld),Q.position.copy(VU),LU.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(LU),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,Z,$){QK.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.setFromProjectionMatrix(QK,J.coordinateSystem,J.reversedDepth);let K=this._frameExtents,W=$?$.z/K.x:1,H=$?$.w/K.y:1,U=$?$.x/K.x:0,X=$?$.y/K.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*W,0,0,0.5*W+U,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*W,0,0,0.5*W+U,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(QK)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var RZ=new v,MZ=new K8,q8=new v;class uZ extends C9{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new IJ,this.projectionMatrix=new IJ,this.projectionMatrixInverse=new IJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(RZ,MZ,q8),q8.x===1&&q8.y===1&&q8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(RZ,MZ,q8.set(1,1,1)).invert()}updateWorldMatrix(J,Q,Z=!1){let $=super.updateWorldMatrix(J,Q,Z);if(this.matrixWorld.decompose(RZ,MZ,q8),q8.x===1&&q8.y===1&&q8.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(RZ,MZ,q8.set(1,1,1)).invert();return $}clone(){return new this.constructor().copy(this)}}var Q6=new v,BU=new $0,IU=new $0;class xJ extends uZ{constructor(J=50,Q=1,Z=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=$,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=w6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(JQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return w6*2*Math.atan(Math.tan(JQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){Q6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(Q6.x,Q6.y).multiplyScalar(-J/Q6.z),Q6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(Q6.x,Q6.y).multiplyScalar(-J/Q6.z)}getViewSize(J,Q){return this.getViewBounds(J,BU,IU),Q.subVectors(IU,BU)}setViewOffset(J,Q,Z,$,K,W){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=$,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(JQ*0.5*this.fov)/this.zoom,Z=2*Q,$=this.aspect*Z,K=-0.5*$,W=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:U,fullHeight:X}=W;K+=W.offsetX*$/U,Q-=W.offsetY*Z/X,$*=W.width/U,Z*=W.height/X}let H=this.filmOffset;if(H!==0)K+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(K,K+$,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class vX extends mZ{constructor(){super(new xJ(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(J){let Q=this.camera,Z=w6*2*J.angle*this.focus,$=this.mapSize.width/this.mapSize.height*this.aspect,K=J.distance||Q.far;if(Z!==Q.fov||$!==Q.aspect||K!==Q.far)Q.fov=Z,Q.aspect=$,Q.far=K,Q.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this.aspect=J.aspect,this}toJSON(){let J=super.toJSON();return J.focus=this.focus,J.aspect=this.aspect,J}}class Y6 extends _Q{constructor(J,Q,Z=0,$=Math.PI/3,K=0,W=2){super(J,Q);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(C9.DEFAULT_UP),this.updateMatrix(),this.target=new C9,this.distance=Z,this.angle=$,this.penumbra=K,this.decay=W,this.map=null,this.shadow=new vX}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.map=J.map,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);if(Q.object.distance=this.distance,Q.object.angle=this.angle,Q.object.decay=this.decay,Q.object.penumbra=this.penumbra,Q.object.target=this.target.uuid,this.map&&this.map.isTexture)Q.object.map=this.map.toJSON(J).uuid;return Q.object.shadow=this.shadow.toJSON(),Q}}class yX extends mZ{constructor(){super(new xJ(90,1,0.5,500));this.isPointLightShadow=!0}}class G6 extends _Q{constructor(J,Q,Z=0,$=2){super(J,Q);this.isPointLight=!0,this.type="PointLight",this.distance=Z,this.decay=$,this.shadow=new yX}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.distance=this.distance,Q.object.decay=this.decay,Q.object.shadow=this.shadow.toJSON(),Q}}class fW extends uZ{constructor(J=-1,Q=1,Z=1,$=-1,K=0.1,W=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=$,this.near=K,this.far=W,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,$,K,W){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=$,this.view.width=K,this.view.height=W,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,$=(this.top+this.bottom)/2,K=Z-J,W=Z+J,H=$+Q,U=$-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,Y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;K+=X*this.view.offsetX,W=K+X*this.view.width,H-=Y*this.view.offsetY,U=H-Y*this.view.height}this.projectionMatrix.makeOrthographic(K,W,H,U,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var M7=-90,V7=1;class AQ extends C9{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new xJ(M7,V7,J,Q);$.layers=this.layers,this.add($);let K=new xJ(M7,V7,J,Q);K.layers=this.layers,this.add(K);let W=new xJ(M7,V7,J,Q);W.layers=this.layers,this.add(W);let H=new xJ(M7,V7,J,Q);H.layers=this.layers,this.add(H);let U=new xJ(M7,V7,J,Q);U.layers=this.layers,this.add(U);let X=new xJ(M7,V7,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,$,K,W,H,U]=Q;for(let X of Q)this.remove(X);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),K.up.set(0,0,-1),K.lookAt(0,1,0),W.up.set(0,0,1),W.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),U.up.set(0,1,0),U.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),K.up.set(0,0,1),K.lookAt(0,1,0),W.up.set(0,0,-1),W.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),U.up.set(0,-1,0),U.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[K,W,H,U,X,Y]=this.children,G=J.getRenderTarget(),N=J.getActiveCubeFace(),E=J.getActiveMipmapLevel(),q=J.xr.enabled;J.xr.enabled=!1;let F=Z.texture.mipmapsAutoUpdate;Z.texture.mipmapsAutoUpdate=!1;let M=!1;if(J.isWebGLRenderer===!0)M=J.state.buffers.depth.getReversed();else M=J.reversedDepthBuffer;if(J.setRenderTarget(Z,0,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget(Z,1,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget(Z,2,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget(Z,3,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,U),J.setRenderTarget(Z,4,$),M&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),Z.texture.mipmapsAutoUpdate=F,J.setRenderTarget(Z,5,$),M&&J.autoClear===!1)J.clearDepth();J.render(Q,Y),J.setRenderTarget(G,N,E),J.xr.enabled=q,Z.texture.needsPMREMUpdate=!0}}class xW extends xJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var bW="\\[\\]\\.:\\/",l5=new RegExp("["+bW+"]","g"),hW="[^"+bW+"]",c5="[^"+bW.replace("\\.","")+"]",n5=/((?:WC+[\/:])*)/.source.replace("WC",hW),s5=/(WCOD+)?/.source.replace("WCOD",c5),i5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hW),o5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hW),a5=new RegExp("^"+n5+s5+i5+o5+"$"),r5=["material","materials","bones","map"],VZ=["__proto__","constructor","prototype"];class fX{constructor(J,Q,Z){let $=Z||LJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,$)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,$=this._bindings[Z];if($!==void 0)$.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let $=this._targetGroup.nCachedObjects_,K=Z.length;$!==K;++$)Z[$].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class LJ{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||LJ.parseTrackName(Q),this.node=LJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new LJ(J,Q,Z);else return new LJ.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(l5,"")}static parseTrackName(J){let Q=a5.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},$=Z.nodeName&&Z.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let K=Z.nodeName.substring($+1);if(r5.indexOf(K)!==-1)Z.nodeName=Z.nodeName.substring(0,$),Z.objectName=K}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(K){for(let W=0;W<K.length;W++){let H=K[W];if(H.name===Q||H.uuid===Q)return H;let U=Z(H.children);if(U)return U}return null},$=Z(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let $=0,K=Z.length;$!==K;++$)J[Q++]=Z[$]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let $=0,K=Z.length;$!==K;++$)Z[$]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let $=0,K=Z.length;$!==K;++$)Z[$]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let $=0,K=Z.length;$!==K;++$)Z[$]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,$=Q.propertyName,K=Q.propertyIndex;if(!J)J=LJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){d0("PropertyBinding: No target node found for track: "+this.path+".");return}if(VZ.includes(Z)||VZ.includes(Q.objectIndex)||VZ.includes($)||VZ.includes(K)){u0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(Z){let X=Q.objectIndex;switch(Z){case"materials":if(!J.material){u0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){u0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){u0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let Y=0;Y<J.length;Y++)if(J[Y].name===X){X=Y;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){u0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){u0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){u0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(X!==void 0){if(J[X]===void 0){u0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let W=J[$];if(W===void 0){let X=Q.nodeName;u0("PropertyBinding: Trying to update property for track: "+X+"."+$+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let U=this.BindingType.Direct;if(K!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){u0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){u0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[K]!==void 0)K=J.morphTargetDictionary[K]}if(W[K]===void 0){u0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}U=this.BindingType.ArrayElement,this.resolvedProperty=W,this.propertyIndex=K}else if(W.fromArray!==void 0&&W.toArray!==void 0)U=this.BindingType.HasFromToArray,this.resolvedProperty=W;else if(Array.isArray(W))U=this.BindingType.EntireArray,this.resolvedProperty=W;else this.propertyName=$;this.getValue=this.GetterByBindingType[U],this.setValue=this.SetterByBindingTypeAndVersioning[U][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}LJ.Composite=fX;LJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};LJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};LJ.prototype.GetterByBindingType=[LJ.prototype._getValue_direct,LJ.prototype._getValue_array,LJ.prototype._getValue_arrayElement,LJ.prototype._getValue_toArray];LJ.prototype.SetterByBindingTypeAndVersioning=[[LJ.prototype._setValue_direct,LJ.prototype._setValue_direct_setNeedsUpdate,LJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[LJ.prototype._setValue_array,LJ.prototype._setValue_array_setNeedsUpdate,LJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[LJ.prototype._setValue_arrayElement,LJ.prototype._setValue_arrayElement_setNeedsUpdate,LJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[LJ.prototype._setValue_fromArray,LJ.prototype._setValue_fromArray_setNeedsUpdate,LJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tD=new Float32Array(1);class xX{static{this.prototype.isMatrix2=!0}constructor(J,Q,Z,$){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,Z,$)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let Z=0;Z<4;Z++)this.elements[Z]=J[Z+Q];return this}set(J,Q,Z,$){let K=this.elements;return K[0]=J,K[2]=Q,K[1]=Z,K[3]=$,this}}function gW(J,Q,Z,$){let K=t5($);switch(Z){case 1021:return J*Q;case 1028:return J*Q/K.components*K.byteLength;case 1029:return J*Q/K.components*K.byteLength;case 1030:return J*Q*2/K.components*K.byteLength;case 1031:return J*Q*2/K.components*K.byteLength;case 1022:return J*Q*3/K.components*K.byteLength;case 1023:return J*Q*4/K.components*K.byteLength;case 1033:return J*Q*4/K.components*K.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function t5(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)d0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function KY(){let J=null,Q=!1,Z=null,$=null;function K(W,H){$=J.requestAnimationFrame(K),Z(W,H)}return{start:function(){if(Q===!0)return;if(Z===null)return;if(J===null)return;$=J.requestAnimationFrame(K),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame($);Q=!1},setAnimationLoop:function(W){Z=W},setContext:function(W){J=W}}}function WE(J){let Q=new WeakMap;function Z(X,Y){let{array:G,usage:N}=X,E=G.byteLength,q=J.createBuffer();J.bindBuffer(Y,q),J.bufferData(Y,G,N),X.onUploadCallback();let F;if(G instanceof Float32Array)F=J.FLOAT;else if(typeof Float16Array<"u"&&G instanceof Float16Array)F=J.HALF_FLOAT;else if(G instanceof Uint16Array)F=J.UNSIGNED_SHORT;else if(G instanceof Int16Array)F=J.SHORT;else if(G instanceof Uint32Array)F=J.UNSIGNED_INT;else if(G instanceof Int32Array)F=J.INT;else if(G instanceof Int8Array)F=J.BYTE;else if(G instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(G instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+G);return{buffer:q,type:F,bytesPerElement:G.BYTES_PER_ELEMENT,version:X.version,size:E}}function $(X,Y,G){let{array:N,updateRanges:E}=Y;if(J.bindBuffer(G,X),E.length===0)J.bufferSubData(G,0,N);else{E.sort(K);let q=0;for(let F=1;F<E.length;F++){let M=E[q],D=E[F];if(D.start<=M.start+M.count+1)M.count=Math.max(M.count,D.start+D.count-M.start);else++q,E[q]=D}E.length=q+1;for(let F=0,M=E.length;F<M;F++){let D=E[F];J.bufferSubData(G,D.start*N.BYTES_PER_ELEMENT,N,D.start,D.count)}Y.clearUpdateRanges()}Y.onUploadCallback()}function K(X,Y){return X.start-Y.start}function W(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function H(X){if(X.isInterleavedBufferAttribute)X=X.data;let Y=Q.get(X);if(Y)J.deleteBuffer(Y.buffer),Q.delete(X)}function U(X,Y){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let N=Q.get(X);if(!N||N.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let G=Q.get(X);if(G===void 0)Q.set(X,Z(X,Y));else if(G.version<X.version){if(G.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(G.buffer,X,Y),G.version=X.version}}return{get:W,remove:H,update:U}}var HE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UE=`#ifdef USE_ALPHAHASH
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
#endif`,XE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,YE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,EE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NE=`#ifdef USE_AOMAP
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
#endif`,qE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FE=`#ifdef USE_BATCHING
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
#endif`,DE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,OE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ME=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,VE=`#ifdef USE_IRIDESCENCE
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
#endif`,LE=`#ifdef USE_BUMPMAP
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
#endif`,BE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,IE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,PE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_E=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,AE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,TE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kE=`#define PI 3.141592653589793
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
} // validated`,SE=`vec3 transformedNormal = objectNormal;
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
#endif`,wE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fE="gl_FragColor = linearToOutputTexel( gl_FragColor );",xE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bE=`#ifdef USE_ENVMAP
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
#endif`,hE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gE=`#ifdef USE_ENVMAP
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
#endif`,pE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mE=`#ifdef USE_ENVMAP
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
#endif`,uE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nE=`#ifdef USE_GRADIENTMAP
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
}`,sE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rE=`#ifdef USE_ANISOTROPY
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
#endif`,tE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,QN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZN=`PhysicalMaterial material;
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
#endif`,$N=`uniform sampler2D dfgLUT;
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
}`,KN=`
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
#endif`,WN=`#if defined( RE_IndirectDiffuse )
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
#endif`,HN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,UN=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,XN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,YN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,DN=`#if defined( USE_POINTS_UV )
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
#endif`,ON=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,VN=`#if defined( USE_MORPHCOLORS )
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
#endif`,LN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BN=`#ifdef USE_MORPHTARGETS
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
#endif`,IN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_N=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,TN=`#ifdef USE_NORMALMAP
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
#endif`,kN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lN=`float getShadowMask() {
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
}`,cN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nN=`#ifdef USE_SKINNING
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
#endif`,sN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iN=`#ifdef USE_SKINNING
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
#endif`,oN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eN=`#ifdef USE_TRANSMISSION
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
#endif`,Jq=`#ifdef USE_TRANSMISSION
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
#endif`,Qq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$q=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kq=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wq=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hq=`uniform sampler2D t2D;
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
}`,Uq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xq=`uniform float backgroundBlurriness;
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
}`,Yq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gq=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eq=`#include <common>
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
}`,Nq=`#if DEPTH_PACKING == 3200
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
}`,qq=`#define DISTANCE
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
}`,Fq=`#define DISTANCE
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
}`,Dq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oq=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rq=`uniform float scale;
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
}`,Mq=`uniform vec3 diffuse;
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
}`,Vq=`#include <common>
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
}`,Lq=`uniform vec3 diffuse;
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
}`,Bq=`#define LAMBERT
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
}`,Iq=`#define LAMBERT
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
}`,Pq=`#define MATCAP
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
}`,zq=`#define MATCAP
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
}`,Cq=`#define NORMAL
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
}`,_q=`#define NORMAL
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
}`,Aq=`#define PHONG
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
}`,Tq=`#define PHONG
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
}`,kq=`#define STANDARD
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
}`,Sq=`#define STANDARD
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
}`,wq=`#define TOON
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
}`,jq=`#define TOON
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
}`,vq=`uniform float size;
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
}`,yq=`uniform vec3 diffuse;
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
}`,fq=`#include <common>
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
}`,xq=`uniform vec3 color;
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
}`,bq=`uniform float rotation;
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
}`,hq=`uniform vec3 diffuse;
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
}`,QJ={alphahash_fragment:HE,alphahash_pars_fragment:UE,alphamap_fragment:XE,alphamap_pars_fragment:YE,alphatest_fragment:GE,alphatest_pars_fragment:EE,aomap_fragment:NE,aomap_pars_fragment:qE,batching_pars_vertex:FE,batching_vertex:DE,begin_vertex:OE,beginnormal_vertex:RE,bsdfs:ME,iridescence_fragment:VE,bumpmap_pars_fragment:LE,clipping_planes_fragment:BE,clipping_planes_pars_fragment:IE,clipping_planes_pars_vertex:PE,clipping_planes_vertex:zE,color_fragment:CE,color_pars_fragment:_E,color_pars_vertex:AE,color_vertex:TE,common:kE,defaultnormal_vertex:SE,displacementmap_pars_vertex:wE,displacementmap_vertex:jE,emissivemap_fragment:vE,emissivemap_pars_fragment:yE,colorspace_fragment:fE,colorspace_pars_fragment:xE,envmap_fragment:bE,envmap_common_pars_fragment:hE,envmap_pars_fragment:gE,envmap_pars_vertex:pE,envmap_physical_pars_fragment:rE,envmap_vertex:mE,fog_vertex:uE,fog_pars_vertex:dE,fog_fragment:lE,fog_pars_fragment:cE,gradientmap_pars_fragment:nE,lightmap_pars_fragment:sE,lights_lambert_fragment:iE,lights_lambert_pars_fragment:oE,lights_pars_begin:aE,lights_toon_fragment:tE,lights_toon_pars_fragment:eE,lights_phong_fragment:JN,lights_phong_pars_fragment:QN,lights_physical_fragment:ZN,lights_physical_pars_fragment:$N,lights_fragment_begin:KN,lights_fragment_maps:WN,lights_fragment_end:HN,lightprobes_pars_fragment:UN,logdepthbuf_fragment:XN,logdepthbuf_pars_fragment:YN,logdepthbuf_pars_vertex:GN,logdepthbuf_vertex:EN,map_fragment:NN,map_pars_fragment:qN,map_particle_fragment:FN,map_particle_pars_fragment:DN,metalnessmap_fragment:ON,metalnessmap_pars_fragment:RN,morphinstance_vertex:MN,morphcolor_vertex:VN,morphnormal_vertex:LN,morphtarget_pars_vertex:BN,morphtarget_vertex:IN,normal_fragment_begin:PN,normal_fragment_maps:zN,normal_pars_fragment:CN,normal_pars_vertex:_N,normal_vertex:AN,normalmap_pars_fragment:TN,clearcoat_normal_fragment_begin:kN,clearcoat_normal_fragment_maps:SN,clearcoat_pars_fragment:wN,iridescence_pars_fragment:jN,opaque_fragment:vN,packing:yN,premultiplied_alpha_fragment:fN,project_vertex:xN,dithering_fragment:bN,dithering_pars_fragment:hN,roughnessmap_fragment:gN,roughnessmap_pars_fragment:pN,shadowmap_pars_fragment:mN,shadowmap_pars_vertex:uN,shadowmap_vertex:dN,shadowmask_pars_fragment:lN,skinbase_vertex:cN,skinning_pars_vertex:nN,skinning_vertex:sN,skinnormal_vertex:iN,specularmap_fragment:oN,specularmap_pars_fragment:aN,tonemapping_fragment:rN,tonemapping_pars_fragment:tN,transmission_fragment:eN,transmission_pars_fragment:Jq,uv_pars_fragment:Qq,uv_pars_vertex:Zq,uv_vertex:$q,worldpos_vertex:Kq,background_vert:Wq,background_frag:Hq,backgroundCube_vert:Uq,backgroundCube_frag:Xq,cube_vert:Yq,cube_frag:Gq,depth_vert:Eq,depth_frag:Nq,distance_vert:qq,distance_frag:Fq,equirect_vert:Dq,equirect_frag:Oq,linedashed_vert:Rq,linedashed_frag:Mq,meshbasic_vert:Vq,meshbasic_frag:Lq,meshlambert_vert:Bq,meshlambert_frag:Iq,meshmatcap_vert:Pq,meshmatcap_frag:zq,meshnormal_vert:Cq,meshnormal_frag:_q,meshphong_vert:Aq,meshphong_frag:Tq,meshphysical_vert:kq,meshphysical_frag:Sq,meshtoon_vert:wq,meshtoon_frag:jq,points_vert:vq,points_frag:yq,shadow_vert:fq,shadow_frag:xq,sprite_vert:bq,sprite_frag:hq};class nZ extends F9{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},$=[Z,Z,Z,Z,Z,Z];this.texture=new jZ($),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new W8(5,5,5),K=new H8({name:"CubemapFromEquirect",uniforms:c6(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:q9,blending:y6});K.uniforms.tEquirect.value=Q;let W=new SJ($,K),H=Q.minFilter;if(Q.minFilter===K6)Q.minFilter=b9;return new AQ(1,10,this).update(J,W),Q.minFilter=H,W.geometry.dispose(),W.material.dispose(),this}clear(J,Q=!0,Z=!0,$=!0){let K=J.getRenderTarget();for(let W=0;W<6;W++)J.setRenderTarget(this,W),J.clear(Q,Z,$);J.setRenderTarget(K)}}class dW{constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new AQ(1,10,null),this._boxMesh=new SJ(new W8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let Z;if(J.mapping===f6||J.mapping===$6){if(this._cubemapMaterial===null)this._cubemapMaterial=hX(this._name);Z=this._cubemapMaterial,Z.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=bX(this._name);Z=this._equirectMaterial}return Z.uniforms.envMap.value=J,this.render(Q,0,Z),Q}render(J,Q,Z){let $=this._boxMesh,K=this._cubeCamera;$.material=Z,K.renderTarget=J,K.activeMipmapLevel=Q;let W=J.width>>Q;J.viewport.set(0,0,W,W),K.update(this._renderer,$),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=hX(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=bX(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function cZ(J,Q,Z){return new nZ(J,{minFilter:K6,generateMipmaps:Q,type:g9,colorSpace:eK,depthBuffer:Z})}function v7(J,Q,Z){return new H8({name:J,uniforms:Q,vertexShader:QJ.cube_vert,fragmentShader:Z,side:q9,blending:y6,depthTest:!1,depthWrite:!1})}function bX(J){return v7(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hX(J){return v7(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gq=256,gX=256,pq=512;class WY{constructor(J){this._cubeMapGenerator=new dW(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,Z=null){let $=Q*9-1,K=($<0?Math.max($+1,0):Math.pow(2,$))/64,W=Math.min(Math.max(FQ(6/K),16),gq),H=Math.min(2*W,gX),U=2/H,X=2/W,Y=Math.max(Math.sqrt(Math.max(K*K-X*X/3-U*U/6,0)),0.25*X);if(Z!==null&&Z.width!==W)Z.dispose(),Z=null;if(Z===null)Z=cZ(W,!1,!1),Z.texture.minFilter=b9;let G=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=mq();let N=this._blurMaterial.uniforms;return N.envMap.value=G.texture,N.falloff.value=-0.5/(Y*Y),N.level.value=Math.log2(G.width/H),N.sourceSize.value=H,N.radius.value=W>16?Math.ceil(4*Y/U):0,this._cubeMapGenerator.render(Z,0,this._blurMaterial),Z}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,$=J.mapping===f6||J.mapping===$6?Q[0].width||Q[0].image.width:Q.width/8,K=Math.min(Math.max(FQ($),gX),pq);if(this._sourceTarget!==null&&this._sourceTarget.width!==K)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=cZ(K,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function mq(){return v7("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var V0={common:{diffuse:{value:new l0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new a0},alphaMap:{value:null},alphaMapTransform:{value:new a0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new a0}},envmap:{envMap:{value:null},envMapRotation:{value:new a0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new a0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new a0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new a0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new a0},normalScale:{value:new $0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new a0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new a0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new a0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new a0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new l0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new l0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new a0},alphaTest:{value:0},uvTransform:{value:new a0}},sprite:{diffuse:{value:new l0(16777215)},opacity:{value:1},center:{value:new $0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new a0},alphaMap:{value:null},alphaMapTransform:{value:new a0},alphaTest:{value:0}}},L8={basic:{uniforms:D9([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.fog]),vertexShader:QJ.meshbasic_vert,fragmentShader:QJ.meshbasic_frag},lambert:{uniforms:D9([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new l0(0)},envMapIntensity:{value:1}}]),vertexShader:QJ.meshlambert_vert,fragmentShader:QJ.meshlambert_frag},phong:{uniforms:D9([V0.common,V0.specularmap,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,V0.lights,{emissive:{value:new l0(0)},specular:{value:new l0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphong_vert,fragmentShader:QJ.meshphong_frag},standard:{uniforms:D9([V0.common,V0.envmap,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.roughnessmap,V0.metalnessmap,V0.fog,V0.lights,{emissive:{value:new l0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag},toon:{uniforms:D9([V0.common,V0.aomap,V0.lightmap,V0.emissivemap,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.gradientmap,V0.fog,V0.lights,{emissive:{value:new l0(0)}}]),vertexShader:QJ.meshtoon_vert,fragmentShader:QJ.meshtoon_frag},matcap:{uniforms:D9([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,V0.fog,{matcap:{value:null}}]),vertexShader:QJ.meshmatcap_vert,fragmentShader:QJ.meshmatcap_frag},points:{uniforms:D9([V0.points,V0.fog]),vertexShader:QJ.points_vert,fragmentShader:QJ.points_frag},dashed:{uniforms:D9([V0.common,V0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:QJ.linedashed_vert,fragmentShader:QJ.linedashed_frag},depth:{uniforms:D9([V0.common,V0.displacementmap]),vertexShader:QJ.depth_vert,fragmentShader:QJ.depth_frag},normal:{uniforms:D9([V0.common,V0.bumpmap,V0.normalmap,V0.displacementmap,{opacity:{value:1}}]),vertexShader:QJ.meshnormal_vert,fragmentShader:QJ.meshnormal_frag},sprite:{uniforms:D9([V0.sprite,V0.fog]),vertexShader:QJ.sprite_vert,fragmentShader:QJ.sprite_frag},background:{uniforms:{uvTransform:{value:new a0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:QJ.background_vert,fragmentShader:QJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new a0}},vertexShader:QJ.backgroundCube_vert,fragmentShader:QJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:QJ.cube_vert,fragmentShader:QJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:QJ.equirect_vert,fragmentShader:QJ.equirect_frag},distance:{uniforms:D9([V0.common,V0.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:QJ.distance_vert,fragmentShader:QJ.distance_frag},shadow:{uniforms:D9([V0.lights,V0.fog,{color:{value:new l0(0)},opacity:{value:1}}]),vertexShader:QJ.shadow_vert,fragmentShader:QJ.shadow_frag}};L8.physical={uniforms:D9([L8.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new a0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new a0},clearcoatNormalScale:{value:new $0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new a0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new a0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new a0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new a0},sheen:{value:0},sheenColor:{value:new l0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new a0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new a0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new a0},transmissionSamplerSize:{value:new $0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new a0},attenuationDistance:{value:0},attenuationColor:{value:new l0(0)},specularColor:{value:new l0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new a0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new a0},anisotropyVector:{value:new $0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new a0}}]),vertexShader:QJ.meshphysical_vert,fragmentShader:QJ.meshphysical_frag};var dZ={r:0,b:0,g:0},uq=new IJ,HY=new a0;HY.set(-1,0,0,0,1,0,0,0,1);function dq(J,Q,Z,$,K,W){let H=new l0(0),U=K===!0?0:1,X,Y,G=null,N=0,E=null,q=new WeakMap,F=null;function M(C){let P=C.isScene===!0?C.background:null;if(P&&P.isTexture){let V=P.mapping;if((V===f6||V===$6||V===EQ||V===NQ)&&C.backgroundBlurriness>0&&P.isPMREMTexture===!1)P=D(C);else P=Q.get(P)}return P}function D(C){let P=C.background,V=q.get(C);if(V===void 0)V={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){V.texture.removeEventListener("dispose",V.onTextureDispose),V.texture=null,V.renderTarget.dispose(),V.renderTarget=null}},q.set(C,V);let z=C.backgroundBlurriness;if(V.texture!==P||V.version!==P.pmremVersion||V.blurriness!==z){let T=P.image;if(!(T&&(P.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(F===null)F=new WY(J);if(V.renderTarget=F.fromTexture(P,z,V.renderTarget),V.texture!==P){if(V.texture!==null)V.texture.removeEventListener("dispose",V.onTextureDispose);P.addEventListener("dispose",V.onTextureDispose),V.texture=P}V.version=P.pmremVersion,V.blurriness=z}return V.renderTarget.texture}function O(C){let P=!1,V=M(C);if(V===null)L(H,U);else if(V&&V.isColor)L(V,1),P=!0;let z=J.xr.getEnvironmentBlendMode();if(z==="additive")Z.buffers.color.setClear(0,0,0,1,W);else if(z==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,W);if(J.autoClear||P)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function B(C,P){let V=M(P);if(V&&V.isCubeTexture){if(Y===void 0)Y=new SJ(new W8(1,1,1),new H8({name:"BackgroundCubeMaterial",uniforms:c6(L8.backgroundCube.uniforms),vertexShader:L8.backgroundCube.vertexShader,fragmentShader:L8.backgroundCube.fragmentShader,side:q9,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Y.geometry.deleteAttribute("normal"),Y.geometry.deleteAttribute("uv"),Y.onBeforeRender=function(z,T,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(Y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),$.update(Y);if(Y.material.uniforms.envMap.value=V,Y.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,Y.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,Y.material.uniforms.backgroundRotation.value.setFromMatrix4(uq.makeRotationFromEuler(P.backgroundRotation)).transpose(),V.isRenderTargetTexture===!1)Y.material.uniforms.backgroundRotation.value.premultiply(HY);if(Y.material.toneMapped=GJ.getTransfer(V.colorSpace)!==PJ,G!==V||N!==V.version||E!==J.toneMapping)Y.material.needsUpdate=!0,G=V,N=V.version,E=J.toneMapping;Y.layers.enableAll(),C.unshift(Y,Y.geometry,Y.material,0,0,null)}else if(V&&V.isTexture){if(X===void 0)X=new SJ(new gJ(2,2),new H8({name:"BackgroundMaterial",uniforms:c6(L8.background.uniforms),vertexShader:L8.background.vertexShader,fragmentShader:L8.background.fragmentShader,side:C7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),$.update(X);if(X.material.uniforms.t2D.value=V,X.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,X.material.toneMapped=GJ.getTransfer(V.colorSpace)!==PJ,V.matrixAutoUpdate===!0)V.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(V.matrix),G!==V||N!==V.version||E!==J.toneMapping)X.material.needsUpdate=!0,G=V,N=V.version,E=J.toneMapping;X.layers.enableAll(),C.unshift(X,X.geometry,X.material,0,0,null)}}function L(C,P){C.getRGB(dZ,BW(J)),Z.buffers.color.setClear(dZ.r,dZ.g,dZ.b,P,W)}function I(){if(Y!==void 0)Y.geometry.dispose(),Y.material.dispose(),Y=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(q=new WeakMap,F!==null)F.dispose(),F=null}return{getClearColor:function(){return H},setClearColor:function(C,P=1){H.set(C),U=P,L(H,U)},getClearAlpha:function(){return U},setClearAlpha:function(C){U=C,L(H,U)},render:O,addToRenderList:B,dispose:I}}function lq(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},K=E(null),W=K,H=!1;function U(S,h,y,b,d){let s=!1,g=N(S,b,y,h);if(W!==g)W=g,Y(W.object);if(s=q(S,b,y,d),s)F(S,b,y,d);if(d!==null)Q.update(d,J.ELEMENT_ARRAY_BUFFER);if(s||H){if(H=!1,I(S,h,y,b),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(d).buffer)}}function X(){return J.createVertexArray()}function Y(S){return J.bindVertexArray(S)}function G(S){return J.deleteVertexArray(S)}function N(S,h,y,b){let d=b.wireframe===!0,s=$[h.id];if(s===void 0)s={},$[h.id]=s;let g=S.isInstancedMesh===!0?S.id:0,t=s[g];if(t===void 0)t={},s[g]=t;let c=t[y.id];if(c===void 0)c={},t[y.id]=c;let o=c[d];if(o===void 0)o=E(X()),c[d]=o;return o}function E(S){let h=[],y=[],b=[];for(let d=0;d<Z;d++)h[d]=0,y[d]=0,b[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:y,attributeDivisors:b,object:S,attributes:{},index:null}}function q(S,h,y,b){let d=W.attributes,s=h.attributes,g=0,t=y.getAttributes();for(let c in t)if(t[c].location>=0){let I0=d[c],N0=s[c];if(N0===void 0){if(c==="instanceMatrix"&&S.instanceMatrix)N0=S.instanceMatrix;if(c==="instanceColor"&&S.instanceColor)N0=S.instanceColor}if(I0===void 0)return!0;if(I0.attribute!==N0)return!0;if(N0&&I0.data!==N0.data)return!0;g++}if(W.attributesNum!==g)return!0;if(W.index!==b)return!0;return!1}function F(S,h,y,b){let d={},s=h.attributes,g=0,t=y.getAttributes();for(let c in t)if(t[c].location>=0){let I0=s[c];if(I0===void 0){if(c==="instanceMatrix"&&S.instanceMatrix)I0=S.instanceMatrix;if(c==="instanceColor"&&S.instanceColor)I0=S.instanceColor}let N0={};if(N0.attribute=I0,I0&&I0.data)N0.data=I0.data;d[c]=N0,g++}W.attributes=d,W.attributesNum=g,W.index=b}function M(){let S=W.newAttributes;for(let h=0,y=S.length;h<y;h++)S[h]=0}function D(S){O(S,0)}function O(S,h){let{newAttributes:y,enabledAttributes:b,attributeDivisors:d}=W;if(y[S]=1,b[S]===0)J.enableVertexAttribArray(S),b[S]=1;if(d[S]!==h)J.vertexAttribDivisor(S,h),d[S]=h}function B(){let{newAttributes:S,enabledAttributes:h}=W;for(let y=0,b=h.length;y<b;y++)if(h[y]!==S[y])J.disableVertexAttribArray(y),h[y]=0}function L(S,h,y,b,d,s,g){if(g===!0)J.vertexAttribIPointer(S,h,y,d,s);else J.vertexAttribPointer(S,h,y,b,d,s)}function I(S,h,y,b){M();let d=b.attributes,s=y.getAttributes(),g=h.defaultAttributeValues;for(let t in s){let c=s[t];if(c.location>=0){let o=d[t];if(o===void 0){if(t==="instanceMatrix"&&S.instanceMatrix)o=S.instanceMatrix;if(t==="instanceColor"&&S.instanceColor)o=S.instanceColor}if(o!==void 0){let{normalized:I0,itemSize:N0}=o,r=Q.get(o);if(r===void 0)continue;let{buffer:K0,type:z0,bytesPerElement:v0}=r,j0=z0===J.INT||z0===J.UNSIGNED_INT||o.gpuType===OK;if(o.isInterleavedBufferAttribute){let U0=o.data,n0=U0.isInterleavedBuffer===!0?U0.stride:U0.itemSize,o0=o.offset;if(U0.isInstancedInterleavedBuffer||U0.isInstancedBufferAttribute){for(let g0=0;g0<c.locationSize;g0++)O(c.location+g0,U0.meshPerAttribute);if(S.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=U0.meshPerAttribute*U0.count}else for(let g0=0;g0<c.locationSize;g0++)D(c.location+g0);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let g0=0;g0<c.locationSize;g0++)L(c.location+g0,N0/c.locationSize,z0,I0,n0*v0,(o0+N0/c.locationSize*g0)*v0,j0)}else{if(o.isInstancedBufferAttribute){for(let U0=0;U0<c.locationSize;U0++)O(c.location+U0,o.meshPerAttribute);if(S.isInstancedMesh!==!0&&b._maxInstanceCount===void 0)b._maxInstanceCount=o.meshPerAttribute*o.count}else for(let U0=0;U0<c.locationSize;U0++)D(c.location+U0);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let U0=0;U0<c.locationSize;U0++)L(c.location+U0,N0/c.locationSize,z0,I0,N0*v0,N0/c.locationSize*U0*v0,j0)}}else if(g!==void 0){let I0=g[t];if(I0!==void 0)switch(I0.length){case 2:J.vertexAttrib2fv(c.location,I0);break;case 3:J.vertexAttrib3fv(c.location,I0);break;case 4:J.vertexAttrib4fv(c.location,I0);break;default:J.vertexAttrib1fv(c.location,I0)}}}}B()}function C(){T();for(let S in $){let h=$[S];for(let y in h){let b=h[y];for(let d in b){let s=b[d];for(let g in s)G(s[g].object),delete s[g];delete b[d]}}delete $[S]}}function P(S){if($[S.id]===void 0)return;let h=$[S.id];for(let y in h){let b=h[y];for(let d in b){let s=b[d];for(let g in s)G(s[g].object),delete s[g];delete b[d]}}delete $[S.id]}function V(S){for(let h in $){let y=$[h];for(let b in y){let d=y[b];if(d[S.id]===void 0)continue;let s=d[S.id];for(let g in s)G(s[g].object),delete s[g];delete d[S.id]}}}function z(S){for(let h in $){let y=$[h],b=S.isInstancedMesh===!0?S.id:0,d=y[b];if(d===void 0)continue;for(let s in d){let g=d[s];for(let t in g)G(g[t].object),delete g[t];delete d[s]}if(delete y[b],Object.keys(y).length===0)delete $[h]}}function T(){if(j(),H=!0,W===K)return;W=K,Y(W.object)}function j(){K.geometry=null,K.program=null,K.wireframe=!1}return{setup:U,reset:T,resetDefaultState:j,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:z,releaseStatesOfProgram:V,initAttributes:M,enableAttribute:D,disableUnusedAttributes:B}}function cq(J,Q,Z){let $;function K(X){$=X}function W(X,Y){J.drawArrays($,X,Y),Z.update(Y,$,1)}function H(X,Y,G){if(G===0)return;J.drawArraysInstanced($,X,Y,G),Z.update(Y,$,G)}function U(X,Y,G){if(G===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,X,0,Y,0,G);let E=0;for(let q=0;q<G;q++)E+=Y[q];Z.update(E,$,1)}this.setMode=K,this.render=W,this.renderInstances=H,this.renderMultiDraw=U}function nq(J,Q,Z,$){let K;function W(){if(K!==void 0)return K;if(Q.has("EXT_texture_filter_anisotropic")===!0){let V=Q.get("EXT_texture_filter_anisotropic");K=J.getParameter(V.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else K=0;return K}function H(V){if(V!==v8&&$.convert(V)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function U(V){let z=V===g9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(V!==$8&&V!==h9&&!z&&$.convert(V)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(V){if(V==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";V="mediump"}if(V==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Y=Z.precision!==void 0?Z.precision:"highp",G=X(Y);if(G!==Y)d0("WebGLRenderer:",Y,"not supported, using",G,"instead."),Y=G;let N=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),E=Z.logarithmicDepthBuffer===!0&&N===!1;if(Z.reversedDepthBuffer===!0&&N===!1)d0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Z.logarithmicDepthBuffer===!0&&N===!0)d0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let q=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),O=J.getParameter(J.MAX_VERTEX_ATTRIBS),B=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),L=J.getParameter(J.MAX_VARYING_VECTORS),I=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),C=J.getParameter(J.MAX_SAMPLES),P=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:W,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:U,precision:Y,logarithmicDepthBuffer:E,reversedDepthBuffer:N,maxTextures:q,maxVertexTextures:F,maxTextureSize:M,maxCubemapSize:D,maxAttributes:O,maxVertexUniforms:B,maxVaryings:L,maxFragmentUniforms:I,maxSamples:C,samples:P}}function sq(J){let Q=this,Z=null,$=0,K=!1,W=!1,H=new F8,U=new a0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(N,E){let q=N.length!==0||E||$!==0||K;return K=E,$=N.length,q},this.beginShadows=function(){W=!0,G(null)},this.endShadows=function(){W=!1},this.setGlobalState=function(N,E){Z=G(N,E,0)},this.setState=function(N,E,q){let{clippingPlanes:F,clipIntersection:M,clipShadows:D}=N,O=J.get(N);if(!K||F===null||F.length===0||W&&!D)if(W)G(null);else Y();else{let B=W?0:$,L=B*4,I=O.clippingState||null;X.value=I,I=G(F,E,L,q);for(let C=0;C!==L;++C)I[C]=Z[C];O.clippingState=I,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=B}};function Y(){if(X.value!==Z)X.value=Z,X.needsUpdate=$>0;Q.numPlanes=$,Q.numIntersection=0}function G(N,E,q,F){let M=N!==null?N.length:0,D=null;if(M!==0){if(D=X.value,F!==!0||D===null){let O=q+M*4,B=E.matrixWorldInverse;if(U.getNormalMatrix(B),D===null||D.length<O)D=new Float32Array(O);for(let L=0,I=q;L!==M;++L,I+=4)H.copy(N[L]).applyMatrix4(B,U),H.normal.toArray(D,I),D[I+3]=H.constant}X.value=D,X.needsUpdate=!0}return Q.numPlanes=M,Q.numIntersection=0,D}}var pX=256,iq=3,oq=20,UY=256,XY=16,aq=3,rq=new v,tq=new l0;class j7{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dW(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,Z=0.1,$=100,K={}){let{size:W=256,position:H=rq}=K,U=this._renderer;this._setSize(W);let X=this._allocateTarget(),Y=this._getSourceTarget(!0);if(Q>0)Y.texture.mipmapsAutoUpdate=!1;let{autoClear:G,autoClearColor:N,autoClearDepth:E,autoClearStencil:q}=U,F=J.background;if(U.autoClear=!0,U.autoClearColor=!0,U.autoClearDepth=!0,U.autoClearStencil=!0,F===null)J.background=U.getClearColor(tq);let M=new AQ(Z,$,Y);if(M.position.copy(H),M.update(U,J),U.autoClear=G,U.autoClearColor=N,U.autoClearDepth=E,U.autoClearStencil=q,J.background=F,Q>0)Y.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(pX,FQ(J))}_fromTexture(J,Q){if(J.mapping===f6||J.mapping===$6)this._setSize(J.image.length===0?pX:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let Z=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM(Z),Z}_allocateTarget(){let J=this._cubeSize,Q=cZ(J,!1,!1),Z=Math.log2(J)-iq;for(let $=0;$<=Z;$++)Q.texture.mipmaps.push({width:J>>$,height:J>>$});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,Z=this._sourceTarget;if(Z===null||Z.width!==Q||J&&Z.depthBuffer===!1){if(Z!==null)Z.dispose();this._sourceTarget=cZ(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=eq(),this._integrationMaterial=JF();let Q=this._cubeSize,Z=J.texture.mipmaps.length-1,$=this._ggxMaterial.uniforms;$.envMap.value=this._sourceTarget.texture;let K=this._integrationMaterial.uniforms;K.envMap.value=this._sourceTarget.texture,K.sourceLod.value=Math.log2(Q/XY);for(let W=0;W<=Z;W++){let H=j7.lodToRoughness(W,Z);if(W>Z-aq)K.roughness.value=H,this._cubeMapGenerator.render(J,W,this._integrationMaterial);else{let U=H>0?Math.log2(Q)+0.5*Math.log2(6/(UY*Math.pow(H,4)))+0.5:0;$.roughness.value=H,$.lodBias.value=U,this._cubeMapGenerator.render(J,W,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=QF();let Z=this._blurMaterial,$=Z.uniforms,K=this._sourceTarget;$.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,$.envMap.value=K.texture,this._cubeMapGenerator.render(J,0,Z),$.envMap.value=J.texture,this._cubeMapGenerator.render(K,0,Z)}}function eq(){return v7("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${UY}u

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
	`)}function JF(){return v7("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:XY}},`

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
	`)}function QF(){return v7("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oq}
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
	`)}function ZF(J){let Q=new WeakMap,Z=new WeakMap,$=null;function K(E,q=!1){if(E===null||E===void 0)return null;if(q)return H(E);return W(E)}function W(E){if(E&&E.isTexture){let q=E.mapping;if(q===EQ||q===NQ)if(Q.has(E)){let F=Q.get(E).texture;return U(F,E.mapping)}else{let F=E.image;if(F&&F.height>0){let M=new nZ(F.height);return M.fromEquirectangularTexture(J,E),Q.set(E,M),E.addEventListener("dispose",Y),U(M.texture,E.mapping)}else return null}}return E}function H(E){if(E&&E.isTexture&&E.isPMREMTexture!==!0){let q=E.mapping,F=q===EQ||q===NQ,M=q===f6||q===$6;if(F||M){let D=Z.get(E),O=D!==void 0?D.texture.pmremVersion:0;if(E.isRenderTargetTexture&&E.pmremVersion!==O){if($===null)$=new j7(J);return D=F?$.fromEquirectangular(E,D):$.fromCubemap(E,D),D.texture.pmremVersion=E.pmremVersion,Z.set(E,D),D.texture}else if(D!==void 0)return D.texture;else{let B=E.image;if(F&&B&&B.height>0||M&&B&&X(B)){if($===null)$=new j7(J);return D=F?$.fromEquirectangular(E):$.fromCubemap(E),D.texture.pmremVersion=E.pmremVersion,Z.set(E,D),E.addEventListener("dispose",G),D.texture}else return null}}}return E}function U(E,q){if(q===EQ)E.mapping=f6;else if(q===NQ)E.mapping=$6;return E}function X(E){let q=0,F=6;for(let M=0;M<F;M++)if(E[M]!==void 0)q++;return q===F}function Y(E){let q=E.target;q.removeEventListener("dispose",Y);let F=Q.get(q);if(F!==void 0)Q.delete(q),F.dispose()}function G(E){let q=E.target;q.removeEventListener("dispose",G);let F=Z.get(q);if(F!==void 0)Z.delete(q),F.dispose()}function N(){if(Q=new WeakMap,Z=new WeakMap,$!==null)$.dispose(),$=null}return{get:K,dispose:N}}function $F(J){let Q={};function Z($){if(Q[$]!==void 0)return Q[$];let K=J.getExtension($);return Q[$]=K,K}return{has:function($){return Z($)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function($){let K=Z($);if(K===null)x9("WebGLRenderer: "+$+" extension not supported.");return K}}}function KF(J,Q,Z,$){let K={},W=new WeakMap,H=new FinalizationRegistry((F)=>delete K[F]);function U(F){X(F.target)}function X(F){if(F.index!==null)Q.remove(F.index);for(let D in F.attributes)Q.remove(F.attributes[D]);F.removeEventListener("dispose",U),delete K[F.id],H.unregister(F);let M=W.get(F);if(M)Q.remove(M),W.delete(F);if($.releaseStatesOfGeometry(F),F.isInstancedBufferGeometry===!0)delete F._maxInstanceCount;Z.memory.geometries--}function Y(F,M){if(K[M.id]!==void 0)return M;return M.addEventListener("dispose",U),K[M.id]=new WeakRef(M),H.register(M,M.id,M),Z.memory.geometries++,M}function G(F){let M=F.attributes;for(let D in M)Q.update(M[D],J.ARRAY_BUFFER)}function N(F){let M=F.index,D=F.attributes.position,O=0;if(D===void 0)return;let B=M!==null?M.count:D.count-1,I=new(D.count>=65535?VQ:MQ)(Math.ceil(B/3)*6,1),C=I.array;if(M!==null){let V=M.array;O=M.version;for(let z=0,T=0;z<B;z+=3){let j=V[z+0],S=V[z+1],h=V[z+2];C[T++]=j,C[T++]=S,C[T++]=S,C[T++]=h,C[T++]=h,C[T++]=j}}else{O=D.version;for(let V=0,z=0;V<B;V+=3){let T=V+0,j=V+1,S=V+2;C[z++]=T,C[z++]=j,C[z++]=j,C[z++]=S,C[z++]=S,C[z++]=T}}I.version=O;let P=W.get(F);if(P)Q.remove(P);W.set(F,I)}function E(F){let M=W.get(F);if(M){let D=F.index;if(D!==null){if(M.version<D.version)N(F)}}else N(F);return W.get(F)}function q(){for(let F in K){let M=K[F].deref();if(M!==void 0)X(M)}}return{get:Y,update:G,getWireframeAttribute:E,dispose:q}}function WF(J,Q,Z){let $;function K(N){$=N}let W,H;function U(N){W=N.type,H=N.bytesPerElement}function X(N,E){J.drawElements($,E,W,N*H),Z.update(E,$,1)}function Y(N,E,q){if(q===0)return;J.drawElementsInstanced($,E,W,N*H,q),Z.update(E,$,q)}function G(N,E,q){if(q===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,E,0,W,N,0,q);let M=0;for(let D=0;D<q;D++)M+=E[D];Z.update(M,$,1)}this.setMode=K,this.setIndex=U,this.render=X,this.renderInstances=Y,this.renderMultiDraw=G}function HF(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function $(W,H,U){switch(Z.calls++,H){case J.TRIANGLES:Z.triangles+=U*(W/3);break;case J.LINES:Z.lines+=U*(W/2);break;case J.LINE_STRIP:Z.lines+=U*(W-1);break;case J.LINE_LOOP:Z.lines+=U*W;break;case J.POINTS:Z.points+=U*W;break;default:u0("WebGLInfo: Unknown draw mode:",H);break}}function K(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:K,update:$}}function UF(J,Q,Z){let $=new WeakMap,K=new _J;function W(H,U,X){let Y=H.morphTargetInfluences,G=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,N=G!==void 0?G.length:0,E=$.get(U);if(E===void 0||E.count!==N){let T=function(){V.dispose(),$.delete(U),U.removeEventListener("dispose",T)};if(E!==void 0)E.texture.dispose();let q=U.morphAttributes.position!==void 0,F=U.morphAttributes.normal!==void 0,M=U.morphAttributes.color!==void 0,D=U.morphAttributes.position||[],O=U.morphAttributes.normal||[],B=U.morphAttributes.color||[],L=0;if(q===!0)L=1;if(F===!0)L=2;if(M===!0)L=3;let I=U.attributes.position.count*L,C=1;if(I>Q.maxTextureSize)C=Math.ceil(I/Q.maxTextureSize),I=Q.maxTextureSize;let P=new Float32Array(I*C*4*N),V=new kZ(P,I,C,N);V.type=h9,V.needsUpdate=!0;let z=L*4;for(let j=0;j<N;j++){let S=D[j],h=O[j],y=B[j],b=I*C*4*j;for(let d=0;d<S.count;d++){let s=d*z;if(q===!0)K.fromBufferAttribute(S,d),P[b+s+0]=K.x,P[b+s+1]=K.y,P[b+s+2]=K.z,P[b+s+3]=0;if(F===!0)K.fromBufferAttribute(h,d),P[b+s+4]=K.x,P[b+s+5]=K.y,P[b+s+6]=K.z,P[b+s+7]=0;if(M===!0)K.fromBufferAttribute(y,d),P[b+s+8]=K.x,P[b+s+9]=K.y,P[b+s+10]=K.z,P[b+s+11]=y.itemSize===4?K.w:1}}E={count:N,texture:V,size:new $0(I,C)},$.set(U,E),U.addEventListener("dispose",T)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,Z);else{let q=0;for(let M=0;M<Y.length;M++)q+=Y[M];let F=U.morphTargetsRelative?1:1-q;X.getUniforms().setValue(J,"morphTargetBaseInfluence",F),X.getUniforms().setValue(J,"morphTargetInfluences",Y)}X.getUniforms().setValue(J,"morphTargetsTexture",E.texture,Z),X.getUniforms().setValue(J,"morphTargetsTextureSize",E.size)}return{update:W}}function XF(J,Q,Z,$,K){let W=new WeakMap;function H(Y){let G=K.render.frame,N=Y.geometry,E=Q.get(Y,N);if(W.get(E)!==G)Q.update(E),W.set(E,G);if(Y.isInstancedMesh){if(Y.hasEventListener("dispose",X)===!1)Y.addEventListener("dispose",X);if(W.get(Y)!==G){if(Z.update(Y.instanceMatrix,J.ARRAY_BUFFER),Y.instanceColor!==null)Z.update(Y.instanceColor,J.ARRAY_BUFFER);W.set(Y,G)}}if(Y.isSkinnedMesh){let q=Y.skeleton;if(W.get(q)!==G)q.update(),W.set(q,G)}return E}function U(){W=new WeakMap}function X(Y){let G=Y.target;if(G.removeEventListener("dispose",X),$.releaseStatesOfObject(G),Z.remove(G.instanceMatrix),G.instanceColor!==null)Z.remove(G.instanceColor)}return{update:H,dispose:U}}var YF={[YK]:"LINEAR_TONE_MAPPING",[GK]:"REINHARD_TONE_MAPPING",[EK]:"CINEON_TONE_MAPPING",[NK]:"ACES_FILMIC_TONE_MAPPING",[GQ]:"AGX_TONE_MAPPING",[FK]:"NEUTRAL_TONE_MAPPING",[qK]:"CUSTOM_TONE_MAPPING"};function GF(J,Q,Z,$,K,W){let H=new F9(Q,Z,{type:J,depthBuffer:K,stencilBuffer:W,samples:$?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),U=null,X=null,Y=null,G=new kJ;G.setAttribute("position",new s0([-1,3,0,-1,-1,0,3,-1,0],3)),G.setAttribute("uv",new s0([0,2,0,0,2,0],2));let N=new IW({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),E=new SJ(G,N),q=new fW(-1,1,1,-1,0,1),F=null,M=null,D=!1,O,B=null,L=[],I=!1,C=performance.now();this.setSize=function(P,V){if(H.setSize(P,V),U!==null)U.setSize(P,V);if(X!==null)X.setSize(P,V);for(let z=0;z<L.length;z++){let T=L[z];if(T.setSize)T.setSize(P,V)}},this.setEffects=function(P){L=P,I=L.length>0&&L[0].isRenderPass===!0;let{width:V,height:z}=H;if(L.length>0&&U===null)U=new F9(V,z,{type:g9,depthBuffer:!1,stencilBuffer:!1}),X=new F9(V,z,{type:g9,depthBuffer:!1,stencilBuffer:!1});let T=K===!0&&L.some((j)=>j.needsDepthTexture===!0);if(T!==(H.depthTexture!==null)){if(T===!0&&Y===null){if(Y=new X6(V,z),W===!0)Y.format=y8,Y.type=x6}H.dispose(),H.depthTexture=T?Y:null,H.resolveDepthBuffer=T,H.storeMultisampledDepthBuffer=T}for(let j=0;j<L.length;j++){let S=L[j];if(S.setSize)S.setSize(V,z);if(T&&S.needsDepthTexture===!0&&S.setDepthTexture)S.setDepthTexture(Y)}},this.begin=function(P,V){if(D)return!1;if(P.toneMapping===O8&&L.length===0)return!1;if(B=V,V!==null){let{width:z,height:T}=V;if(H.width!==z||H.height!==T)this.setSize(z,T)}if(I===!1)P.setRenderTarget(H);return O=P.toneMapping,P.toneMapping=O8,!0},this.hasRenderPass=function(){return I},this.end=function(P){P.toneMapping=O,D=!0;let V=performance.now(),z=(V-C)/1000;C=V;let T=H,j=U;for(let S=0;S<L.length;S++){let h=L[S];if(h.enabled===!1)continue;if(h.render(P,j,T,z),h.needsSwap!==!1)T=j,j=j===U?X:U}if(F!==P.outputColorSpace||M!==P.toneMapping){if(F=P.outputColorSpace,M=P.toneMapping,N.defines={},GJ.getTransfer(F)===PJ)N.defines.SRGB_TRANSFER="";let S=YF[M];if(S)N.defines[S]="";N.needsUpdate=!0}N.uniforms.tDiffuse.value=T.texture,P.setRenderTarget(B),P.render(E,q),B=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(H.dispose(),U!==null)U.dispose();if(X!==null)X.dispose();if(Y!==null)Y.dispose();G.dispose(),N.dispose()}}var YY=new K9,GY=new X6(1,1),EY=new vZ(1),NY=new kZ,qY=new EW,FY=new jZ,mX=[],uX=[],dX=new Float32Array(16),lX=new Float32Array(9),cX=new Float32Array(4);function y7(J,Q,Z){let $=J[0];if($<=0||$>0)return J;let K=Q*Z,W=mX[K];if(W===void 0)W=new Float32Array(K),mX[K]=W;if(Q!==0){$.toArray(W,0);for(let H=1,U=0;H!==Q;++H)U+=Z,J[H].toArray(W,U)}return W}function J9(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,$=J.length;Z<$;Z++)if(J[Z]!==Q[Z])return!1;return!0}function Q9(J,Q){for(let Z=0,$=Q.length;Z<$;Z++)J[Z]=Q[Z]}function sZ(J,Q){let Z=uX[Q];if(Z===void 0)Z=new Int32Array(Q),uX[Q]=Z;for(let $=0;$!==Q;++$)Z[$]=J.allocateTextureUnit();return Z}function EF(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function NF(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(J9(Z,Q))return;J.uniform2fv(this.addr,Q),Q9(Z,Q)}}function qF(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(J9(Z,Q))return;J.uniform3fv(this.addr,Q),Q9(Z,Q)}}function FF(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(J9(Z,Q))return;J.uniform4fv(this.addr,Q),Q9(Z,Q)}}function DF(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(J9(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),Q9(Z,Q)}else{if(J9(Z,$))return;cX.set($),J.uniformMatrix2fv(this.addr,!1,cX),Q9(Z,$)}}function OF(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(J9(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),Q9(Z,Q)}else{if(J9(Z,$))return;lX.set($),J.uniformMatrix3fv(this.addr,!1,lX),Q9(Z,$)}}function RF(J,Q){let Z=this.cache,$=Q.elements;if($===void 0){if(J9(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),Q9(Z,Q)}else{if(J9(Z,$))return;dX.set($),J.uniformMatrix4fv(this.addr,!1,dX),Q9(Z,$)}}function MF(J,Q){let Z=this.cache;if(Q=Number(Q),Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function VF(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(J9(Z,Q))return;J.uniform2iv(this.addr,Q),Q9(Z,Q)}}function LF(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(J9(Z,Q))return;J.uniform3iv(this.addr,Q),Q9(Z,Q)}}function BF(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(J9(Z,Q))return;J.uniform4iv(this.addr,Q),Q9(Z,Q)}}function IF(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function PF(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(J9(Z,Q))return;J.uniform2uiv(this.addr,Q),Q9(Z,Q)}}function zF(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(J9(Z,Q))return;J.uniform3uiv(this.addr,Q),Q9(Z,Q)}}function CF(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(J9(Z,Q))return;J.uniform4uiv(this.addr,Q),Q9(Z,Q)}}function iZ(J){if(J.version===0)J.compareFunction=$W,J.needsUpdate=!0;return J}function _F(J,Q,Z){let $=this.cache,K=Z.allocateTextureUnit();if($[0]!==K)J.uniform1i(this.addr,K),$[0]=K;let W;if(this.type===J.SAMPLER_2D_SHADOW)W=iZ(GY);else W=YY;Z.setTexture2D(Q||W,K)}function AF(J,Q,Z){let $=this.cache,K=Z.allocateTextureUnit();if($[0]!==K)J.uniform1i(this.addr,K),$[0]=K;Z.setTexture3D(Q||qY,K)}function TF(J,Q,Z){let $=this.cache,K=Z.allocateTextureUnit();if($[0]!==K)J.uniform1i(this.addr,K),$[0]=K;let W;if(this.type===J.SAMPLER_CUBE_SHADOW)W=iZ(EY);else W=FY;Z.setTextureCube(Q||W,K)}function kF(J,Q,Z){let $=this.cache,K=Z.allocateTextureUnit();if($[0]!==K)J.uniform1i(this.addr,K),$[0]=K;Z.setTexture2DArray(Q||NY,K)}function SF(J){switch(J){case 5126:return EF;case 35664:return NF;case 35665:return qF;case 35666:return FF;case 35674:return DF;case 35675:return OF;case 35676:return RF;case 5124:case 35670:return MF;case 35667:case 35671:return VF;case 35668:case 35672:return LF;case 35669:case 35673:return BF;case 5125:return IF;case 36294:return PF;case 36295:return zF;case 36296:return CF;case 35678:case 36198:case 36298:case 36306:case 35682:return _F;case 35679:case 36299:case 36307:return AF;case 35680:case 36300:case 36308:case 36293:return TF;case 36289:case 36303:case 36311:case 36292:return kF}}function wF(J,Q){J.uniform1fv(this.addr,Q)}function jF(J,Q){let Z=y7(Q,this.size,2);J.uniform2fv(this.addr,Z)}function vF(J,Q){let Z=y7(Q,this.size,3);J.uniform3fv(this.addr,Z)}function yF(J,Q){let Z=y7(Q,this.size,4);J.uniform4fv(this.addr,Z)}function fF(J,Q){let Z=y7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function xF(J,Q){let Z=y7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function bF(J,Q){let Z=y7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function hF(J,Q){J.uniform1iv(this.addr,Q)}function gF(J,Q){J.uniform2iv(this.addr,Q)}function pF(J,Q){J.uniform3iv(this.addr,Q)}function mF(J,Q){J.uniform4iv(this.addr,Q)}function uF(J,Q){J.uniform1uiv(this.addr,Q)}function dF(J,Q){J.uniform2uiv(this.addr,Q)}function lF(J,Q){J.uniform3uiv(this.addr,Q)}function cF(J,Q){J.uniform4uiv(this.addr,Q)}function nF(J,Q,Z){let $=this.cache,K=Q.length,W=sZ(Z,K);if(!J9($,W))J.uniform1iv(this.addr,W),Q9($,W);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=iZ(GY);else H=YY;for(let U=0;U!==K;++U)Z.setTexture2D(Q[U]||H,W[U])}function sF(J,Q,Z){let $=this.cache,K=Q.length,W=sZ(Z,K);if(!J9($,W))J.uniform1iv(this.addr,W),Q9($,W);for(let H=0;H!==K;++H)Z.setTexture3D(Q[H]||qY,W[H])}function iF(J,Q,Z){let $=this.cache,K=Q.length,W=sZ(Z,K);if(!J9($,W))J.uniform1iv(this.addr,W),Q9($,W);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=iZ(EY);else H=FY;for(let U=0;U!==K;++U)Z.setTextureCube(Q[U]||H,W[U])}function oF(J,Q,Z){let $=this.cache,K=Q.length,W=sZ(Z,K);if(!J9($,W))J.uniform1iv(this.addr,W),Q9($,W);for(let H=0;H!==K;++H)Z.setTexture2DArray(Q[H]||NY,W[H])}function aF(J){switch(J){case 5126:return wF;case 35664:return jF;case 35665:return vF;case 35666:return yF;case 35674:return fF;case 35675:return xF;case 35676:return bF;case 5124:case 35670:return hF;case 35667:case 35671:return gF;case 35668:case 35672:return pF;case 35669:case 35673:return mF;case 5125:return uF;case 36294:return dF;case 36295:return lF;case 36296:return cF;case 35678:case 36198:case 36298:case 36306:case 35682:return nF;case 35679:case 36299:case 36307:return sF;case 35680:case 36300:case 36308:case 36293:return iF;case 36289:case 36303:case 36311:case 36292:return oF}}class DY{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=SF(Q.type)}}class OY{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=aF(Q.type)}}class RY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let $=this.seq;for(let K=0,W=$.length;K!==W;++K){let H=$[K];H.setValue(J,Q[H.id],Z)}}}var pW=/(\w+)(\])?(\[|\.)?/g;function nX(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function rF(J,Q,Z){let $=J.name,K=$.length;pW.lastIndex=0;while(!0){let W=pW.exec($),H=pW.lastIndex,U=W[1],X=W[2]==="]",Y=W[3];if(X)U=U|0;if(Y===void 0||Y==="["&&H+2===K){nX(Z,Y===void 0?new DY(U,J,Q):new OY(U,J,Q));break}else{let N=Z.map[U];if(N===void 0)N=new RY(U),nX(Z,N);Z=N}}}class SQ{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let W=0;W<Z;++W){let H=J.getActiveUniform(Q,W),U=J.getUniformLocation(Q,H.name);rF(H,U,this)}let $=[],K=[];for(let W of this.seq)if(W.type===J.SAMPLER_2D_SHADOW||W.type===J.SAMPLER_CUBE_SHADOW||W.type===J.SAMPLER_2D_ARRAY_SHADOW)$.push(W);else K.push(W);if($.length>0)this.seq=$.concat(K)}setValue(J,Q,Z,$){let K=this.map[Q];if(K!==void 0)K.setValue(J,Z,$)}setOptional(J,Q,Z){let $=Q[Z];if($!==void 0)this.setValue(J,Z,$)}static upload(J,Q,Z,$){for(let K=0,W=Q.length;K!==W;++K){let H=Q[K],U=Z[H.id];if(U.needsUpdate!==!1)H.setValue(J,U.value,$)}}static seqWithValue(J,Q){let Z=[];for(let $=0,K=J.length;$!==K;++$){let W=J[$];if(W.id in Q)Z.push(W)}return Z}}function sX(J,Q,Z){let $=J.createShader(Q);return J.shaderSource($,Z),J.compileShader($),$}var tF=37297,eF=0;function J1(J,Q){let Z=J.split(`
`),$=[],K=Math.max(Q-6,0),W=Math.min(Q+6,Z.length);for(let H=K;H<W;H++){let U=H+1;$.push(`${U===Q?">":" "} ${U}: ${Z[H]}`)}return $.join(`
`)}var iX=new a0;function Q1(J){GJ._getMatrix(iX,GJ.workingColorSpace,J);let Q=`mat3( ${iX.elements.map((Z)=>Z.toFixed(4))} )`;switch(GJ.getTransfer(J)){case JW:return[Q,"LinearTransferOETF"];case PJ:return[Q,"sRGBTransferOETF"];default:return d0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function oX(J,Q,Z){let $=J.getShaderParameter(Q,J.COMPILE_STATUS),W=(J.getShaderInfoLog(Q)||"").trim();if($&&W==="")return"";let H=/ERROR: 0:(\d+)/.exec(W);if(H){let U=parseInt(H[1]);return Z.toUpperCase()+`

`+W+`

`+J1(J.getShaderSource(Q),U)}else return W}function Z1(J,Q){let Z=Q1(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( ${Z[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $1={[YK]:"Linear",[GK]:"Reinhard",[EK]:"Cineon",[NK]:"ACESFilmic",[GQ]:"AgX",[FK]:"Neutral",[qK]:"Custom"};function K1(J,Q){let Z=$1[Q];if(Z===void 0)return d0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var lZ=new v;function W1(){GJ.getLuminanceCoefficients(lZ);let J=lZ.x.toFixed(4),Q=lZ.y.toFixed(4),Z=lZ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function H1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kQ).join(`
`)}function U1(J){let Q=[];for(let Z in J){let $=J[Z];if($===!1)continue;Q.push("#define "+Z+" "+$)}return Q.join(`
`)}function X1(J,Q){let Z={},$=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let K=0;K<$;K++){let W=J.getActiveAttrib(Q,K),H=W.name,U=1;if(W.type===J.FLOAT_MAT2)U=2;if(W.type===J.FLOAT_MAT3)U=3;if(W.type===J.FLOAT_MAT4)U=4;Z[H]={type:W.type,location:J.getAttribLocation(Q,H),locationSize:U}}return Z}function kQ(J){return J!==""}function aX(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function rX(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function uW(J){return J.replace(Y1,G1)}function G1(J,Q){let Z=QJ[Q];if(Z===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return uW(Z)}var E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tX(J){return J.replace(E1,N1)}function N1(J,Q,Z,$){let K="";for(let W=parseInt(Q);W<parseInt(Z);W++)K+=$.replace(/\[\s*i\s*\]/g,"[ "+W+" ]").replace(/UNROLLED_LOOP_INDEX/g,W);return K}function eX(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var q1={[UQ]:"SHADOWMAP_TYPE_PCF",[Z6]:"SHADOWMAP_TYPE_VSM"};function F1(J){return q1[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D1={[$6]:"ENVMAP_MODE_REFRACTION"};function O1(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return D1[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R1={[JX]:"ENVMAP_BLENDING_MULTIPLY",[QX]:"ENVMAP_BLENDING_MIX",[ZX]:"ENVMAP_BLENDING_ADD"};function M1(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return R1[J.combine]||"ENVMAP_BLENDING_NONE"}function V1(J,Q,Z,$){let K=J.getContext(),W=Z.defines,H=Z.vertexShader,U=Z.fragmentShader,X=F1(Z),Y=Z.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",G=O1(Z),N=M1(Z),E=H1(Z),q=U1(W),F=K.createProgram(),M,D,O=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(M=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,q].filter(kQ).join(`
`),M.length>0)M+=`
`;if(D=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,q].filter(kQ).join(`
`),D.length>0)D+=`
`}else M=[eX(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,q,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+G:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Z.diffuseRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexNormals?"#define HAS_NORMAL":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(kQ).join(`
`),D=[eX(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,q,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+Y:"",Z.envMap?"#define "+G:"",Z.envMap?"#define "+N:"",Z.envMapPMREM?"#define ENVMAP_MAX_LOD "+Z.envMapMaxLod+".0":"",Z.envMapPMREM?"#define ENVMAP_SIZE "+Z.envMapSize+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.retroreflection?"#define USE_RETROREFLECTION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas||Z.batchingColor?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==O8?"#define TONE_MAPPING":"",Z.toneMapping!==O8?QJ.tonemapping_pars_fragment:"",Z.toneMapping!==O8?K1("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",QJ.colorspace_pars_fragment,Z1("linearToOutputTexel",Z.outputColorSpace),W1(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(kQ).join(`
`);if(H=uW(H),H=aX(H,Z),H=rX(H,Z),U=uW(U),U=aX(U,Z),U=rX(U,Z),H=tX(H),U=tX(U),Z.isRawShaderMaterial!==!0)O=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,D=["#define varying in",Z.glslVersion===KW?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===KW?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let B=O+M+H,L=O+D+U,I=sX(K,K.VERTEX_SHADER,B),C=sX(K,K.FRAGMENT_SHADER,L);if(K.attachShader(F,I),K.attachShader(F,C),Z.index0AttributeName!==void 0)K.bindAttribLocation(F,0,Z.index0AttributeName);else if(Z.hasPositionAttribute===!0)K.bindAttribLocation(F,0,"position");K.linkProgram(F);function P(j){if(J.debug.checkShaderErrors){let S=K.getProgramInfoLog(F)||"",h=K.getShaderInfoLog(I)||"",y=K.getShaderInfoLog(C)||"",b=S.trim(),d=h.trim(),s=y.trim(),g=!0,t=!0;if(K.getProgramParameter(F,K.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(K,F,I,C);else{let c=oX(K,I,"vertex"),o=oX(K,C,"fragment");u0("WebGLProgram: Shader Error "+K.getError()+" - VALIDATE_STATUS "+K.getProgramParameter(F,K.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+b+`
`+c+`
`+o)}else if(b!=="")d0("WebGLProgram: Program Info Log:",b);else if(d===""||s==="")t=!1;if(t)j.diagnostics={runnable:g,programLog:b,vertexShader:{log:d,prefix:M},fragmentShader:{log:s,prefix:D}}}K.deleteShader(I),K.deleteShader(C),V=new SQ(K,F),z=X1(K,F)}let V;this.getUniforms=function(){if(V===void 0)P(this);return V};let z;this.getAttributes=function(){if(z===void 0)P(this);return z};let T=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=K.getProgramParameter(F,tF);return T},this.destroy=function(){$.releaseStatesOfProgram(this),K.deleteProgram(F),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=eF++,this.cacheKey=Q,this.usedTimes=1,this.program=F,this.vertexShader=I,this.fragmentShader=C,this}var L1=0;class MY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,Z){let $=this._getShaderCacheForMaterial(J);if($.has(Q)===!1)$.add(Q),Q.usedTimes++;if($.has(Z)===!1)$.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new VY(J),Q.set(J,Z);return Z}}class VY{constructor(J){this.id=L1++,this.code=J,this.usedTimes=0}}function B1(J){return J===h6||J===AZ||J===TZ}function I1(J,Q,Z,$,K,W){let H=new SZ,U=new MY,X=new Set,Y=[],G=new Map,N=$.logarithmicDepthBuffer,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function q(V){if(X.add(V),V===0)return"uv";return`uv${V}`}function F(V,z,T,j,S,h){let y=j.fog,b=S.geometry,d=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?j.environment:null,s=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,g=Q.get(V.envMap||d,s),t=E[V.type],c=$.precision;if(V.precision!==null){if(c=$.getMaxPrecision(V.precision),c!==V.precision)d0("WebGLProgram.getParameters:",V.precision,"not supported, using",c,"instead.")}let o=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,I0=o!==void 0?o.length:0,N0=0;if(b.morphAttributes.position!==void 0)N0=1;if(b.morphAttributes.normal!==void 0)N0=2;if(b.morphAttributes.color!==void 0)N0=3;let r,K0,z0,v0;if(t){let M0=L8[t];r=M0.vertexShader,K0=M0.fragmentShader}else{r=V.vertexShader,K0=V.fragmentShader;let M0=U.getVertexShaderStage(V),KJ=U.getFragmentShaderStage(V);U.update(V,M0,KJ),z0=M0.id,v0=KJ.id}let j0=J.getRenderTarget(),U0=J.state.buffers.depth.getReversed(),n0=S.isInstancedMesh===!0,o0=S.isBatchedMesh===!0,g0=!!V.map,XJ=!!V.matcap,J0=!!g,H0=J0&&g.isPMREMTexture===!0,Y0=!!V.aoMap,P0=!!V.lightMap,C0=!!V.bumpMap&&V.wireframe===!1,x0=!!V.normalMap,y0=!!V.displacementMap,HJ=!!V.emissiveMap,$J=!!V.metalnessMap,OJ=!!V.roughnessMap,x=V.anisotropy>0,rJ=V.clearcoat>0,t0=V.diffuseRoughness>0,nJ=V.dispersion>0,q0=V.retroreflectivity>0,VJ=V.iridescence>0,m0=V.sheen>0,i0=V.transmission>0,tJ=x&&!!V.anisotropyMap,k=rJ&&!!V.clearcoatMap,_=rJ&&!!V.clearcoatNormalMap,p=rJ&&!!V.clearcoatRoughnessMap,Z0=t0&&!!V.diffuseRoughnessMap,e=VJ&&!!V.iridescenceMap,X0=VJ&&!!V.iridescenceThicknessMap,F0=m0&&!!V.sheenColorMap,n=m0&&!!V.sheenRoughnessMap,a=!!V.specularMap,E0=!!V.specularColorMap,b0=!!V.specularIntensityMap,w=i0&&!!V.transmissionMap,i=i0&&!!V.thicknessMap,Q0=!!V.gradientMap,W0=!!V.alphaMap,R0=V.alphaTest>0,L0=!!V.alphaHash,_0=!!V.extensions,G0=O8;if(V.toneMapped){if(j0===null||j0.isXRRenderTarget===!0)G0=J.toneMapping}let e0=H0?g.isCompressedCubeTexture?g.image[0].mipmaps:g.mipmaps:null,w0={shaderID:t,shaderType:V.type,shaderName:V.name,vertexShader:r,fragmentShader:K0,defines:V.defines,customVertexShaderID:z0,customFragmentShaderID:v0,isRawShaderMaterial:V.isRawShaderMaterial===!0,glslVersion:V.glslVersion,precision:c,batching:o0,batchingColor:o0&&S._colorsTexture!==null,instancing:n0,instancingColor:n0&&S.instanceColor!==null,instancingMorph:n0&&S.morphTexture!==null,outputColorSpace:j0===null?J.outputColorSpace:j0.isXRRenderTarget===!0?j0.texture.colorSpace:GJ.workingColorSpace,alphaToCoverage:!!V.alphaToCoverage,map:g0,matcap:XJ,envMap:J0,envMapMode:J0&&g.mapping,envMapPMREM:H0,envMapMaxLod:H0?e0.length-1:null,envMapSize:H0?e0[0].width:null,aoMap:Y0,lightMap:P0,bumpMap:C0,normalMap:x0,displacementMap:y0,emissiveMap:HJ,normalMapObjectSpace:x0&&V.normalMapType===NX,normalMapTangentSpace:x0&&V.normalMapType===tK,packedNormalMap:x0&&V.normalMapType===tK&&B1(V.normalMap.format),metalnessMap:$J,roughnessMap:OJ,anisotropy:x,anisotropyMap:tJ,clearcoat:rJ,clearcoatMap:k,clearcoatNormalMap:_,clearcoatRoughnessMap:p,diffuseRoughness:t0,diffuseRoughnessMap:Z0,dispersion:nJ,retroreflection:q0,iridescence:VJ,iridescenceMap:e,iridescenceThicknessMap:X0,sheen:m0,sheenColorMap:F0,sheenRoughnessMap:n,specularMap:a,specularColorMap:E0,specularIntensityMap:b0,transmission:i0,transmissionMap:w,thicknessMap:i,gradientMap:Q0,opaque:V.transparent===!1&&V.blending===XQ&&V.alphaToCoverage===!1,alphaMap:W0,alphaTest:R0,alphaHash:L0,combine:V.combine,mapUv:g0&&q(V.map.channel),aoMapUv:Y0&&q(V.aoMap.channel),lightMapUv:P0&&q(V.lightMap.channel),bumpMapUv:C0&&q(V.bumpMap.channel),normalMapUv:x0&&q(V.normalMap.channel),displacementMapUv:y0&&q(V.displacementMap.channel),emissiveMapUv:HJ&&q(V.emissiveMap.channel),metalnessMapUv:$J&&q(V.metalnessMap.channel),roughnessMapUv:OJ&&q(V.roughnessMap.channel),anisotropyMapUv:tJ&&q(V.anisotropyMap.channel),clearcoatMapUv:k&&q(V.clearcoatMap.channel),clearcoatNormalMapUv:_&&q(V.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:p&&q(V.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z0&&q(V.diffuseRoughnessMap.channel),iridescenceMapUv:e&&q(V.iridescenceMap.channel),iridescenceThicknessMapUv:X0&&q(V.iridescenceThicknessMap.channel),sheenColorMapUv:F0&&q(V.sheenColorMap.channel),sheenRoughnessMapUv:n&&q(V.sheenRoughnessMap.channel),specularMapUv:a&&q(V.specularMap.channel),specularColorMapUv:E0&&q(V.specularColorMap.channel),specularIntensityMapUv:b0&&q(V.specularIntensityMap.channel),transmissionMapUv:w&&q(V.transmissionMap.channel),thicknessMapUv:i&&q(V.thicknessMap.channel),alphaMapUv:W0&&q(V.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(x0||x),vertexNormals:!!b.attributes.normal,vertexColors:V.vertexColors,vertexAlphas:V.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!b.attributes.uv&&(g0||W0),fog:!!y,useFog:V.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:V.wireframe===!1&&(V.flatShading===!0||b.attributes.normal===void 0&&x0===!1&&(V.isMeshLambertMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isMeshPhysicalMaterial)),sizeAttenuation:V.sizeAttenuation===!0,logarithmicDepthBuffer:N,reversedDepthBuffer:U0,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:I0,morphTextureStride:N0,numSunLights:z.sun.length,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numSunLightShadows:z.sunShadowMap.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter((M0)=>M0.texture!==null).length,numClippingPlanes:W.numPlanes,numClipIntersection:W.numIntersection,dithering:V.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:G0,decodeVideoTexture:g0&&V.map.isVideoTexture===!0&&GJ.getTransfer(V.map.colorSpace)===PJ,decodeVideoTextureEmissive:HJ&&V.emissiveMap.isVideoTexture===!0&&GJ.getTransfer(V.emissiveMap.colorSpace)===PJ,premultipliedAlpha:V.premultipliedAlpha,doubleSided:V.side===sJ,flipSided:V.side===q9,useDepthPacking:V.depthPacking>=0,depthPacking:V.depthPacking||0,index0AttributeName:V.index0AttributeName,extensionClipCullDistance:_0&&V.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_0&&V.extensions.multiDraw===!0||o0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:V.customProgramCacheKey()};return w0.vertexUv1s=X.has(1),w0.vertexUv2s=X.has(2),w0.vertexUv3s=X.has(3),X.clear(),w0}function M(V){let z=[];if(V.shaderID)z.push(V.shaderID);else z.push(V.customVertexShaderID),z.push(V.customFragmentShaderID);if(V.defines!==void 0)for(let T in V.defines)z.push(T),z.push(V.defines[T]);if(V.isRawShaderMaterial===!1)D(z,V),O(z,V);return z.push(V.customProgramCacheKey),z.join()}function D(V,z){V.push(z.precision),V.push(z.outputColorSpace),V.push(z.envMapMode),V.push(z.envMapPMREM),V.push(z.envMapMaxLod),V.push(z.envMapSize),V.push(z.mapUv),V.push(z.alphaMapUv),V.push(z.lightMapUv),V.push(z.aoMapUv),V.push(z.bumpMapUv),V.push(z.normalMapUv),V.push(z.displacementMapUv),V.push(z.emissiveMapUv),V.push(z.metalnessMapUv),V.push(z.roughnessMapUv),V.push(z.anisotropyMapUv),V.push(z.clearcoatMapUv),V.push(z.clearcoatNormalMapUv),V.push(z.clearcoatRoughnessMapUv),V.push(z.diffuseRoughnessMapUv),V.push(z.iridescenceMapUv),V.push(z.iridescenceThicknessMapUv),V.push(z.sheenColorMapUv),V.push(z.sheenRoughnessMapUv),V.push(z.specularMapUv),V.push(z.specularColorMapUv),V.push(z.specularIntensityMapUv),V.push(z.transmissionMapUv),V.push(z.thicknessMapUv),V.push(z.combine),V.push(z.fogExp2),V.push(z.sizeAttenuation),V.push(z.morphTargetsCount),V.push(z.numSunLights),V.push(z.numDirLights),V.push(z.numPointLights),V.push(z.numSpotLights),V.push(z.numSpotLightMaps),V.push(z.numHemiLights),V.push(z.numRectAreaLights),V.push(z.numSunLightShadows),V.push(z.numDirLightShadows),V.push(z.numPointLightShadows),V.push(z.numSpotLightShadows),V.push(z.numSpotLightShadowsWithMaps),V.push(z.numLightProbeGrids),V.push(z.shadowMapType),V.push(z.toneMapping),V.push(z.numClippingPlanes),V.push(z.numClipIntersection),V.push(z.depthPacking)}function O(V,z){if(H.disableAll(),z.instancing)H.enable(0);if(z.instancingColor)H.enable(1);if(z.instancingMorph)H.enable(2);if(z.matcap)H.enable(3);if(z.envMap)H.enable(4);if(z.normalMapObjectSpace)H.enable(5);if(z.normalMapTangentSpace)H.enable(6);if(z.clearcoat)H.enable(7);if(z.iridescence)H.enable(8);if(z.alphaTest)H.enable(9);if(z.vertexColors)H.enable(10);if(z.vertexAlphas)H.enable(11);if(z.vertexUv1s)H.enable(12);if(z.vertexUv2s)H.enable(13);if(z.vertexUv3s)H.enable(14);if(z.vertexTangents)H.enable(15);if(z.anisotropy)H.enable(16);if(z.alphaHash)H.enable(17);if(z.batching)H.enable(18);if(z.dispersion)H.enable(19);if(z.retroreflection)H.enable(24);if(z.diffuseRoughness)H.enable(25);if(z.batchingColor)H.enable(20);if(z.gradientMap)H.enable(21);if(z.packedNormalMap)H.enable(22);if(z.vertexNormals)H.enable(23);if(V.push(H.mask),H.disableAll(),z.fog)H.enable(0);if(z.useFog)H.enable(1);if(z.flatShading)H.enable(2);if(z.logarithmicDepthBuffer)H.enable(3);if(z.reversedDepthBuffer)H.enable(4);if(z.skinning)H.enable(5);if(z.morphTargets)H.enable(6);if(z.morphNormals)H.enable(7);if(z.morphColors)H.enable(8);if(z.premultipliedAlpha)H.enable(9);if(z.shadowMapEnabled)H.enable(10);if(z.doubleSided)H.enable(11);if(z.flipSided)H.enable(12);if(z.useDepthPacking)H.enable(13);if(z.dithering)H.enable(14);if(z.transmission)H.enable(15);if(z.sheen)H.enable(16);if(z.opaque)H.enable(17);if(z.pointsUvs)H.enable(18);if(z.decodeVideoTexture)H.enable(19);if(z.decodeVideoTextureEmissive)H.enable(20);if(z.alphaToCoverage)H.enable(21);if(z.numLightProbeGrids>0)H.enable(22);if(z.hasPositionAttribute)H.enable(23);V.push(H.mask)}function B(V){let z=E[V.type],T;if(z){let j=L8[z];T=SX.clone(j.uniforms)}else T=V.uniforms;return T}function L(V,z){let T=G.get(z);if(T!==void 0)++T.usedTimes;else T=new V1(J,z,V,K),Y.push(T),G.set(z,T);return T}function I(V){if(--V.usedTimes===0){let z=Y.indexOf(V);Y[z]=Y[Y.length-1],Y.pop(),G.delete(V.cacheKey),V.destroy()}}function C(V){U.remove(V)}function P(){U.dispose()}return{getParameters:F,getProgramCacheKey:M,getUniforms:B,acquireProgram:L,releaseProgram:I,releaseShaderCache:C,programs:Y,dispose:P}}function P1(){let J=new WeakMap;function Q(H){return J.has(H)}function Z(H){let U=J.get(H);if(U===void 0)U={},J.set(H,U);return U}function $(H){J.delete(H)}function K(H,U,X){J.get(H)[U]=X}function W(){J=new WeakMap}return{has:Q,get:Z,remove:$,update:K,dispose:W}}function z1(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function JY(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function QY(){let J=[],Q=0,Z=[],$=[],K=[];function W(){Q=0,Z.length=0,$.length=0,K.length=0}function H(E){let q=0;if(E.isInstancedMesh)q+=2;if(E.isSkinnedMesh)q+=1;return q}function U(E,q,F,M,D,O){let B=J[Q];if(B===void 0)B={id:E.id,object:E,geometry:q,material:F,materialVariant:H(E),groupOrder:M,renderOrder:E.renderOrder,z:D,group:O},J[Q]=B;else B.id=E.id,B.object=E,B.geometry=q,B.material=F,B.materialVariant=H(E),B.groupOrder=M,B.renderOrder=E.renderOrder,B.z=D,B.group=O;return Q++,B}function X(E,q,F,M,D,O,B){if(B.reversedDepth===!0)D=-D;let L=U(E,q,F,M,D,O);if(F.transmission>0)$.push(L);else if(F.transparent===!0)K.push(L);else Z.push(L)}function Y(E,q,F,M,D,O){let B=U(E,q,F,M,D,O);if(F.transmission>0)$.unshift(B);else if(F.transparent===!0)K.unshift(B);else Z.unshift(B)}function G(E,q){if(Z.length>1)Z.sort(E||z1);if($.length>1)$.sort(q||JY);if(K.length>1)K.sort(q||JY)}function N(){for(let E=Q,q=J.length;E<q;E++){let F=J[E];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:Z,transmissive:$,transparent:K,init:W,push:X,unshift:Y,finish:N,sort:G}}function C1(){let J=new WeakMap;function Q($,K){let W=J.get($),H;if(W===void 0)H=new QY,J.set($,[H]);else if(K>=W.length)H=new QY,W.push(H);else H=W[K];return H}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function _1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={direction:new v,color:new l0};break;case"SpotLight":Z={position:new v,direction:new v,color:new l0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new v,color:new l0,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new v,skyColor:new l0,groundColor:new l0};break;case"RectAreaLight":Z={color:new l0,position:new v,halfWidth:new v,halfHeight:new v};break}return J[Q.id]=Z,Z}}}function A1(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var T1=0;function k1(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function S1(J){let Q=new _1,Z=A1(),$={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},K=new v,W=new IJ,H=new IJ;function U(Y){let G=0,N=0,E=0,q=0,F=0,M=0,D=0,O=0,B=0,L=0,I=0,C=0,P=0,V=0,z=0,T=0;Y.sort(k1);for(let S=0,h=Y.length;S<h;S++){let y=Y[S],b=y.color,d=y.intensity,s=y.distance,g=null;if(y.shadow&&y.shadow.map)if(y.shadow.map.texture.format===h6)g=y.shadow.map.texture;else g=y.shadow.map.depthTexture||y.shadow.map.texture;if(y.isAmbientLight)G+=b.r*d,N+=b.g*d,E+=b.b*d;else if(y.isSunLight){let t=Q.get(y);if(t.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let c=y.shadow,o=Z.get(y);o.shadowIntensity=c.intensity,o.shadowBias=c.bias,o.shadowNormalBias=c.normalBias,o.shadowRadius=c.radius,o.shadowMapSize.copy(c.mapSize).multiply(c.getFrameExtents()),$.sunShadow[F]=o,$.sunShadowMap[F]=g;let I0=c.getViewportCount();for(let N0=0;N0<I0;N0++)$.sunShadowMatrix[M+N0]=c.getMatrix(N0),$.sunShadowCascade[M+N0]=c._cascadeData[N0];M+=I0,F++}$.sun[q]=t,q++}else if(y.isDirectionalLight){let t=Q.get(y);if(t.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let c=y.shadow,o=Z.get(y);o.shadowIntensity=c.intensity,o.shadowBias=c.bias,o.shadowNormalBias=c.normalBias,o.shadowRadius=c.radius,o.shadowMapSize=c.mapSize,$.directionalShadow[D]=o,$.directionalShadowMap[D]=g,$.directionalShadowMatrix[D]=y.shadow.matrix,C++}$.directional[D]=t,D++}else if(y.isSpotLight){let t=Q.get(y);t.position.setFromMatrixPosition(y.matrixWorld),t.color.copy(b).multiplyScalar(d),t.distance=s,t.coneCos=Math.cos(y.angle),t.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),t.decay=y.decay,$.spot[B]=t;let c=y.shadow;if(y.map){if($.spotLightMap[z]=y.map,z++,c.updateMatrices(y),y.castShadow)T++}if($.spotLightMatrix[B]=c.matrix,y.castShadow){let o=Z.get(y);o.shadowIntensity=c.intensity,o.shadowBias=c.bias,o.shadowNormalBias=c.normalBias,o.shadowRadius=c.radius,o.shadowMapSize=c.mapSize,$.spotShadow[B]=o,$.spotShadowMap[B]=g,V++}B++}else if(y.isRectAreaLight){let t=Q.get(y);t.color.copy(b).multiplyScalar(d),t.halfWidth.set(y.width*0.5,0,0),t.halfHeight.set(0,y.height*0.5,0),$.rectArea[L]=t,L++}else if(y.isPointLight){let t=Q.get(y);if(t.color.copy(y.color).multiplyScalar(y.intensity),t.distance=y.distance,t.decay=y.decay,y.castShadow){let c=y.shadow,o=Z.get(y);o.shadowIntensity=c.intensity,o.shadowBias=c.bias,o.shadowNormalBias=c.normalBias,o.shadowRadius=c.radius,o.shadowMapSize=c.mapSize,o.shadowCameraNear=c.camera.near,o.shadowCameraFar=c.camera.far,$.pointShadow[O]=o,$.pointShadowMap[O]=g,$.pointShadowMatrix[O]=y.shadow.matrix,P++}$.point[O]=t,O++}else if(y.isHemisphereLight){let t=Q.get(y);t.skyColor.copy(y.color).multiplyScalar(d),t.groundColor.copy(y.groundColor).multiplyScalar(d),$.hemi[I]=t,I++}}if(L>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=V0.LTC_FLOAT_1,$.rectAreaLTC2=V0.LTC_FLOAT_2;else $.rectAreaLTC1=V0.LTC_HALF_1,$.rectAreaLTC2=V0.LTC_HALF_2;$.ambient[0]=G,$.ambient[1]=N,$.ambient[2]=E;let j=$.hash;if(j.sunLength!==q||j.directionalLength!==D||j.pointLength!==O||j.spotLength!==B||j.rectAreaLength!==L||j.hemiLength!==I||j.numSunShadows!==F||j.numDirectionalShadows!==C||j.numPointShadows!==P||j.numSpotShadows!==V||j.numSpotMaps!==z)$.sun.length=q,$.directional.length=D,$.spot.length=B,$.rectArea.length=L,$.point.length=O,$.hemi.length=I,$.sunShadow.length=F,$.sunShadowMap.length=F,$.sunShadowMatrix.length=M,$.sunShadowCascade.length=M,$.directionalShadow.length=C,$.directionalShadowMap.length=C,$.directionalShadowMatrix.length=C,$.pointShadow.length=P,$.pointShadowMap.length=P,$.pointShadowMatrix.length=P,$.spotShadow.length=V,$.spotShadowMap.length=V,$.spotLightMatrix.length=V+z-T,$.spotLightMap.length=z,$.numSpotLightShadowsWithMaps=T,j.sunLength=q,j.directionalLength=D,j.pointLength=O,j.spotLength=B,j.rectAreaLength=L,j.hemiLength=I,j.numSunShadows=F,j.numDirectionalShadows=C,j.numPointShadows=P,j.numSpotShadows=V,j.numSpotMaps=z,$.version=T1++}function X(Y,G){let N=0,E=0,q=0,F=0,M=0,D=0,O=G.matrixWorldInverse;for(let B=0,L=Y.length;B<L;B++){let I=Y[B];if(I.isSunLight){let C=$.sun[N];C.direction.setFromMatrixPosition(I.matrixWorld),C.direction.transformDirection(O),N++}else if(I.isDirectionalLight){let C=$.directional[E];C.direction.setFromMatrixPosition(I.matrixWorld),K.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(K),C.direction.transformDirection(O),E++}else if(I.isSpotLight){let C=$.spot[F];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(O),C.direction.setFromMatrixPosition(I.matrixWorld),K.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(K),C.direction.transformDirection(O),F++}else if(I.isRectAreaLight){let C=$.rectArea[M];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(O),H.identity(),W.copy(I.matrixWorld),W.premultiply(O),H.extractRotation(W),C.halfWidth.set(I.width*0.5,0,0),C.halfHeight.set(0,I.height*0.5,0),C.halfWidth.applyMatrix4(H),C.halfHeight.applyMatrix4(H),M++}else if(I.isPointLight){let C=$.point[q];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(O),q++}else if(I.isHemisphereLight){let C=$.hemi[D];C.direction.setFromMatrixPosition(I.matrixWorld),C.direction.transformDirection(O),D++}}}return{setup:U,setupView:X,state:$}}function ZY(J){let Q=new S1(J),Z=[],$=[],K=[];function W(N){G.camera=N,Z.length=0,$.length=0,K.length=0}function H(N){if(N.isLightProbeGrid)K.push(N);else Z.push(N)}function U(N){$.push(N)}function X(){Q.setup(Z),K.sort((N,E)=>N.priority-E.priority||N.id-E.id)}function Y(N){Q.setupView(Z,N)}let G={lightsArray:Z,shadowsArray:$,lightProbeGridArray:K,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:W,state:G,setupLights:X,setupLightsView:Y,pushLight:H,pushShadow:U}}function w1(J){let Q=new WeakMap;function Z(K,W=0){let H=Q.get(K),U;if(H===void 0)U=new ZY(J),Q.set(K,[U]);else if(W>=H.length)U=new ZY(J),H.push(U);else U=H[W];return U}function $(){Q=new WeakMap}return{get:Z,dispose:$}}var j1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`,y1=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],f1=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],$Y=new IJ,TQ=new v,mW=new v;function x1(J,Q,Z){let $=new j6,K=new $0,W=new $0,H=new _J,U=new PW,X=new zW,Y={},G=Z.maxTextureSize,N={[C7]:q9,[q9]:C7,[sJ]:sJ},E=new H8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $0},radius:{value:4}},vertexShader:j1,fragmentShader:v1}),q=E.clone();q.defines.HORIZONTAL_PASS=1;let F=new kJ;F.setAttribute("position",new Q8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let M=new SJ(F,E),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=UQ;let O=this.type;this.render=function(P,V,z){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(P.length===0)return;if(this.type===_U)d0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=UQ;let T=J.getRenderTarget(),j=J.getActiveCubeFace(),S=J.getActiveMipmapLevel(),h=J.state;if(h.setBlending(y6),h.buffers.depth.getReversed()===!0)h.buffers.color.setClear(0,0,0,0);else h.buffers.color.setClear(1,1,1,1);h.buffers.depth.setTest(!0),h.setScissorTest(!1);let y=O!==this.type;if(y)V.traverse(function(b){if(b.material)if(Array.isArray(b.material))b.material.forEach((d)=>d.needsUpdate=!0);else b.material.needsUpdate=!0});for(let b=0,d=P.length;b<d;b++){let s=P[b],g=s.shadow;if(g===void 0){d0("WebGLShadowMap:",s,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;K.copy(g.mapSize);let t=g.getFrameExtents();if(K.multiply(t),W.copy(g.mapSize),K.x>G||K.y>G){if(K.x>G)W.x=Math.floor(G/t.x),K.x=W.x*t.x,g.mapSize.x=W.x;if(K.y>G)W.y=Math.floor(G/t.y),K.y=W.y*t.y,g.mapSize.y=W.y}let c=J.state.buffers.depth.getReversed();if(g.camera._reversedDepth=c,g.map===null||y===!0){if(g.map!==null){if(g.map.depthTexture!==null)g.map.depthTexture.dispose(),g.map.depthTexture=null;g.map.dispose()}if(this.type===Z6){if(s.isPointLight){d0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}g.map=new F9(K.x,K.y,{format:h6,type:g9,minFilter:b9,magFilter:b9,generateMipmaps:!1}),g.map.texture.name=s.name+".shadowMap",g.map.depthTexture=new X6(K.x,K.y,h9),g.map.depthTexture.name=s.name+".shadowMapDepth",g.map.depthTexture.format=b6,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=S9,g.map.depthTexture.magFilter=S9}else{if(s.isPointLight)g.map=new nZ(K.x),g.map.depthTexture=new vZ(K.x,W6);else g.map=new F9(K.x,K.y),g.map.depthTexture=new X6(K.x,K.y,W6);if(g.map.depthTexture.name=s.name+".shadowMap",g.map.depthTexture.format=b6,this.type===UQ)g.map.depthTexture.compareFunction=c?ZW:QW,g.map.depthTexture.minFilter=b9,g.map.depthTexture.magFilter=b9;else g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=S9,g.map.depthTexture.magFilter=S9}g.camera.updateProjectionMatrix()}if(g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==K.x||g.map.height!==K.y))g.map.setSize(K.x,K.y);let o=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();if(s.isPointLight!==!0)g.updateMatrices(s,z);let I0=(g.camera.layers.mask&4294967294)!==0?g.camera.layers:z.layers;for(let N0=0;N0<o;N0++){let r=g.getCamera(N0);if(s.isPointLight){let{camera:K0,matrix:z0}=g,v0=s.distance||K0.far;if(v0!==K0.far)K0.far=v0,K0.updateProjectionMatrix();TQ.setFromMatrixPosition(s.matrixWorld),K0.position.copy(TQ),mW.copy(K0.position),mW.add(y1[N0]),K0.up.copy(f1[N0]),K0.lookAt(mW),K0.updateMatrixWorld(),z0.makeTranslation(-TQ.x,-TQ.y,-TQ.z),$Y.multiplyMatrices(K0.projectionMatrix,K0.matrixWorldInverse),g._frustum.setFromProjectionMatrix($Y,K0.coordinateSystem,K0.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)J.setRenderTarget(g.map,N0),J.clear();else{if(N0===0)J.setRenderTarget(g.map),J.clear();let K0=g.getViewport(N0);H.set(W.x*K0.x,W.y*K0.y,W.x*K0.z,W.y*K0.w),h.viewport(H)}$=g.getFrustum(N0),I(V,z,r,s,I0,this.type)}if(g.isPointLightShadow!==!0&&this.type===Z6)B(g,z);g.needsUpdate=!1}O=this.type,D.needsUpdate=!1,J.setRenderTarget(T,j,S)};function B(P,V){let z=Q.update(M);if(E.defines.VSM_SAMPLES!==P.blurSamples)E.defines.VSM_SAMPLES=P.blurSamples,q.defines.VSM_SAMPLES=P.blurSamples,E.needsUpdate=!0,q.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new F9(K.x,K.y,{format:h6,type:g9});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);E.uniforms.shadow_pass.value=P.map.depthTexture,E.uniforms.resolution.value.set(P.map.width,P.map.height),E.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(V,null,z,E,M,null),q.uniforms.shadow_pass.value=P.mapPass.texture,q.uniforms.resolution.value.set(P.map.width,P.map.height),q.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(V,null,z,q,M,null)}function L(P,V,z,T){let j=null,S=z.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(S!==void 0)j=S;else if(j=z.isPointLight===!0?X:U,J.localClippingEnabled&&V.clipShadows===!0&&Array.isArray(V.clippingPlanes)&&V.clippingPlanes.length!==0||V.displacementMap&&V.displacementScale!==0||V.alphaMap&&V.alphaTest>0||V.map&&V.alphaTest>0||V.alphaToCoverage===!0){let h=j.uuid,y=V.uuid,b=Y[h];if(b===void 0)b={},Y[h]=b;let d=b[y];if(d===void 0)d=j.clone(),b[y]=d,V.addEventListener("dispose",C);j=d}if(j.visible=V.visible,j.wireframe=V.wireframe,T===Z6)j.side=V.shadowSide!==null?V.shadowSide:V.side;else j.side=V.shadowSide!==null?V.shadowSide:N[V.side];if(j.alphaMap=V.alphaMap,j.alphaTest=V.alphaToCoverage===!0?0.5:V.alphaTest,j.map=V.map,j.clipShadows=V.clipShadows,j.clippingPlanes=V.clippingPlanes,j.clipIntersection=V.clipIntersection,j.displacementMap=V.displacementMap,j.displacementScale=V.displacementScale,j.displacementBias=V.displacementBias,j.wireframeLinewidth=V.wireframeLinewidth,j.linewidth=V.linewidth,z.isPointLight===!0&&j.isMeshDistanceMaterial===!0){let h=J.properties.get(j);h.light=z}return j}function I(P,V,z,T,j,S){if(P.visible===!1)return;if(P.layers.test(j)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&S===Z6)&&(!P.frustumCulled||P.intersectsFrustum($))){P.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,P.matrixWorld);let b=Q.update(P),d=P.material;if(Array.isArray(d)){let s=b.groups;for(let g=0,t=s.length;g<t;g++){let c=s[g],o=d[c.materialIndex];if(o&&o.visible){let I0=L(P,o,T,S);P.onBeforeShadow(J,P,V,z,b,I0,c),J.renderBufferDirect(z,null,b,I0,P,c),P.onAfterShadow(J,P,V,z,b,I0,c)}}}else if(d.visible){let s=L(P,d,T,S);P.onBeforeShadow(J,P,V,z,b,s,null),J.renderBufferDirect(z,null,b,s,P,null),P.onAfterShadow(J,P,V,z,b,s,null)}}}let y=P.children;for(let b=0,d=y.length;b<d;b++)I(y[b],V,z,T,j,S)}function C(P){P.target.removeEventListener("dispose",C);for(let z in Y){let T=Y[z],j=P.target.uuid;if(j in T)T[j].dispose(),delete T[j]}}}function b1(J,Q){function Z(){let w=!1,i=new _J,Q0=null,W0=new _J(0,0,0,0);return{setMask:function(R0){if(Q0!==R0&&!w)J.colorMask(R0,R0,R0,R0),Q0=R0},setLocked:function(R0){w=R0},setClear:function(R0,L0,_0,G0,e0){if(e0===!0)R0*=G0,L0*=G0,_0*=G0;if(i.set(R0,L0,_0,G0),W0.equals(i)===!1)J.clearColor(R0,L0,_0,G0),W0.copy(i)},reset:function(){w=!1,Q0=null,W0.set(-1,0,0,0)}}}function $(){let w=!1,i=!1,Q0=null,W0=null,R0=null;return{setReversed:function(L0){if(i!==L0){let _0=Q.get("EXT_clip_control");if(L0)_0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.ZERO_TO_ONE_EXT);else _0.clipControlEXT(_0.LOWER_LEFT_EXT,_0.NEGATIVE_ONE_TO_ONE_EXT);i=L0;let G0=R0;R0=null,this.setClear(G0)}},getReversed:function(){return i},setTest:function(L0){if(L0)U0(J.DEPTH_TEST);else n0(J.DEPTH_TEST)},setMask:function(L0){if(Q0!==L0&&!w)J.depthMask(L0),Q0=L0},setFunc:function(L0){if(i)L0=BX[L0];if(W0!==L0){switch(L0){case sU:J.depthFunc(J.NEVER);break;case iU:J.depthFunc(J.ALWAYS);break;case oU:J.depthFunc(J.LESS);break;case XK:J.depthFunc(J.LEQUAL);break;case aU:J.depthFunc(J.EQUAL);break;case rU:J.depthFunc(J.GEQUAL);break;case tU:J.depthFunc(J.GREATER);break;case eU:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}W0=L0}},setLocked:function(L0){w=L0},setClear:function(L0){if(R0!==L0){if(R0=L0,i)L0=1-L0;J.clearDepth(L0)}},reset:function(){w=!1,Q0=null,W0=null,R0=null,i=!1}}}function K(){let w=!1,i=null,Q0=null,W0=null,R0=null,L0=null,_0=null,G0=null,e0=null;return{setTest:function(w0){if(!w)if(w0)U0(J.STENCIL_TEST);else n0(J.STENCIL_TEST)},setMask:function(w0){if(i!==w0&&!w)J.stencilMask(w0),i=w0},setFunc:function(w0,M0,KJ){if(Q0!==w0||W0!==M0||R0!==KJ)J.stencilFunc(w0,M0,KJ),Q0=w0,W0=M0,R0=KJ},setOp:function(w0,M0,KJ){if(L0!==w0||_0!==M0||G0!==KJ)J.stencilOp(w0,M0,KJ),L0=w0,_0=M0,G0=KJ},setLocked:function(w0){w=w0},setClear:function(w0){if(e0!==w0)J.clearStencil(w0),e0=w0},reset:function(){w=!1,i=null,Q0=null,W0=null,R0=null,L0=null,_0=null,G0=null,e0=null}}}let W=new Z,H=new $,U=new K,X={},Y=new WeakMap,G={},N={},E={},q=new WeakMap,F=[],M=null,D=!1,O=null,B=null,L=null,I=null,C=null,P=null,V=null,z=new l0(0,0,0),T=0,j=!1,S=null,h=null,y=null,b=null,d=null,s=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),g=!1,t=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(c)[1]),g=t>=1;else if(c.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),g=t>=2;let o=null,I0={},N0=J.getParameter(J.SCISSOR_BOX),r=J.getParameter(J.VIEWPORT),K0=new _J().fromArray(N0),z0=new _J().fromArray(r);function v0(w,i,Q0,W0){let R0=new Uint8Array(4),L0=J.createTexture();J.bindTexture(w,L0),J.texParameteri(w,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(w,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let _0=0;_0<Q0;_0++)if(w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texImage3D(i,0,J.RGBA,1,1,W0,0,J.RGBA,J.UNSIGNED_BYTE,R0);else J.texImage2D(i+_0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,R0);return L0}let j0={};j0[J.TEXTURE_2D]=v0(J.TEXTURE_2D,J.TEXTURE_2D,1),j0[J.TEXTURE_CUBE_MAP]=v0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),j0[J.TEXTURE_2D_ARRAY]=v0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),j0[J.TEXTURE_3D]=v0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),W.setClear(0,0,0,1),H.setClear(1),U.setClear(0),U0(J.DEPTH_TEST),H.setFunc(XK),x0(!1),y0(WK),U0(J.CULL_FACE),P0(y6);function U0(w){if(G[w]!==!0)J.enable(w),G[w]=!0}function n0(w){if(G[w]!==!1)J.disable(w),G[w]=!1}function o0(w,i){if(w===J.FRAMEBUFFER){if(E[J.DRAW_FRAMEBUFFER]===i&&E[J.READ_FRAMEBUFFER]===i)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,i),E[J.DRAW_FRAMEBUFFER]=i,E[J.READ_FRAMEBUFFER]=i,!0}if(E[w]===i)return!1;return J.bindFramebuffer(w,i),E[w]=i,!0}function g0(w){if(w===J.FRAMEBUFFER)w=J.DRAW_FRAMEBUFFER;return E[w]||null}function XJ(w,i){let Q0=F,W0=!1;if(w){if(Q0=q.get(i),Q0===void 0)Q0=[],q.set(i,Q0);let R0=w.textures;if(Q0.length!==R0.length||Q0[0]!==J.COLOR_ATTACHMENT0){for(let L0=0,_0=R0.length;L0<_0;L0++)Q0[L0]=J.COLOR_ATTACHMENT0+L0;Q0.length=R0.length,W0=!0}}else if(Q0[0]!==J.BACK)Q0[0]=J.BACK,W0=!0;if(W0)J.drawBuffers(Q0)}function J0(w){if(M!==w)return J.useProgram(w),M=w,!0;return!1}let H0={[_7]:J.FUNC_ADD,[TU]:J.FUNC_SUBTRACT,[kU]:J.FUNC_REVERSE_SUBTRACT};H0[SU]=J.MIN,H0[wU]=J.MAX;let Y0={[jU]:J.ZERO,[vU]:J.ONE,[yU]:J.SRC_COLOR,[xU]:J.SRC_ALPHA,[uU]:J.SRC_ALPHA_SATURATE,[pU]:J.DST_COLOR,[hU]:J.DST_ALPHA,[fU]:J.ONE_MINUS_SRC_COLOR,[bU]:J.ONE_MINUS_SRC_ALPHA,[mU]:J.ONE_MINUS_DST_COLOR,[gU]:J.ONE_MINUS_DST_ALPHA,[dU]:J.CONSTANT_COLOR,[lU]:J.ONE_MINUS_CONSTANT_COLOR,[cU]:J.CONSTANT_ALPHA,[nU]:J.ONE_MINUS_CONSTANT_ALPHA};function P0(w,i,Q0,W0,R0,L0,_0,G0,e0,w0){if(w===y6){if(D===!0)n0(J.BLEND),D=!1;return}if(D===!1)U0(J.BLEND),D=!0;if(w!==AU){if(w!==O||w0!==j){if(B!==_7||C!==_7)J.blendEquation(J.FUNC_ADD),B=_7,C=_7;if(w0)switch(w){case XQ:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case YQ:J.blendFunc(J.ONE,J.ONE);break;case HK:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case UK:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:u0("WebGLState: Invalid blending: ",w);break}else switch(w){case XQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case YQ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case HK:u0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case UK:u0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:u0("WebGLState: Invalid blending: ",w);break}L=null,I=null,P=null,V=null,z.set(0,0,0),T=0,O=w,j=w0}return}if(R0=R0||i,L0=L0||Q0,_0=_0||W0,i!==B||R0!==C)J.blendEquationSeparate(H0[i],H0[R0]),B=i,C=R0;if(Q0!==L||W0!==I||L0!==P||_0!==V)J.blendFuncSeparate(Y0[Q0],Y0[W0],Y0[L0],Y0[_0]),L=Q0,I=W0,P=L0,V=_0;if(G0.equals(z)===!1||e0!==T)J.blendColor(G0.r,G0.g,G0.b,e0),z.copy(G0),T=e0;O=w,j=!1}function C0(w,i){w.side===sJ?n0(J.CULL_FACE):U0(J.CULL_FACE);let Q0=w.side===q9;if(i)Q0=!Q0;x0(Q0),w.blending===XQ&&w.transparent===!1?P0(y6):P0(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),H.setFunc(w.depthFunc),H.setTest(w.depthTest),H.setMask(w.depthWrite),W.setMask(w.colorWrite);let W0=w.stencilWrite;if(U.setTest(W0),W0)U.setMask(w.stencilWriteMask),U.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),U.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass);$J(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?U0(J.SAMPLE_ALPHA_TO_COVERAGE):n0(J.SAMPLE_ALPHA_TO_COVERAGE)}function x0(w){if(S!==w){if(w)J.frontFace(J.CW);else J.frontFace(J.CCW);S=w}}function y0(w){if(w!==zU){if(U0(J.CULL_FACE),w!==h)if(w===WK)J.cullFace(J.BACK);else if(w===CU)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else n0(J.CULL_FACE);h=w}function HJ(w){if(w!==y){if(g)J.lineWidth(w);y=w}}function $J(w,i,Q0){if(w){if(U0(J.POLYGON_OFFSET_FILL),b!==i||d!==Q0){if(b=i,d=Q0,H.getReversed())i=-i,Q0=-Q0;J.polygonOffset(i,Q0)}}else n0(J.POLYGON_OFFSET_FILL)}function OJ(w){if(w)U0(J.SCISSOR_TEST);else n0(J.SCISSOR_TEST)}function x(w){if(w===void 0)w=J.TEXTURE0+s-1;if(o!==w)J.activeTexture(w),o=w}function rJ(w,i,Q0){if(Q0===void 0)if(o===null)Q0=J.TEXTURE0+s-1;else Q0=o;let W0=I0[Q0];if(W0===void 0)W0={type:void 0,texture:void 0},I0[Q0]=W0;if(W0.type!==w||W0.texture!==i){if(o!==Q0)J.activeTexture(Q0),o=Q0;J.bindTexture(w,i||j0[w]),W0.type=w,W0.texture=i}}function t0(){let w=I0[o];if(w!==void 0&&w.type!==void 0)J.bindTexture(w.type,null),w.type=void 0,w.texture=void 0}function nJ(){try{J.compressedTexImage2D(...arguments)}catch(w){u0("WebGLState:",w)}}function q0(){try{J.compressedTexImage3D(...arguments)}catch(w){u0("WebGLState:",w)}}function VJ(){try{J.texSubImage2D(...arguments)}catch(w){u0("WebGLState:",w)}}function m0(){try{J.texSubImage3D(...arguments)}catch(w){u0("WebGLState:",w)}}function i0(){try{J.compressedTexSubImage2D(...arguments)}catch(w){u0("WebGLState:",w)}}function tJ(){try{J.compressedTexSubImage3D(...arguments)}catch(w){u0("WebGLState:",w)}}function k(){try{J.texStorage2D(...arguments)}catch(w){u0("WebGLState:",w)}}function _(){try{J.texStorage3D(...arguments)}catch(w){u0("WebGLState:",w)}}function p(){try{J.texImage2D(...arguments)}catch(w){u0("WebGLState:",w)}}function Z0(){try{J.texImage3D(...arguments)}catch(w){u0("WebGLState:",w)}}function e(w){if(N[w]!==void 0)return N[w];else return J.getParameter(w)}function X0(w,i){if(N[w]!==i)J.pixelStorei(w,i),N[w]=i}function F0(w){if(K0.equals(w)===!1)J.scissor(w.x,w.y,w.z,w.w),K0.copy(w)}function n(w){if(z0.equals(w)===!1)J.viewport(w.x,w.y,w.z,w.w),z0.copy(w)}function a(w,i){let Q0=Y.get(i);if(Q0===void 0)Q0=new WeakMap,Y.set(i,Q0);let W0=Q0.get(w);if(W0===void 0)W0=J.getUniformBlockIndex(i,w.name),J.uniformBlockBinding(i,W0,W0),Q0.set(w,W0)}function E0(w,i,Q0){let R0=Y.get(i).get(w);if(X[R0]!==Q0)J.bindBufferBase(J.UNIFORM_BUFFER,R0,Q0),X[R0]=Q0}function b0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),G={},N={},o=null,I0={},E={},X={},q=new WeakMap,F=[],M=null,D=!1,O=null,B=null,L=null,I=null,C=null,P=null,V=null,z=new l0(0,0,0),T=0,j=!1,S=null,h=null,y=null,b=null,d=null,K0.set(0,0,J.canvas.width,J.canvas.height),z0.set(0,0,J.canvas.width,J.canvas.height),W.reset(),H.reset(),U.reset()}return{buffers:{color:W,depth:H,stencil:U},enable:U0,disable:n0,bindFramebuffer:o0,getBoundFramebuffer:g0,drawBuffers:XJ,useProgram:J0,setBlending:P0,setMaterial:C0,setFlipSided:x0,setCullFace:y0,setLineWidth:HJ,setPolygonOffset:$J,setScissorTest:OJ,activeTexture:x,bindTexture:rJ,unbindTexture:t0,compressedTexImage2D:nJ,compressedTexImage3D:q0,texImage2D:p,texImage3D:Z0,pixelStorei:X0,getParameter:e,updateUBOMapping:a,uniformBlockBinding:E0,texStorage2D:k,texStorage3D:_,texSubImage2D:VJ,texSubImage3D:m0,compressedTexSubImage2D:i0,compressedTexSubImage3D:tJ,scissor:F0,viewport:n,reset:b0}}function h1(J,Q,Z,$,K,W,H){let U=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Y=new $0,G=new WeakMap,N=new Set,E,q=new WeakMap,F=new Set,M=new FinalizationRegistry((k)=>F.delete(k)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(k){}function O(k,_){return D?new OffscreenCanvas(k,_):B7("canvas")}function B(k,_,p){let Z0=1,e=tJ(k);if(e.width>p||e.height>p)Z0=p/Math.max(e.width,e.height);if(Z0<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let X0=Math.floor(Z0*e.width),F0=Math.floor(Z0*e.height);if(E===void 0)E=O(X0,F0);let n=_?O(X0,F0):E;return n.width=X0,n.height=F0,n.getContext("2d").drawImage(k,0,0,X0,F0),d0("WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+X0+"x"+F0+")."),n}else{if("data"in k)d0("WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return k}return k}function L(k){if(k.type===h9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return k.generateMipmaps}function I(k){J.generateMipmap(k)}function C(k){if(k.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(k.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(k,_,p,Z0,e,X0=!1){if(k!==null){if(J[k]!==void 0)return J[k];d0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let F0;if(Z0){if(F0=Q.get("EXT_texture_norm16"),!F0)d0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let n=_;if(_===J.RED){if(p===J.FLOAT)n=J.R32F;if(p===J.HALF_FLOAT)n=J.R16F;if(p===J.UNSIGNED_BYTE)n=J.R8;if(p===J.UNSIGNED_SHORT&&F0)n=F0.R16_EXT;if(p===J.SHORT&&F0)n=F0.R16_SNORM_EXT}if(_===J.RED_INTEGER){if(p===J.UNSIGNED_BYTE)n=J.R8UI;if(p===J.UNSIGNED_SHORT)n=J.R16UI;if(p===J.UNSIGNED_INT)n=J.R32UI;if(p===J.BYTE)n=J.R8I;if(p===J.SHORT)n=J.R16I;if(p===J.INT)n=J.R32I}if(_===J.RG){if(p===J.FLOAT)n=J.RG32F;if(p===J.HALF_FLOAT)n=J.RG16F;if(p===J.UNSIGNED_BYTE)n=J.RG8;if(p===J.UNSIGNED_SHORT&&F0)n=F0.RG16_EXT;if(p===J.SHORT&&F0)n=F0.RG16_SNORM_EXT}if(_===J.RG_INTEGER){if(p===J.UNSIGNED_BYTE)n=J.RG8UI;if(p===J.UNSIGNED_SHORT)n=J.RG16UI;if(p===J.UNSIGNED_INT)n=J.RG32UI;if(p===J.BYTE)n=J.RG8I;if(p===J.SHORT)n=J.RG16I;if(p===J.INT)n=J.RG32I}if(_===J.RGB_INTEGER){if(p===J.UNSIGNED_BYTE)n=J.RGB8UI;if(p===J.UNSIGNED_SHORT)n=J.RGB16UI;if(p===J.UNSIGNED_INT)n=J.RGB32UI;if(p===J.BYTE)n=J.RGB8I;if(p===J.SHORT)n=J.RGB16I;if(p===J.INT)n=J.RGB32I}if(_===J.RGBA_INTEGER){if(p===J.UNSIGNED_BYTE)n=J.RGBA8UI;if(p===J.UNSIGNED_SHORT)n=J.RGBA16UI;if(p===J.UNSIGNED_INT)n=J.RGBA32UI;if(p===J.BYTE)n=J.RGBA8I;if(p===J.SHORT)n=J.RGBA16I;if(p===J.INT)n=J.RGBA32I}if(_===J.RGB){if(p===J.UNSIGNED_SHORT&&F0)n=F0.RGB16_EXT;if(p===J.SHORT&&F0)n=F0.RGB16_SNORM_EXT;if(p===J.UNSIGNED_INT_5_9_9_9_REV)n=J.RGB9_E5;if(p===J.UNSIGNED_INT_10F_11F_11F_REV)n=J.R11F_G11F_B10F}if(_===J.RGBA){let a=X0?JW:GJ.getTransfer(e);if(p===J.FLOAT)n=J.RGBA32F;if(p===J.HALF_FLOAT)n=J.RGBA16F;if(p===J.UNSIGNED_BYTE)n=a===PJ?J.SRGB8_ALPHA8:J.RGBA8;if(p===J.UNSIGNED_SHORT&&F0)n=F0.RGBA16_EXT;if(p===J.SHORT&&F0)n=F0.RGBA16_SNORM_EXT;if(p===J.UNSIGNED_SHORT_4_4_4_4)n=J.RGBA4;if(p===J.UNSIGNED_SHORT_5_5_5_1)n=J.RGB5_A1}if(n===J.R16F||n===J.R32F||n===J.RG16F||n===J.RG32F||n===J.RGBA16F||n===J.RGBA32F)Q.get("EXT_color_buffer_float");return n}function V(k,_){let p;if(k){if(_===null||_===W6||_===x6)p=J.DEPTH24_STENCIL8;else if(_===h9)p=J.DEPTH32F_STENCIL8;else if(_===qQ)p=J.DEPTH24_STENCIL8,d0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(_===null||_===W6||_===x6)p=J.DEPTH_COMPONENT24;else if(_===h9)p=J.DEPTH_COMPONENT32F;else if(_===qQ)p=J.DEPTH_COMPONENT16;return p}function z(k,_){if(L(k)===!0||k.isFramebufferTexture&&k.minFilter!==S9&&k.minFilter!==b9)return Math.log2(Math.max(_.width,_.height))+1;else if(k.mipmaps.length>0)return k.mipmaps.length;else if(k.isCompressedTexture&&Array.isArray(k.image))return _.mipmaps.length;else return 1}function T(k){let _=new WeakRef(k);$.get(k).__ref=_,F.add(_),M.register(k,_,_)}function j(k){let _=$.get(k).__ref;if(_===void 0)return;F.delete(_),M.unregister(_)}function S(k){y(k.target)}function h(k){b(k.target)}function y(k){if(k.removeEventListener("dispose",S),j(k),s(k),k.isVideoTexture)G.delete(k);if(k.isHTMLTexture)N.delete(k)}function b(k){k.removeEventListener("dispose",h),j(k),t(k)}function d(){for(let k of F){let _=k.deref();if(_===void 0)continue;if(_.isRenderTarget===!0)b(_);else y(_)}F.clear(),N.clear()}function s(k){let _=$.get(k);if(_.__webglInit===void 0)return;let p=k.source,Z0=q.get(p);if(Z0){let e=Z0[_.__cacheKey];if(e.usedTimes--,e.usedTimes===0)g(k);if(Object.keys(Z0).length===0)q.delete(p)}$.remove(k)}function g(k){let _=$.get(k);J.deleteTexture(_.__webglTexture);let p=k.source,Z0=q.get(p);delete Z0[_.__cacheKey],H.memory.textures--}function t(k){let _=$.get(k);if(_.__depthDisposeCallback)_.__depthDisposeCallback();let p=k.depthTexture;if(p&&p.renderTarget===k)y(p);if(k.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(_.__webglFramebuffer[e]))for(let X0=0;X0<_.__webglFramebuffer[e].length;X0++)J.deleteFramebuffer(_.__webglFramebuffer[e][X0]);else J.deleteFramebuffer(_.__webglFramebuffer[e]);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer[e])}else{if(Array.isArray(_.__webglFramebuffer))for(let e=0;e<_.__webglFramebuffer.length;e++)J.deleteFramebuffer(_.__webglFramebuffer[e]);else J.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer)J.deleteRenderbuffer(_.__webglDepthbuffer);if(_.__webglMultisampledFramebuffer)J.deleteFramebuffer(_.__webglMultisampledFramebuffer);if(_.__webglColorRenderbuffer){for(let e=0;e<_.__webglColorRenderbuffer.length;e++)if(_.__webglColorRenderbuffer[e])J.deleteRenderbuffer(_.__webglColorRenderbuffer[e])}if(_.__webglDepthRenderbuffer)J.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let Z0=k.textures;for(let e=0,X0=Z0.length;e<X0;e++){let F0=$.get(Z0[e]);if(F0.__webglTexture)J.deleteTexture(F0.__webglTexture),H.memory.textures--;$.remove(Z0[e])}$.remove(k)}let c=0;function o(){c=0}function I0(){return c}function N0(k){c=k}function r(){let k=c;if(k>=K.maxTextures)d0("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+K.maxTextures);return c+=1,k}function K0(k){let _=[];return _.push(k.wrapS),_.push(k.wrapT),_.push(k.wrapR||0),_.push(k.magFilter),_.push(k.minFilter),_.push(k.anisotropy),_.push(k.internalFormat),_.push(k.format),_.push(k.type),_.push(k.generateMipmaps),_.push(k.mipmapsAutoUpdate),_.push(k.premultiplyAlpha),_.push(k.flipY),_.push(k.unpackAlignment),_.push(k.colorSpace),_.join()}function z0(k,_){let p=$.get(k);if(k.isVideoTexture)m0(k);if(k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&p.__version!==k.version){let Z0=k.image;if(Z0===null)d0("WebGLRenderer: Texture marked for update but no image data found.");else if(Z0.complete===!1)d0("WebGLRenderer: Texture marked for update but image is incomplete");else{P0(p,k,_);return}}else if(k.isExternalTexture)p.__webglTexture=k.sourceTexture?k.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,p.__webglTexture,J.TEXTURE0+_)}function v0(k,_){let p=$.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&p.__version!==k.version){P0(p,k,_);return}else if(k.isExternalTexture)p.__webglTexture=k.sourceTexture?k.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D_ARRAY,p.__webglTexture,J.TEXTURE0+_)}function j0(k,_){let p=$.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&p.__version!==k.version){P0(p,k,_);return}Z.bindTexture(J.TEXTURE_3D,p.__webglTexture,J.TEXTURE0+_)}function U0(k,_){let p=$.get(k);if(k.version>0&&p.__version!==k.version){C0(p,k,_);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,p.__webglTexture,J.TEXTURE0+_)}let n0={[A7]:J.REPEAT,[BZ]:J.CLAMP_TO_EDGE,[$X]:J.MIRRORED_REPEAT},o0={[S9]:J.NEAREST,[IZ]:J.NEAREST_MIPMAP_NEAREST,[DK]:J.NEAREST_MIPMAP_LINEAR,[b9]:J.LINEAR,[KX]:J.LINEAR_MIPMAP_NEAREST,[K6]:J.LINEAR_MIPMAP_LINEAR},g0={[qX]:J.NEVER,[$W]:J.ALWAYS,[FX]:J.LESS,[QW]:J.LEQUAL,[DX]:J.EQUAL,[ZW]:J.GEQUAL,[OX]:J.GREATER,[RX]:J.NOTEQUAL};function XJ(k,_){let{magFilter:p,minFilter:Z0}=_;if(_.type===h9&&_.format!==b6&&_.format!==y8&&Q.has("OES_texture_float_linear")===!1){if(p!==S9||Z0!==S9&&Z0!==IZ)x9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");p=S9,Z0=Z0!==S9&&Z0!==b9&&_.mipmaps.length>0?IZ:S9}if(J.texParameteri(k,J.TEXTURE_WRAP_S,n0[_.wrapS]),J.texParameteri(k,J.TEXTURE_WRAP_T,n0[_.wrapT]),k===J.TEXTURE_3D||k===J.TEXTURE_2D_ARRAY)J.texParameteri(k,J.TEXTURE_WRAP_R,n0[_.wrapR]);if(J.texParameteri(k,J.TEXTURE_MAG_FILTER,o0[p]),J.texParameteri(k,J.TEXTURE_MIN_FILTER,o0[Z0]),_.compareFunction)J.texParameteri(k,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(k,J.TEXTURE_COMPARE_FUNC,g0[_.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===S9)return;if(_.minFilter!==DK&&_.minFilter!==K6)return;if(_.type===h9&&Q.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||$.get(_).__currentAnisotropy){let e=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(k,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,K.getMaxAnisotropy())),$.get(_).__currentAnisotropy=_.anisotropy}}}function J0(k,_){let p=!1;if(k.__webglInit===void 0)k.__webglInit=!0,_.addEventListener("dispose",S),T(_);let Z0=_.source,e=q.get(Z0);if(e===void 0)e={},q.set(Z0,e);let X0=K0(_);if(X0!==k.__cacheKey){if(e[X0]===void 0)e[X0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,p=!0;e[X0].usedTimes++;let F0=e[k.__cacheKey];if(F0!==void 0){if(e[k.__cacheKey].usedTimes--,F0.usedTimes===0)g(_)}k.__cacheKey=X0,k.__webglTexture=e[X0].texture}return p}function H0(k,_,p){return Math.floor(Math.floor(k/p)/_)}function Y0(k,_,p,Z0){let X0=k.updateRanges;if(X0.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,_.width,_.height,p,Z0,_.data);else{X0.sort((b0,w)=>b0.start-w.start);let F0=0;for(let b0=1;b0<X0.length;b0++){let w=X0[F0],i=X0[b0],Q0=w.start+w.count,W0=H0(i.start,_.width,4),R0=H0(w.start,_.width,4);if(i.start<=Q0+1&&W0===R0&&H0(i.start+i.count-1,_.width,4)===W0)w.count=Math.max(w.count,i.start+i.count-w.start);else++F0,X0[F0]=i}X0.length=F0+1;let n=Z.getParameter(J.UNPACK_ROW_LENGTH),a=Z.getParameter(J.UNPACK_SKIP_PIXELS),E0=Z.getParameter(J.UNPACK_SKIP_ROWS);Z.pixelStorei(J.UNPACK_ROW_LENGTH,_.width);for(let b0=0,w=X0.length;b0<w;b0++){let i=X0[b0],Q0=Math.floor(i.start/4),W0=Math.ceil(i.count/4),R0=Q0%_.width,L0=Math.floor(Q0/_.width),_0=W0,G0=1;Z.pixelStorei(J.UNPACK_SKIP_PIXELS,R0),Z.pixelStorei(J.UNPACK_SKIP_ROWS,L0),Z.texSubImage2D(J.TEXTURE_2D,0,R0,L0,_0,1,p,Z0,_.data)}k.clearUpdateRanges(),Z.pixelStorei(J.UNPACK_ROW_LENGTH,n),Z.pixelStorei(J.UNPACK_SKIP_PIXELS,a),Z.pixelStorei(J.UNPACK_SKIP_ROWS,E0)}}function P0(k,_,p){let Z0=J.TEXTURE_2D;if(_.isDataArrayTexture||_.isCompressedArrayTexture)Z0=J.TEXTURE_2D_ARRAY;if(_.isData3DTexture)Z0=J.TEXTURE_3D;let e=J0(k,_),X0=_.source;Z.bindTexture(Z0,k.__webglTexture,J.TEXTURE0+p);let F0=$.get(X0);if(X0.version!==F0.__version||e===!0){if(Z.activeTexture(J.TEXTURE0+p),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let G0=GJ.getPrimaries(GJ.workingColorSpace),e0=_.colorSpace===f8?null:GJ.getPrimaries(_.colorSpace),w0=_.colorSpace===f8||G0===e0?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,w0)}Z.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment);let a=B(_.image,!1,K.maxTextureSize);a=i0(_,a);let E0=W.convert(_.format,_.colorSpace),b0=W.convert(_.type),w=P(_.internalFormat,E0,b0,_.normalized,_.colorSpace,_.isVideoTexture);XJ(Z0,_);let i,Q0=_.mipmaps,W0=_.isVideoTexture!==!0,R0=F0.__version===void 0||e===!0,L0=X0.dataReady,_0=z(_,a);if(_.isDepthTexture){if(w=V(_.format===y8,_.type),R0)if(W0)Z.texStorage2D(J.TEXTURE_2D,1,w,a.width,a.height);else Z.texImage2D(J.TEXTURE_2D,0,w,a.width,a.height,0,E0,b0,null)}else if(_.isDataTexture)if(Q0.length>0){if(W0&&R0)Z.texStorage2D(J.TEXTURE_2D,_0,w,Q0[0].width,Q0[0].height);for(let G0=0,e0=Q0.length;G0<e0;G0++)if(i=Q0[G0],W0){if(L0)Z.texSubImage2D(J.TEXTURE_2D,G0,0,0,i.width,i.height,E0,b0,i.data)}else Z.texImage2D(J.TEXTURE_2D,G0,w,i.width,i.height,0,E0,b0,i.data);_.generateMipmaps=!1}else if(W0){if(R0)Z.texStorage2D(J.TEXTURE_2D,_0,w,a.width,a.height);if(L0)Y0(_,a,E0,b0)}else Z.texImage2D(J.TEXTURE_2D,0,w,a.width,a.height,0,E0,b0,a.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){if(W0&&R0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,_0,w,Q0[0].width,Q0[0].height,a.depth);for(let G0=0,e0=Q0.length;G0<e0;G0++)if(i=Q0[G0],_.format!==v8)if(E0!==null)if(W0){if(L0)if(_.layerUpdates.size>0){let w0=gW(i.width,i.height,_.format,_.type);for(let M0 of _.layerUpdates){let KJ=i.data.subarray(M0*w0/i.data.BYTES_PER_ELEMENT,(M0+1)*w0/i.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,M0,i.width,i.height,1,E0,KJ)}}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,i.width,i.height,a.depth,E0,i.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,G0,w,i.width,i.height,a.depth,0,i.data,0,0);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(L0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,G0,0,0,0,i.width,i.height,a.depth,E0,b0,i.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,G0,w,i.width,i.height,a.depth,0,E0,b0,i.data);if(_.layerUpdates.size>0)_.clearLayerUpdates()}else{if(W0&&R0)Z.texStorage2D(J.TEXTURE_2D,_0,w,Q0[0].width,Q0[0].height);for(let G0=0,e0=Q0.length;G0<e0;G0++)if(i=Q0[G0],_.format!==v8)if(E0!==null)if(W0){if(L0)Z.compressedTexSubImage2D(J.TEXTURE_2D,G0,0,0,i.width,i.height,E0,i.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,G0,w,i.width,i.height,0,i.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(L0)Z.texSubImage2D(J.TEXTURE_2D,G0,0,0,i.width,i.height,E0,b0,i.data)}else Z.texImage2D(J.TEXTURE_2D,G0,w,i.width,i.height,0,E0,b0,i.data)}else if(_.isDataArrayTexture)if(W0){if(R0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,_0,w,a.width,a.height,a.depth);if(L0)if(_.layerUpdates.size>0){let G0=gW(a.width,a.height,_.format,_.type);for(let e0 of _.layerUpdates){let w0=a.data.subarray(e0*G0/a.data.BYTES_PER_ELEMENT,(e0+1)*G0/a.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,e0,a.width,a.height,1,E0,b0,w0)}_.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,a.width,a.height,a.depth,E0,b0,a.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,w,a.width,a.height,a.depth,0,E0,b0,a.data);else if(_.isData3DTexture)if(W0){if(R0)Z.texStorage3D(J.TEXTURE_3D,_0,w,a.width,a.height,a.depth);if(L0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,a.width,a.height,a.depth,E0,b0,a.data)}else Z.texImage3D(J.TEXTURE_3D,0,w,a.width,a.height,a.depth,0,E0,b0,a.data);else if(_.isFramebufferTexture){if(R0)if(W0)Z.texStorage2D(J.TEXTURE_2D,_0,w,a.width,a.height);else{let{width:G0,height:e0}=a;for(let w0=0;w0<_0;w0++)Z.texImage2D(J.TEXTURE_2D,w0,w,G0,e0,0,E0,b0,null),G0>>=1,e0>>=1}}else if(_.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let G0=J.canvas;if(G0.getAttribute("content")!=="drawable")G0.setAttribute("content","drawable");if(!a.hasAttribute("drawable"))a.setAttribute("drawable","");if(a.parentNode!==G0){G0.appendChild(a),N.add(_),G0.onpaint=(KJ)=>{let iJ=KJ.changedElements;for(let y9 of N)if(iJ.includes(y9.image))y9.needsUpdate=!0},G0.requestPaint();return}let e0;try{e0=G0.getElementImageDefaultSize(a)}catch(KJ){if(KJ.name!=="InvalidStateError")throw KJ;G0.requestPaint();return}let w0=Math.ceil(e0.width),M0=Math.ceil(e0.height);if(w0===0||M0===0)return;if(R0||k.__width!==w0||k.__height!==M0)Z.texImage2D(J.TEXTURE_2D,0,J.RGBA8,w0,M0,0,J.RGBA,J.UNSIGNED_BYTE,null),k.__width=w0,k.__height=M0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,a,{width:w0,height:M0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(Q0.length>0){if(W0&&R0){let G0=tJ(Q0[0]);Z.texStorage2D(J.TEXTURE_2D,_0,w,G0.width,G0.height)}for(let G0=0,e0=Q0.length;G0<e0;G0++)if(i=Q0[G0],W0){if(L0)Z.texSubImage2D(J.TEXTURE_2D,G0,0,0,E0,b0,i)}else Z.texImage2D(J.TEXTURE_2D,G0,w,E0,b0,i);_.generateMipmaps=!1}else if(W0){if(R0){let G0=tJ(a);Z.texStorage2D(J.TEXTURE_2D,_0,w,G0.width,G0.height)}if(L0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,E0,b0,a)}else Z.texImage2D(J.TEXTURE_2D,0,w,E0,b0,a);if(L(_)&&_.mipmapsAutoUpdate===!0)I(Z0);if(F0.__version=X0.version,_.onUpdate)_.onUpdate(_)}k.__version=_.version}function C0(k,_,p){if(_.image.length!==6)return;let Z0=J0(k,_),e=_.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,k.__webglTexture,J.TEXTURE0+p);let X0=$.get(e);if(e.version!==X0.__version||Z0===!0){Z.activeTexture(J.TEXTURE0+p);let F0=GJ.getPrimaries(GJ.workingColorSpace),n=_.colorSpace===f8?null:GJ.getPrimaries(_.colorSpace),a=_.colorSpace===f8||F0===n?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,_.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),Z.pixelStorei(J.UNPACK_ALIGNMENT,_.unpackAlignment),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,a);let E0=_.isCompressedTexture||_.image[0].isCompressedTexture,b0=_.image[0]&&_.image[0].isDataTexture,w=[];for(let M0=0;M0<6;M0++){if(!E0&&!b0)w[M0]=B(_.image[M0],!0,K.maxCubemapSize);else w[M0]=b0?_.image[M0].image:_.image[M0];w[M0]=i0(_,w[M0])}let i=w[0],Q0=W.convert(_.format,_.colorSpace),W0=W.convert(_.type),R0=P(_.internalFormat,Q0,W0,_.normalized,_.colorSpace),L0=_.isVideoTexture!==!0,_0=X0.__version===void 0||Z0===!0,G0=e.dataReady,e0=z(_,i);XJ(J.TEXTURE_CUBE_MAP,_);let w0;if(_.isDepthTexture){if(R0=V(_.format===y8,_.type),_0)if(L0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,1,R0,i.width,i.height);else for(let M0=0;M0<6;M0++)Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,R0,i.width,i.height,0,Q0,W0,null)}else if(E0){if(L0&&_0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,e0,R0,i.width,i.height);for(let M0=0;M0<6;M0++){w0=w[M0].mipmaps;for(let KJ=0;KJ<w0.length;KJ++){let iJ=w0[KJ];if(_.format!==v8)if(Q0!==null)if(L0){if(G0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,KJ,0,0,iJ.width,iJ.height,Q0,iJ.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,KJ,R0,iJ.width,iJ.height,0,iJ.data);else d0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(L0){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,KJ,0,0,iJ.width,iJ.height,Q0,W0,iJ.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,KJ,R0,iJ.width,iJ.height,0,Q0,W0,iJ.data)}}}else{if(w0=_.mipmaps,L0&&_0){if(w0.length>0)e0++;let M0=tJ(w[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,e0,R0,M0.width,M0.height)}for(let M0=0;M0<6;M0++)if(b0){if(L0){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,0,0,w[M0].width,w[M0].height,Q0,W0,w[M0].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,R0,w[M0].width,w[M0].height,0,Q0,W0,w[M0].data);for(let KJ=0;KJ<w0.length;KJ++){let y9=w0[KJ].image[M0].image;if(L0){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,KJ+1,0,0,y9.width,y9.height,Q0,W0,y9.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,KJ+1,R0,y9.width,y9.height,0,Q0,W0,y9.data)}}else{if(L0){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,0,0,Q0,W0,w[M0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,0,R0,Q0,W0,w[M0]);for(let KJ=0;KJ<w0.length;KJ++){let iJ=w0[KJ];if(L0){if(G0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,KJ+1,0,0,Q0,W0,iJ.image[M0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+M0,KJ+1,R0,Q0,W0,iJ.image[M0])}}}if(L(_)&&_.mipmapsAutoUpdate===!0)I(J.TEXTURE_CUBE_MAP);if(X0.__version=e.version,_.onUpdate)_.onUpdate(_)}k.__version=_.version}function x0(k,_,p,Z0,e,X0){let F0=W.convert(p.format,p.colorSpace),n=W.convert(p.type),a=P(p.internalFormat,F0,n,p.normalized,p.colorSpace),E0=$.get(_),b0=$.get(p);if(b0.__renderTarget=_,!E0.__hasExternalTextures){let w=Math.max(1,_.width>>X0),i=Math.max(1,_.height>>X0);if(e===J.TEXTURE_3D||e===J.TEXTURE_2D_ARRAY)Z.texImage3D(e,X0,a,w,i,_.depth,0,F0,n,null);else Z.texImage2D(e,X0,a,w,i,0,F0,n,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,k),VJ(_))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Z0,e,b0.__webglTexture,0,q0(_));else if(e===J.TEXTURE_2D||e>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&e<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Z0,e,b0.__webglTexture,X0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function y0(k,_,p){if(J.bindRenderbuffer(J.RENDERBUFFER,k),_.depthBuffer){let Z0=_.depthTexture,e=Z0&&Z0.isDepthTexture?Z0.type:null,X0=V(_.stencilBuffer,e),F0=_.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(VJ(_))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(_),X0,_.width,_.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(_),X0,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,X0,_.width,_.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,F0,J.RENDERBUFFER,k)}else{let Z0=_.textures;for(let e=0;e<Z0.length;e++){let X0=Z0[e],F0=W.convert(X0.format,X0.colorSpace),n=W.convert(X0.type),a=P(X0.internalFormat,F0,n,X0.normalized,X0.colorSpace);if(VJ(_))U.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,q0(_),a,_.width,_.height);else if(p)J.renderbufferStorageMultisample(J.RENDERBUFFER,q0(_),a,_.width,_.height);else J.renderbufferStorage(J.RENDERBUFFER,a,_.width,_.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function HJ(k,_,p){let Z0=_.isWebGLCubeRenderTarget===!0;if(Z.bindFramebuffer(J.FRAMEBUFFER,k),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let e=$.get(_.depthTexture);e.__renderTarget=_;let X0=Z0?_.depthTexture.image[0]:_.depthTexture.image;if(!e.__webglTexture||X0.width!==_.width||X0.height!==_.height)X0.width=_.width,X0.height=_.height,_.depthTexture.needsUpdate=!0;if(Z0)U0(_.depthTexture,0);else z0(_.depthTexture,0);let F0=e.__webglTexture,n=q0(_),a=Z0?J.TEXTURE_CUBE_MAP_POSITIVE_X+p:J.TEXTURE_2D,E0=_.depthTexture.format===y8?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(_.depthTexture.format===b6)if(VJ(_))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,E0,a,F0,0,n);else J.framebufferTexture2D(J.FRAMEBUFFER,E0,a,F0,0);else if(_.depthTexture.format===y8)if(VJ(_))U.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,E0,a,F0,0,n);else J.framebufferTexture2D(J.FRAMEBUFFER,E0,a,F0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $J(k){let _=$.get(k),p=k.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==k.depthTexture){let Z0=k.depthTexture;if(_.__depthDisposeCallback)_.__depthDisposeCallback();if(Z0){let e=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z0.removeEventListener("dispose",e)};Z0.addEventListener("dispose",e),_.__depthDisposeCallback=e}_.__boundDepthTexture=Z0}if(k.depthTexture&&!_.__autoAllocateDepthBuffer)if(p)for(let Z0=0;Z0<6;Z0++)HJ(_.__webglFramebuffer[Z0],k,Z0);else if(k.texture.mipmaps.length>0)HJ(_.__webglFramebuffer[0],k,0);else HJ(_.__webglFramebuffer,k,0);else if(p){_.__webglDepthbuffer=[];for(let Z0=0;Z0<6;Z0++)if(Z.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[Z0]),_.__webglDepthbuffer[Z0]===void 0)_.__webglDepthbuffer[Z0]=J.createRenderbuffer(),y0(_.__webglDepthbuffer[Z0],k,!1);else{let e=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=_.__webglDepthbuffer[Z0];J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,X0)}}else{if(k.texture.mipmaps.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,_.__webglFramebuffer);if(_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=J.createRenderbuffer(),y0(_.__webglDepthbuffer,k,!1);else{let e=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,X0=_.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,X0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,X0)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function OJ(k,_,p){let Z0=$.get(k);if(_!==void 0)x0(Z0.__webglFramebuffer,k,k.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(p!==void 0)$J(k)}function x(k){let _=k.texture,p=$.get(k),Z0=$.get(_);k.addEventListener("dispose",h),T(k);let e=k.textures,X0=k.isWebGLCubeRenderTarget===!0,F0=e.length>1;if(!F0){if(Z0.__webglTexture===void 0)Z0.__webglTexture=J.createTexture();Z0.__version=_.version,H.memory.textures++}if(X0){p.__webglFramebuffer=[];for(let n=0;n<6;n++)if(_.mipmaps.length>0){p.__webglFramebuffer[n]=[];for(let a=0;a<_.mipmaps.length;a++)p.__webglFramebuffer[n][a]=J.createFramebuffer()}else p.__webglFramebuffer[n]=J.createFramebuffer()}else{if(_.mipmaps.length>0){p.__webglFramebuffer=[];for(let n=0;n<_.mipmaps.length;n++)p.__webglFramebuffer[n]=J.createFramebuffer()}else p.__webglFramebuffer=J.createFramebuffer();if(F0)for(let n=0,a=e.length;n<a;n++){let E0=$.get(e[n]);if(E0.__webglTexture===void 0)E0.__webglTexture=J.createTexture(),H.memory.textures++}if(k.samples>0&&VJ(k)===!1){p.__webglMultisampledFramebuffer=J.createFramebuffer(),p.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,p.__webglMultisampledFramebuffer);for(let n=0;n<e.length;n++){let a=e[n];p.__webglColorRenderbuffer[n]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,p.__webglColorRenderbuffer[n]);let E0=W.convert(a.format,a.colorSpace),b0=W.convert(a.type),w=P(a.internalFormat,E0,b0,a.normalized,a.colorSpace,k.isXRRenderTarget===!0),i=q0(k);J.renderbufferStorageMultisample(J.RENDERBUFFER,i,w,k.width,k.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+n,J.RENDERBUFFER,p.__webglColorRenderbuffer[n])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),k.depthBuffer)p.__webglDepthRenderbuffer=J.createRenderbuffer(),y0(p.__webglDepthRenderbuffer,k,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(X0){Z.bindTexture(J.TEXTURE_CUBE_MAP,Z0.__webglTexture),XJ(J.TEXTURE_CUBE_MAP,_);for(let n=0;n<6;n++)if(_.mipmaps.length>0)for(let a=0;a<_.mipmaps.length;a++)x0(p.__webglFramebuffer[n][a],k,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else x0(p.__webglFramebuffer[n],k,_,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);if(L(_))I(J.TEXTURE_CUBE_MAP);else if(_.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);Z.unbindTexture()}else if(F0){for(let n=0,a=e.length;n<a;n++){let E0=e[n],b0=$.get(E0),w=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)w=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(w,b0.__webglTexture),XJ(w,E0),x0(p.__webglFramebuffer,k,E0,J.COLOR_ATTACHMENT0+n,w,0),L(E0))I(w)}Z.unbindTexture()}else{let n=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)n=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(n,Z0.__webglTexture),XJ(n,_),_.mipmaps.length>0)for(let a=0;a<_.mipmaps.length;a++)x0(p.__webglFramebuffer[a],k,_,J.COLOR_ATTACHMENT0,n,a);else x0(p.__webglFramebuffer,k,_,J.COLOR_ATTACHMENT0,n,0);if(L(_))I(n);else if(_.mipmaps.length>0)J.texParameteri(n,J.TEXTURE_MAX_LEVEL,_.mipmaps.length-1);Z.unbindTexture()}if(k.depthBuffer)$J(k)}function rJ(k){let _=k.textures;for(let p=0,Z0=_.length;p<Z0;p++){let e=_[p];if(L(e)&&e.mipmapsAutoUpdate===!0){let X0=C(k),F0=$.get(e).__webglTexture;Z.bindTexture(X0,F0),I(X0),Z.unbindTexture()}}}let t0=[];function nJ(k){if(k.samples>0){if(VJ(k)===!1){let{textures:_,width:p,height:Z0}=k,e=J.COLOR_BUFFER_BIT,X0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=$.get(k),n=_.length>1;if(n)for(let E0=0;E0<_.length;E0++)Z.bindFramebuffer(J.FRAMEBUFFER,F0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,F0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.TEXTURE_2D,null,0);if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,F0.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,F0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,F0.__webglFramebuffer);for(let E0=0;E0<_.length;E0++){if(k.resolveDepthBuffer){if(k.depthBuffer)e|=J.DEPTH_BUFFER_BIT;if(k.stencilBuffer&&k.resolveStencilBuffer)e|=J.STENCIL_BUFFER_BIT}if(n){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,F0.__webglColorRenderbuffer[E0]);let b0=$.get(_[E0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,b0,0)}if(J.blitFramebuffer(0,0,p,Z0,0,0,p,Z0,e,J.NEAREST),X===!0){if(t0.length=0,t0.push(J.COLOR_ATTACHMENT0+E0),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1)t0.push(X0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,t0)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),n)for(let E0=0;E0<_.length;E0++){Z.bindFramebuffer(J.FRAMEBUFFER,F0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.RENDERBUFFER,F0.__webglColorRenderbuffer[E0]);let b0=$.get(_[E0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,F0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+E0,J.TEXTURE_2D,b0,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,F0.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&X){let _=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[_])}}}function q0(k){return Math.min(K.maxSamples,k.samples)}function VJ(k){let _=$.get(k);return k.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function m0(k){let _=H.render.frame;if(G.get(k)!==_)G.set(k,_),k.update()}function i0(k,_){let{colorSpace:p,format:Z0,type:e}=k;if(k.isCompressedTexture===!0||k.isVideoTexture===!0)return _;if(p!==eK&&p!==f8)if(GJ.getTransfer(p)===PJ){if(Z0!==v8||e!==$8)d0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else u0("WebGLTextures: Unsupported texture color space:",p);return _}function tJ(k){if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement)Y.width=k.naturalWidth||k.width,Y.height=k.naturalHeight||k.height;else if(typeof VideoFrame<"u"&&k instanceof VideoFrame)Y.width=k.displayWidth,Y.height=k.displayHeight;else Y.width=k.width,Y.height=k.height;return Y}this.allocateTextureUnit=r,this.resetTextureUnits=o,this.getTextureUnits=I0,this.setTextureUnits=N0,this.setTexture2D=z0,this.setTexture2DArray=v0,this.setTexture3D=j0,this.setTextureCube=U0,this.rebindTextures=OJ,this.setupRenderTarget=x,this.updateRenderTargetMipmap=rJ,this.updateMultisampleRenderTarget=nJ,this.setupDepthRenderbuffer=$J,this.setupFrameBufferTexture=x0,this.useMultisampledRTT=VJ,this.dispose=d}function g1(J,Q){function Z($,K=f8){let W,H=GJ.getTransfer(K);if($===$8)return J.UNSIGNED_BYTE;if($===RK)return J.UNSIGNED_SHORT_4_4_4_4;if($===MK)return J.UNSIGNED_SHORT_5_5_5_1;if($===UX)return J.UNSIGNED_INT_5_9_9_9_REV;if($===XX)return J.UNSIGNED_INT_10F_11F_11F_REV;if($===WX)return J.BYTE;if($===HX)return J.SHORT;if($===qQ)return J.UNSIGNED_SHORT;if($===OK)return J.INT;if($===W6)return J.UNSIGNED_INT;if($===h9)return J.FLOAT;if($===g9)return J.HALF_FLOAT;if($===YX)return J.ALPHA;if($===GX)return J.RGB;if($===v8)return J.RGBA;if($===b6)return J.DEPTH_COMPONENT;if($===y8)return J.DEPTH_STENCIL;if($===EX)return J.RED;if($===VK)return J.RED_INTEGER;if($===h6)return J.RG;if($===LK)return J.RG_INTEGER;if($===BK)return J.RGBA_INTEGER;if($===PZ||$===zZ||$===CZ||$===_Z)if(H===PJ)if(W=Q.get("WEBGL_compressed_texture_s3tc_srgb"),W!==null){if($===PZ)return W.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===zZ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===CZ)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===_Z)return W.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(W=Q.get("WEBGL_compressed_texture_s3tc"),W!==null){if($===PZ)return W.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===zZ)return W.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===CZ)return W.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===_Z)return W.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===IK||$===PK||$===zK||$===CK)if(W=Q.get("WEBGL_compressed_texture_pvrtc"),W!==null){if($===IK)return W.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===PK)return W.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===zK)return W.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===CK)return W.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===_K||$===AK||$===TK||$===kK||$===SK||$===AZ||$===wK)if(W=Q.get("WEBGL_compressed_texture_etc"),W!==null){if($===_K||$===AK)return H===PJ?W.COMPRESSED_SRGB8_ETC2:W.COMPRESSED_RGB8_ETC2;if($===TK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:W.COMPRESSED_RGBA8_ETC2_EAC;if($===kK)return W.COMPRESSED_R11_EAC;if($===SK)return W.COMPRESSED_SIGNED_R11_EAC;if($===AZ)return W.COMPRESSED_RG11_EAC;if($===wK)return W.COMPRESSED_SIGNED_RG11_EAC}else return null;if($===jK||$===vK||$===yK||$===fK||$===xK||$===bK||$===hK||$===gK||$===pK||$===mK||$===uK||$===dK||$===lK||$===cK)if(W=Q.get("WEBGL_compressed_texture_astc"),W!==null){if($===jK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:W.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===vK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:W.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===yK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:W.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===fK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:W.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===xK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:W.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===bK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:W.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===hK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:W.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===gK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:W.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===pK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:W.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===mK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:W.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===uK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:W.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===dK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:W.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===lK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:W.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===cK)return H===PJ?W.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:W.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===nK||$===sK||$===iK)if(W=Q.get("EXT_texture_compression_bptc"),W!==null){if($===nK)return H===PJ?W.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:W.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===sK)return W.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===iK)return W.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===oK||$===aK||$===TZ||$===rK)if(W=Q.get("EXT_texture_compression_rgtc"),W!==null){if($===oK)return W.COMPRESSED_RED_RGTC1_EXT;if($===aK)return W.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===TZ)return W.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===rK)return W.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===x6)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Z}}var p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`;class LY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new yZ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new H8({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new SJ(new gJ(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class BY extends x8{constructor(J,Q){super();let Z=this,$=null,K=1,W=null,H="local-floor",U=1,X=null,Y=null,G=null,N=null,E=null,q=null,F=typeof XRWebGLBinding<"u",M=new LY,D={},O=Q.getContextAttributes(),B=null,L=null,I=[],C=[],P=new $0,V=null,z=null,T=new xJ;T.viewport=new _J;let j=new xJ;j.viewport=new _J;let S=[T,j],h=new xW,y=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(r){let K0=I[r];if(K0===void 0)K0=new RQ,I[r]=K0;return K0.getTargetRaySpace()},this.getControllerGrip=function(r){let K0=I[r];if(K0===void 0)K0=new RQ,I[r]=K0;return K0.getGripSpace()},this.getHand=function(r){let K0=I[r];if(K0===void 0)K0=new RQ,I[r]=K0;return K0.getHandSpace()};function d(r){let K0=C.indexOf(r.inputSource);if(K0===-1)return;let z0=I[K0];if(z0!==void 0)z0.update(r.inputSource,r.frame,X||W),z0.dispatchEvent({type:r.type,data:r.inputSource})}function s(){$.removeEventListener("select",d),$.removeEventListener("selectstart",d),$.removeEventListener("selectend",d),$.removeEventListener("squeeze",d),$.removeEventListener("squeezestart",d),$.removeEventListener("squeezeend",d),$.removeEventListener("end",s),$.removeEventListener("inputsourceschange",g);for(let r=0;r<I.length;r++){let K0=C[r];if(K0===null)continue;C[r]=null,I[r].disconnect(K0)}y=null,b=null,M.reset();for(let r in D)delete D[r];if(J.setRenderTarget(B),E=null,N=null,G=null,$=null,L=null,N0.stop(),Z.isPresenting=!1,J.setPixelRatio(V),J.setSize(P.width,P.height,!1),z!==null){let r=z.camera;r.fov=z.fov,r.zoom=z.zoom,r.updateProjectionMatrix(),z=null}Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(r){if(K=r,Z.isPresenting===!0)d0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(r){if(H=r,Z.isPresenting===!0)d0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||W},this.setReferenceSpace=function(r){X=r},this.getBaseLayer=function(){return N!==null?N:E},this.getBinding=function(){if(G===null&&F)G=new XRWebGLBinding($,Q);return G},this.getFrame=function(){return q},this.getSession=function(){return $},this.setSession=async function(r){if($=r,$!==null){if(B=J.getRenderTarget(),$.addEventListener("select",d),$.addEventListener("selectstart",d),$.addEventListener("selectend",d),$.addEventListener("squeeze",d),$.addEventListener("squeezestart",d),$.addEventListener("squeezeend",d),$.addEventListener("end",s),$.addEventListener("inputsourceschange",g),O.xrCompatible!==!0)await Q.makeXRCompatible();if(V=J.getPixelRatio(),J.getSize(P),!(F&&("createProjectionLayer"in XRWebGLBinding.prototype))){let z0={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:K};E=new XRWebGLLayer($,Q,z0),$.updateRenderState({baseLayer:E}),J.setPixelRatio(1),J.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new F9(E.framebufferWidth,E.framebufferHeight,{format:v8,type:$8,colorSpace:J.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}else{let z0=null,v0=null,j0=null;if(O.depth)j0=O.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,z0=O.stencil?y8:b6,v0=O.stencil?x6:W6;let U0={colorFormat:Q.RGBA8,depthFormat:j0,scaleFactor:K};G=this.getBinding(),N=G.createProjectionLayer(U0),$.updateRenderState({layers:[N]}),J.setPixelRatio(1),J.setSize(N.textureWidth,N.textureHeight,!1),L=new F9(N.textureWidth,N.textureHeight,{format:v8,type:$8,depthTexture:new X6(N.textureWidth,N.textureHeight,v0,void 0,void 0,void 0,void 0,void 0,void 0,z0),stencilBuffer:O.stencil,colorSpace:J.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(U),X=null,W=await $.requestReferenceSpace(H),N0.setContext($),N0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function g(r){for(let K0=0;K0<r.removed.length;K0++){let z0=r.removed[K0],v0=C.indexOf(z0);if(v0>=0)C[v0]=null,I[v0].disconnect(z0)}for(let K0=0;K0<r.added.length;K0++){let z0=r.added[K0],v0=C.indexOf(z0);if(v0===-1){for(let U0=0;U0<I.length;U0++)if(U0>=C.length){C.push(z0),v0=U0;break}else if(C[U0]===null){C[U0]=z0,v0=U0;break}if(v0===-1)break}let j0=I[v0];if(j0)j0.connect(z0)}}function t(r,K0){if(K0===null)r.matrixWorld.copy(r.matrix);else r.matrixWorld.multiplyMatrices(K0.matrixWorld,r.matrix);r.matrixWorldInverse.copy(r.matrixWorld).invert()}this.updateCamera=function(r){if($===null)return;let{near:K0,far:z0}=r;if(M.texture!==null){if(M.depthNear>0)K0=M.depthNear;if(M.depthFar>0)z0=M.depthFar}if(h.near=j.near=T.near=K0,h.far=j.far=T.far=z0,y!==h.near||b!==h.far)$.updateRenderState({depthNear:h.near,depthFar:h.far}),y=h.near,b=h.far;h.layers.mask=r.layers.mask|6,T.layers.mask=h.layers.mask&-5,j.layers.mask=h.layers.mask&-3;let v0=r.parent,j0=h.cameras;t(h,v0);for(let U0=0;U0<j0.length;U0++)t(j0[U0],v0);if(h.projectionMatrix.copy(T.projectionMatrix),h.projectionMatrixInverse.copy(T.projectionMatrixInverse),z===null&&r.isPerspectiveCamera)z={camera:r,fov:r.fov,zoom:r.zoom};c(r,h,v0)};function c(r,K0,z0){if(z0===null)r.matrix.copy(K0.matrixWorld);else r.matrix.copy(z0.matrixWorld),r.matrix.invert(),r.matrix.multiply(K0.matrixWorld);if(r.matrix.decompose(r.position,r.quaternion,r.scale),r.updateMatrixWorld(!0),r.projectionMatrix.copy(K0.projectionMatrix),r.projectionMatrixInverse.copy(K0.projectionMatrixInverse),r.isPerspectiveCamera)r.fov=w6*2*Math.atan(1/r.projectionMatrix.elements[5]),r.zoom=1}this.getCamera=function(){return h},this.getFoveation=function(){if(N===null&&E===null)return;return U},this.setFoveation=function(r){if(U=r,N!==null)N.fixedFoveation=r;if(E!==null&&E.fixedFoveation!==void 0)E.fixedFoveation=r},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(h)},this.getCameraTexture=function(r){return D[r]};let o=null;function I0(r,K0){if(Y=K0.getViewerPose(X||W),q=K0,Y!==null){let z0=Y.views;if(E!==null)J.setRenderTargetFramebuffer(L,E.framebuffer),J.setRenderTarget(L);let v0=!1;if(z0.length!==h.cameras.length)h.cameras.length=0,v0=!0;for(let o0=0;o0<z0.length;o0++){let g0=z0[o0],XJ=null;if(E!==null)XJ=E.getViewport(g0);else{let H0=G.getViewSubImage(N,g0);if(XJ=H0.viewport,o0===0)J.setRenderTargetTextures(L,H0.colorTexture,H0.depthStencilTexture),J.setRenderTarget(L)}let J0=S[o0];if(J0===void 0)J0=new xJ,J0.layers.enable(o0),J0.viewport=new _J,S[o0]=J0;if(J0.matrix.fromArray(g0.transform.matrix),J0.matrix.decompose(J0.position,J0.quaternion,J0.scale),J0.projectionMatrix.fromArray(g0.projectionMatrix),J0.projectionMatrixInverse.copy(J0.projectionMatrix).invert(),J0.viewport.set(XJ.x,XJ.y,XJ.width,XJ.height),o0===0)h.matrix.copy(J0.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale);if(v0===!0)h.cameras.push(J0)}let j0=$.enabledFeatures;if(j0&&j0.includes("depth-sensing")&&$.depthUsage=="gpu-optimized"&&F){G=Z.getBinding();let o0=G.getDepthInformation(z0[0]);if(o0&&o0.isValid&&o0.texture)M.init(o0,$.renderState)}if(j0&&j0.includes("camera-access")&&F){J.state.unbindTexture(),G=Z.getBinding();for(let o0=0;o0<z0.length;o0++){let g0=z0[o0].camera;if(g0){let XJ=D[g0];if(!XJ)XJ=new yZ,D[g0]=XJ;let J0=G.getCameraImage(g0);XJ.sourceTexture=J0}}}}for(let z0=0;z0<I.length;z0++){let v0=C[z0],j0=I[z0];if(v0!==null&&j0!==void 0)j0.update(v0,K0,X||W)}if(o)o(r,K0);if(K0.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:K0});q=null}let N0=new KY;N0.setAnimationLoop(I0),this.setAnimationLoop=function(r){o=r},this.dispose=function(){}}}var u1=new IJ,IY=new a0;IY.set(-1,0,0,0,1,0,0,0,1);function d1(J,Q){function Z(D,O){if(D.matrixAutoUpdate===!0)D.updateMatrix();O.value.copy(D.matrix)}function $(D,O){if(O.color.getRGB(D.fogColor.value,BW(J)),O.isFog)D.fogNear.value=O.near,D.fogFar.value=O.far;else if(O.isFogExp2)D.fogDensity.value=O.density}function K(D,O,B,L,I){if(O.isNodeMaterial)O.uniformsNeedUpdate=!1;else if(O.isMeshBasicMaterial)W(D,O);else if(O.isMeshLambertMaterial){if(W(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshToonMaterial)W(D,O),N(D,O);else if(O.isMeshPhongMaterial){if(W(D,O),G(D,O),O.envMap)D.envMapIntensity.value=O.envMapIntensity}else if(O.isMeshStandardMaterial){if(W(D,O),E(D,O),O.isMeshPhysicalMaterial)q(D,O,I)}else if(O.isMeshMatcapMaterial)W(D,O),F(D,O);else if(O.isMeshDepthMaterial)W(D,O);else if(O.isMeshDistanceMaterial)W(D,O),M(D,O);else if(O.isMeshNormalMaterial)W(D,O);else if(O.isLineBasicMaterial){if(H(D,O),O.isLineDashedMaterial)U(D,O)}else if(O.isPointsMaterial)X(D,O,B,L);else if(O.isSpriteMaterial)Y(D,O);else if(O.isShadowMaterial)D.color.value.copy(O.color),D.opacity.value=O.opacity;else if(O.isShaderMaterial)O.uniformsNeedUpdate=!1}function W(D,O){if(D.opacity.value=O.opacity,O.color)D.diffuse.value.copy(O.color);if(O.emissive)D.emissive.value.copy(O.emissive).multiplyScalar(O.emissiveIntensity);if(O.map)D.map.value=O.map,Z(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,Z(O.alphaMap,D.alphaMapTransform);if(O.bumpMap){if(D.bumpMap.value=O.bumpMap,Z(O.bumpMap,D.bumpMapTransform),D.bumpScale.value=O.bumpScale,O.side===q9)D.bumpScale.value*=-1}if(O.normalMap){if(D.normalMap.value=O.normalMap,Z(O.normalMap,D.normalMapTransform),D.normalScale.value.copy(O.normalScale),O.side===q9)D.normalScale.value.negate()}if(O.displacementMap)D.displacementMap.value=O.displacementMap,Z(O.displacementMap,D.displacementMapTransform),D.displacementScale.value=O.displacementScale,D.displacementBias.value=O.displacementBias;if(O.emissiveMap)D.emissiveMap.value=O.emissiveMap,Z(O.emissiveMap,D.emissiveMapTransform);if(O.specularMap)D.specularMap.value=O.specularMap,Z(O.specularMap,D.specularMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest;let B=Q.get(O),L=B.envMap,I=B.envMapRotation;if(L){if(D.envMap.value=L,D.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(I)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(IY);D.reflectivity.value=O.reflectivity,D.ior.value=O.ior,D.refractionRatio.value=O.refractionRatio}if(O.lightMap)D.lightMap.value=O.lightMap,D.lightMapIntensity.value=O.lightMapIntensity,Z(O.lightMap,D.lightMapTransform);if(O.aoMap)D.aoMap.value=O.aoMap,D.aoMapIntensity.value=O.aoMapIntensity,Z(O.aoMap,D.aoMapTransform)}function H(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,O.map)D.map.value=O.map,Z(O.map,D.mapTransform)}function U(D,O){D.dashSize.value=O.dashSize,D.totalSize.value=O.dashSize+O.gapSize,D.scale.value=O.scale}function X(D,O,B,L){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.size.value=O.size*B,D.scale.value=L*0.5,O.map)D.map.value=O.map,Z(O.map,D.uvTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,Z(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function Y(D,O){if(D.diffuse.value.copy(O.color),D.opacity.value=O.opacity,D.rotation.value=O.rotation,O.map)D.map.value=O.map,Z(O.map,D.mapTransform);if(O.alphaMap)D.alphaMap.value=O.alphaMap,Z(O.alphaMap,D.alphaMapTransform);if(O.alphaTest>0)D.alphaTest.value=O.alphaTest}function G(D,O){D.specular.value.copy(O.specular),D.shininess.value=Math.max(O.shininess,0.0001)}function N(D,O){if(O.gradientMap)D.gradientMap.value=O.gradientMap}function E(D,O){if(D.metalness.value=O.metalness,O.metalnessMap)D.metalnessMap.value=O.metalnessMap,Z(O.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=O.roughness,O.roughnessMap)D.roughnessMap.value=O.roughnessMap,Z(O.roughnessMap,D.roughnessMapTransform);if(O.envMap)D.envMapIntensity.value=O.envMapIntensity}function q(D,O,B){if(D.ior.value=O.ior,O.diffuseRoughness>0){if(D.diffuseRoughness.value=O.diffuseRoughness,O.diffuseRoughnessMap)D.diffuseRoughnessMap.value=O.diffuseRoughnessMap,Z(O.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(O.sheen>0){if(D.sheenColor.value.copy(O.sheenColor).multiplyScalar(O.sheen),D.sheenRoughness.value=O.sheenRoughness,O.sheenColorMap)D.sheenColorMap.value=O.sheenColorMap,Z(O.sheenColorMap,D.sheenColorMapTransform);if(O.sheenRoughnessMap)D.sheenRoughnessMap.value=O.sheenRoughnessMap,Z(O.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(O.clearcoat>0){if(D.clearcoat.value=O.clearcoat,D.clearcoatRoughness.value=O.clearcoatRoughness,O.clearcoatMap)D.clearcoatMap.value=O.clearcoatMap,Z(O.clearcoatMap,D.clearcoatMapTransform);if(O.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=O.clearcoatRoughnessMap,Z(O.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(O.clearcoatNormalMap){if(D.clearcoatNormalMap.value=O.clearcoatNormalMap,Z(O.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(O.clearcoatNormalScale),O.side===q9)D.clearcoatNormalScale.value.negate()}}if(O.dispersion>0)D.dispersion.value=O.dispersion;if(O.retroreflectivity>0)D.retroreflectivity.value=O.retroreflectivity;if(O.iridescence>0){if(D.iridescence.value=O.iridescence,D.iridescenceIOR.value=O.iridescenceIOR,D.iridescenceThicknessMinimum.value=O.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=O.iridescenceThicknessMaximum,O.iridescenceMap)D.iridescenceMap.value=O.iridescenceMap,Z(O.iridescenceMap,D.iridescenceMapTransform);if(O.iridescenceThicknessMap)D.iridescenceThicknessMap.value=O.iridescenceThicknessMap,Z(O.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(O.transmission>0){if(D.transmission.value=O.transmission,D.transmissionSamplerMap.value=B.texture,D.transmissionSamplerSize.value.set(B.width,B.height),O.transmissionMap)D.transmissionMap.value=O.transmissionMap,Z(O.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=O.thickness,O.thicknessMap)D.thicknessMap.value=O.thicknessMap,Z(O.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=O.attenuationDistance,D.attenuationColor.value.copy(O.attenuationColor)}if(O.anisotropy>0){if(D.anisotropyVector.value.set(O.anisotropy*Math.cos(O.anisotropyRotation),O.anisotropy*Math.sin(O.anisotropyRotation)),O.anisotropyMap)D.anisotropyMap.value=O.anisotropyMap,Z(O.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=O.specularIntensity,D.specularColor.value.copy(O.specularColor),O.specularColorMap)D.specularColorMap.value=O.specularColorMap,Z(O.specularColorMap,D.specularColorMapTransform);if(O.specularIntensityMap)D.specularIntensityMap.value=O.specularIntensityMap,Z(O.specularIntensityMap,D.specularIntensityMapTransform)}function F(D,O){if(O.matcap)D.matcap.value=O.matcap}function M(D,O){let B=Q.get(O).light;D.referencePosition.value.setFromMatrixPosition(B.matrixWorld),D.nearDistance.value=B.shadow.camera.near,D.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:K}}function l1(J,Q,Z,$){let K={},W={};function H(B,L){let I=L.program;$.uniformBlockBinding(B,I,K[B.id])}function U(B,L){let I=K[B.id];if(I===void 0)F(B),I=X(B),K[B.id]=I,B.addEventListener("dispose",D);let C=L.program;$.updateUBOMapping(B,C);let P=Q.render.frame;if(W[B.id]!==P)Y(B),W[B.id]=P}function X(B){let L=J.createBuffer(),I=B.__size,C=B.usage;return J.bindBuffer(J.UNIFORM_BUFFER,L),J.bufferData(J.UNIFORM_BUFFER,I,C),J.bindBuffer(J.UNIFORM_BUFFER,null),L}function Y(B){let L=K[B.id],I=B.uniforms,C=B.__cache;J.bindBuffer(J.UNIFORM_BUFFER,L);for(let P=0,V=I.length;P<V;P++){let z=I[P];if(Array.isArray(z))for(let T=0,j=z.length;T<j;T++)G(z[T],P,T,C);else G(z,P,0,C)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function G(B,L,I,C){if(E(B,L,I,C)===!0){let{__offset:P,value:V}=B;if(Array.isArray(V)){let z=0;for(let T=0;T<V.length;T++){let j=V[T],S=M(j,!0);N(j,B.__data,z),z+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else N(V,B.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,P,B.__data)}}function N(B,L,I){if(typeof B==="number"||typeof B==="boolean")L[I]=B;else if(B.isMatrix3)L[I]=B.elements[0],L[I+1]=B.elements[1],L[I+2]=B.elements[2],L[I+3]=0,L[I+4]=B.elements[3],L[I+5]=B.elements[4],L[I+6]=B.elements[5],L[I+7]=0,L[I+8]=B.elements[6],L[I+9]=B.elements[7],L[I+10]=B.elements[8],L[I+11]=0;else if(ArrayBuffer.isView(B))L.set(B.subarray(0,L.length-I),I);else B.toArray(L,I)}function E(B,L,I,C){let P=B.value,V=L+"_"+I;if(Array.isArray(P)){if(C[V]===void 0)C[V]=[];let z=C[V],T=!1;for(let j=0;j<P.length;j++)if(q(P[j],z,j)===!0)T=!0;return T}return q(P,C,V)}function q(B,L,I){if(L[I]===void 0){if(typeof B==="number"||typeof B==="boolean")L[I]=B;else if(ArrayBuffer.isView(B))L[I]=B.slice();else L[I]=B.clone();return!0}else{let C=L[I];if(typeof B==="number"||typeof B==="boolean"){if(C!==B)return L[I]=B,!0}else if(ArrayBuffer.isView(B))return!0;else if(C.equals(B)===!1)return C.copy(B),!0}return!1}function F(B){let L=B.uniforms,I=0,C=16;for(let V=0,z=L.length;V<z;V++){let T=Array.isArray(L[V])?L[V]:[L[V]];for(let j=0,S=T.length;j<S;j++){let h=T[j],y=Array.isArray(h.value)?h.value:[h.value],b=Array.isArray(L[V])||Array.isArray(h.value),d=I;for(let g=0,t=y.length;g<t;g++){let c=y[g],o=M(c,b),I0=I%C,N0=I0%o.boundary,r=I0+N0;if(I+=N0,r!==0&&C-r<o.storage)I+=C-r;if(g===0)d=I;I+=o.storage}let s=h.type==="int"?Int32Array:h.type==="uint"?Uint32Array:Float32Array;h.__data=new s((I-d)/Float32Array.BYTES_PER_ELEMENT),h.__offset=d}}let P=I%C;if(P>0)I+=C-P;return B.__size=I,B.__cache={},this}function M(B,L){let I={boundary:0,storage:0};if(typeof B==="number"||typeof B==="boolean")I.boundary=4,I.storage=4;else if(B.isVector2)I.boundary=8,I.storage=8;else if(B.isVector3||B.isColor)I.boundary=16,I.storage=12;else if(B.isVector4)I.boundary=16,I.storage=16;else if(B.isMatrix3)I.boundary=16,I.storage=48;else if(B.isMatrix4)I.boundary=16,I.storage=64;else if(B.isTexture)d0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(B))I.boundary=16,I.storage=B.byteLength;else d0("WebGLRenderer: Unsupported uniform value type.",B);if(L===!0)I.boundary=16,I.storage=Math.ceil(I.storage/16)*16;return I}function D(B){let L=B.target;L.removeEventListener("dispose",D),J.deleteBuffer(K[L.id]),delete K[L.id],delete W[L.id]}function O(){for(let B in K)J.deleteBuffer(K[B]);K={},W={}}return{bind:H,update:U,dispose:O}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),V8=null;function n1(){if(V8===null)V8=new qW(c1,16,16,h6,g9),V8.name="DFG_LUT",V8.minFilter=b9,V8.magFilter=b9,V8.wrapS=BZ,V8.wrapT=BZ,V8.generateMipmaps=!1,V8.needsUpdate=!0;return V8}class lW{constructor(J={}){let{canvas:Q=MX(),context:Z=null,depth:$=!0,stencil:K=!1,alpha:W=!1,antialias:H=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:X=!1,powerPreference:Y="default",failIfMajorPerformanceCaveat:G=!1,reversedDepthBuffer:N=!1,outputBufferType:E=$8}=J;this.isWebGLRenderer=!0;let q;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");q=Z.getContextAttributes().alpha}else q=W;let F=E,M=new Set([BK,LK,VK]),D=new Set([$8,W6,qQ,x6,RK,MK]),O=new Uint32Array(4),B=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,C=null,P=[],V=[],z=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=O8,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,j=!1,S=null,h=null,y=null,b=null;this._outputColorSpace=H6;let d=0,s=0,g=null,t=-1,c=null,o=new _J,I0=new _J,N0=null,r=new l0(0),K0=0,z0=Q.width,v0=Q.height,j0=1,U0=null,n0=null,o0=new _J(0,0,z0,v0),g0=new _J(0,0,z0,v0),XJ=!1,J0=new j6,H0=new wZ,Y0=!1,P0=!1,C0=new IJ,x0=new v,y0=new _J,HJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$J=!1;function OJ(){return g===null?j0:1}let x=Z;function rJ(A,f){return Q.getContext(A,f)}let t0,nJ,q0,VJ,m0,i0,tJ,k,_,p,Z0,e,X0,F0,n,a,E0,b0,w,i,Q0,W0,R0;try{let A={alpha:!0,depth:$,stencil:K,antialias:H,premultipliedAlpha:U,preserveDrawingBuffer:X,powerPreference:Y,failIfMajorPerformanceCaveat:G};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${PU}`);if(Q.addEventListener("webglcontextlost",G0,!1),Q.addEventListener("webglcontextrestored",e0,!1),Q.addEventListener("webglcontextcreationerror",w0,!1),x===null){if(x=rJ("webgl2",A),x===null)if(rJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}L0()}catch(A){throw Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",e0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),u0("WebGLRenderer: "+A.message),A}function L0(){if(t0=new $F(x),t0.init(),Q0=new g1(x,t0),nJ=new nq(x,t0,J,Q0),q0=new b1(x,t0),nJ.reversedDepthBuffer&&N)q0.buffers.depth.setReversed(!0);h=x.createFramebuffer(),y=x.createFramebuffer(),b=x.createFramebuffer(),VJ=new HF(x),m0=new P1,i0=new h1(x,t0,q0,m0,nJ,Q0,VJ),tJ=new ZF(T),k=new WE(x),W0=new lq(x,k),_=new KF(x,k,VJ,W0),p=new XF(x,_,k,W0,VJ),b0=new UF(x,nJ,i0),n=new sq(m0),Z0=new I1(T,tJ,t0,nJ,W0,n),e=new d1(T,m0),X0=new C1,F0=new w1(t0),E0=new dq(T,tJ,q0,p,q,U),a=new x1(T,p,nJ),R0=new l1(x,VJ,nJ,q0),w=new cq(x,t0,VJ),i=new WF(x,t0,VJ),VJ.programs=Z0.programs,T.capabilities=nJ,T.extensions=t0,T.properties=m0,T.renderLists=X0,T.shadowMap=a,T.state=q0,T.info=VJ}if(F!==$8)z=new GF(F,Q.width,Q.height,H,$,K);let _0=new BY(T,x);this.xr=_0,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let A=t0.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=t0.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return j0},this.setPixelRatio=function(A){if(A===void 0||A===j0)return;j0=A,this.setSize(z0,v0,!1)},this.getSize=function(A){return A.set(z0,v0)},this.setSize=function(A,f,l=!0){if(_0.isPresenting){d0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(z0=A,v0=f,Q.width=Math.floor(A*j0),Q.height=Math.floor(f*j0),l===!0)Q.style.width=A+"px",Q.style.height=f+"px";if(z!==null)z.setSize(Q.width,Q.height);this.setViewport(0,0,A,f)},this.getDrawingBufferSize=function(A){return A.set(z0*j0,v0*j0).floor()},this.setDrawingBufferSize=function(A,f,l){if(z0=A,v0=f,j0=l,Q.width=Math.floor(A*l),Q.height=Math.floor(f*l),z!==null)z.setSize(Q.width,Q.height);this.setViewport(0,0,A,f)},this.setEffects=function(A){if(F===$8){u0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let f=0;f<A.length;f++)if(A[f].isOutputPass===!0){d0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(o)},this.getViewport=function(A){return A.copy(o0)},this.setViewport=function(A,f,l,m){if(A.isVector4)o0.set(A.x,A.y,A.z,A.w);else o0.set(A,f,l,m);q0.viewport(o.copy(o0).multiplyScalar(OJ()).round())},this.getScissor=function(A){return A.copy(g0)},this.setScissor=function(A,f,l,m){if(A.isVector4)g0.set(A.x,A.y,A.z,A.w);else g0.set(A,f,l,m);q0.scissor(I0.copy(g0).multiplyScalar(OJ()).round())},this.getScissorTest=function(){return XJ},this.setScissorTest=function(A){q0.setScissorTest(XJ=A)},this.setOpaqueSort=function(A){U0=A},this.setTransparentSort=function(A){n0=A},this.getClearColor=function(A){return A.copy(E0.getClearColor())},this.setClearColor=function(){E0.setClearColor(...arguments)},this.getClearAlpha=function(){return E0.getClearAlpha()},this.setClearAlpha=function(){E0.setClearAlpha(...arguments)},this.clear=function(A=!0,f=!0,l=!0){let m=0;if(A){let u=!1;if(g!==null){let D0=g.texture.format;u=M.has(D0)}if(u){let D0=g.texture.type,A0=D.has(D0),O0=E0.getClearColor(),B0=E0.getClearAlpha(),h0=O0.r,c0=O0.g,YJ=O0.b;if(A0)O[0]=h0,O[1]=c0,O[2]=YJ,O[3]=B0,x.clearBufferuiv(x.COLOR,0,O);else B[0]=h0,B[1]=c0,B[2]=YJ,B[3]=B0,x.clearBufferiv(x.COLOR,0,B)}else m|=x.COLOR_BUFFER_BIT}if(f)m|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)m|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)x.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),S=A},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",G0,!1),Q.removeEventListener("webglcontextrestored",e0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),z!==null)z.dispose();E0.dispose(),X0.dispose(),F0.dispose(),i0.dispose(),m0.dispose(),tJ.dispose(),p.dispose(),_.dispose(),W0.dispose(),R0.dispose(),Z0.dispose(),_0.dispose(),_0.removeEventListener("sessionstart",zH),_0.removeEventListener("sessionend",CH),P6.stop()};function G0(A){A.preventDefault(),HW("WebGLRenderer: Context Lost."),j=!0}function e0(){HW("WebGLRenderer: Context Restored."),j=!1;let A=VJ.autoReset,f=a.enabled,l=a.autoUpdate,m=a.needsUpdate,u=a.type;L0(),VJ.autoReset=A,a.enabled=f,a.autoUpdate=l,a.needsUpdate=m,a.type=u}function w0(A){u0("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function M0(A){let f=A.target;f.removeEventListener("dispose",M0),KJ(f)}function KJ(A){iJ(A),m0.remove(A)}function iJ(A){let f=m0.get(A).programs;if(f!==void 0){if(f.forEach(function(l){Z0.releaseProgram(l)}),A.isShaderMaterial||A.isNodeMaterial)Z0.releaseShaderCache(A)}}this.renderBufferDirect=function(A,f,l,m,u,D0){if(f===null)f=HJ;let A0=u.isMesh&&u.matrixWorld.determinantAffine()<0,O0=qG(A,f,l,m,u);q0.setMaterial(m,A0);let B0=l.index,h0=1;if(m.wireframe===!0){if(B0=_.getWireframeAttribute(l),B0===void 0)return;h0=2}let c0=l.drawRange,YJ=l.attributes.position,k0=c0.start*h0,UJ=(c0.start+c0.count)*h0;if(D0!==null)k0=Math.max(k0,D0.start*h0),UJ=Math.min(UJ,(D0.start+D0.count)*h0);if(B0!==null)k0=Math.max(k0,0),UJ=Math.min(UJ,B0.count);else if(YJ!==void 0&&YJ!==null)k0=Math.max(k0,0),UJ=Math.min(UJ,YJ.count);let dJ=UJ-k0;if(dJ<0||dJ===1/0)return;W0.setup(u,m,O0,l,B0);let CJ,BJ=w;if(B0!==null)CJ=k.get(B0),BJ=i,BJ.setIndex(CJ);if(u.isMesh)if(m.wireframe===!0)q0.setLineWidth(m.wireframeLinewidth*OJ()),BJ.setMode(x.LINES);else BJ.setMode(x.TRIANGLES);else if(u.isLine){let Y9=m.linewidth;if(Y9===void 0)Y9=1;if(q0.setLineWidth(Y9*OJ()),u.isLineSegments)BJ.setMode(x.LINES);else if(u.isLineLoop)BJ.setMode(x.LINE_LOOP);else BJ.setMode(x.LINE_STRIP)}else if(u.isPoints)BJ.setMode(x.POINTS);else if(u.isSprite)BJ.setMode(x.TRIANGLES);if(u.isBatchedMesh)if(!t0.get("WEBGL_multi_draw")){let{_multiDrawStarts:Y9,_multiDrawCounts:T0,_multiDrawCount:L9}=u,RJ=B0?k.get(B0).bytesPerElement:1,z6=m0.get(m).currentProgram.getUniforms();for(let G9=0;G9<L9;G9++)z6.setValue(x,"_gl_DrawID",G9),BJ.render(Y9[G9]/RJ,T0[G9])}else BJ.renderMultiDraw(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount);else if(u.isInstancedMesh)BJ.renderInstances(k0,dJ,u.count);else if(l.isInstancedBufferGeometry){let Y9=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,T0=Math.min(l.instanceCount,Y9);BJ.renderInstances(k0,dJ,T0)}else BJ.render(k0,dJ)};function y9(A,f,l,m){if(S!==null&&A.isNodeMaterial)S.setObject(m,A);if(Y0===!0)n.setState(A,l,!1);if(A.transparent===!0&&A.side===sJ&&A.forceSinglePass===!1)A.side=q9,A.needsUpdate=!0,s7(A,f,m),A.side=C7,A.needsUpdate=!0,s7(A,f,m),A.side=sJ;else s7(A,f,m)}this.compile=function(A,f,l=null){if(l===null)l=A;if(S!==null)S.renderStart(A,f,l);if(C=F0.get(l),C.init(f),V.push(C),l.traverseVisible(function(u){if(u.isLight&&u.layers.test(f.layers)){if(C.pushLight(u),u.castShadow)C.pushShadow(u)}}),A!==l)A.traverseVisible(function(u){if(u.isLight&&u.layers.test(f.layers)){if(C.pushLight(u),u.castShadow)C.pushShadow(u)}});if(C.setupLights(),S!==null)S.updateLights(C.state.lightsArray);if(P0=this.localClippingEnabled,Y0=n.init(this.clippingPlanes,P0),Y0===!0)n.setGlobalState(this.clippingPlanes,f);if(S!==null)a.render(C.state.shadowsArray,l,f);let m=new Set;if(A.traverse(function(u){if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite))return;let D0=u.material;if(D0)if(Array.isArray(D0))for(let A0=0;A0<D0.length;A0++){let O0=D0[A0];y9(O0,l,f,u),m.add(O0)}else y9(D0,l,f,u),m.add(D0)}),C=V.pop(),S!==null)S.renderEnd();return m},this.compileAsync=function(A,f,l=null){let m=this.compile(A,f,l);return new Promise((u)=>{function D0(){if(m.forEach(function(A0){let B0=m0.get(A0).currentProgram;if(B0===void 0||B0.isReady())m.delete(A0)}),m.size===0){u(A);return}setTimeout(D0,10)}if(t0.get("KHR_parallel_shader_compile")!==null)D0();else setTimeout(D0,10)})};let k$=null;function EG(A){if(k$)k$(A)}function zH(){P6.stop()}function CH(){P6.start()}let P6=new KY;if(P6.setAnimationLoop(EG),typeof self<"u")P6.setContext(self);this.setAnimationLoop=function(A){k$=A,_0.setAnimationLoop(A),A===null?P6.stop():P6.start()},_0.addEventListener("sessionstart",zH),_0.addEventListener("sessionend",CH),this.render=function(A,f){if(f!==void 0&&f.isCamera!==!0){u0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(S!==null)S.renderStart(A,f);let l=_0.enabled===!0&&_0.isPresenting===!0,m=z!==null&&(g===null||l)&&z.begin(T,g);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(f.parent===null&&f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(_0.enabled===!0&&_0.isPresenting===!0&&(z===null||z.isCompositing()===!1)){if(_0.cameraAutoUpdate===!0)_0.updateCamera(f);f=_0.getCamera()}if(A.isScene===!0)A.onBeforeRender(T,A,f,g);if(C=F0.get(A,V.length),C.init(f),C.state.textureUnits=i0.getTextureUnits(),V.push(C),C0.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),f.isArrayCamera)H0.setFromArrayCamera(f);else J0.setFromProjectionMatrix(C0,WW,f.reversedDepth);if(P0=this.localClippingEnabled,Y0=n.init(this.clippingPlanes,P0),I=X0.get(A,P.length),I.init(),P.push(I),this.info.render.frame++,_0.enabled===!0&&_0.isPresenting===!0){let A0=T.xr.getDepthSensingMesh();if(A0!==null)S$(A0,f,-1/0,T.sortObjects)}if(S$(A,f,0,T.sortObjects),I.finish(),S!==null)S.updateLights(C.state.lightsArray);if(T.sortObjects===!0)I.sort(U0,n0);if($J=_0.enabled===!1||_0.isPresenting===!1||_0.hasDepthSensing()===!1,$J)E0.addToRenderList(I,A);if(this.info.autoReset===!0)this.info.reset();if(Y0===!0)n.beginShadows();let u=C.state.shadowsArray;if(a.render(u,A,f),Y0===!0)n.endShadows();if((m&&z.hasRenderPass())===!1){let{opaque:A0,transmissive:O0}=I;if(C.setupLights(),f.isArrayCamera){let B0=f.cameras;if(O0.length>0)for(let h0=0,c0=B0.length;h0<c0;h0++){let YJ=B0[h0];AH(A0,O0,A,YJ)}if($J)E0.render(A);for(let h0=0,c0=B0.length;h0<c0;h0++){let YJ=B0[h0];_H(I,A,YJ,YJ.viewport)}}else{if(O0.length>0)AH(A0,O0,A,f);if($J)E0.render(A);_H(I,A,f)}}if(g!==null&&s===0)i0.updateMultisampleRenderTarget(g),i0.updateRenderTargetMipmap(g);if(m)z.end(T);if(A.isScene===!0)A.onAfterRender(T,A,f);if(W0.resetDefaultState(),t=-1,c=null,V.pop(),V.length>0){if(C=V[V.length-1],i0.setTextureUnits(C.state.textureUnits),Y0===!0)n.setGlobalState(T.clippingPlanes,C.state.camera)}else C=null;if(P.pop(),P.length>0)I=P[P.length-1];else I=null;if(S!==null)S.renderEnd()};function S$(A,f,l,m){if(A.visible===!1)return;if(A.layers.test(f.layers)){if(A.isGroup)l=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(f)}else if(A.isLight){if(C.pushLight(A),A.castShadow)C.pushShadow(A)}else if(A.isSprite){let A0=f.isArrayCamera?H0:J0;if(!A.frustumCulled||A.intersectsFrustum(A0)){if(m)y0.setFromMatrixPosition(A.matrixWorld).applyMatrix4(C0);let O0=p.update(A),B0=A.material;if(B0.visible)I.push(A,O0,B0,l,y0.z,null,f)}}else if(A.isMesh||A.isLine||A.isPoints){let A0=f.isArrayCamera?H0:J0;if(!A.frustumCulled||A.intersectsFrustum(A0)){let O0=p.update(A),B0=A.material;if(m){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();y0.copy(A.boundingSphere.center)}else{if(O0.boundingSphere===null)O0.computeBoundingSphere();y0.copy(O0.boundingSphere.center)}y0.applyMatrix4(A.matrixWorld).applyMatrix4(C0)}if(Array.isArray(B0)){let h0=O0.groups;for(let c0=0,YJ=h0.length;c0<YJ;c0++){let k0=h0[c0],UJ=B0[k0.materialIndex];if(UJ&&UJ.visible)I.push(A,O0,UJ,l,y0.z,k0,f)}}else if(B0.visible)I.push(A,O0,B0,l,y0.z,null,f)}}}let D0=A.children;for(let A0=0,O0=D0.length;A0<O0;A0++)S$(D0[A0],f,l,m)}function _H(A,f,l,m){let{opaque:u,transmissive:D0,transparent:A0}=A;if(C.setupLightsView(l),Y0===!0)n.setGlobalState(T.clippingPlanes,l);if(m)q0.viewport(o.copy(m));if(u.length>0)cQ(u,f,l);if(D0.length>0)cQ(D0,f,l);if(A0.length>0)cQ(A0,f,l);q0.buffers.depth.setTest(!0),q0.buffers.depth.setMask(!0),q0.buffers.color.setMask(!0),q0.setPolygonOffset(!1)}function AH(A,f,l,m){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[m.id]===void 0){let k0=t0.has("EXT_color_buffer_half_float")||t0.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[m.id]=new F9(1,1,{generateMipmaps:!0,type:k0?g9:$8,minFilter:K6,samples:Math.max(4,nJ.samples),stencilBuffer:K,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:GJ.workingColorSpace})}let D0=C.state.transmissionRenderTarget[m.id],A0=m.viewport||o;D0.setSize(A0.z*T.transmissionResolutionScale,A0.w*T.transmissionResolutionScale);let O0=T.getRenderTarget(),B0=T.getActiveCubeFace(),h0=T.getActiveMipmapLevel();if(T.setRenderTarget(D0),T.getClearColor(r),K0=T.getClearAlpha(),K0<1)T.setClearColor(16777215,0.5);if(T.clear(),$J)E0.render(l);let c0=T.toneMapping;T.toneMapping=O8;let YJ=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(C.setupLightsView(m),Y0===!0)n.setGlobalState(T.clippingPlanes,m);if(cQ(A,l,m),i0.updateMultisampleRenderTarget(D0),i0.updateRenderTargetMipmap(D0),t0.has("WEBGL_multisampled_render_to_texture")===!1){let k0=!1;for(let UJ=0,dJ=f.length;UJ<dJ;UJ++){let CJ=f[UJ],{object:BJ,geometry:Y9,material:T0,group:L9}=CJ;if(T0.side===sJ&&BJ.layers.test(m.layers)){let RJ=T0.side;T0.side=q9,T0.needsUpdate=!0,TH(BJ,l,m,Y9,T0,L9),T0.side=RJ,T0.needsUpdate=!0,k0=!0}}if(k0===!0)i0.updateMultisampleRenderTarget(D0),i0.updateRenderTargetMipmap(D0)}if(T.setRenderTarget(O0,B0,h0),T.setClearColor(r,K0),YJ!==void 0)m.viewport=YJ;T.toneMapping=c0}function cQ(A,f,l){let m=f.isScene===!0?f.overrideMaterial:null;for(let u=0,D0=A.length;u<D0;u++){let A0=A[u],{object:O0,geometry:B0,group:h0}=A0,c0=A0.material;if(c0.allowOverride===!0&&m!==null)c0=m;if(O0.layers.test(l.layers))TH(O0,f,l,B0,c0,h0)}}function TH(A,f,l,m,u,D0){if(S!==null&&u.isNodeMaterial)S.setObject(A,u);if(A.onBeforeRender(T,f,l,m,u,D0),A.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),u.onBeforeRender(T,f,l,m,A,D0),u.transparent===!0&&u.side===sJ&&u.forceSinglePass===!1)u.side=q9,u.needsUpdate=!0,T.renderBufferDirect(l,f,m,u,A,D0),u.side=C7,u.needsUpdate=!0,T.renderBufferDirect(l,f,m,u,A,D0),u.side=sJ;else T.renderBufferDirect(l,f,m,u,A,D0);A.onAfterRender(T,f,l,m,u,D0)}function kH(A){let f=0;for(let l of A)if(l.texture!==null)f++;return f}function s7(A,f,l){if(f.isScene!==!0)f=HJ;let m=m0.get(A),u=C.state.lights,D0=C.state.shadowsArray,A0=u.state.version,O0=Z0.getParameters(A,u.state,D0,f,l,C.state.lightProbeGridArray),B0=Z0.getProgramCacheKey(O0),h0=m.programs;m.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?f.environment:null,m.fog=f.fog;let c0=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(m.envMap=tJ.get(A.envMap||m.environment,c0),m.envMapRotation=m.environment!==null&&A.envMap===null?f.environmentRotation:A.envMapRotation,h0===void 0)A.addEventListener("dispose",M0),h0=new Map,m.programs=h0,m.programVariants=new Map;let YJ=h0.get(B0);if(YJ!==void 0){if(m.currentProgram===YJ&&m.lightsStateVersion===A0)return wH(A,O0),YJ}else{if(O0.uniforms=Z0.getUniforms(A),S!==null&&A.isNodeMaterial)S.build(A,l,O0);A.onBeforeCompile(O0,T),YJ=Z0.acquireProgram(O0,B0),h0.set(B0,YJ),m.uniforms=O0.uniforms}let k0=m.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)k0.clippingPlanes=n.uniform;if(wH(A,O0),m.needsLights=DG(A),m.lightsStateVersion=A0,m.needsLights)k0.ambientLightColor.value=u.state.ambient,k0.sunLights.value=u.state.sun,k0.sunLightShadows.value=u.state.sunShadow,k0.directionalLights.value=u.state.directional,k0.directionalLightShadows.value=u.state.directionalShadow,k0.spotLights.value=u.state.spot,k0.spotLightShadows.value=u.state.spotShadow,k0.rectAreaLights.value=u.state.rectArea,k0.ltc_1.value=u.state.rectAreaLTC1,k0.ltc_2.value=u.state.rectAreaLTC2,k0.pointLights.value=u.state.point,k0.pointLightShadows.value=u.state.pointShadow,k0.hemisphereLights.value=u.state.hemi,k0.sunShadowMatrix.value=u.state.sunShadowMatrix,k0.sunShadowCascade.value=u.state.sunShadowCascade,k0.directionalShadowMatrix.value=u.state.directionalShadowMatrix,k0.spotLightMatrix.value=u.state.spotLightMatrix,k0.spotLightMap.value=u.state.spotLightMap,k0.pointShadowMatrix.value=u.state.pointShadowMatrix;return m.numLightProbeGrids=kH(C.state.lightProbeGridArray),m.currentProgram=YJ,m.uniformsList=null,YJ}function NG(A,f,l,m,u){let D0=m0.get(A),A0=D0.currentProgram.id+","+m+","+u,O0=D0.programVariants.get(A0);if(O0===void 0)O0=s7(A,f,l),D0.programVariants.set(A0,O0);else D0.currentProgram=O0,D0.uniformsList=null,D0.outputColorSpace=m,D0.toneMapping=u;return O0}function SH(A){if(A.uniformsList===null){let f=A.currentProgram.getUniforms();A.uniformsList=SQ.seqWithValue(f.seq,A.uniforms)}return A.uniformsList}function wH(A,f){let l=m0.get(A);l.outputColorSpace=f.outputColorSpace,l.batching=f.batching,l.batchingColor=f.batchingColor,l.instancing=f.instancing,l.instancingColor=f.instancingColor,l.instancingMorph=f.instancingMorph,l.skinning=f.skinning,l.morphTargets=f.morphTargets,l.morphNormals=f.morphNormals,l.morphColors=f.morphColors,l.morphTargetsCount=f.morphTargetsCount,l.numClippingPlanes=f.numClippingPlanes,l.numIntersection=f.numClipIntersection,l.vertexAlphas=f.vertexAlphas,l.vertexTangents=f.vertexTangents,l.toneMapping=f.toneMapping}function qG(A,f,l,m,u){if(f.isScene!==!0)f=HJ;i0.resetTextureUnits();let D0=f.fog,A0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?f.environment:null,O0=g===null?T.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:GJ.workingColorSpace,B0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,h0=tJ.get(m.envMap||A0,B0),c0=m.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,YJ=!!l.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),k0=!!l.morphAttributes.position,UJ=!!l.morphAttributes.normal,dJ=!!l.morphAttributes.color,CJ=O8;if(m.toneMapped){if(g===null||g.isXRRenderTarget===!0)CJ=T.toneMapping}let BJ=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,Y9=BJ!==void 0?BJ.length:0,T0=m0.get(m),L9=C.state.lights;if(Y0===!0){if(P0===!0||A!==c){let TJ=A===c&&m.id===t;n.setState(m,A,TJ)}}let RJ=!1,z6=!1;if(m.version===T0.__version){if(T0.needsLights&&T0.lightsStateVersion!==L9.state.version)RJ=!0;else if(u.isBatchedMesh&&T0.batching===!1)RJ=!0;else if(!u.isBatchedMesh&&T0.batching===!0)RJ=!0;else if(u.isBatchedMesh&&T0.batchingColor===!0&&u._colorsTexture===null)RJ=!0;else if(u.isBatchedMesh&&T0.batchingColor===!1&&u._colorsTexture!==null)RJ=!0;else if(u.isInstancedMesh&&T0.instancing===!1)RJ=!0;else if(!u.isInstancedMesh&&T0.instancing===!0)RJ=!0;else if(u.isSkinnedMesh&&T0.skinning===!1)RJ=!0;else if(!u.isSkinnedMesh&&T0.skinning===!0)RJ=!0;else if(u.isInstancedMesh&&T0.instancingColor===!0&&u.instanceColor===null)RJ=!0;else if(u.isInstancedMesh&&T0.instancingColor===!1&&u.instanceColor!==null)RJ=!0;else if(u.isInstancedMesh&&T0.instancingMorph===!0&&u.morphTexture===null)RJ=!0;else if(u.isInstancedMesh&&T0.instancingMorph===!1&&u.morphTexture!==null)RJ=!0;else if(T0.envMap!==h0)RJ=!0;else if(m.fog===!0&&T0.fog!==D0)RJ=!0;else if(T0.numClippingPlanes!==void 0&&(T0.numClippingPlanes!==n.numPlanes||T0.numIntersection!==n.numIntersection))RJ=!0;else if(T0.vertexAlphas!==c0)RJ=!0;else if(T0.vertexTangents!==YJ)RJ=!0;else if(T0.morphTargets!==k0)RJ=!0;else if(T0.morphNormals!==UJ)RJ=!0;else if(T0.morphColors!==dJ)RJ=!0;else if(T0.morphTargetsCount!==Y9)RJ=!0;else if(T0.numLightProbeGrids!==kH(C.state.lightProbeGridArray))RJ=!0;else if(T0.outputColorSpace!==O0||T0.toneMapping!==CJ)z6=!0}else RJ=!0,T0.__version=m.version;let G9=T0.currentProgram;if(RJ===!0||z6===!0){if(G9=z6===!0?NG(m,f,u,O0,CJ):s7(m,f,u),S&&m.isNodeMaterial)S.onUpdateProgram(m,G9,T0)}let nQ=!1,a8=!1,C6=!1,EJ=G9.getUniforms(),$9=T0.uniforms;if(q0.useProgram(G9.program))nQ=!0,a8=!0,C6=!0;if(m.id!==t)t=m.id,a8=!0;if(nQ||c!==A){if(q0.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();EJ.setValue(x,"projectionMatrix",A.projectionMatrix),EJ.setValue(x,"viewMatrix",A.matrixWorldInverse);let eJ=EJ.map.cameraPosition;if(eJ!==void 0)eJ.setValue(x,x0.setFromMatrixPosition(A.matrixWorld));if(nJ.logarithmicDepthBuffer)EJ.setValue(x,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)EJ.setValue(x,"isOrthographic",A.isOrthographicCamera===!0);if(c!==A)c=A,a8=!0,C6=!0}if(T0.needsLights){if(L9.state.sunShadowMap.length>0)EJ.setValue(x,"sunShadowMap",L9.state.sunShadowMap,i0);if(L9.state.directionalShadowMap.length>0)EJ.setValue(x,"directionalShadowMap",L9.state.directionalShadowMap,i0);if(L9.state.spotShadowMap.length>0)EJ.setValue(x,"spotShadowMap",L9.state.spotShadowMap,i0);if(L9.state.pointShadowMap.length>0)EJ.setValue(x,"pointShadowMap",L9.state.pointShadowMap,i0)}if(u.isSkinnedMesh){EJ.setOptional(x,u,"bindMatrix"),EJ.setOptional(x,u,"bindMatrixInverse");let TJ=u.skeleton;if(TJ){if(TJ.boneTexture===null)TJ.computeBoneTexture();EJ.setValue(x,"boneTexture",TJ.boneTexture,i0)}}if(u.isBatchedMesh){if(EJ.setOptional(x,u,"batchingTexture"),EJ.setValue(x,"batchingTexture",u._matricesTexture,i0),EJ.setOptional(x,u,"batchingIdTexture"),EJ.setValue(x,"batchingIdTexture",u._indirectTexture,i0),EJ.setOptional(x,u,"batchingColorTexture"),u._colorsTexture!==null)EJ.setValue(x,"batchingColorTexture",u._colorsTexture,i0)}let a9=l.morphAttributes;if(a9.position!==void 0||a9.normal!==void 0||a9.color!==void 0)b0.update(u,l,G9);if(a8||T0.receiveShadow!==u.receiveShadow)T0.receiveShadow=u.receiveShadow,EJ.setValue(x,"receiveShadow",u.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&f.environment!==null)$9.envMapIntensity.value=f.environmentIntensity;if($9.dfgLUT!==void 0)$9.dfgLUT.value=n1();if(a8){if(EJ.setValue(x,"toneMappingExposure",T.toneMappingExposure),T0.needsLights)FG($9,C6);if(D0&&m.fog===!0)e.refreshFogUniforms($9,D0);if(e.refreshMaterialUniforms($9,m,j0,v0,C.state.transmissionRenderTarget[A.id]),T0.needsLights&&T0.numLightProbeGrids>0){let TJ=L,eJ=0;for(let E8 of C.state.lightProbeGridArray){if(E8.texture===null)continue;TJ.textures[eJ]=E8.texture,TJ.min[eJ]=E8.boundingBox.min,TJ.max[eJ]=E8.boundingBox.max,TJ.resolution[eJ]=E8.resolution,TJ.intensity[eJ]=E8.intensity,eJ++}for(let E8 in TJ)TJ[E8].length=eJ;$9.probesSH.value=TJ.textures,$9.probesMin.value=TJ.min,$9.probesMax.value=TJ.max,$9.probesResolution.value=TJ.resolution,$9.probesIntensity.value=TJ.intensity}SQ.upload(x,SH(T0),$9,i0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)SQ.upload(x,SH(T0),$9,i0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)EJ.setValue(x,"center",u.center);if(EJ.setValue(x,"modelViewMatrix",u.modelViewMatrix),EJ.setValue(x,"normalMatrix",u.normalMatrix),EJ.setValue(x,"modelMatrix",u.matrixWorld),m.uniformsGroups!==void 0){let TJ=m.uniformsGroups;for(let eJ=0,E8=TJ.length;eJ<E8;eJ++){let vH=TJ[eJ];R0.update(vH,G9),R0.bind(vH,G9)}}return G9}function FG(A,f){A.ambientLightColor.needsUpdate=f,A.sunLights.needsUpdate=f,A.sunLightShadows.needsUpdate=f,A.directionalLights.needsUpdate=f,A.directionalLightShadows.needsUpdate=f,A.pointLights.needsUpdate=f,A.pointLightShadows.needsUpdate=f,A.spotLights.needsUpdate=f,A.spotLightShadows.needsUpdate=f,A.rectAreaLights.needsUpdate=f,A.hemisphereLights.needsUpdate=f}function DG(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return d},this.getActiveMipmapLevel=function(){return s},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(A,f,l){let m=m0.get(A);if(m.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;m0.get(A.texture).__webglTexture=f,m0.get(A.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:l,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,f){let l=m0.get(A);l.__webglFramebuffer=f,l.__useDefaultFramebuffer=f===void 0},this.setRenderTarget=function(A,f=0,l=0){g=A,d=f,s=l;let m=null,u=!1,D0=!1;if(A){let O0=m0.get(A);if(O0.__useDefaultFramebuffer!==void 0){q0.bindFramebuffer(x.FRAMEBUFFER,O0.__webglFramebuffer),o.copy(A.viewport),I0.copy(A.scissor),N0=A.scissorTest,q0.viewport(o),q0.scissor(I0),q0.setScissorTest(N0),t=-1;return}else if(O0.__webglFramebuffer===void 0)i0.setupRenderTarget(A);else if(O0.__hasExternalTextures)i0.rebindTextures(A,m0.get(A.texture).__webglTexture,m0.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let c0=A.depthTexture;if(O0.__boundDepthTexture!==c0){if(c0!==null&&m0.has(c0)&&(A.width!==c0.image.width||A.height!==c0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");i0.setupDepthRenderbuffer(A)}}let B0=A.texture;if(B0.isData3DTexture||B0.isDataArrayTexture||B0.isCompressedArrayTexture)D0=!0;let h0=m0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(h0[f]))m=h0[f][l];else m=h0[f];u=!0}else if(A.samples>0&&i0.useMultisampledRTT(A)===!1)m=m0.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(h0))m=h0[l];else m=h0;o.copy(A.viewport),I0.copy(A.scissor),N0=A.scissorTest}else o.copy(o0).multiplyScalar(j0).round(),I0.copy(g0).multiplyScalar(j0).round(),N0=XJ;if(l!==0)m=h;if(q0.bindFramebuffer(x.FRAMEBUFFER,m))q0.drawBuffers(A,m);if(q0.viewport(o),q0.scissor(I0),q0.setScissorTest(N0),u){let O0=m0.get(A.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+f,O0.__webglTexture,l)}else if(D0){let O0=f;for(let B0=0;B0<A.textures.length;B0++){let h0=m0.get(A.textures[B0]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+B0,h0.__webglTexture,l,O0)}}else if(A!==null&&l!==0){let O0=m0.get(A.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,O0.__webglTexture,l)}t=-1};function jH(A){let f=m0.get(A);if(f.__readFormat!==A.format||f.__readType!==A.type)f.__readFormat=A.format,f.__readType=A.type,f.__formatReadable=nJ.textureFormatReadable(A.format),f.__typeReadable=nJ.textureTypeReadable(A.type);return f}if(this.readRenderTargetPixels=function(A,f,l,m,u,D0,A0,O0=0){if(!(A&&A.isWebGLRenderTarget)){u0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B0=m0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&A0!==void 0)B0=B0[A0];if(Array.isArray(B0))B0=B0[0];if(B0){let h0=q0.getBoundFramebuffer(x.READ_FRAMEBUFFER);q0.bindFramebuffer(x.READ_FRAMEBUFFER,B0);try{let c0=A.textures[O0],YJ=c0.format,k0=c0.type;if(A.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+O0);let UJ=jH(c0);if(UJ.__formatReadable===!1){u0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(UJ.__typeReadable===!1){u0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(f>=0&&f<=A.width-m&&(l>=0&&l<=A.height-u))x.readPixels(f,l,m,u,Q0.convert(YJ),Q0.convert(k0),D0)}finally{q0.bindFramebuffer(x.READ_FRAMEBUFFER,h0)}}},this.readRenderTargetPixelsAsync=async function(A,f,l,m,u,D0,A0,O0=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B0=m0.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&A0!==void 0)B0=B0[A0];if(Array.isArray(B0))B0=B0[0];if(B0)if(f>=0&&f<=A.width-m&&(l>=0&&l<=A.height-u)){let h0=q0.getBoundFramebuffer(x.READ_FRAMEBUFFER);q0.bindFramebuffer(x.READ_FRAMEBUFFER,B0);let c0=A.textures[O0],YJ=c0.format,k0=c0.type;if(A.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+O0);let UJ=jH(c0);if(UJ.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(UJ.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dJ=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,dJ),x.bufferData(x.PIXEL_PACK_BUFFER,D0.byteLength,x.STREAM_READ),x.readPixels(f,l,m,u,Q0.convert(YJ),Q0.convert(k0),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),q0.bindFramebuffer(x.READ_FRAMEBUFFER,h0);let CJ=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await LX(x,CJ,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,dJ),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,D0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(dJ),x.deleteSync(CJ),D0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,f=null,l=0){let m=Math.pow(2,-l),u=Math.floor(A.image.width*m),D0=Math.floor(A.image.height*m),A0=f!==null?f.x:0,O0=f!==null?f.y:0;i0.setTexture2D(A,0),q0.activeTexture(x.TEXTURE0),x.copyTexSubImage2D(x.TEXTURE_2D,l,0,0,A0,O0,u,D0),q0.unbindTexture()},this.copyTextureToTexture=function(A,f,l=null,m=null,u=0,D0=0){let A0,O0,B0,h0,c0,YJ,k0,UJ,dJ,CJ=A.isCompressedTexture?A.mipmaps[D0]:A.image;if(l!==null)A0=l.max.x-l.min.x,O0=l.max.y-l.min.y,B0=l.isBox3?l.max.z-l.min.z:1,h0=l.min.x,c0=l.min.y,YJ=l.isBox3?l.min.z:0;else{let EJ=Math.pow(2,-u);if(A0=Math.floor(A.width*EJ),O0=Math.floor(A.height*EJ),A.isDataArrayTexture)B0=CJ.depth;else if(A.isData3DTexture)B0=Math.floor(CJ.depth*EJ);else B0=1;h0=0,c0=0,YJ=0}if(m!==null)k0=m.x,UJ=m.y,dJ=m.z;else k0=0,UJ=0,dJ=0;let BJ=Q0.convert(f.format),Y9=Q0.convert(f.type),T0;if(f.isData3DTexture)i0.setTexture3D(f,0),T0=x.TEXTURE_3D;else if(f.isDataArrayTexture||f.isCompressedArrayTexture)i0.setTexture2DArray(f,0),T0=x.TEXTURE_2D_ARRAY;else i0.setTexture2D(f,0),T0=x.TEXTURE_2D;q0.activeTexture(x.TEXTURE0),q0.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,f.flipY),q0.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),q0.pixelStorei(x.UNPACK_ALIGNMENT,f.unpackAlignment);let L9=q0.getParameter(x.UNPACK_ROW_LENGTH),RJ=q0.getParameter(x.UNPACK_IMAGE_HEIGHT),z6=q0.getParameter(x.UNPACK_SKIP_PIXELS),G9=q0.getParameter(x.UNPACK_SKIP_ROWS),nQ=q0.getParameter(x.UNPACK_SKIP_IMAGES);q0.pixelStorei(x.UNPACK_ROW_LENGTH,CJ.width),q0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,CJ.height),q0.pixelStorei(x.UNPACK_SKIP_PIXELS,h0),q0.pixelStorei(x.UNPACK_SKIP_ROWS,c0),q0.pixelStorei(x.UNPACK_SKIP_IMAGES,YJ);let a8=A.isDataArrayTexture||A.isData3DTexture,C6=f.isDataArrayTexture||f.isData3DTexture;if(A.isDepthTexture){let EJ=m0.get(A),$9=m0.get(f),a9=m0.get(EJ.__renderTarget),TJ=m0.get($9.__renderTarget);q0.bindFramebuffer(x.READ_FRAMEBUFFER,a9.__webglFramebuffer),q0.bindFramebuffer(x.DRAW_FRAMEBUFFER,TJ.__webglFramebuffer);for(let eJ=0;eJ<B0;eJ++){if(a8)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,m0.get(A).__webglTexture,u,YJ+eJ),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,m0.get(f).__webglTexture,D0,dJ+eJ);x.blitFramebuffer(h0,c0,h0+A0,c0+O0,k0,UJ,k0+A0,UJ+O0,x.DEPTH_BUFFER_BIT,x.NEAREST)}q0.bindFramebuffer(x.READ_FRAMEBUFFER,null),q0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(u!==0||A.isRenderTargetTexture||m0.has(A)){let EJ=m0.get(A),$9=m0.get(f);q0.bindFramebuffer(x.READ_FRAMEBUFFER,y),q0.bindFramebuffer(x.DRAW_FRAMEBUFFER,b);for(let a9=0;a9<B0;a9++){if(a8)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,EJ.__webglTexture,u,YJ+a9);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,EJ.__webglTexture,u);if(C6)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,$9.__webglTexture,D0,dJ+a9);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,$9.__webglTexture,D0);if(u!==0)x.blitFramebuffer(h0,c0,h0+A0,c0+O0,k0,UJ,k0+A0,UJ+O0,x.COLOR_BUFFER_BIT,x.NEAREST);else if(C6)x.copyTexSubImage3D(T0,D0,k0,UJ,dJ+a9,h0,c0,A0,O0);else x.copyTexSubImage2D(T0,D0,k0,UJ,h0,c0,A0,O0)}q0.bindFramebuffer(x.READ_FRAMEBUFFER,null),q0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(C6)if(A.isDataTexture||A.isData3DTexture)x.texSubImage3D(T0,D0,k0,UJ,dJ,A0,O0,B0,BJ,Y9,CJ.data);else if(f.isCompressedArrayTexture)x.compressedTexSubImage3D(T0,D0,k0,UJ,dJ,CJ.width,CJ.height,B0,BJ,CJ.data);else x.texSubImage3D(T0,D0,k0,UJ,dJ,A0,O0,B0,BJ,Y9,CJ);else if(A.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,D0,k0,UJ,A0,O0,BJ,Y9,CJ.data);else if(A.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,D0,k0,UJ,CJ.width,CJ.height,BJ,CJ.data);else x.texSubImage2D(x.TEXTURE_2D,D0,k0,UJ,A0,O0,BJ,Y9,CJ);if(q0.pixelStorei(x.UNPACK_ROW_LENGTH,L9),q0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,RJ),q0.pixelStorei(x.UNPACK_SKIP_PIXELS,z6),q0.pixelStorei(x.UNPACK_SKIP_ROWS,G9),q0.pixelStorei(x.UNPACK_SKIP_IMAGES,nQ),D0===0&&f.generateMipmaps===!0&&f.mipmapsAutoUpdate===!0)x.generateMipmap(T0);q0.unbindTexture()},this.initRenderTarget=function(A){if(m0.get(A).__webglFramebuffer===void 0)i0.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)i0.setTextureCube(A,0);else if(A.isData3DTexture)i0.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)i0.setTexture2DArray(A,0);else i0.setTexture2D(A,0);q0.unbindTexture()},this.resetState=function(){d=0,s=0,g=null,q0.reset(),W0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return WW}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=GJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=GJ._getUnpackColorSpace()}}var s1="float box(vec2 p, vec2 half_, float r){ vec2 q = abs(p) - half_ + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }",i1="varying vec2 at; varying vec3 place; void main(){ at = uv; vec4 w = modelMatrix * vec4(position, 1.); place = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }";function f7(J,Q,Z,$,K=0.8){let W=new SJ(new gJ(J+$*2,Q+$*2),new H8({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{size:{value:new $0(J,Q)},spread:{value:$},round:{value:Z},dark:{value:K}},vertexShader:i1,fragmentShader:`uniform vec2 size; uniform float spread, round, dark; varying vec2 at; varying vec3 place; ${s1}
      void main(){ float d = box((at - .5) * (size + spread * 2.), size * .5, round), k = clamp(1. - d / spread, 0., 1.); gl_FragColor = vec4(0., 0., 0., dark * (d < 0. ? 1. : k * k * k)); }`}));return W.rotation.x=-Math.PI/2,W.position.y=0.003,W.renderOrder=-1,W}function oZ(){let J=document.createElement("canvas");J.width=J.height=512;let Q=J.getContext("2d");Q.fillStyle="#000",Q.fillRect(0,0,512,512),Q.fillStyle="#fff";for(let N=0;N<4;N++)for(let E=0;E<4;E++)Q.fillRect(112+N*76,96+E*82,68,74);Q.strokeStyle=Q.fillStyle="rgba(0,0,0,.62)",Q.lineCap="round";let Z=7,$=()=>(Z=Z*16807%2147483647)/2147483647,K=(N,E,q,F,M)=>{let D=N+Math.cos(q)*F,O=E+Math.sin(q)*F;if(Q.lineWidth=M,Q.beginPath(),Q.moveTo(N,E),Q.lineTo(D,O),Q.stroke(),M<1.6)return;for(let B=0;B<4;B++){let L=0.25+$()*0.65;Q.save(),Q.translate(N+(D-N)*L,E+(O-E)*L),Q.rotate(q+($()-0.5)*2.4),Q.beginPath(),Q.ellipse(9,0,10,3.8,0,0,7),Q.fill(),Q.restore()}K(D,O,q+0.1+$()*0.5,F*0.78,M*0.72),K(D,O,q-0.2-$()*0.6,F*0.72,M*0.66)};K(436,470,-2.2,86,6),K(430,250,-2.7,62,4.5);let W=Q.getImageData(0,0,512,512),H=512,U=new Float32Array(H*H),X=new Float32Array(H*H);for(let N=0;N<H*H;N++)U[N]=W.data[N*4];let Y=(N,E,q,F,M)=>{for(let D=0;D<H;D++)for(let O=0;O<H;O++){let B=0;for(let L=-M;L<=M;L++)B+=N[Math.min(H-1,Math.max(0,D+F*L))*H+Math.min(H-1,Math.max(0,O+q*L))];E[D*H+O]=B/(2*M+1)}};for(let N of[3,2])Y(U,X,1,0,N),Y(X,U,0,1,N);for(let N=0;N<H*H;N++)W.data[N*4]=W.data[N*4+1]=W.data[N*4+2]=U[N];Q.putImageData(W,0,0);let G=new w9(J);return G.colorSpace=f8,G}function o6(J,Q,Z){let $=J.onBeforeCompile;return J.onBeforeCompile=(K)=>{$?.call(J,K),K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <begin_vertex>",`#include <begin_vertex>
at_ = position;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_; float rough_ = 1.; float h_(vec2 p){ return fract(sin(dot(p, vec2(41.31, 289.17))) * 45758.5453); } float n_(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + 1.), f.x), f.y); } float m_(vec2 p){ return n_(p) * .5 + n_(p * 2.03 + 7.) * .28 + n_(p * 4.1 + 3.) * .15 + n_(p * 8.3) * .07; }`).replace("#include <color_fragment>",`#include <color_fragment>
${Q}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * rough_, .05, 1.);`)},J.customProgramCacheKey=()=>Z,J}var rZ=(J,Q="at_.xz",{pores:Z=0.16,depth:$=1}={})=>`
  vec2 p = ${Q}; float b = p.y / ${J.toFixed(2)} + 40.5, id = floor(b), in_ = fract(b), own_ = h_(vec2(id, 3.)); p.x += own_ * 31.; float px = max(length(dFdx(p)), length(dFdy(p)));
  float bend = m_(vec2(p.x * .34, p.y * .9 + own_ * 9.)) - .5, ring = m_(vec2(p.x * .22 + own_ * 5., (p.y + bend * .8) * 4.4)), line = sin((p.y + bend * 1.05 + own_ * 3.) * 26.) * .5 + .5, vein = smoothstep(.55, 1., line) * smoothstep(.35, .75, ring);
  float fibre = m_(vec2(p.x * .9, p.y * 96.)) * (1. - smoothstep(.006, .022, px)) + .5 * smoothstep(.006, .022, px), pore = smoothstep(.70, .96, n_(vec2(p.x * 13., p.y * 260.))) * smoothstep(.35, .7, n_(p * vec2(2., 9.))) * (1. - smoothstep(.0015, .0045, px));
  float light_ = .80 + ${$.toFixed(2)} * (.30 * (own_ - .5) + .46 * (ring - .5) - .17 * vein + .20 * (fibre - .5) - ${Z.toFixed(2)} * pore); float seam = min(in_, 1. - in_) * ${J.toFixed(2)}; light_ *= mix(1., .36, (1. - smoothstep(.005, .011 + px, seam)));
  diffuseColor.rgb *= light_ * mix(vec3(1.08, .93, .76), vec3(1.02, 1.0, .96), own_ * .5 + ring * .5); rough_ = .84 + .4 * pore + .25 * (ring - .5) + .22 * (fibre - .5);`;function h8(J,Q,Z,$,K=Math.min(Z*0.32,0.02),W=10){let H=new M8,U=J/2-K,X=Q/2-K;$=Math.max(0.001,$-K),H.moveTo(-U+$,-X),H.lineTo(U-$,-X),H.absarc(U-$,-X+$,$,-Math.PI/2,0),H.lineTo(U,X-$),H.absarc(U-$,X-$,$,0,Math.PI/2),H.lineTo(-U+$,X),H.absarc(-U+$,X-$,$,Math.PI/2,Math.PI),H.lineTo(-U,-X+$),H.absarc(-U+$,-X+$,$,Math.PI,Math.PI*1.5);let Y=new PQ(H,{depth:Z-K*2,bevelEnabled:!0,bevelThickness:K,bevelSize:K,bevelSegments:4,curveSegments:W});return Y.translate(0,0,-Z/2+K),Y}var a6=(J,Q,Z=[0,0,0],$=[0,0,0])=>{let K=new SJ(J,Q);return K.position.set(...Z),K.rotation.set(...$),K},tZ=(J,Q=!0)=>{return J.castShadow=!0,J.receiveShadow=Q,J};class cW{constructor(){this.eye=new xJ,this.target=new F9(512,512,{type:g9,generateMipmaps:!0,minFilter:K6,samples:4}),this.matrix=new IJ;let J=new wJ({color:4138776,roughness:0.58,metalness:0,envMapIntensity:0.35});J.onBeforeCompile=(Q)=>{Q.uniforms.mirror={value:this.target.texture},Q.uniforms.mirrored={value:this.matrix},Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 mirrored; varying vec4 seenAt;`).replace("#include <fog_vertex>",`#include <fog_vertex>
seenAt = mirrored * modelMatrix * vec4(transformed, 1.);`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mirror; varying vec4 seenAt;`).replace("#include <opaque_fragment>",`
        vec2 m = seenAt.xy / seenAt.w; float wood_ = dot(diffuseColor.rgb, vec3(.33)); m += (wood_ - .08) * vec2(.006, .03);
        vec3 back = vec3(0.); float all = 0.; for (int i = 0; i < 13; i++) { float k = float(i) - 6., w = exp(-k * k * .07); back += texture2D(mirror, m + vec2(k * .0009, k * .0034), 1.9).rgb * w; all += w; } back /= all;
        float flat_ = pow(1. - max(0., dot(normal, normalize(vViewPosition))), 3.2);
        outgoingLight += back * (.05 + .62 * flat_) * (.65 + wood_ * 2.4);
        #include <opaque_fragment>`)},o6(J,rZ(1.9,"at_.xy",{pores:0.22}),"desk"),this.mesh=a6(new gJ(17,12),J,[0,0,2.6],[-Math.PI/2,0,0]),this.mesh.receiveShadow=!0}reflect(J,Q,Z,$){let{eye:K}=this,W=Z.getWorldPosition(new v),H=Z.getWorldDirection(new v);K.position.set(W.x,-W.y,W.z),K.up.set(0,-1,0),K.lookAt(W.x+H.x,-(W.y+H.y),W.z+H.z),K.updateMatrixWorld(),K.near=Z.near,K.far=Z.far,K.projectionMatrix.copy(Z.projectionMatrix),K.projectionMatrix.elements[8]*=-1,K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),this.matrix.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1).multiply(K.projectionMatrix).multiply(K.matrixWorldInverse);for(let U of $)U.visible=!1;J.setRenderTarget(this.target),J.clear(),J.render(Q,K),J.setRenderTarget(null);for(let U of $)U.visible=!0}}function PY(J){J.wrapS=J.wrapT=A7,J.repeat.set(2.6,1.3),J.anisotropy=4;let Q=a6(new gJ(22,11),new wJ({color:4934992,roughness:1,bumpMap:J,bumpScale:1.6,envMapIntensity:0.22}),[0,4.4,-3.3]);return Q.receiveShadow=!0,o6(Q.material,"float up_ = max(0., at_.y + 4.4); diffuseColor.rgb *= mix(.05, 1., 1. - exp(-up_ * 5.5)) * mix(.72, 1., smoothstep(0., 1.4, up_));","wall"),Q}function nW(){let J=document.createElement("canvas");J.width=1640,J.height=728;let Q=J.getContext("2d"),Z="#182236",$="#6d7484",K='-apple-system, "SF Pro Display", "Helvetica Neue", Inter, sans-serif';Q.fillStyle="#eceae4",Q.fillRect(0,0,1640,728),Q.fillStyle="#1c46a8",Q.fillRect(0,0,1640,112);let W=(G,N,E,q,F=500,M=Z,D=0)=>{Q.font=`${F} ${q}px ${K}`,Q.fillStyle=M,Q.letterSpacing=D+"px",Q.fillText(G,N,E)},H=(G,N,E,q,F=46)=>{W(G,E,q,21,500,$,0.6),W(N,E,q+F+6,F,600,Z,-F*0.02)};Q.fillStyle="#fff",Q.save(),Q.translate(56,36),Q.scale(1.9,1.9),Q.fill(new Path2D("M0 20C9 19 15 9 24 3 18 14 13 19 6 21Z")),Q.restore(),W("Blue Air",116,72,40,650,"#fff",-0.6),W("Boarding pass",870,70,29,500,"rgb(255 255 255 / .86)"),W("HOM",56,262,118,700,Z,-4),W("CDG",640,262,118,700,Z,-4),W("Home",60,308,26,500,$),W("Paris, Charles de Gaulle",644,308,26,500,$),Q.strokeStyle="#a9b0bf",Q.lineWidth=3,Q.setLineDash([3,11]),Q.lineCap="round",Q.beginPath(),Q.moveTo(350,222),Q.lineTo(604,222),Q.stroke(),Q.setLineDash([]),Q.fillStyle="#1c46a8",Q.save(),Q.translate(500,222),Q.rotate(Math.PI/2),Q.scale(2.1,2.1),Q.fill(new Path2D("M0-15c1.500 0 2.200 2 2.200 4.500V-4.500L13 2.500V5.500L2.200 2V8.500L5.500 11.500V13.500L0 12-5.500 13.500V11.500L-2.200 8.500V2L-13 5.500V2.500L-2.200-4.500V-10.500C-2.200-13-1.500-15 0-15Z")),Q.restore(),H("Date","3 March",60,410),H("Boarding","9:05",330,410),H("Departs","9:40",540,410),H("Gate","B22",740,410),H("Seat","14A",920,410),H("Flight","318",60,560,36),H("Class","Economy",330,560,36),H("Group","3",540,560,36),Q.strokeStyle="#b8b6ad",Q.lineWidth=4,Q.setLineDash([4,14]),Q.beginPath(),Q.moveTo(1150,130),Q.lineTo(1150,716),Q.stroke(),Q.setLineDash([]),W("CDG",1200,224,74,700,Z,-2),H("Seat","14A",1200,290,40),H("Gate","B22",1390,290,40),Q.fillStyle=Z;let U=11,X=()=>(U=U*16807%2147483647)/2147483647;for(let G=0;G<30;G++)for(let N=0;N<30;N++)if(X()>0.52||G<2||N<2)Q.fillRect(1200+G*9.4,410+N*9.4,9.6,9.6);let Y=new w9(J);return Y.colorSpace=H6,Y.anisotropy=12,Y}function zY(){let J=new hJ,Q=new wJ({color:6042146,roughness:0.66,metalness:0}),Z=new wJ({color:12169892,roughness:0.95});J.add(tZ(a6(h8(0.98,1.36,0.022,0.05,0.007),Q,[0,0.012,0],[-Math.PI/2,0,0]))),J.add(tZ(a6(h8(0.93,1.31,0.075,0.03,0.004),Z,[0.012,0.058,0],[-Math.PI/2,0,0]))),J.add(tZ(a6(h8(0.98,1.36,0.022,0.05,0.007),Q,[0,0.105,0],[-Math.PI/2,0,0]))),J.add(f7(0.94,1.3,0.04,0.16)),J.add(a6(new W8(0.034,0.125,1.375),new wJ({color:856600,roughness:0.7}),[0.34,0.0605,0]));let $=nW(),K=tZ(a6(new W8(1.02,0.006,0.453),[Z,Z,new wJ({map:$,roughness:0.7,color:13224393}),Z,Z,Z],[0.05,0.1195,0.02],[0,0.32,0]));return J.add(K),J}function _Y(J,Q=!1){let Z=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),K=new Set(Object.keys(J[0].morphAttributes)),W={},H={},U=J[0].morphTargetsRelative,X=new kJ;X.morphTargetsRelative=U;let Y=0;for(let G=0;G<J.length;++G){let N=J[G],E=0,q=0;if(Z!==(N.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let F in N.attributes){if(!$.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+F+'" attribute exists among all geometries, or in none of them.'),null;if(W[F]===void 0)W[F]=[];W[F].push(N.attributes[F]),E++}if(E!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(U!==N.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let F in N.morphAttributes){if(!K.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(N.morphAttributes[F].length!==J[0].morphAttributes[F].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have the same number of morph targets for the "'+F+'" morph attribute.'),null;if(H[F]===void 0)H[F]=[];H[F].push(N.morphAttributes[F]),q++}if(q!==K.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of morph attributes."),null;if(Q){let F;if(Z)F=N.index.count;else if(N.attributes.position!==void 0)F=N.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;X.addGroup(Y,F,G),Y+=F}}if(Z){let G=0,N=[];for(let E=0;E<J.length;++E){let q=J[E].index;for(let F=0;F<q.count;++F)N.push(q.getX(F)+G);G+=J[E].attributes.position.count}X.setIndex(N)}for(let G in W){let N=CY(W[G]);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;X.setAttribute(G,N)}for(let G in H){let N=H[G][0].length;if(N===0)continue;X.morphAttributes=X.morphAttributes||{},X.morphAttributes[G]=[];for(let E=0;E<N;++E){let q=[];for(let M=0;M<H[G].length;++M)q.push(H[G][M][E]);let F=CY(q);if(!F)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;X.morphAttributes[G].push(F)}}return X}function CY(J){let Q,Z,$,K=-1,W=0;for(let Y=0;Y<J.length;++Y){let G=J[Y];if(Q===void 0)Q=G.array.constructor;if(Q!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Z===void 0)Z=G.itemSize;if(Z!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=G.normalized;if($!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let N=G.isInterleavedBufferAttribute?h9:G.gpuType;if(K===-1)K=N;if(K!==N)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;W+=G.count*Z}let H=new Q(W),U=new Q8(H,Z,$),X=0;for(let Y=0;Y<J.length;++Y){let G=J[Y];if(G.isInterleavedBufferAttribute){let N=X/Z;for(let E=0,q=G.count;E<q;E++)for(let F=0;F<Z;F++){let M=G.getComponent(E,F);U.setComponent(E+N,F,M)}}else H.set(G.array,X);X+=G.count*Z}if(K!==void 0)U.gpuType=K;return U}var o1=new Float64Array(1),DV=new Int32Array(o1.buffer);var S0=0.011;function O9(J,Q,Z,{corner:$=18,edge:K=1,front:W=K,circle:H=!1}={}){let U=Math.min(H?Z:Z*1.16,J/2,Q/2),X=H?2:2.32,Y=J/2,G=Q/2,N=[],E=(F,M,D)=>{for(let O=1;O<=D;O++)N.push([F[0]+(M[0]-F[0])*O/(D+1),F[1]+(M[1]-F[1])*O/(D+1)])},q=(F,M,D,O,B)=>{for(let L=0;L<=$;L++){let I=L/$*Math.PI/2,C=Math.pow(Math.abs(Math.cos(I)),2/X),P=Math.pow(Math.abs(Math.sin(I)),2/X),[V,z]=B?[P,C]:[C,P];N.push([F+D*U*V,M+O*U*z])}};return q(Y-U,-G+U,1,-1,!0),E([Y,-G+U],[Y,G-U],K),q(Y-U,G-U,1,1,!1),E([Y-U,G],[-Y+U,G],K),q(-Y+U,G-U,-1,1,!0),E([-Y,G-U],[-Y,-G+U],K),q(-Y+U,-G+U,-1,-1,!1),E([-Y+U,-G],[Y-U,-G],W),N}function B8(J,Q,Z,$,K={}){let{dent:W}=K,H=$.map((U)=>{let X=[],Y=[],G=U.map(([q,F])=>O9(J-q*2,Q-q*2,Math.max(0.05,Z-q),K).map(([M,D])=>[M,W?W(M,D,F):D,F])),N=G[0].length;for(let q of G)for(let F of q)X.push(...F);for(let q=0;q+1<G.length;q++)for(let F=0;F<N;F++){let M=q*N+F,D=q*N+(F+1)%N;Y.push(M,D,M+N,D,D+N,M+N)}let E=new kJ;return E.setAttribute("position",new s0(X,3)),E.setIndex(Y),E.computeVertexNormals(),E.setAttribute("uv",new s0(new Float32Array(X.length/3*2),2)),E.toNonIndexed()});return j9(H)}function _9(J,Q,Z=[],$=!1){let K=new M8(J.map(([H,U])=>new $0(H,U)));for(let H of Z)K.holes.push(new P7(H.map(([U,X])=>new $0(U,X))));let W=new d6(K);if($){let H=W.index.array;for(let U=0;U<H.length;U+=3)[H[U],H[U+1]]=[H[U+1],H[U]];W.computeVertexNormals()}return W.translate(0,0,Q),W.toNonIndexed()}var sW=(J,Q,Z)=>J.map(([$,K])=>[$+Q,K+Z]);function j9(J){let Q=_Y(J.map((Z)=>{Z=Z.index?Z.toNonIndexed():Z;for(let $ of Object.keys(Z.attributes))if(!["position","normal","uv"].includes($))Z.deleteAttribute($);return Z}));for(let Z of J)Z.dispose();return Q}var E6=(J,Q,Z=1,$=7,K=1)=>Array.from({length:$+1},(W,H)=>{let U=H/$*Math.PI/2;return[J*(1-Math.cos(U)),Q-Z*J*K*(1-Math.sin(U))]});function r6(J,Q,Z,$,K,W){return j9([B8(J,Q,Z,[[[0,0],[0,$-K]],E6(K,$,1,4)],W),_9(O9(J-K*2,Q-K*2,Math.max(0.05,Z-K),W),$)])}var I8=312.6,g8=221.2,N6=12.5,vJ=11.2,wQ=1.3,p8={w:302.4,h:196.4},H9={w:277.4,h:114.2,back:20.5},x7={w:130,h:80.5,front:3.4},t6=g8/2-H9.back-H9.h/2,AY=-g8/2+x7.front+x7.h/2,R9=(J,Q,Z=!1,$=!0)=>{J.scale(S0,S0,S0);let K=new SJ(J,Q);return K.castShadow=Z,K.receiveShadow=$,K};function aW(J=256,Q=150,Z=215){let $=document.createElement("canvas");$.width=$.height=J;let K=$.getContext("2d"),W=K.createImageData(J,J),H=7,U=()=>(H=H*16807%2147483647)/2147483647;for(let Y=0;Y<W.data.length;Y+=4)W.data[Y]=W.data[Y+1]=W.data[Y+2]=Q+(Z-Q)*(U()+U())/2,W.data[Y+3]=255;K.putImageData(W,0,0);let X=new w9($);return X.wrapS=X.wrapT=A7,X}var iW=19.05,oW=18.95,eZ=2.6,a1=[["esc*1.5","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","touch"],["~|`","!|1","@|2","#|3","$|4","%|5","^|6","&|7","*|8","(|9",")|0","_|-","+|=","delete*1.5"],["tab*1.5",..."QWERTYUIOP","{|[","}|]","||\\"],["caps lock*1.75",..."ASDFGHJKL",":|;",`"|'`,"return*1.75"],["shift*2.25",..."ZXCVBNM","<|,",">|.","?|/","shift*2.25"],["fn","control","option","command*1.25","space*5","command*1.25","option","left","updown","right"]];function r1(){let J=[],Q=[],Z=H9.h/2-(H9.h-(oW*6-eZ))/2,$=-(iW*14.5-eZ)/2,K=(W,H,U,X)=>{let Y=r6(U,X,1.7,1.25,0.28,{corner:4});Y.translate(W,H,0),Q.push(Y)};return a1.forEach((W,H)=>{let U=$,X=Z-H*oW,Y=oW-eZ;for(let G of W){let[N,E="1"]=G.length>1&&/\*[\d.]+$/.test(G)?G.split(/\*(?=[\d.]+$)/):[G],q=iW*+E-eZ,F=U+q/2;if(N==="updown"){let M=(Y-0.9)/2;K(F,X-M/2,q,M),K(F,X-Y+M/2,q,M),J.push(["up",F,X-M/2,q,M],["down",F,X-Y+M/2,q,M])}else if(N==="left"||N==="right"){let M=(Y-0.9)/2;K(F,X-Y+M/2,q,M),J.push([N,F,X-Y+M/2,q,M])}else K(F,X-Y/2,q,Y),J.push([N,F,X-Y/2,q,Y,U<0?"left":"right"]);U+=iW*+E}}),{tops:J,body:j9(Q)}}function t1(J){let Q=document.createElement("canvas"),Z=4096/H9.w;Q.width=4096,Q.height=Math.round(H9.h*Z);let $=Q.getContext("2d");$.scale(Z,Z),$.translate(H9.w/2,H9.h/2),$.fillStyle=$.strokeStyle="#fff",$.lineCap=$.lineJoin="round",$.textBaseline="middle";let K=(E,q=400)=>$.font=`${q} ${E}px "SF Pro Text", -apple-system, "Helvetica Neue", Inter, sans-serif`,W=(E,q,F,M,D,O="center")=>{K(M,D),$.textAlign=O,$.fillText(E,q,F)},H=(E,q,F,M=1,D=!1,O=0.32)=>{$.save(),$.translate(q,F),$.scale(M,M),$.lineWidth=O/M;let B=new Path2D(E);D?$.fill(B):$.stroke(B),$.restore()},U=(E,q,F,M)=>{$.lineWidth=0.32,$.beginPath(),$.arc(E,q,F,0,7),$.stroke();for(let D=0;D<8;D++){let O=D*Math.PI/4;$.beginPath(),$.moveTo(E+Math.cos(O)*(F+0.55),q+Math.sin(O)*(F+0.55)),$.lineTo(E+Math.cos(O)*(F+0.55+M),q+Math.sin(O)*(F+0.55+M)),$.stroke()}},X=(E,q,F)=>{H("M-2 -.7H-1L.3 -1.8V1.8L-1 .7H-2Z",E-0.6,q,1,!0);for(let M=0;M<F;M++)$.lineWidth=0.32,$.beginPath(),$.arc(E-0.2,q,1.2+M*0.85,-0.75,0.75),$.stroke()},Y={F1:(E,q)=>U(E,q,0.75,0.28),F2:(E,q)=>U(E,q,1,0.6),F3:(E,q)=>{$.lineWidth=0.3;for(let[F,M,D,O]of[[-2.2,-1.4,1.7,1.2],[-0.1,-1.4,2.3,1.2],[-2.2,0.3,2.3,1.2],[0.5,0.3,1.7,1.2]])$.strokeRect(E+F,q+M,D,O)},F4:(E,q)=>{$.lineWidth=0.36,$.beginPath(),$.arc(E-0.3,q-0.3,1.25,0,7),$.moveTo(E+0.65,q+0.65),$.lineTo(E+1.7,q+1.7),$.stroke()},F5:(E,q)=>{H("M-.7 -1.1A.7 .7 0 0 1 .7 -1.1V.1A.7 .7 0 0 1 -.7 .1Z",E,q-0.5,1),H("M-1.4 0A1.4 1.4 0 0 0 1.4 0M0 1.4V2.1",E,q-0.4,1)},F6:(E,q)=>H("M1.5 .9A1.9 1.9 0 1 1 -.6 -1.8A1.6 1.6 0 0 0 1.5 .9Z",E,q,1),F7:(E,q)=>H("M-.1 -1.1V1.1L-2 0ZM1.9 -1.1V1.1L0 0Z",E,q,1,!0),F8:(E,q)=>H("M-2 -1.1V1.1L-.1 0ZM.6 -1.1H1.1V1.1H.6ZM1.6 -1.1H2.1V1.1H1.6Z",E,q,1,!0),F9:(E,q)=>H("M.1 -1.1V1.1L2 0ZM-1.9 -1.1V1.1L0 0Z",E,q,1,!0),F10:(E,q)=>X(E+0.5,q,0),F11:(E,q)=>X(E,q,1),F12:(E,q)=>X(E,q,2)},G={tab:1,"caps lock":1,shift:1,delete:1,return:1,esc:1};for(let[E,q,F,M,D,O]of J){let B=q,L=-F;if(Y[E])Y[E](B,L-1.4),W(E,B,L+4.6,2.1);else if(E==="touch"||E==="space")continue;else if(G[E]){let I=O==="right"&&E!=="esc";if(W(E,I?B+M/2-1.9:B-M/2+1.9,L+D/2-3,2.75,400,I?"right":"left"),E==="caps lock")$.beginPath(),$.arc(B-M/2+2.6,L-D/2+2.8,0.5,0,7),$.globalAlpha=0.3,$.fill(),$.globalAlpha=1}else if(E==="fn"){W("fn",B+M/2-1.8,L-D/2+3.2,2.75,400,"right"),$.lineWidth=0.3;let I=B-M/2+3.4,C=L+D/2-3.4;$.beginPath(),$.arc(I,C,1.6,0,7),$.moveTo(I-1.6,C),$.lineTo(I+1.6,C),$.ellipse(I,C,0.7,1.6,0,0,7),$.stroke()}else if(["control","option","command"].includes(E)){let I=B>0;W({control:"⌃",option:"⌥",command:"⌘"}[E],I?B-M/2+1.8:B+M/2-1.8,L-D/2+3.5,3.5,400,I?"left":"right"),W(E,I?B-M/2+1.8:B+M/2-1.8,L+D/2-2.9,2.5,400,I?"left":"right")}else if(["left","right","up","down"].includes(E))$.save(),$.translate(B,L),$.rotate({right:0,down:Math.PI/2,left:Math.PI,up:-Math.PI/2}[E]),$.beginPath(),$.moveTo(-0.75,-1),$.lineTo(0.95,0),$.lineTo(-0.75,1),$.closePath(),$.fill(),$.restore();else if(E.includes("|")&&E.length===3){let[I,C]=[E[0],E[2]];W(I,B,L-3.1,3.7),W(C,B,L+3.1,3.9)}else W(E,B,L+0.1,4.9)}let N=new w9(Q);return N.anisotropy=16,N.colorSpace=H6,N}function e1(){let J=document.createElement("canvas");J.width=128,J.height=1408;let Q=J.getContext("2d");Q.fillStyle="#000",Q.fillRect(0,0,128,1408),Q.fillStyle="#fff";for(let $=0;$<88;$++)for(let K=0;K<9;K++)Q.beginPath(),Q.arc(8+K*14+$%2*7,8+$*16,4.1,0,7),Q.fill();let Z=new w9(J);return Z.anisotropy=16,Z}class rW{constructor(J){let Q=aW(),Z=new jJ({color:12896204,metalness:1,roughness:0.52,roughnessMap:Q,envMapIntensity:1.15}),$=new wJ({color:328966,roughness:0.72,metalness:0.1,envMapIntensity:0.4}),K=new jJ({color:131587,roughness:0.09,clearcoat:1,clearcoatRoughness:0.04,envMapIntensity:0.8});this.metal=Z;let W=this.group=new hJ,H=this.low=new hJ;H.rotation.x=-Math.PI/2,H.position.y=wQ*S0,W.add(H,f7(I8*S0*0.97,g8*S0*0.95,0.13,0.34,0.9));let U=27.5,X=(U0,n0,o0)=>{if(n0>-g8/2+6)return n0;let g0=DQ.smoothstep(U+1.6-Math.abs(U0),0,3.2),XJ=DQ.smoothstep(o0,vJ*0.42,vJ*0.62);return n0+2.9*g0*XJ},Y={corner:16,edge:1,front:150,dent:X},G=4.6,N=[...E6(G,0,-1,9).reverse(),[0,vJ*0.4],[0,vJ*0.5],[0,vJ*0.6],[0,vJ*0.75],[0,vJ-0.55]],E=[[0,vJ-0.55],[0.12,vJ-0.2],[0.42,vJ]],q=O9(I8-0.84,g8-0.84,N6-0.42,Y).map(([U0,n0])=>[U0,X(U0,n0,vJ)]),F=sW(O9(H9.w,H9.h,3.2,{corner:8}),0,t6),M=sW(O9(x7.w+0.5,x7.h+0.5,3.4,{corner:8}),0,AY);H.add(R9(j9([B8(I8,g8,N6,[N,E],Y),_9(q,vJ,[F,M]),_9(O9(I8-G*2,g8-G*2,N6-G,{corner:16}),0,[],!0)]),Z,!0));let D=R9(j9([_9(F,vJ-1.35),B8(H9.w,H9.h,3.2,[[[0,vJ],[0,vJ-1.35]]],{corner:8}).translate(0,t6,0)]),$);D.material=$,H.add(D);let{tops:O,body:B}=r1();B.translate(0,t6,vJ-1.35);let L=R9(B,new wJ({color:657931,roughness:0.58,metalness:0,envMapIntensity:0.55}));H.add(L);let I=t1(O);this.letters=new p9({color:16777215,map:I,alphaMap:I,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});let C=R9(new gJ(H9.w,H9.h),this.letters,!1,!1);C.position.set(0,t6*S0,(vJ-0.07)*S0),H.add(C),this.under=new p9({color:16777215,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1});let P=R9(new gJ(H9.w-3,H9.h-3),this.under,!1,!1);P.position.set(0,t6*S0,(vJ-1.3)*S0),H.add(P);let[,V,z]=O.find((U0)=>U0[0]==="touch"),T=R9(new u6(5.1,5.5,48),new wJ({color:3815998,metalness:0.9,roughness:0.3}),!1);T.position.set(V*S0,(t6+z)*S0,(vJ-0.06)*S0),H.add(T);let j=R9(_9(M,vJ-0.5),$);H.add(j);let S=R9(r6(x7.w,x7.h,3.2,0.5,0.1,{corner:8}),new jJ({color:12369861,metalness:1,roughness:0.56,envMapIntensity:1.1}));S.position.set(0,AY*S0,(vJ-0.53)*S0),H.add(S);let h=new wJ({color:1052690,alphaMap:e1(),transparent:!0,roughness:0.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let U0 of[-1,1]){let n0=R9(new gJ(9.4,104),h,!1);n0.position.set(U0*(H9.w/2+9.1)*S0,t6*S0,(vJ+0.02)*S0),H.add(n0)}for(let[U0,n0]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let o0=R9(new m9(8,7.4,wQ+0.4,32).rotateX(Math.PI/2),$,!1);o0.position.set(U0*(I8/2-24)*S0,n0*(g8/2-22)*S0,-wQ/2*S0),H.add(o0)}let y=this.lid=new hJ,b=215.6,d=3.9,s=-g8/2*S0;this.top=(wQ+vJ)*S0,y.position.set(0,this.top,s-0.6*S0),W.add(y);let g=R9(new m9(3.3,3.3,268,24).rotateZ(Math.PI/2),$,!1);g.position.set(0,(wQ+vJ-3)*S0,s+1.2*S0),W.add(g);let t=j9([B8(I8,b,N6,[[...E6(2.6,-d,-1,7).reverse(),[0,-0.5]],[[0,-0.5],[0.15,-0.12],[0.5,0]]],{corner:16}),_9(O9(I8-5.2,b-5.2,N6-2.6,{corner:16}),-d,[],!0),_9(O9(I8-1,b-1,N6-0.5,{corner:16}),0,[O9(I8-2.6,b-2.6,N6-1.3,{corner:16})])]);t.translate(0,b/2,0),y.add(R9(t,Z,!0,!1));let c=j9([_9(O9(I8-2.6,b-2.6,N6-1.3,{corner:16}),-0.12)]);c.translate(0,b/2,0),y.add(R9(c,K,!0,!1)),this.face=R9(new gJ(p8.w,p8.h),J,!1,!1),this.face.position.set(0,(b-5.2-p8.h/2)*S0,-0.02*S0),y.add(this.face);let o=new M8,I0=23,N0=2;o.moveTo(0,I0),o.quadraticCurveTo(N0,N0,I0,0),o.quadraticCurveTo(N0,-N0,0,-I0),o.quadraticCurveTo(-N0,-N0,-I0,0),o.quadraticCurveTo(-N0,N0,0,I0),this.badge=new jJ({color:15265269,metalness:1,roughness:0.16,envMapIntensity:1.6,emissive:10274559,emissiveIntensity:0,side:sJ});let r=R9(new d6(o,24),this.badge,!1);r.position.set(0,b*0.5*S0,-(d+0.1)*S0),r.rotation.y=Math.PI,y.add(r);let K0=document.createElement("canvas");K0.width=K0.height=128;let z0=K0.getContext("2d"),v0=z0.createRadialGradient(64,64,0,64,64,64);for(let[U0,n0]of[[0,1],[0.16,0.52],[0.38,0.17],[0.7,0.035],[1,0]])v0.addColorStop(U0,`rgb(255 255 255 / ${n0})`);z0.fillStyle=v0,z0.fillRect(0,0,128,128),this.aura=new p9({map:new w9(K0),transparent:!0,opacity:0,depthWrite:!1,blending:YQ,toneMapped:!1,side:sJ});let j0=R9(new gJ(150,150),this.aura,!1);j0.position.set(0,b*0.5*S0,-(d+0.05)*S0),y.add(j0),this.open(1)}open(J){let Q=Math.min(1,J/0.12),{lid:Z}=this;Z.rotation.x=Math.PI/2-1.8158*J,Z.position.y=this.top+(0.45-1.55*Q)*S0,Z.scale.y=1+0.0252*(1-Math.min(1,J/0.5))}corners(){let J=p8.w*S0/2,Q=p8.h*S0/2;return[[-J,Q],[J,Q],[J,-Q],[-J,-Q]].map(([Z,$])=>this.face.localToWorld(new v(Z,$,0.001)))}}var jQ=71.9,b7=150,tW=8.75,eW=12.9,J$={w:66.59217391304348,h:144.78},h7=(J,Q,Z=!1,$=!1)=>{J.scale(S0,S0,S0);let K=new SJ(J,Q);return K.castShadow=Z,K.receiveShadow=$,K};class JH{constructor(J){let Q=this.group=new hJ,Z=this.flat=new hJ,$=this.body=new hJ;Z.rotation.x=-Math.PI/2,Q.add(Z),Z.add($);let K=new jJ({color:4724513,metalness:1,roughness:0.46,roughnessMap:aW(256,160,225),envMapIntensity:1.5}),W=new jJ({color:65794,roughness:0.06,clearcoat:1,clearcoatRoughness:0.03,envMapIntensity:0.9});K.onBeforeCompile=(M)=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <begin_vertex>",`#include <begin_vertex>
at_ = position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 at_;`).replace("#include <color_fragment>",`#include <color_fragment>
float line_ = 1. - smoothstep(${(0.42*S0).toFixed(5)}, ${(0.62*S0).toFixed(5)}, abs(abs(at_.y) - ${(61.8*S0).toFixed(5)})); diffuseColor.rgb *= 1. - .45 * line_;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - .8 * line_;`)};let H={corner:22},U=tW/2,X=[...E6(2.9,-U,-1,9).reverse(),...E6(2.9,U,1,9).slice(0,7)];$.add(h7(j9([B8(jQ,b7,eW,[X],H),_9(O9(jQ-5.8,b7-5.8,eW-2.9,H),-U,[],!0)]),K,!0));let Y=E6(2.9,U,1,9)[6],G=jQ-Y[0]*2,N=b7-Y[0]*2,E=eW-Y[0];$.add(h7(j9([B8(G,N,E,[[[0,Y[1]],[0.12,U-0.38],[0.42,U-0.12],[0.95,U]]],H),_9(O9(G-1.9,N-1.9,E-0.95,H),U)]),W,!0)),this.face=h7(_9(O9(J$.w,J$.h,9.6,H),0),J),this.face.position.z=(U+0.03)*S0,$.add(this.face);let q=h7(r6(13.5,0.55,0.27,0.05,0.02,{corner:4}),new wJ({color:1513242,roughness:0.9}));q.position.set(0,(b7/2-1.75)*S0,(U-0.02)*S0),$.add(q);let F=(M,D,O,B=0.55,L=3.3)=>{let I=O-D,C=r6(I,L,L/2,B+0.5,0.3,{corner:8});C.rotateZ(Math.PI/2),C.rotateY(M*Math.PI/2);let P=h7(C,K,!0);P.position.set(M*(jQ/2-0.5)*S0,(b7/2-(D+O)/2)*S0,0),$.add(P)};F(-1,30.6,37.6),F(-1,42.9,53.6),F(-1,57,67.7),F(1,46.6,64.2),F(1,88.5,105.5,0.08,3.6),this.back($,K,H),this.shade=f7(jQ*S0*1.02,b7*S0*1.01,0.14,0.1,0.85),this.shade.position.y=0.003,Q.add(this.shade),this.turn(1)}turn(J){let Q=Math.sin(Math.PI*J),Z=tW/2+(J>0.5?2.2:0.3);this.flat.position.y=Z*S0+Q*0.95,this.flat.rotation.x=-Math.PI/2+(J>0.5?0.024:-0.006)+Q*0.1,this.body.rotation.y=Math.PI*(1-J),this.shade.scale.setScalar(1+Q*0.5),this.shade.material.uniforms.dark.value=0.85*(1-Q*0.75)}back(J,Q,Z){let $=(Y,G,N=0,E=0,q=0)=>{Y.rotateY(Math.PI);let F=h7(Y,G,!0,!0);return F.position.set(N*S0,E*S0,q*S0),J.add(F),F},K=-tW/2,W=new jJ({color:2821396,metalness:0.4,roughness:0.42,envMapIntensity:1.1}),H=new jJ({color:197380,roughness:0.12,clearcoat:1,clearcoatRoughness:0.03}),U=new jJ({color:790564,roughness:0.04,metalness:0.4,clearcoat:1,envMapIntensity:1.6}),X=Array.from({length:9},(Y,G)=>{let N=G/8,E=N*N*(3-2*N);return[N*3.2,E*2.5]});$(j9([B8(66.5,42.5,11.2,[X],Z),_9(O9(60.1,36.1,8,Z),2.5)]),Q,0,50.4,K+0.1),$(r6(63,90,9.4,0.28,0.16,Z),W,0,-21.4,K+0.1);for(let[Y,G]of[[-19.6,60.2],[-19.6,41.2],[-2.6,50.7]])$(j9([B8(17.2,17.2,8.6,[[[0,0],[0,1.5]],[[0,1.5],[0.18,1.8],[0.5,1.95],[1.25,1.95]],[[1.25,1.95],[1.4,1.5]]],{corner:14,circle:!0})]),Q,-Y,G,K-2.3),$(new m9(7.3,7.3,1.5,48).rotateX(Math.PI/2),H,-Y,G,K-3.1),$(new R8(3.4,40),U,-Y,G,K-3.87),$(new u6(3.4,3.75,40),new wJ({color:2829107,metalness:0.8,roughness:0.3}),-Y,G,K-3.88);$(new R8(3.3,40),new jJ({color:15262418,roughness:0.35,clearcoat:1}),-21.5,60.4,K-2.46),$(new R8(3.3,40),H,-21.5,41.2,K-2.46),$(new R8(0.62,20),H,-21.5,50.6,K-2.46)}corners(){let J=J$.w*S0/2,Q=J$.h*S0/2;return[[-J,Q],[J,Q],[J,-Q],[-J,-Q]].map(([Z,$])=>this.face.localToWorld(new v(Z,$,0.001)))}}var q6=(J,Q,Z,$,K=Q)=>({name:J,light:Q,night:Z,day:$,deep:K}),lJ={midnight:q6("Midnight",[0.55,0.8,1],[0.031,0.043,0.074],[0.945,0.957,0.976],[0.16,0.36,0.86]),carbon:q6("Carbon",[0.86,0.89,0.95],[0.066,0.066,0.07],[0.945,0.945,0.95],[0.42,0.42,0.46]),lavender:q6("Lavender",[0.8,0.74,1],[0.105,0.095,0.155],[0.918,0.896,0.985]),purple:q6("Purple",[0.78,0.52,1],[0.08,0.036,0.135],[0.936,0.882,0.988]),indigo:q6("Indigo",[0.54,0.6,1],[0.038,0.042,0.135],[0.886,0.9,0.992]),ocean:q6("Ocean",[0.42,0.87,0.93],[0.018,0.066,0.086],[0.868,0.945,0.96]),rose:q6("Rose",[1,0.62,0.78],[0.102,0.046,0.072],[0.985,0.902,0.93]),sand:q6("Sand",[0.95,0.86,0.73],[0.088,0.076,0.062],[0.96,0.93,0.884])},U9={asks:[1,0.76,0.38],done:[0.42,0.95,0.7],stopped:[1,0.47,0.42]},Z$={season:"By season",snow:"Snow",blossom:"Cherry blossom",autumn:"Autumn",rain:"Rain",sun:"Sun",eerie:"Eerie",none:"None"},JD=(J=new Date().getMonth())=>["snow","snow","blossom","blossom","blossom","sun","sun","sun","autumn","autumn","autumn","snow"][J],f0={theme:"midnight",glass:!0,looks:"night",weather:"season",sparks:!0,barAt:"bottom",sharing:!0,sounds:!1,login:!0,hey:!0,keeps:!0,ears:"redux",mine:!1,voice:"heart",speed:1,speaks:!0,brain:"claude",asksForClaude:!0,answerSeconds:30,mouseStops:!0,learns:!0,history:!0,double:!0,ignore:0.25,link:!0},QH=new Set,P8=(J)=>{return QH.add(J),()=>QH.delete(J)};function pJ(J,Q){if(f0[J]===Q)return;f0[J]=Q;for(let Z of QH)Z(J,Q)}var U8=()=>f0.looks!=="day",$$=()=>f0.weather==="season"?JD():f0.weather,NJ=(J,Q=1)=>`rgb(${J.map((Z)=>Math.round(Z*255)).join(" ")}${Q<1?` / ${+Q.toFixed(3)}`:""})`,Q$=(J,Q,Z)=>J.map(($,K)=>$+(Q[K]-$)*Z);function vQ(J,{theme:Q=f0.theme,glass:Z=f0.glass,night:$=U8()}={}){let K=lJ[Q],W=$?K.night:K.day,H=Z?Q$(W,$?Q$(K.deep,K.light,0.15):K.light,$?0.2:0.14):W,U=$?K.light:Q$(K.deep,[0,0,0],Q==="midnight"?0.05:0.45),X={ground:NJ(H,Z?0.84:1),floor:NJ(H),side:Z?$?"rgb(18 23 34 / .62)":"rgb(255 255 255 / .42)":$?"rgb(255 255 255 / .035)":"rgb(0 0 0 / .035)",glow:NJ(U),soft:NJ(U,$?0.2:0.16),light:NJ(K.light),words:$?"rgb(255 255 255 / .95)":"rgb(18 24 38 / .94)",quiet:$?Z?"rgb(255 255 255 / .74)":"rgb(255 255 255 / .62)":"rgb(18 24 38 / .66)",faint:$?Z?"rgb(255 255 255 / .60)":"rgb(255 255 255 / .50)":"rgb(18 24 38 / .56)",card:$?Z?"rgb(255 255 255 / .075)":"rgb(255 255 255 / .05)":"rgb(255 255 255 / .62)",line:$?Z?"rgb(255 255 255 / .11)":"rgb(255 255 255 / .075)":"rgb(18 24 38 / .10)",hover:$?"rgb(255 255 255 / .10)":"rgb(18 24 38 / .07)",solid:$?NJ(Q$(W,K.light,0.16)):"#fff",warn:$?"#ffc979":"#9a5b00",good:$?"#7df0b4":"#0b7a48",bad:$?"#ff8d80":"#b3261e"};for(let[Y,G]of Object.entries(X))J.style.setProperty("--"+Y,G);J.dataset.night=$,J.dataset.glass=Z,J.style.colorScheme=$?"dark":"light"}var F6=Math.PI*2,QD=(J,Q)=>Math.abs(Math.sin(J*Q)),ZD=Array.from({length:34},(J,Q)=>({angle:Q/34*F6+Math.sin(Q*7.3)*0.12,phase:Q*2.39,size:0.5+0.5*QD(Q,3.1)})),D6="M0 17Q15.4 15.6 17 1Q18.6 15.6 34 17Q18.6 18.4 17 33Q15.4 18.4 0 17Z",TY=new Path2D(D6),l9=(J=1,Q=0)=>Q+Math.random()*(J-Q);class e6{constructor(J,Q,Z){this.canvas=J,this.c=J.getContext("2d"),this.w=Q,this.h=Z,this.light=[0.55,0.8,1],this.shown=[...this.light],this.at={x:Q/2,y:Z/2,size:200},this.now={...this.at},this.energy=0.42,this.lively=0.42,this.flare=0,this.time=l9(50),this.weather="none",this.night=!0,this.sparks=!0,this.calm=!1,this.dust=[],this.things=[],this.dots=2}resize(J,Q){this.w=J,this.h=Q,this.sized=!1}burst(){this.flare=1}draw(J){let{c:Q,canvas:Z,w:$,h:K}=this;if(!this.sized)Z.width=Math.round($*this.dots),Z.height=Math.round(K*this.dots),this.sized=!0;Q.setTransform(this.dots,0,0,this.dots,0,0),Q.clearRect(0,0,$,K),this.time+=this.calm?0:J;let W=1-Math.exp(-J*7);for(let B of["x","y","size"])this.now[B]+=(this.at[B]-this.now[B])*(this.first?W:1);if(this.first=!0,this.shown=this.shown.map((B,L)=>B+(this.light[L]-B)*W),this.lively+=(this.energy-this.lively)*W,this.flare*=Math.exp(-J*3.2),this.weather!=="none")this.fall(J);let{x:H,y:U,size:X}=this.now,{night:Y,flare:G}=this,N=this.shown,E=Math.min(1.25,this.lively+G*0.5),q=X/46;if(X<2)return;if(Q.save(),Q.translate(H,U),!Y){let B=Q.createRadialGradient(0,0,0,0,0,18*q);B.addColorStop(0,NJ(N.map((L)=>L*0.32),0.88)),B.addColorStop(0.6,NJ(N.map((L)=>L*0.5),0.4)),B.addColorStop(1,NJ(N,0)),Q.fillStyle=B,Q.beginPath(),Q.arc(0,0,18*q,0,F6),Q.fill()}Q.globalCompositeOperation="lighter";let F=(Y?46:20)*q*(0.7+0.3*E),M=Q.createRadialGradient(0,0,0,0,0,F);M.addColorStop(0,NJ(N,Y?0.62:0.5)),M.addColorStop(0.16,NJ(N,0.3)),M.addColorStop(0.45,NJ(N,0.09)),M.addColorStop(1,NJ(N,0)),Q.fillStyle=M,Q.fillRect(-F,-F,F*2,F*2);for(let[B,L]of[[36*q,0.22*q],[0.22*q,23*q]]){let I=Q.createRadialGradient(0,0,0,0,0,Math.max(B,L));I.addColorStop(0,NJ(N,0.5+0.3*G)),I.addColorStop(1,NJ(N,0)),Q.fillStyle=I,Q.beginPath(),Q.ellipse(0,0,B,L,0,0,F6),Q.fill()}let D=(3+13*E)/16*21*q;Q.lineCap="round",Q.lineWidth=Math.max(0.5,0.62*q);for(let B of ZD){let L=D*B.size*(0.5+0.5*Math.abs(Math.sin(this.time*1.9*B.size+B.phase))),I=Math.cos(B.angle)*L,C=Math.sin(B.angle)*L,P=Q.createLinearGradient(0,0,I,C);P.addColorStop(0,"rgb(255 255 255 / .9)"),P.addColorStop(0.35,NJ(N.map((V)=>V+(1-V)*0.4),0.7)),P.addColorStop(1,NJ(N,0)),Q.strokeStyle=P,Q.beginPath(),Q.moveTo(0,0),Q.lineTo(I,C),Q.stroke()}if(this.sparks&&!this.calm){let B=(Y?26:12)*(0.6+E)+G*60;for(let L=0;L<B*J*1.6||G>0.8&&L<9;L++){let I=l9(F6),C=l9(26,7)*q*(0.35+G*1.3);this.dust.push({x:Math.cos(I)*3*q,y:Math.sin(I)*3*q,vx:Math.cos(I)*C,vy:Math.sin(I)*C,age:0,life:l9(5.2,1.8),size:l9(1.5,0.4)*Math.max(0.7,Math.min(1.5,q*0.28)),four:Math.random()>0.72})}this.dust=this.dust.filter((L)=>(L.age+=J)<L.life);for(let L of this.dust){L.x+=L.vx*J,L.y+=L.vy*J,L.vx*=1-J*0.35,L.vy*=1-J*0.35;let I=Math.sin(L.age/L.life*Math.PI)*0.85;if(Q.fillStyle=NJ(N.map((C)=>C+(1-C)*0.5),I),L.four)Q.save(),Q.translate(L.x,L.y),Q.scale(L.size*0.19,L.size*0.19),Q.translate(-17,-17),Q.fill(TY),Q.restore();else Q.beginPath(),Q.arc(L.x,L.y,L.size*0.6,0,F6),Q.fill()}}else this.dust=[];Q.globalCompositeOperation="source-over";let O=(7+4*E)*q;Q.shadowColor="rgb(255 255 255 / .85)",Q.shadowBlur=2.6*q*this.dots,Q.fillStyle="#fff",Q.scale(O/34,O/34),Q.translate(-17,-17),Q.fill(TY),Q.restore()}fall(J){let{c:Q,w:Z,h:$,weather:K,night:W,time:H}=this,U={snow:54,blossom:22,autumn:17,rain:64,sun:26,eerie:7}[K];if(this.kind!==K)this.kind=K,this.things=Array.from({length:U},()=>({x:l9(Z),y:l9($),z:l9(1),p:l9(F6),s:l9(1,0.5)}));if(Q.save(),this.thinned=(this.thinned??1)+((this.thin??1)-(this.thinned??1))*Math.min(1,J*4),Q.globalAlpha=this.thinned,K==="sun"){let X=Q.createRadialGradient(Z*0.92,-$*0.12,0,Z*0.92,-$*0.12,Z*0.95);X.addColorStop(0,`rgb(255 214 140 / ${W?0.34:0.55})`),X.addColorStop(0.5,`rgb(255 190 110 / ${W?0.08:0.16})`),X.addColorStop(1,"rgb(255 190 110 / 0)"),Q.fillStyle=X,Q.fillRect(0,0,Z,$),Q.translate(Z*0.92,-$*0.12);for(let Y=0;Y<7;Y++){let G=1.75+Y*0.16+Math.sin(H*0.22+Y)*0.035;Q.fillStyle=`rgb(255 220 160 / ${0.03+0.018*Math.sin(H*0.5+Y*2)})`,Q.beginPath(),Q.moveTo(0,0),Q.lineTo(Math.cos(G)*Z*1.3,Math.sin(G)*Z*1.3),Q.lineTo(Math.cos(G+0.07)*Z*1.3,Math.sin(G+0.07)*Z*1.3),Q.fill()}Q.setTransform(this.dots,0,0,this.dots,0,0)}for(let X of this.things){let Y=this.calm?0:J;if(K==="snow")X.y+=(11+21*X.z)*Y,X.x+=Math.sin(H*0.7+X.p)*6*Y,Q.fillStyle=W?`rgb(255 255 255 / ${0.22+0.5*X.z})`:`rgb(90 130 190 / ${0.18+0.3*X.z})`,Q.beginPath(),Q.arc(X.x,X.y,0.7+1.7*X.z*X.s,0,F6),Q.fill();else if(K==="blossom"||K==="autumn"){let G=K==="autumn";X.y+=(13+16*X.z)*Y,X.x+=(8+Math.sin(H*0.9+X.p)*14)*Y;let N=H*(0.5+X.s*0.8)+X.p;Q.save(),Q.translate(X.x,X.y),Q.rotate(N),Q.scale(1,0.35+0.65*Math.abs(Math.cos(N*1.3)));let E=(G?4.6:3.4)*(0.6+X.z*0.7);if(Q.fillStyle=G?["#d9822b","#b9502a","#e0b04a"][Math.floor(X.s*5.9)%3]:["#ffc6da","#ffb0cb","#ffe0ea"][Math.floor(X.s*5.9)%3],Q.globalAlpha=0.45+0.45*X.z,Q.beginPath(),G)Q.moveTo(-E*1.4,0),Q.quadraticCurveTo(0,-E*1.1,E*1.5,0),Q.quadraticCurveTo(0,E*1.1,-E*1.4,0);else Q.moveTo(-E,0),Q.bezierCurveTo(-E*0.6,-E,E*0.7,-E*0.9,E,-0.2*E),Q.lineTo(E*0.72,0),Q.lineTo(E,0.2*E),Q.bezierCurveTo(E*0.7,E*0.9,-E*0.6,E,-E,0);Q.fill(),Q.restore()}else if(K==="rain")X.y+=(330+260*X.z)*Y,X.x-=34*Y,Q.strokeStyle=W?`rgb(190 220 255 / ${0.1+0.24*X.z})`:`rgb(60 100 160 / ${0.12+0.22*X.z})`,Q.lineWidth=0.5+0.6*X.z,Q.beginPath(),Q.moveTo(X.x,X.y),Q.lineTo(X.x+1.4,X.y-9-12*X.z),Q.stroke();else if(K==="sun")X.y-=5*Y*X.s,X.x+=Math.sin(H*0.4+X.p)*5*Y,Q.fillStyle=`rgb(255 226 170 / ${(0.18+0.34*X.z)*(0.5+0.5*Math.sin(H*1.1+X.p))})`,Q.beginPath(),Q.arc(X.x,X.y,0.8+X.z*1.4,0,F6),Q.fill();else{X.x+=(4+7*X.z)*Y;let G=90+90*X.s,N=X.x%(Z+G*2)-G,E=$*(0.45+0.5*X.z)+Math.sin(H*0.2+X.p)*16,q=Q.createRadialGradient(N,E,0,N,E,G);q.addColorStop(0,X.s>0.75?"rgb(96 230 160 / .12)":"rgb(140 110 230 / .14)"),q.addColorStop(1,"rgb(0 0 0 / 0)"),Q.fillStyle=q,Q.fillRect(N-G,E-G,G*2,G*2);continue}if(X.y>$+12)X.y=-10,X.x=l9(Z);if(X.y<-14)X.y=$+8,X.x=l9(Z);if(X.x>Z+12)X.x=-8;if(X.x<-12)X.x=Z+8}Q.restore()}}function K$(J,Q,Z,$,K=1,W=2){let H=document.createElement("canvas");H.width=J*W,H.height=Q*W;let U=H.getContext("2d");U.scale(W,W);let X=U.createLinearGradient(0,0,J*0.4,Q);X.addColorStop(0,NJ($.map((N)=>N*0.2))),X.addColorStop(0.55,NJ($.map((N)=>N*0.55))),X.addColorStop(1,NJ($.map((N)=>N*0.12))),U.fillStyle=X,U.fillRect(0,0,J,Q);let Y=K,G=()=>(Y=Y*16807%2147483647)/2147483647;G();for(let N=0;N<6;N++){let E=N/5,q=Q*(-0.02+E*0.92),F=Q*(0.34-0.22*G()),M=new Path2D,D=[-0.1*J,q+F*(G()-0.1)],O=[J*1.1,q-F*(G()-0.2)];M.moveTo(...D),M.bezierCurveTo(J*(0.22+0.2*G()),q-F*1.25,J*(0.5+0.2*G()),q+F*1.35,...O);let B=new Path2D(M);M.lineTo(J*1.1,Q*1.2),M.lineTo(-0.1*J,Q*1.2),M.closePath();let L=U.createLinearGradient(J*G()*0.5,q-F,J*(0.5+G()*0.5),q+Q*0.55),I=$.map((P,V)=>P*(0.55+0.5*E)+Z[V]*0.16*G());L.addColorStop(0,NJ(I,0.95)),L.addColorStop(0.35,NJ(I.map((P)=>P*0.5),0.92)),L.addColorStop(1,NJ($.map((P)=>P*0.08),0.96)),U.fillStyle=L,U.shadowColor="rgb(0 0 0 / .5)",U.shadowBlur=38*W,U.shadowOffsetY=-7*W,U.fill(M),U.shadowColor="transparent",U.shadowOffsetY=0;let C=U.createLinearGradient(0,0,J,0);C.addColorStop(0,NJ(Z,0)),C.addColorStop(0.25+0.4*G(),NJ(Z.map((P)=>P+(1-P)*0.4),0.85)),C.addColorStop(1,NJ(Z,0.05)),U.strokeStyle=C,U.globalCompositeOperation="lighter";for(let[P,V]of[[26,0.05],[9,0.11],[2.6,0.22],[0.9,0.8]])U.globalAlpha=V,U.lineWidth=P,U.stroke(B);U.globalAlpha=1,U.globalCompositeOperation="source-over"}return H}function kY(J,Q=90){let Z=Math.round(J.height/J.width*Q),$=document.createElement("canvas");$.width=Q,$.height=Z;let K=$.getContext("2d");K.imageSmoothingQuality="high",K.drawImage(J,0,0,Q,Z);let W=document.createElement("canvas");return W.width=24,W.height=Math.round(Z/Q*24),W.getContext("2d").drawImage($,0,0,W.width,W.height),K.drawImage(W,0,0,Q,Z),$}var J7=(J,Q,Z)=>J+(Q-J)*Z,$D=(J)=>J*J*(3-2*J),W$=(J,Q,Z=1.62,$,K)=>o6(new jJ({color:J,roughness:0.5,clearcoat:0.22,clearcoatRoughness:0.42,envMapIntensity:0.5}),rZ(Z,$,K),Q),SY=(J,Q)=>o6(new jJ({color:J,roughness:0.38,clearcoat:0.55,clearcoatRoughness:0.22,envMapIntensity:0.8}),"float px = length(fwidth(at_)); vec2 q = at_.xz * 26. + at_.y * 17.; float s_ = step(.955, h_(floor(q))) * smoothstep(.34, .22, length(fract(q) - .5)); diffuseColor.rgb *= 1. - .5 * s_ * (1. - smoothstep(.01, .03, px)) - .10 * (m_(at_.xz * 2.4) - .5); rough_ = 1. + .5 * (m_(at_.xz * 5.) - .5);",Q),cJ=(J,Q,Z,[$,K,W]=[0,0,0],[H,U,X]=[0,0,0],Y=!0)=>{let G=new SJ(Q,Z);return G.position.set($,K,W),G.rotation.set(H,U,X),G.castShadow=Y,G.receiveShadow=!0,J.add(G),G},ZH=(J,Q=96)=>new k7(new T7(J.map((Z)=>new $0(...Z))).getPoints(J.length*7),Q),KD=(J,Q=96)=>new k7(J.map((Z)=>new $0(...Z)),Q),wY=(J,Q,Z)=>{let $=document.createElement("canvas");$.width=J,$.height=Q,Z($.getContext("2d"),J,Q);let K=new w9($);return K.colorSpace=H6,K.anisotropy=8,K};function WD(){let J=new hJ,Q=SY(14275528,"clay");cJ(J,ZH([[0,0.035],[0.42,0.035],[0.62,0.055],[0.8,0.115],[0.835,0.135],[0.815,0.15],[0.6,0.09],[0.4,0.07],[0,0.07]]),Q),cJ(J,ZH([[0,0.08],[0.24,0.08],[0.27,0.1],[0.36,0.24],[0.425,0.46],[0.44,0.66],[0.432,0.685],[0.418,0.67],[0.4,0.5],[0.33,0.27],[0.2,0.15],[0,0.14]]),Q);let Z=new S7(0.155,0.042,16,40,Math.PI*1.16);cJ(J,Z,Q,[0.43,0.43,0],[0,0,-Math.PI*0.58]);let $=wY(512,512,(Y,G)=>{let N=Y.createRadialGradient(256,256,40,256,256,256);N.addColorStop(0,"#a5672f"),N.addColorStop(0.72,"#8a4d1e"),N.addColorStop(0.93,"#6b3812"),N.addColorStop(1,"#3c1d09"),Y.fillStyle=N,Y.fillRect(0,0,G,G),Y.filter="blur(3px)",Y.strokeStyle="#f0dcbd",Y.lineCap="round";for(let E=0;E<6;E++){let q=372-E*42,F=150-E*21;Y.lineWidth=19-E*1.4,Y.beginPath(),Y.moveTo(256-F,q-34+E*3),Y.quadraticCurveTo(256-F*0.55,q+44-E*4,256,q),Y.quadraticCurveTo(256+F*0.55,q+44-E*4,256+F,q-34+E*3),Y.stroke()}Y.fillStyle="#f3e2c6",Y.beginPath(),Y.moveTo(256,150),Y.bezierCurveTo(206,96,186,146,256,196),Y.bezierCurveTo(326,146,306,96,256,150),Y.fill(),Y.strokeStyle="#8a4d1e",Y.lineWidth=7,Y.beginPath(),Y.moveTo(256,120),Y.lineTo(256,410),Y.stroke(),Y.filter="none"});cJ(J,new R8(0.408,64),new jJ({map:$,roughness:0.26,clearcoat:0.5,clearcoatRoughness:0.12,envMapIntensity:0.7}),[0,0.59,0],[-Math.PI/2,0,0.5],!1);let K=new jJ({color:13225169,metalness:1,roughness:0.2,envMapIntensity:1.2}),W=new hJ,H=new l6(0.12,32,16,0,7,Math.PI*0.5,Math.PI*0.5);H.scale(1.5,0.42,1);let U=cJ(W,H,K,[-0.42,0.06,0]);U.material.side=sJ;let X=new BQ(0.022,0.78,6,16);return X.rotateZ(Math.PI/2),X.scale(1,0.6,1.2),cJ(W,X,K,[0.14,0.062,0]),W.position.set(0.08,0.085,-0.56),W.rotation.y=-0.16,J.add(W),J}function HD(){let Z=[],$=[],K=[],W=(X)=>(Math.sin(X*127.1)*43758.5453%1+1)%1,H=(X,Y)=>Math.sin(X*31+Y*7)*0.4+Math.sin(X*83-Y*13)*0.3+Math.sin(X*19+Y*23)*0.3;for(let X=0;X<=150;X++){let Y=X/150*2-1,G=Y*1.72,N=Math.abs(Y)*3.9+0.5,E=N%1,q=(0.285*Math.pow(Math.max(0,1-Math.abs(Y)**2.1),0.62)+0.024)*(1.1-0.17*E),F=Math.sin(G)*0.66,M=-Math.cos(G)*0.66+0.34;for(let D=0;D<=44;D++){let O=D/44*Math.PI*2,B=1+0.022*H(Y*1.6,O),L=q*B,I=Math.max(-0.2,Math.sin(O)*L*0.92),C=Math.cos(O)*L;Z.push(F+Math.sin(G)*C,I+0.2,M-Math.cos(G)*C);let P=Math.max(0,Math.sin(O)),V=Math.exp(-(1-E)*7)+0.6*Math.exp(-E*9),z=0.3+0.55*P+0.35*V*P+0.1*(W(X*7+D)-0.5)+0.12*H(Y*3,O*2);$.push(J7(0.7,0.27,z),J7(0.4,0.082,z),J7(0.15,0.016,z))}}for(let X=0;X<150;X++)for(let Y=0;Y<44;Y++){let G=X*45+Y,N=G+44+1;K.push(G,G+1,N,N,G+1,N+1)}let U=new kJ;return U.setAttribute("position",new s0(Z,3)),U.setAttribute("color",new s0($,3)),U.setIndex(K),U.computeVertexNormals(),new SJ(U,new jJ({vertexColors:!0,roughness:0.46,clearcoat:0.35,clearcoatRoughness:0.4,side:sJ,envMapIntensity:0.7}))}function UD(){let J=new hJ,Q=SY(12897228,"clay2");cJ(J,ZH([[0,0.03],[0.8,0.03],[0.94,0.05],[1.3,0.16],[1.46,0.2],[1.475,0.215],[1.455,0.228],[1.28,0.19],[0.98,0.085],[0.85,0.07],[0,0.068]],128),Q);let Z=HD();Z.position.set(0.1,0.07,-0.02),Z.rotation.y=0.5,Z.castShadow=Z.receiveShadow=!0,J.add(Z);let $=new zQ(0.016,0),K=new wJ({color:11760698,roughness:0.9}),W=5,H=()=>(W=W*16807%2147483647)/2147483647;for(let U=0;U<46;U++){let X=H()*6.3,Y=0.3+H()*0.75;cJ(J,$,K,[Math.cos(X)*Y+0.1,0.075,Math.sin(X)*Y],[H()*3,H()*3,0]).scale.set(0.5+H()*1.4,0.35+H()*0.5,0.5+H()*1.2)}return J}function XD(){let J=new hJ,Q=o6(new wJ({color:9147552,roughness:0.96,side:sJ,envMapIntensity:0.35}),"float px = length(fwidth(at_.xy)); vec2 q = at_.xy * 88.; float w_ = (sin(q.x * 3.14159) * sin(q.y * 3.14159)) * .5 + .5; diffuseColor.rgb *= .88 + .10 * m_(at_.xy * vec2(3., 40.)) + .10 * m_(at_.xy * vec2(40., 3.)) + (w_ - .5) * .34 * (1. - smoothstep(.005, .016, px)); float hem = min(min(at_.x + 1.25, 1.25 - at_.x), min(at_.y + .92, .92 - at_.y)); diffuseColor.rgb *= 1. - .16 * smoothstep(.012, .0, abs(hem - .085));","linen");for(let[Z,$,K,W,H,U]of[[2.5,1.84,0.014,0,0,1],[2.46,1.8,0.034,0.02,-0.03,2]]){let X=new gJ(Z,$,90,70),Y=X.attributes.position;for(let G=0;G<Y.count;G++){let N=Y.getX(G),E=Y.getY(G),q=Math.min(Z/2-Math.abs(N),$/2-Math.abs(E));Y.setZ(G,0.01*Math.sin(N*2.1+U)*Math.sin(E*2.7+U*2)+0.006*Math.sin(N*6+E*4+U)-(q<0.03?0.012:0))}X.computeVertexNormals(),cJ(J,X,Q,[W,K,H],[-Math.PI/2,0,0])}return J}function YD(){let J=new hJ,Q=wY(560,800,(X,Y,G)=>{X.fillStyle="#0a1d4e",X.fillRect(0,0,Y,G);let N=3,E=()=>(N=N*16807%2147483647)/2147483647;for(let q=0;q<16000;q++)X.fillStyle=`rgb(${E()>0.5?"255 255 255":"0 0 0"} / ${E()*0.05})`,X.fillRect(E()*Y,E()*G,1+E()*3,1+E()*2);X.fillStyle=X.strokeStyle="#cda65a",X.textAlign="center",X.font="600 50px Georgia, serif",X.letterSpacing="7px",X.fillText("PASSPORT",Y/2+3,690),X.save(),X.translate(Y/2-102,250),X.scale(6,6),X.fill(new Path2D(D6)),X.restore(),X.lineWidth=5,X.beginPath(),X.arc(Y/2,352,146,0,7),X.stroke(),X.lineWidth=2,X.beginPath(),X.arc(Y/2,352,158,0,7),X.stroke()}),Z=new jJ({color:529984,roughness:0.62,clearcoat:0.15}),$=new wJ({color:13222578,roughness:0.95}),K=[-Math.PI/2,0,0];cJ(J,h8(0.965,1.365,0.012,0.055,0.004),Z,[0,0.008,0],K),cJ(J,h8(0.93,1.33,0.036,0.05,0.004),$,[-0.008,0.03,0],K),cJ(J,h8(0.965,1.365,0.012,0.055,0.004),Z,[0,0.053,0],K);let W=cJ(J,new gJ(0.94,1.34),new jJ({map:Q,roughness:0.58,clearcoat:0.2,clearcoatRoughness:0.5,transparent:!0}),[0,0.0598,0],K,!1);W.renderOrder=1;let H=new wJ({color:14210508,roughness:0.8}),U=cJ(J,new W8(2.05,0.006,0.91),[H,H,new jJ({map:nW(),roughness:0.7,color:12170928}),H,H,H],[0.42,0.069,0.34],[0.004,0.1,0]);return U.castShadow=!0,J}function GD(){let J=new hJ,Q=W$(3942168,"chair",9),Z=new wJ({color:2106925,roughness:0.97});cJ(J,h8(4.5,4.3,0.3,0.9,0.12),Q,[0,-3.3,0],[-Math.PI/2,0,0]),cJ(J,h8(4.2,4,0.34,0.85,0.16),Z,[0,-3.06,0],[-Math.PI/2,0,0]);let $=new m9(3.4,3.4,0.85,48,1,!0,-0.68,1.36),K=new S7(3.4,0.16,14,60,1.5);cJ(J,$,new jJ({color:3350543,roughness:0.5,side:sJ,clearcoat:0.2}),[0,0.35,-1.15]),K.rotateX(Math.PI/2),K.rotateY(-Math.PI/2+0.75),cJ(J,K,Q,[0,0.8,-1.15]);for(let W of[-1.95,1.95])cJ(J,new m9(0.15,0.17,4.6,16),Q,[W,-1.5,1.68],[-0.05,0,0]);return J}class H${constructor(J,Q){let Z=this.scene=new U6;Z.background=new l0(328710),Z.environment=Q,Z.environmentIntensity=0.34,this.camera=new xJ(20,1,0.5,80),this.phone=J,J.group.position.set(0,0,0),J.group.rotation.y=0.055,Z.add(J.group);let $=W$(4860951,"table",1.62,"at_.xz",{pores:0.08});cJ(Z,KD([[0,0],[6,0],[6.14,-0.02],[6.22,-0.09],[6.24,-0.2],[6.2,-0.32],[6,-0.4],[0,-0.42]],160),$),cJ(Z,new m9(0.75,0.9,8,32),W$(2825234,"leg",9),[0,-4.6,0],[0,0,0],!1);let K=W$(1905936,"floor",2.1),W=new gJ(60,60);W.rotateX(-Math.PI/2),cJ(Z,W,K,[0,-8.2,0],[0,0,0],!1);for(let[Y,G]of[[0.42,7.4],[2.25,7.9],[3.65,7.2],[5.35,7.8]]){let N=GD();N.position.set(Math.sin(Y)*G,0,-Math.cos(Y)*G),N.rotation.y=-Y,Z.add(N)}let H=(Y,G,N,E,q=0)=>{return Y.position.set(G,q,N),Y.rotation.y=E,Z.add(Y),Y};this.things=[H(XD(),-2.55,-1.75,0.22),H(UD(),-2.35,-1.62,0.3,0.04),H(WD(),1.62,-1.12,-0.55),H(YD(),1.42,0.46,-0.16)];let U=this.lamp=new Y6(16761470,0,0,0.44,1,1.5);U.position.set(-1.5,8.8,-2.3),U.target.position.set(0.1,0,-0.1),U.castShadow=!0,U.shadow.mapSize.set(2048,2048),U.shadow.camera.near=3,U.shadow.camera.far=22,U.shadow.radius=11,U.shadow.blurSamples=20,U.shadow.bias=-0.0006,U.shadow.normalBias=0.03;let X=this.moon=new Y6(11125493,0,0,0.52,0.3,1.6);X.position.set(9.5,8.6,5.2),X.target.position.set(-0.4,0,-0.2),X.map=oZ(),this.sky=new w7(8359856,3811868,0.14),this.small=new G6(10274559,0,2.6,1.8),this.small.position.set(0,0.45,0),this.shine=new G6(10274559,0,5,1.8),Z.add(U,U.target,X,X.target,this.sky,this.small,this.shine)}aim({w:J,h:Q,tall:Z,come:$,lean:K,free:W,shift:H},U=this.camera){if(Z)W=[W[0]+62,W[1]];let X=$D(Math.min(1,Math.max(0,$))),Y=J/Q,G=Math.tan(U.fov*Math.PI/360),N=Q/Math.max(200,Q-W[0]-W[1]),E=J7(Z?15.5/Math.max(0.75,Y):13.5,Math.max((Z?0.99:2.5)/Y,1.7*N),Math.pow(X,0.72)),q=E/(2*G),F=J7(1.545,Z?1.3:1.16,X)+K[1]*0.035*X,M=J7(-0.62,0,X)+K[0]*0.05*X,D=J7(-0.2,Z?0:0.02,X);return U.position.set(D+q*Math.sin(M)*Math.cos(F),0.1+q*Math.sin(F),0.02+q*Math.cos(M)*Math.cos(F)),U.lookAt(D,0.1,0.02),U.aspect=Y,U.setViewOffset(J,Q,H,(W[1]-W[0])/2*X,J,Q),U.updateProjectionMatrix(),U.updateMatrixWorld(),U}look(J){let{phone:Q}=this,{night:Z,light:$,flip:K,lit:W,star:H}=J;if(this.aim(J),Q.turn(K),this.lamp.intensity=92,this.moon.intensity=16,this.small.color.copy($),this.small.intensity=0.5*W*K,Q.face.material.color.copy($).multiplyScalar(0.1*W),H)this.shine.position.copy(H.at),this.shine.intensity=H.much*4,this.shine.color.copy(H.light);else this.shine.intensity=0;this.scene.updateMatrixWorld()}}var O6=(J,Q=0,Z=1)=>Math.min(Z,Math.max(Q,J)),m8=(J)=>J*J*(3-2*J),R6=(J,Q,Z)=>O6((J-Q)/(Z-Q)),aJ=(J,Q,Z)=>J+(Q-J)*Z;class U${constructor(J,Q,Z){this.box=Q,this.light=new l0(0.55,0.8,1),this.shade={mac:2,phone:2};let $=()=>new p9({color:0,toneMapped:!1});this.mac=new rW($()),this.phone=new JH($());let K=this.scene=new U6;if(K.background=new l0(329484),this.camera=new xJ(20,1,0.5,60),K.add(this.mac.group),this.veil=new p9({color:1777705,colorWrite:!1,depthWrite:!1,side:sJ}),this.veils=[],J){let W=this.renderer=new lW({canvas:J,antialias:!0,powerPreference:"high-performance"});W.toneMapping=GQ,W.toneMappingExposure=1.3,W.shadowMap.enabled=!0,W.shadowMap.type=Z6,W.shadowMap.autoUpdate=!1,W.autoClear=!1,K.environment=this.softboxes(W),K.environmentIntensity=0.62,this.desk=new cW,this.papers=zY(),this.papers.position.set(2.75,0,0.35),this.papers.rotation.y=-0.34,K.add(this.desk.mesh,PY(Z.plaster),this.papers);let H=this.moon=new Y6(12176885,900,0,0.46,0.2,1.7);H.position.set(-6.2,6.4,7.4),H.target.position.set(1,1.25,-2.4),H.map=oZ(),H.castShadow=!0,H.shadow.mapSize.set(2048,2048),H.shadow.camera.near=4,H.shadow.camera.far=20,H.shadow.radius=7,H.shadow.blurSamples=20,H.shadow.bias=-0.0002,H.shadow.normalBias=0.02,this.sky=new w7(8359856,4863268,0.26),this.glow=new Y6(10274559,0,7,1.15,1,1.6),this.glow.position.set(0,1.35,-1.25),this.glow.target.position.set(0,-0.1,0.9);let U=new G6(16757372,8,0,1.7);U.position.set(6.4,1.7,1.6),this.shine=new G6(10274559,0,5,1.8),K.add(H,H.target,this.sky,this.glow,this.glow.target,U,this.shine),this.table=new H$(this.phone,K.environment)}else this.table=Object.assign(Object.create(H$.prototype),{scene:new U6,camera:new xJ(20,1,0.5,80),phone:this.phone,lamp:{},moon:{},small:{color:new l0},shine:{position:new v,color:new l0}}),this.table.scene.add(this.phone.group),this.phone.group.rotation.y=0.055;this.resize()}softboxes(J){let Q=new U6,Z=(W,H,U,X,Y,G,N)=>{let E=new SJ(new gJ(W,H),new p9({color:new l0(G).multiplyScalar(N),side:sJ}));E.position.set(U,X,Y),E.lookAt(0,0,0),Q.add(E)};Q.add(new SJ(new l6(20,32,16),new p9({color:724760,side:q9}))),Z(3,9,-9,4,5,12374783,9),Z(12,1.6,1,9,-3,13622517,7),Z(1.2,8,10,3,1,10467560,4),Z(9,3,0,3,11,6122892,0.8),Z(15,6,2,6.5,-10,9415126,1.15);let $=new j7(J),K=$.fromScene(Q,0.03).texture;return $.dispose(),K}resize(){let J=this.w=this.box.clientWidth,Q=this.h=this.box.clientHeight;if(this.tall=J/Q<1.05,this.shade={mac:2,phone:2},!this.renderer)return;this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,this.most??1.75)),this.renderer.setSize(J,Q,!1);let Z=this.renderer.getDrawingBufferSize(new $0);this.desk.target.setSize(Math.ceil(Z.x/3),Math.ceil(Z.y/3))}async ready(){let{renderer:J,table:Q}=this;if(!J)return;await J.compileAsync(Q.scene,Q.camera);let Z=new F9(16,16);J.shadowMap.needsUpdate=!0,J.setRenderTarget(Z),J.render(Q.scene,Q.camera),J.setRenderTarget(null),Z.dispose(),this.shade.phone=2,this.shade.mac=2,this.box.dispatchEvent(new Event("again"))}cast(J){let Q=new SJ(new gJ(1,1),this.veil);return Q.castShadow=!0,Q.visible=!1,(J==="phone"?this.table.scene:this.scene).add(Q),this.veils.push(Q),Q}desk_({near:J,deep:Q,lean:Z,free:$,shift:K,slide:W},H=this.camera){let{w:U,h:X,tall:Y}=this,G=m8(O6(J)),N=U/X,E=Math.tan(H.fov*Math.PI/360),q=X/Math.max(200,X-$[0]-$[1]),F=[O6(1-G*1.7),0,G],M=m8(Q),D=Y?aJ(4.5,aJ(4.05,3.55,M),G):aJ(6.5,aJ(6.35,4.35,M),G),O=Y?aJ(6.2,aJ(5.2,2.6,M)*q,G):aJ(3.5,aJ(3.35,2.32,M)*q,G),B=Math.max(D/N,O),L=B/(2*E),I=Y?0:aJ(-0.98,0,m8(R6(G,0.15,1))),C=Y?aJ(1.15,aJ(1.45,1.32,M),G):aJ(0.62,aJ(1.4,1.3,M),G),P=aJ(-0.1,-1.2,G),V=Z[0]*aJ(0.07,aJ(0.05,0.015,M),G)+aJ(-0.2,0,G)+W*0.16,z=aJ(Y?0.5:0.43,aJ(0.065,0.06,M),m8(R6(G,0,0.92)))+Z[1]*aJ(0.03,0.012,G);return H.position.set(I+L*Math.sin(V)*Math.cos(z),C+L*Math.sin(z),P+L*Math.cos(V)*Math.cos(z)),H.lookAt(I,C,P),H.aspect=N,H.setViewOffset(U,X,K,($[1]-$[0])/2*G,U,X),H.updateProjectionMatrix(),H.updateMatrixWorld(),H}look(J){let{mac:Q,phone:Z,light:$,w:K,h:W,tall:H}=this,{slide:U,lid:X,wake:Y,night:G}=J;if(this.slide=U,U<1){if(Q.open(X),this.desk_({...J,shift:U*K}),Q.face.material.color.copy($).multiplyScalar(0.1*Y),Q.badge.emissive.copy($),Q.badge.emissiveIntensity=2.2*J.badge,Q.aura.color.copy($),Q.aura.opacity=0.62*J.badge,this.scene.updateMatrixWorld(),this.renderer)if(this.moon.intensity=130+300*G,this.glow.color.copy($),this.glow.intensity=5*Y,Q.letters.opacity=0.86*Y,Q.letters.color.setRGB(0.93,0.96,1),Q.under.opacity=0.05*Y,Q.under.color.copy($),J.star&&U<0.5)this.shine.position.copy(J.star.at),this.shine.intensity=J.star.much*6,this.shine.color.copy(J.star.light);else this.shine.intensity=0;let N=X.toFixed(4);if(N!==this.key)this.key=N,this.shade.mac=2}if(U>0){this.table.look({w:K,h:W,tall:H,lit:1,...J,light:$,star:U>=0.5?J.star:null,shift:(U-1)*K});let N=J.flip.toFixed(4);if(N!==this.flipped)this.flipped=N,this.shade.phone=2}return{mac:U<1?this.flat(Q.corners()):null,phone:U>0?this.flat(Z.corners(),"phone"):null}}draw(){let{renderer:J,slide:Q,w:Z,h:$}=this;if(!J)return;let K=Q>0&&Q<1,W=Math.round(Z*(1-Q)),H=(U,X,Y,G,N)=>{if(this.shade[Y]>0)J.shadowMap.needsUpdate=!0,this.shade[Y]--;if(K)J.setScissorTest(!0),J.setScissor(G,0,N,$);if(J.clear(),J.render(U,X),K)J.setScissorTest(!1)};if(Q<1)this.veil.colorWrite=!0,this.desk.reflect(J,this.scene,this.camera,[this.desk.mesh]),this.veil.colorWrite=!1,H(this.scene,this.camera,"mac",0,W);if(Q>0)H(this.table.scene,this.table.camera,"phone",W,Z-W)}cameraOf(J){return J==="phone"?this.table.camera:this.camera}plan(J,Q){let Z=this.planned??={mac:new xJ(20,1,0.5,60),phone:new xJ(20,1,0.5,80)},$={near:1,deep:0,come:1,lean:[0,0],shift:0,slide:0,w:this.w,h:this.h,tall:this.tall,...Q};return J==="phone"?this.table.aim($,Z.phone):this.desk_($,Z.mac)}under(J,Q,Z,$=this.camera){let K=new v(J/this.w*2-1,1-Q/this.h*2,0.5).unproject($).sub($.position).normalize(),W=$.getWorldDirection(new v);return K.multiplyScalar(Z/K.dot(W)).add($.position)}unit(J,Q=this.camera){return this.h/(2*J*Math.tan(Q.fov*Math.PI/360))}flat(J,Q="mac"){let Z=this.cameraOf(Q);return J.map(($)=>{let K=$.clone().project(Z);return[(K.x+1)/2*this.w,(1-K.y)/2*this.h]})}}function X$(J,Q,[Z,$,K,W]){let H=$[0]-K[0],U=W[0]-K[0],X=Z[0]-$[0]+K[0]-W[0],Y=$[1]-K[1],G=W[1]-K[1],N=Z[1]-$[1]+K[1]-W[1],E=H*G-U*Y,q=(X*G-U*N)/E,F=(H*N-X*Y)/E;return`matrix3d(${[($[0]-Z[0]+q*$[0])/J,($[1]-Z[1]+q*$[1])/J,0,q/J,(W[0]-Z[0]+F*W[0])/Q,(W[1]-Z[1]+F*W[1])/Q,0,F/Q,0,0,1,0,Z[0],Z[1],0,1].map((D)=>+D.toFixed(9)).join()})`}var Y$=([J,Q,Z])=>(Q[0]-J[0])*(Z[1]-Q[1])-(Q[1]-J[1])*(Z[0]-Q[0])>60;function G$(J,Q,[Z,$,K,W]){let H=$[0]-K[0],U=W[0]-K[0],X=Z[0]-$[0]+K[0]-W[0],Y=$[1]-K[1],G=W[1]-K[1],N=Z[1]-$[1]+K[1]-W[1],E=H*G-U*Y,q=(X*G-U*N)/E,F=(H*N-X*Y)/E,M=$[0]-Z[0]+q*$[0],D=W[0]-Z[0]+F*W[0],O=Z[0],B=$[1]-Z[1]+q*$[1],L=W[1]-Z[1]+F*W[1],I=Z[1];return{to:(C,P)=>{let V=C/J,z=P/Q,T=q*V+F*z+1;return[(M*V+D*z+O)/T,(B*V+L*z+I)/T]},from:(C,P)=>{let V=M-C*q,z=D-C*F,T=C-O,j=B-P*q,S=L-P*F,h=P-I,y=V*S-z*j;return[(T*S-z*h)/y*J,(V*h-T*j)/y*Q]}}}function R(J,Q={},...Z){let[$,...K]=J.split("."),W=document.createElement($||"div");if(K.length)W.className=K.join(" ");if($==="button")W.type="button";for(let[H,U]of Object.entries(Q??{})){if(U===void 0||U===null||U===!1)continue;if(H.startsWith("on"))W[H]=U;else if(H==="html")W.innerHTML=U;else if(H==="style"&&typeof U==="object")for(let[X,Y]of Object.entries(U))W.style.setProperty(X,Y);else W.setAttribute(H,U===!0?"":U)}return W.append(...Z.flat(3).filter((H)=>H!==null&&H!==void 0&&H!==!1)),W}var AJ=(J)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${J}</svg>`,v9=(J,Q="0 0 24 24")=>`<svg viewBox="${Q}" fill="currentColor" aria-hidden="true">${J}</svg>`,ED={star:v9(`<path d="${D6}"/>`,"0 0 34 34"),again:AJ('<path d="M5 9.5A7.6 7.6 0 0 1 19 9M19 14.5A7.6 7.6 0 0 1 5 15"/><path d="M19.6 4.8V9h-4.2M4.4 19.2V15h4.2"/>'),clock:AJ('<circle cx="12" cy="12" r="8.6"/><path d="M12 7v5.2L8.6 14"/>'),gauge:AJ('<circle cx="12" cy="12" r="8.6"/><path d="M12 12 8.4 8.6"/><path d="M12 5.6v.01M18.4 12h.01M5.6 12h.01"/>'),half:v9('<path d="M12 2.6a9.4 9.4 0 1 0 0 18.8 9.4 9.4 0 0 0 0-18.8Zm0 1.8v15.2a7.6 7.6 0 1 1 0-15.2Z"/>'),wave:AJ('<path d="M4 10v4M8 7v10M12 4v16M16 7.5v9M20 10v4"/>'),brain:AJ('<path d="M12 5.2C10.6 3 7 3.5 6.7 6.3 4 6.7 3.2 10 5 11.6c-1.7 2 -.4 5 2.2 5.1.6 2.6 3.9 3 4.8 .9V5.2ZM12 5.2c1.4-2.2 5-1.7 5.3 1.1C20 6.7 20.8 10 19 11.6c1.7 2 .4 5-2.2 5.1-.6 2.6-3.9 3-4.8.9"/>'),phone:AJ('<rect x="7" y="2.8" width="10" height="18.4" rx="2.6"/><path d="M10.8 5.3h2.4"/>'),hand:AJ('<path d="M7.5 12.5V6.2a1.350 1.350 0 0 1 2.7 0v4.6V4.6a1.350 1.350 0 0 1 2.7 0v6.2V5.6a1.350 1.350 0 0 1 2.7 0v6.4l1.3-2a1.4 1.4 0 0 1 2.4 1.5l-2.9 5.7c-1 2-2.5 3.5-5.1 3.5-3.4 0-5-2-5-5l-1.7-3.1a1.3 1.3 0 0 1 2.2-1.3Z"/>'),eye:AJ('<path d="M3 12s3.2-6 9-6c1.5 0 2.8.4 4 1M21 12s-3.2 6-9 6c-1.5 0-2.8-.4-4-1"/><circle cx="12" cy="12" r="2.6"/><path d="m4.5 4.5 15 15"/>'),keys:AJ('<rect x="2.8" y="6" width="18.4" height="12" rx="2.6"/><path d="M6.5 9.7h.01M9.5 9.7h.01M12.5 9.7h.01M15.5 9.7h.01M17.8 9.7h.01M6.5 12h.01M9.5 12h.01M12.5 12h.01M15.5 12h.01M17.8 12h.01M8.5 14.6h7"/>'),info:AJ('<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5M12 8v.01"/>'),out:AJ('<path d="M7 17 17 7M9 7h8v8"/>'),mic:v9('<path d="M12 2.8a3.4 3.4 0 0 0-3.4 3.4v5.2a3.4 3.4 0 0 0 6.8 0V6.2A3.4 3.4 0 0 0 12 2.8Z"/><path d="M6 10.5v.9a6 6 0 0 0 5.1 5.9v2H9v1.7h6v-1.7h-2.1v-2A6 6 0 0 0 18 11.4v-.9h-1.7v.9a4.3 4.3 0 0 1-8.6 0v-.9Z"/>'),check:AJ('<path d="m5.5 12.8 4.2 4.2 8.8-10"/>'),cross:AJ('<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>'),stop:v9('<rect x="6.5" y="6.5" width="11" height="11" rx="2.2"/>'),lock:v9('<path d="M7 10V7.8a5 5 0 0 1 10 0V10a2 2 0 0 1 1.8 2v6.6a2 2 0 0 1-2 2H7.2a2 2 0 0 1-2-2V12A2 2 0 0 1 7 10Zm1.9 0h6.2V7.8a3.1 3.1 0 0 0-6.2 0Z"/>'),snow:AJ('<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.8 4.6 12 6.8l2.2-2.2M9.8 19.4 12 17.2l2.2 2.2"/>'),blossom:v9('<g transform="translate(12 12)"><path id="p" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(72)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(144)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(216)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/><path transform="rotate(288)" d="M0-1.5C-4-4-3.2-9.5 0-9.2 3.2-9.5 4-4 0-1.5Z"/></g>'),autumn:v9('<path d="M20 3.5C9 3 3.5 8 5.2 15.3L3 20l1.5.8 2.2-4.2C14.5 18.5 20.5 13 20 3.5Zm-4 4.3c-3.5 1.8-6 4.3-7.9 7.5-.4-3.8 3.4-6.7 7.9-7.5Z"/>'),rain:AJ('<path d="M7 14.5a4 4 0 0 1 .3-8 5 5 0 0 1 9.5 1.2A3.5 3.5 0 0 1 17 14.5M8.5 17.5l-.8 2.5M12.5 17.5l-.8 2.5M16.5 17.5l-.8 2.5"/>'),sun:AJ('<circle cx="12" cy="12" r="3.9"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>'),eerie:AJ('<path d="M4 9.5c2.7-2 5.3 2 8 0s5.3 2 8 0M4 14c2.7-2 5.3 2 8 0s5.3 2 8 0M7 18.5c1.7-1.2 3.3 1.2 5 0s3.3 1.2 5 0"/>'),season:AJ('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 9.8h16M8.5 3v3.5M15.5 3v3.5"/>'),none:AJ('<circle cx="12" cy="12" r="8.4"/><path d="m6 18 12-12"/>'),search:AJ('<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.7 4.7"/>'),back:AJ('<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>'),next:AJ('<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>'),plus:AJ('<path d="M12 5v14M5 12h14"/>'),bin:AJ('<path d="M5 7h14M9.5 7V4.8h5V7M6.8 7l.8 12.2h8.8L17.2 7M10.3 10.5v5.5M13.7 10.5v5.5"/>'),send:v9('<path d="M3.5 4.2c-.3-.9.6-1.6 1.4-1.2l16 8c.8.4.8 1.5 0 1.9l-16 8c-.8.4-1.7-.4-1.4-1.2L6 13l8-1-8-1Z"/>'),wifi:AJ('<path d="M3.5 9.5a12.5 12.5 0 0 1 17 0M6.7 13a7.7 7.7 0 0 1 10.6 0M9.8 16.4a3.2 3.2 0 0 1 4.4 0M12 19.3v.01"/>'),warn:v9('<path d="M10.3 4 2.5 17.7A2 2 0 0 0 4.2 20.7h15.6a2 2 0 0 0 1.7-3L13.7 4a2 2 0 0 0-3.4 0Zm.7 4.7h2v5.8h-2Zm0 7.3h2v2h-2Z"/>'),gear:AJ('<circle cx="12" cy="12" r="2.9"/><path d="M12 3.2v2.6M12 18.2v2.6M3.2 12h2.6M18.2 12h2.6M5.8 5.8l1.8 1.8M16.4 16.4l1.8 1.8M18.2 5.8l-1.8 1.8M7.6 16.4l-1.8 1.8"/><circle cx="12" cy="12" r="6.3"/>'),moon:v9('<path d="M20 14.2A8.5 8.5 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z"/>'),plane:v9('<path d="m21.5 4.8c-.8-1.2-2.4-1.2-3.4-.3L14.5 7.9 5.6 5.6 4 7.2l7 4.1-3.3 3.5-2.8-.5L3.5 15.7l3.3 1.5 1.5 3.3 1.4-1.4-.5-2.8 3.5-3.3 4.1 7 1.6-1.6-2.3-8.9 3.4-3.6c.9-1 1.4-2 1-2.9Z"/>'),play:v9('<path d="M7.5 5v14l11.5-7Z"/>'),pin:v9('<path d="M12 2.5a7 7 0 0 0-7 7c0 5 7 12 7 12s7-7 7-12a7 7 0 0 0-7-7Zm0 9.7a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Z"/>')},WJ=(J)=>R("i.sign",{html:ED[J]??""}),jY={friday:`<rect width="64" height="64" fill="url(#f)"/><defs><radialGradient id="f" cx=".5" cy=".42" r=".75"><stop stop-color="#38629e"/><stop offset=".55" stop-color="#122142"/><stop offset="1" stop-color="#070b16"/></radialGradient></defs><g stroke="#a9d6ff" stroke-linecap="round" opacity=".75">${Array.from({length:24},(J,Q)=>{let Z=Q/24*6.283,$=Q%2?15:20;return`<path d="M${32+Math.cos(Z)*7} ${32+Math.sin(Z)*7}L${32+Math.cos(Z)*$} ${32+Math.sin(Z)*$}" stroke-width=".9"/>`}).join("")}</g><g transform="translate(15 15)" fill="#fff"><path d="${D6}"/></g>`,browser:`<rect width="64" height="64" fill="#f2f5f9"/><circle cx="32" cy="32" r="25" fill="url(#b)"/><defs><linearGradient id="b" x2="0" y2="1"><stop stop-color="#38c3ff"/><stop offset="1" stop-color="#1462e6"/></linearGradient></defs><g stroke="#fff" stroke-width="1.5" opacity=".75">${Array.from({length:24},(J,Q)=>{let Z=Q/24*6.283;return`<path d="M${32+Math.cos(Z)*21} ${32+Math.sin(Z)*21}L${32+Math.cos(Z)*23.5} ${32+Math.sin(Z)*23.5}"/>`}).join("")}</g><path d="M46.5 17.5 35 35 29 29Z" fill="#ff4b3e"/><path d="M17.5 46.5 29 29l6 6Z" fill="#fff"/>`,calendar:'<rect width="64" height="64" fill="#fff"/><rect width="64" height="18" fill="#f0463c"/><text x="32" y="13.5" font-size="11" font-weight="600" fill="#fff" text-anchor="middle">MAR</text><text x="32" y="50" font-size="33" font-weight="400" fill="#20242c" text-anchor="middle">3</text>',notes:'<rect width="64" height="64" fill="#fbfaf5"/><rect width="64" height="19" fill="#ffce3f"/><g stroke="#c9c6ba" stroke-width="2"><path d="M10 31h44M10 41h44M10 51h28"/></g><g fill="#a87f12"><circle cx="12" cy="19" r="1.3"/><circle cx="20" cy="19" r="1.3"/><circle cx="28" cy="19" r="1.3"/><circle cx="36" cy="19" r="1.3"/><circle cx="44" cy="19" r="1.3"/><circle cx="52" cy="19" r="1.3"/></g>',reminders:'<rect width="64" height="64" fill="#fff"/><g fill="none" stroke-width="2.5"><circle cx="15" cy="17" r="4.5" stroke="#2f8cff"/><circle cx="15" cy="32" r="4.5" stroke="#ff5a4e"/><circle cx="15" cy="47" r="4.5" stroke="#ff9f1c"/></g><g fill="#2f8cff"><circle cx="15" cy="17" r="2"/></g><g fill="#ff5a4e"><circle cx="15" cy="32" r="2"/></g><g fill="#ff9f1c"><circle cx="15" cy="47" r="2"/></g><g stroke="#c4c8d0" stroke-width="2.5"><path d="M26 17h28M26 32h28M26 47h20"/></g>',whatsapp:'<rect width="64" height="64" fill="url(#w)"/><defs><linearGradient id="w" x2="0" y2="1"><stop stop-color="#5df07f"/><stop offset="1" stop-color="#17b648"/></linearGradient></defs><path d="M32 13a18.5 18.5 0 0 0-16 27.8L13.5 51l10.4-2.6A18.5 18.5 0 1 0 32 13Z" fill="#fff"/><path d="M26 23.5c-1 0-2.8 1.2-2.8 3.8 0 6.5 7.3 13.5 13.4 13.5 2.8 0 4.3-1.9 4.3-3.2 0-1-3.8-3-4.5-3s-1.5 2-2.2 2c-1.4 0-6.3-4.5-6.3-6 0-.8 1.6-1.5 1.6-2.5 0-.6-1.6-4.6-3.5-4.6Z" fill="#1fbf52"/>',files:'<rect width="64" height="64" fill="url(#fi)"/><defs><linearGradient id="fi" x2="0" y2="1"><stop stop-color="#fdfdfe"/><stop offset="1" stop-color="#dfe5ee"/></linearGradient><linearGradient id="fo" x2="0" y2="1"><stop stop-color="#6cc4ff"/><stop offset="1" stop-color="#2f8df0"/></linearGradient></defs><path d="M11 20a4 4 0 0 1 4-4h11l5 5h18a4 4 0 0 1 4 4v5H11Z" fill="#3b86d8"/><rect x="11" y="24.500" width="42" height="25" rx="4" fill="url(#fo)"/><path d="M15 25h34a4 4 0 0 1 4 4" stroke="#bfe5ff" stroke-width="1" fill="none" opacity=".8"/>',trash:'<defs><linearGradient id="tr"><stop stop-color="#cfd5df" stop-opacity=".75"/><stop offset=".5" stop-color="#f7f9fc" stop-opacity=".9"/><stop offset="1" stop-color="#b9c1ce" stop-opacity=".75"/></linearGradient></defs><path d="M13 15h38l-4.500 42a4 4 0 0 1-4 3.500h-21a4 4 0 0 1-4-3.500Z" fill="url(#tr)"/><ellipse cx="32" cy="15" rx="19.500" ry="4.600" fill="#7e8797"/><ellipse cx="32" cy="15" rx="19.500" ry="4.600" fill="none" stroke="#f2f5fa" stroke-width="1.800"/><g stroke="#8b94a4" stroke-width=".9" opacity=".6"><path d="M22 22l2.500 34M32 22.500V57M42 22l-2.500 34"/></g>',music:'<rect width="64" height="64" fill="url(#m)"/><defs><linearGradient id="m" x2="0" y2="1"><stop stop-color="#ff6273"/><stop offset="1" stop-color="#f32a4c"/></linearGradient></defs><path d="M25 44.5V20.5l22-4.5v24" fill="none" stroke="#fff" stroke-width="3.6"/><path d="M25 25.5 47 21" stroke="#fff" stroke-width="5"/><ellipse cx="20.5" cy="45" rx="6" ry="4.8" fill="#fff"/><ellipse cx="42.5" cy="40.5" rx="6" ry="4.8" fill="#fff"/>',clock:`<rect width="64" height="64" fill="#0b0c0f"/><circle cx="32" cy="32" r="24" fill="#f7f8fa"/><g stroke="#20242c" stroke-width="2" stroke-linecap="round">${Array.from({length:12},(J,Q)=>{let Z=Q/12*6.283;return`<path d="M${32+Math.cos(Z)*19.5} ${32+Math.sin(Z)*19.5}L${32+Math.cos(Z)*21} ${32+Math.sin(Z)*21}"/>`}).join("")}<path d="M32 32V17M32 32l10 6" stroke-width="3"/></g><path d="M32 38V14" stroke="#ff9f1c" stroke-width="1.4"/><circle cx="32" cy="32" r="2" fill="#ff9f1c"/>`,weather:'<rect width="64" height="64" fill="url(#we)"/><defs><linearGradient id="we" x2="0" y2="1"><stop stop-color="#2b86ea"/><stop offset="1" stop-color="#7cc6fa"/></linearGradient></defs><circle cx="41" cy="24" r="10" fill="#ffd84a"/><path d="M21 48a9 9 0 0 1-.5-18 12 12 0 0 1 22.5 2.5A7.9 7.9 0 0 1 43 48Z" fill="#fff"/>',maps:'<rect width="64" height="64" fill="#e9e4d4"/><path d="M0 0h26v24H0Z" fill="#8fd08a"/><path d="M40 0h24v20H40Z" fill="#f4cf6d"/><path d="M0 50 64 26v14L0 64Z" fill="#fff"/><path d="M28 0h9v64h-9Z" fill="#fff"/><path d="M40 64V48l24-9v25Z" fill="#8cc4f5"/><path d="M44 12a9.5 9.5 0 0 0-9.5 9.5c0 7 9.5 16 9.5 16s9.5-9 9.5-16A9.5 9.5 0 0 0 44 12Z" fill="#f0463c"/><circle cx="44" cy="21.5" r="3.6" fill="#fff"/>',wallet:'<rect width="64" height="64" fill="#15171c"/><rect x="9" y="12" width="46" height="20" rx="5" fill="#3fa2ff"/><rect x="9" y="19" width="46" height="20" rx="5" fill="#ffc53d"/><rect x="9" y="26" width="46" height="20" rx="5" fill="#43cf6d"/><path d="M9 33h13c2 0 2 6 10 6s8-6 10-6h13v14a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5Z" fill="#d8dbe1"/>',settings:'<rect width="64" height="64" fill="url(#s)"/><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#a9afba"/><stop offset="1" stop-color="#5a606b"/></linearGradient></defs><g fill="none" stroke="#20242c"><circle cx="32" cy="32" r="18" stroke-width="5" stroke-dasharray="3.7 1.950"/><circle cx="32" cy="32" r="15.5" stroke-width="2.6"/><circle cx="32" cy="32" r="5" stroke-width="2.6"/><path d="M32 27V17M27.7 34.5 19 39.5M36.3 34.5 45 39.5" stroke-width="2.6"/></g>',you:'<rect width="64" height="64" fill="#2b3550"/><circle cx="32" cy="25" r="10" fill="#dfe8f8"/><path d="M12 56c1-13 9-19 20-19s19 6 20 19Z" fill="#dfe8f8"/>',iphone:'<rect width="64" height="64" fill="url(#ip)"/><defs><linearGradient id="ip" x2="0" y2="1"><stop stop-color="#8d4a54"/><stop offset="1" stop-color="#3a161c"/></linearGradient></defs><rect x="21" y="10" width="22" height="44" rx="6" fill="#0b0c10" stroke="#e8c9cd" stroke-width="1.6"/><rect x="28" y="14" width="8" height="2.8" rx="1.4" fill="#e8c9cd"/>',mac:'<rect width="64" height="64" fill="url(#ma)"/><defs><linearGradient id="ma" x2="0" y2="1"><stop stop-color="#5d6b85"/><stop offset="1" stop-color="#222a3a"/></linearGradient></defs><rect x="14" y="17" width="36" height="24" rx="3" fill="#0b0c10" stroke="#e6ebf4" stroke-width="1.6"/><path d="M9 44h46l-2 3.5H11Z" fill="#e6ebf4"/>'},ND=0,yJ=(J,Q)=>{let Z=++ND,$=(jY[J]??jY.friday).replace(/id="(\w+)"/g,(K,W)=>`id="${W}${Z}"`).replace(/url\(#(\w+)\)/g,(K,W)=>`url(#${W}${Z})`);return R("i.tile",{html:`<svg viewBox="0 0 64 64" font-family="-apple-system, Inter, sans-serif" aria-hidden="true">${$}</svg>`,style:Q?{"--size":Q+"px"}:{}})},B9={files:"Files",trash:"Trash",friday:"Friday",browser:"Browser",calendar:"Calendar",notes:"Notes",reminders:"Reminders",whatsapp:"WhatsApp",music:"Music",clock:"Clock",weather:"Weather",maps:"Maps",wallet:"Wallet",settings:"Settings",you:"You",iphone:"iPhone",mac:"Mac"},Z9=(J,Q)=>new Promise((Z,$)=>{if(Q?.aborted)return $(new Q7);let K=setTimeout(()=>{Q?.removeEventListener("abort",W),Z()},J),W=()=>{clearTimeout(K),$(new Q7)};Q?.addEventListener("abort",W,{once:!0})});class Q7 extends Error{}var ZJ={state:"rest",task:null,said:"",note:"",lines:[],from:"mac",at:-1,ask:null,seconds:0},vY=new Set,M6=(J)=>{vY.add(J),J(ZJ)},M9=(J)=>{Object.assign(ZJ,J);for(let Q of vY)Q(ZJ)},c9=[{words:"Make a note: call the bank",how:"The note is written",took:"1.9 s, no AI",ok:!0},{words:"Tell Alex I'm late on WhatsApp",how:"I see two chats called Alex",took:"3.0 s",ok:!1},{words:"WhatsApp myself: buy bread",how:"Sent to yourself",took:"6.2 s",ok:!0},{words:"What is 48 times 12",how:"48 times 12 is 576",took:"2.1 s, no AI",ok:!0}],yQ=(J=new Date().getHours())=>`Good ${J<5?"evening":J<12?"morning":J<18?"afternoon":"evening"}`,E$=(J)=>`${J.filter((Q)=>Q.state==="done").length} of ${J.length} done`;function N$(){let J=R("ol.steps"),Q=null;return{el:J,show(Z){if(Q!==Z.lines)Q=Z.lines,J.replaceChildren(...Z.lines.map(($,K)=>R("li",{style:{"--n":K}},yJ($.app,17),R("span",{},R("b",{},$.words),R("small")),R("i.mark",{},WJ("star"))))),J.scrollTop=0;Z.lines.forEach(($,K)=>{let W=J.children[K];if(W.dataset.state===$.state&&W.seen===$.proof)return;if(W.dataset.state=$.state,W.seen=$.proof,W.querySelector("small").textContent=$.proof??"",$.state==="going"||$.state==="asks"){let H=W.offsetTop-J.clientHeight/2;J.scrollTo({top:H,behavior:"smooth"})}})}}}function q$(){let J=R("i.trail");return{el:J,show(Q){if(J.childElementCount!==Q.length)J.replaceChildren(...Q.map(()=>R("i",{html:""},WJ("star"))));Q.forEach((Z,$)=>J.children[$].dataset.state=Z.state)}}}var qJ=(J,Q=1.55)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${Q}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${J}</svg>`,I9=(J)=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${J}</svg>`,qD={sidebar:qJ('<rect x="3" y="5" width="18" height="14" rx="3.4"/><path d="M9.300 5v14M5.600 8.400h1.200M5.600 11h1.200"/>'),back:qJ('<path d="m14.500 5-7 7 7 7"/>',1.8),next:qJ('<path d="m9.500 5 7 7-7 7"/>',1.8),down:qJ('<path d="m6 9.500 6 6 6-6"/>',1.8),reload:qJ('<path d="M19.300 12a7.300 7.300 0 1 1-2.300-5.300"/><path d="m13.700 6.900 3.700 0 0-3.700"/>'),share:qJ('<path d="M12 14.500V3.500M8.200 7 12 3.200 15.800 7"/><path d="M8.500 10H7.300A2.300 2.300 0 0 0 5 12.300v6A2.300 2.300 0 0 0 7.300 20.600h9.400a2.300 2.300 0 0 0 2.300-2.300v-6A2.300 2.300 0 0 0 16.700 10h-1.200"/>'),plus:qJ('<path d="M12 4.500v15M4.500 12h15"/>'),tabs:qJ('<rect x="3.500" y="7.500" width="13" height="13" rx="2.800"/><path d="M8 4.600A2.500 2.500 0 0 1 9.700 3.500h7.800a3 3 0 0 1 3 3v7.800a2.500 2.500 0 0 1-1.100 1.700"/>'),lock:I9('<path d="M8 10.300V8a4 4 0 0 1 8 0v2.300a1.900 1.900 0 0 1 1.700 1.900v5.500a2 2 0 0 1-2 2H8.300a2 2 0 0 1-2-2v-5.500A1.900 1.900 0 0 1 8 10.300Zm1.500 0h5V8a2.500 2.500 0 0 0-5 0Z"/>'),search:qJ('<circle cx="10.500" cy="10.500" r="6.300"/><path d="m15.200 15.200 5.300 5.300"/>'),compose:qJ('<path d="M12.500 4.500H7A3 3 0 0 0 4 7.500V17a3 3 0 0 0 3 3h9.500a3 3 0 0 0 3-3v-5.500"/><path d="m10 14 .6-2.700L18.900 3a1.500 1.500 0 0 1 2.100 2.100l-8.300 8.300Z"/>'),letters:qJ('<path d="m2.500 18 4.700-12.300L12 18M4.200 14h6"/><circle cx="17.200" cy="14.300" r="3.700"/><path d="M20.900 10.400V18"/>'),ticks:qJ('<circle cx="5.500" cy="7" r="2"/><path d="M11 7h9.500M11 12h9.500M11 17h9.500"/><circle cx="5.500" cy="12" r="2"/><circle cx="5.500" cy="17" r="2"/>'),grid:qJ('<rect x="3.500" y="5" width="17" height="14" rx="2.500"/><path d="M3.500 9.700h17M3.500 14.300h17M9.200 5v14M14.800 5v14"/>'),picture:qJ('<rect x="3.500" y="5" width="17" height="14" rx="3"/><circle cx="8.500" cy="9.500" r="1.500"/><path d="m4 17 5-4.300 3.300 2.800 3.700-4 4.500 4.700"/>'),trash:qJ('<path d="M4.500 6.700h15M9.300 6.500V5a1.300 1.300 0 0 1 1.300-1.300h2.800A1.300 1.300 0 0 1 14.700 5v1.500M6.300 6.700l.8 11.800a2 2 0 0 0 2 1.800h5.800a2 2 0 0 0 2-1.800l.8-11.800M10 10.300l.2 6.500M14 10.300l-.2 6.500"/>'),dots:I9('<circle cx="6" cy="12" r="1.600"/><circle cx="12" cy="12" r="1.600"/><circle cx="18" cy="12" r="1.600"/>'),sort:qJ('<path d="M4 7.500h16M7 12h10M10 16.500h4"/>'),video:qJ('<rect x="2.500" y="6.500" width="12.500" height="11" rx="3"/><path d="m15.300 10.900 4.300-2.600c.7-.4 1.500 0 1.500.8v5.800c0 .8-.8 1.200-1.500.8l-4.300-2.600"/>'),call:qJ('<path d="M6.900 3.900 8.600 3.500c.6-.1 1.100.2 1.300.7l1.200 2.900c.2.500.1 1-.3 1.300L9 9.900c1 2.200 2.800 4 5.100 5.100l1.500-1.800c.3-.4.800-.5 1.300-.3l2.900 1.200c.500.2.8.7.7 1.300l-.4 1.700c-.300 1.500-1.600 2.500-3.100 2.400C9.900 19.100 4.900 14.100 4.500 7c-.1-1.500.9-2.800 2.400-3.100Z"/>'),smile:qJ('<circle cx="12" cy="12" r="8.500"/><path d="M8.300 14.200c1.700 2.500 5.700 2.500 7.400 0M9 9.600v.4M15 9.600v.4"/>'),mic:qJ('<rect x="8.900" y="3" width="6.200" height="11" rx="3.100"/><path d="M5.700 11a6.300 6.300 0 0 0 12.600 0M12 17.300V21"/>'),send:I9('<path d="M3.600 4.300c-.3-.9.600-1.600 1.400-1.200l15.800 8c.8.4.8 1.500 0 1.900l-15.800 8c-.8.4-1.700-.4-1.400-1.200L6.100 13.200l7.600-1.200-7.600-1.200Z"/>'),chats:I9('<path d="M12 3.500c-5 0-9 3.500-9 7.900 0 2.200 1 4.100 2.600 5.600-.1 1.100-.6 2.100-1.400 3 1.700 0 3.200-.6 4.400-1.500 1 .3 2.200.5 3.400.5 5 0 9-3.300 9-7.600s-4-7.900-9-7.900Z"/>'),ring:qJ('<circle cx="12" cy="12" r="8.200" stroke-dasharray="12.200 5"/><circle cx="12" cy="12" r="4.200"/>'),archive:qJ('<rect x="3.500" y="4.500" width="17" height="4.300" rx="1.500"/><path d="M5 8.800v8.700a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.800M9.500 12.500h5"/>'),gear:qJ('<circle cx="12" cy="12" r="3"/><path d="M12 3.500v2.300M12 18.200v2.300M3.500 12h2.300M18.200 12h2.300M6 6l1.600 1.600M16.400 16.400 18 18M18 6l-1.600 1.600M7.600 16.400 6 18"/>'),today:I9('<path d="M7 3.500h10A3.500 3.500 0 0 1 20.500 7v10a3.500 3.500 0 0 1-3.500 3.500H7A3.500 3.500 0 0 1 3.500 17V7A3.500 3.500 0 0 1 7 3.500ZM5.500 9.200V17A1.500 1.500 0 0 0 7 18.500h10a1.500 1.500 0 0 0 1.500-1.500V9.200Z"/><rect x="8" y="11.300" width="3.600" height="3.600" rx=".8"/>'),dates:I9('<path d="M7 3.500h10A3.500 3.500 0 0 1 20.500 7v10a3.500 3.500 0 0 1-3.500 3.500H7A3.500 3.500 0 0 1 3.500 17V7A3.500 3.500 0 0 1 7 3.500ZM5.500 9.200V17A1.500 1.500 0 0 0 7 18.500h10a1.500 1.500 0 0 0 1.500-1.500V9.200Z"/><path d="M7.700 11h2v2h-2Zm3.300 0h2v2h-2Zm3.300 0h2v2h-2Zm-6.600 3.200h2v2h-2Zm3.300 0h2v2h-2Z"/>'),tray:I9('<path d="M6.800 4.500h10.400a2 2 0 0 1 1.900 1.400L21.500 13v4.500a2.500 2.500 0 0 1-2.500 2.500H5a2.500 2.500 0 0 1-2.500-2.500V13l2.400-7.100a2 2 0 0 1 1.900-1.400Zm.3 1.900L4.900 13H9c.3 1.700 1.500 2.800 3 2.800s2.700-1.100 3-2.800h4.100l-2.200-6.600Z"/>'),flag:I9('<path d="M5.500 3.500a.9.900 0 0 1 .9.900v.3c3.400-1.700 6.600 1.900 10.800.2.700-.300 1.300.1 1.300.8v7.800c0 .4-.2.700-.6.900-4.200 1.900-7.500-1.500-11.500.1v5.600a.9.900 0 0 1-1.800 0V4.400a.9.900 0 0 1 .9-.9Z"/>'),rows:I9('<circle cx="5.500" cy="7" r="1.500"/><circle cx="5.500" cy="12" r="1.500"/><circle cx="5.500" cy="17" r="1.500"/><path d="M9.500 6.100h10v1.800h-10Zm0 5h10v1.800h-10Zm0 5h10v1.800h-10Z"/>'),person:I9('<circle cx="12" cy="8.600" r="4.300"/><path d="M3.600 21c.5-4.900 3.800-7.300 8.400-7.300s7.900 2.400 8.400 7.300Z"/>'),group:I9('<circle cx="9" cy="9.300" r="3.500"/><path d="M2.300 19.500c.3-3.900 2.900-5.900 6.700-5.900s6.400 2 6.700 5.900Z"/><circle cx="16.700" cy="9.800" r="2.800"/><path d="M17.300 19.500h4.500c-.2-3.400-2.100-5.200-5.200-5.200-.7 0-1.300.1-1.900.3 1.500 1.100 2.400 2.800 2.600 4.900Z"/>'),folder:I9('<path d="M3 7.300A2.300 2.300 0 0 1 5.300 5h3.500c.6 0 1.200.3 1.600.7l1 1h7.300A2.300 2.300 0 0 1 21 9v8.200a2.300 2.300 0 0 1-2.300 2.300H5.300A2.300 2.300 0 0 1 3 17.200Z"/>'),folderline:qJ('<path d="M3.500 7.300A1.800 1.800 0 0 1 5.300 5.500h3.500c.5 0 .9.200 1.200.5l1.200 1.200h7.500a1.800 1.800 0 0 1 1.800 1.800v8.200a1.800 1.800 0 0 1-1.800 1.800H5.300a1.800 1.800 0 0 1-1.800-1.800Z"/><path d="M3.500 10.300h17"/>'),desktop:qJ('<rect x="3" y="5" width="18" height="11.500" rx="2.300"/><path d="M8.500 20h7M12 16.500V20"/>'),page:qJ('<path d="M7 3.500h6.500L18.500 8.500V18.500a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/><path d="M13.300 3.700v5h5"/>'),get:qJ('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500v8.500M8.700 12.900 12 16.200l3.300-3.300"/>'),clock:qJ('<circle cx="12" cy="12" r="8.500"/><path d="M12 6.800V12l3.300 2.300"/>'),apps:qJ('<path d="M8 17.500 14 6.500M16 17.500l-3.300-6M11.300 8.700 10 6.500M4.500 14.500h8M16.500 14.500h3"/>'),star:I9('<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.300 2.800 1.100-5.900-4.300-4.100 5.900-.8Z"/>'),check:qJ('<path d="m5 12.800 4.500 4.500L19 6.800"/>',2),bed:qJ('<path d="M3 18.500v-12M3 15.500h18v3M21 15.500v-2.300a3 3 0 0 0-3-3h-7.500v5.300"/><circle cx="6.800" cy="11.300" r="1.700"/>'),plane:I9('<path d="M21.300 4.900c-.8-1.100-2.300-1.100-3.300-.2l-3.500 3.200-8.700-2.200-1.500 1.500 6.700 4.100-3.100 3.400-2.700-.5-1.300 1.200 3.200 1.500 1.500 3.200 1.300-1.300-.5-2.700 3.400-3.100 4.100 6.700 1.500-1.500-2.200-8.700 3.300-3.500c.9-.9 1.300-1.900.8-2.600Z"/>'),car:qJ('<path d="M4.500 12.500 6.300 7.700A2 2 0 0 1 8.200 6.400h7.600a2 2 0 0 1 1.900 1.300l1.800 4.800M4 12.500h16v5H4ZM6 17.500v1.500M18 17.500v1.500M7.300 15h.1M16.600 15h.1"/>'),swap:qJ('<path d="M4.500 8.500h14M15.500 5l3.500 3.500L15.500 12M19.500 15.500h-14M8.500 12 5 15.500 8.500 19"/>'),pin:I9('<path d="M12 2.800a6.700 6.700 0 0 0-6.700 6.700c0 4.700 6.700 11.700 6.700 11.700s6.700-7 6.700-11.700A6.700 6.700 0 0 0 12 2.800Zm0 9.300a2.600 2.600 0 1 1 0-5.200 2.600 2.600 0 0 1 0 5.200Z"/>')},MJ=(J,Q="")=>R("i.ic"+Q,{html:qD[J]??""}),$H={};function Z7(J,Q=96,Z=Q){let $=J+Q+Z;if($H[$])return $H[$];let K=document.createElement("canvas");K.width=Q,K.height=Z;let W=K.getContext("2d"),H=(E,q=0,F=Z)=>{let M=W.createLinearGradient(0,q,0,F);return E.forEach(([D,O])=>M.addColorStop(D,O)),M},U=(E,q,F,M)=>{let D=W.createRadialGradient(E,q,0,E,q,F);D.addColorStop(0,M),D.addColorStop(1,"transparent"),W.fillStyle=D,W.fillRect(0,0,Q,Z)},X=J.length*7+3,Y=()=>(X=X*16807%2147483647)/2147483647,G=(E,q,F,M=5)=>{W.fillStyle=F,W.beginPath(),W.moveTo(0,Z);let D=E*Z,O=Y()*6,B=Y()*6;for(let L=0;L<=Q;L++){let I=L/Q;D=(E-q*(0.5+0.5*Math.sin(I*4+O))*(0.6+0.4*Math.sin(I*9+B))-q*0.1*Math.sin(I*31+O*3))*Z+(Y()-0.5)*M*Z/300,W.lineTo(L,D)}W.lineTo(Q,Z),W.fill()};if(J==="sea"){W.fillStyle=H([[0,"#33476f"],[0.32,"#a9788f"],[0.52,"#f0a878"],[0.6,"#ffd9a0"],[0.61,"#8c6f78"],[1,"#1c2a40"]]),W.fillRect(0,0,Q,Z),U(Q*0.6,Z*0.55,Q*0.42,"rgba(255,238,196,.95)");for(let E=0;E<70;E++){let q=Z*(0.62+0.38*Y()**1.4),F=(q/Z-0.6)*1.4;W.fillStyle=`rgba(255,214,160,${0.42*Y()*(1-F)})`,W.fillRect(Q*(0.6+(Y()-0.5)*(0.12+F)),q,Q*(0.03+0.1*Y()),1)}}else if(J==="hills")W.fillStyle=H([[0,"#7fa3c4"],[0.5,"#d6dfe2"],[1,"#e6e2d4"]]),W.fillRect(0,0,Q,Z),G(0.6,0.34,"#8fa7b7"),W.fillStyle="rgba(230,235,234,.5)",W.fillRect(0,Z*0.45,Q,Z*0.25),G(0.72,0.22,"#5f7f82"),G(0.88,0.16,"#38564c"),G(1.02,0.14,"#1e3329");else if(J==="leaf"){W.fillStyle="#24382b",W.fillRect(0,0,Q,Z);for(let E=0;E<26;E++){W.save(),W.translate(Y()*Q,Y()*Z),W.rotate(Y()*6.3);let q=Q*(0.16+0.2*Y()),F=W.createLinearGradient(0,-q*0.3,0,q*0.3),M=90+Y()*80;F.addColorStop(0,`rgb(${M*0.62} ${M} ${M*0.5})`),F.addColorStop(1,`rgb(${M*0.3} ${M*0.55} ${M*0.34})`),W.fillStyle=F,W.beginPath(),W.moveTo(-q,0),W.quadraticCurveTo(0,-q*0.55,q,0),W.quadraticCurveTo(0,q*0.55,-q,0),W.fill(),W.restore()}U(Q*0.25,Z*0.15,Q*0.7,"rgba(255,246,205,.38)")}let N=W.getImageData(0,0,Q,Z);for(let E=0;E<N.data.length;E+=4){let q=(Y()-0.5)*13;N.data[E]+=q,N.data[E+1]+=q,N.data[E+2]+=q}return W.putImageData(N,0,0),$H[$]=`url(${K.toDataURL("image/jpeg",0.9)})`}var fQ=30,F$=8,yY=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],KH=(J)=>`${Math.floor(J)}:${String(Math.round(J%1*60)).padStart(2,"0")}`;async function D$(J,Q,{signal:Z,calm:$,speed:K=26}={}){if($){J(Q);return}for(let W=0;W<Q.length;)W=Math.min(Q.length,W+(Q.length>60?3:1+(Math.random()>0.7))),J(Q.slice(0,W)),await Z9(K*(Q[W-1]===" "?1.5:1),Z)}var g7=(J,Q,Z,$="")=>R("button.key"+$,{"aria-label":Q,onclick:Z},MJ(J)),X9=(...J)=>R("span.glass",{},J),n9=()=>R("span.gap"),zJ=(J)=>R("span.key",{"aria-hidden":"true"},MJ(J));function fY(){let J=R("div.grid"),Q=R("div.head"),Z=R("div.all",{},R("em",{},"all-day")),$=R("div"),K=R("b"),W=R("div.scroll",{"data-lenis-prevent-wheel":""},R("div.hours",{},Array.from({length:11},(C,P)=>R("span",{style:{top:P*fQ+"px"}},KH(F$+P)))),J),H=R("button",{"aria-label":"This week",onclick:()=>I.week(0)},"Today"),U=g7("next","The next week",()=>I.week(1));Z.append($);let X=R("div.cal",{},R("div.bar",{},X9(zJ("sidebar")),X9(g7("plus","New event",()=>I.add({week:Y,day:4,from:13,to:14,title:"New event",tone:"blue"}))),n9(),R("span.glass.parts",{"aria-hidden":"true"},R("i",{},"Day"),R("i",{class:"on"},"Week"),R("i",{},"Month"),R("i",{},"Year")),n9(),X9(zJ("search"))),R("div.when",{},R("h4",{},K," 2027"),n9(),X9(g7("back","The week before",()=>I.week(0)),H,U)),Q,Z,W),Y=0,G=[],N=0,E=null,q=()=>[{week:0,day:0,from:9,to:9.5,title:"Stand-up",tone:"blue"},{week:0,day:1,from:11,to:12,title:"Dentist",tone:"red"},{week:0,day:0,from:14,to:15.5,title:"Workshop",tone:"green"},{week:0,day:1,from:15,to:16,title:"Call Dad",tone:"gold"},{week:1,day:0,from:9,to:9.5,title:"Stand-up",tone:"blue"},{week:1,day:0,from:10.5,to:11.5,title:"Design review",tone:"violet"},{week:1,day:0,from:12.5,to:13.5,title:"Lunch with Sam",tone:"gold"},{week:1,day:0,from:14,to:15,title:"Budget",tone:"green"},{week:1,day:0,from:16,to:17,title:"Interview",tone:"blue"},{week:1,day:1,from:14,to:14.75,title:"Dentist",tone:"red"},{week:1,day:3,from:10,to:12,title:"Workshop",tone:"green"}].map((C)=>({...C,id:++N})),F=(C,P)=>{P.style.setProperty("--day",C.day),P.style.setProperty("--top",(C.from-F$)*fQ+"px"),P.style.setProperty("--high",(C.to-C.from)*fQ-2+"px"),P.classList.toggle("short",C.to-C.from<0.95),P.querySelector("small").textContent=KH(C.from)},M=()=>{let C=Y?8:1;K.textContent="March",Q.replaceChildren(...yY.map((P,V)=>R("span",{class:!Y&&V===2?"today":null},P+" ",R("b",{},C+V)))),X.dataset.week=Y,$.replaceChildren(...G.filter((P)=>P.week===Y&&P.whole).map((P)=>R("div.whole",{"data-id":P.id,"data-tone":P.tone,style:{"--day":P.day,"--long":P.long}},P.title))),J.replaceChildren(Y?"":R("i.now",{style:{"--day":2,top:(9.2-F$)*fQ+"px"}}),...G.filter((P)=>P.week===Y&&!P.whole).map((P)=>{let V=R("button.event",{"data-id":P.id,"data-tone":P.tone,"aria-label":`${P.title}, ${yY[P.day]} at ${KH(P.from)}`,onclick:()=>D(V)},R("b",{},P.title),R("small"));return F(P,V),O(P,V),V}))},D=(C)=>{E?.classList.remove("picked"),E=C,C.classList.add("picked")},O=(C,P)=>{P.onpointerdown=(V)=>{if(V.button)return;let z=I.where(V),T=C.day,j=C.from,S=!1;P.setPointerCapture(V.pointerId),P.onpointermove=(h)=>{let y=I.where(h),b=y[0]-z[0],d=y[1]-z[1];if(!S&&Math.hypot(b,d)<3)return;S=!0,P.classList.add("held");let s=C.to-C.from;C.day=Math.min(6,Math.max(0,T+Math.round(b/(J.offsetWidth/7)))),C.from=Math.min(19-s,Math.max(F$,j+Math.round(d/fQ*4)/4)),C.to=C.from+s,F(C,P)},P.onpointerup=P.onpointercancel=()=>{P.onpointermove=null,P.classList.remove("held")}}},B=(C)=>G.find((P)=>P.title===C&&P.week===Y),L=(C)=>X.querySelector(`[data-id="${C.id}"]`),I={where:(C)=>[C.clientX,C.clientY],next:U,reset(){G=q(),Y=0,M(),W.scrollTop=0},week(C){if(C===Y)return;Y=C,M()},add(C){let P={tone:"blue",...C,id:++N};G.push(P),Y=P.week,M();let V=L(P);return V.classList.add("new"),V},box:(C)=>L(B(C)),mark(C){for(let P of C)L(B(P))?.classList.add("found")},move(C,P,V){let z=B(C),T=L(z),j=z.to-z.from;return T.classList.remove("found"),T.classList.add("moving"),setTimeout(()=>T.classList.remove("moving"),520),z.day=P,z.from=V,z.to=V+j,F(z,T),T},el:X};return I.reset(),I}function xY(){let J=R("div.list",{"data-lenis-prevent-wheel":""}),Q=R("div.body",{contenteditable:"plaintext-only",role:"textbox","aria-multiline":"true","aria-label":"The note",spellcheck:"false","data-lenis-prevent-wheel":""}),Z=R("p.stamp"),$=[],K=null,W=g7("compose","New note",()=>{Y.add(""),Q.focus()}),H=(G,N,E)=>R("p",{class:E?"on":null},MJ("folderline"),G,R("em",{},N)),U=R("div.notes",{},R("div.side.folders",{"aria-hidden":"true"},R("div.bar"),R("h6",{},"On This Mac"),H("Notes","3",!0),H("Trips","1"),H("Recipes","12"),H("Recently Deleted","")),R("div.side.titles",{},R("div.bar",{},R("span.name",{},R("b",{},"Notes"),R("small"))),J),R("div.main",{},R("div.bar",{},X9(W),n9(),X9(zJ("letters"),zJ("ticks"),zJ("grid"),zJ("picture")),n9(),X9(zJ("share")),X9(zJ("search"))),Z,Q)),X=()=>{U.querySelector(".name small").textContent=`${$.length} notes`,Z.textContent=`3 March 2027 at ${K?.at??"9:12"}`,J.replaceChildren(R("h6",{},"Today"),...$.map((G)=>{let[N,E="No additional text"]=G.text.split(`
`).filter(Boolean);return R("button.item",{class:G===K?"item on":"item",onclick:()=>{K=G,Q.textContent=G.text,X()}},R("b",{},N||"New Note"),R("small",{},R("i",{},G.at),E))}))};Q.oninput=()=>{if(K)K.text=Q.innerText,X()};let Y={el:U,body:Q,fresh:W,reset(){$=[{at:"9:12",text:`Shopping
Milk, eggs, coffee
Bread, if the good one is there
Batteries for the lamp`},{at:"8:40",text:`Ideas
A star that listens`},{at:"8:05",text:`Books
The one Sam talked about`}],K=$[0],Q.textContent=K.text,X()},add(G){return K={text:G,at:"9:14"},$.unshift(K),Q.textContent=G,X(),Q},write(G){K.text=G,Q.textContent=G,Q.scrollTop=Q.scrollHeight,X()},get text(){return K.text}};return Y.reset(),Y}function bY(){let J=R("div.list",{"data-lenis-prevent-wheel":""}),Q=R("input",{placeholder:"New Reminder","aria-label":"New reminder",autocomplete:"off"}),Z=R("span.many"),$=[],K=(G,N,E,q)=>R("p",{style:{"--tone":E}},R("i",{},MJ(N)),R("em",{},q),G),W=(G,N,E,q)=>R("p.mine",{class:q?"mine on":"mine",style:{"--tone":N}},R("i",{},MJ("rows")),G,R("em",{},E)),H=R("div.rem",{},R("div.side",{"aria-hidden":"true"},R("div.bar"),R("div.smart",{},K("Today","today","#0a84ff",1),K("Scheduled","dates","#ff453a",2),K("All","tray","#8e8e93",9),K("Flagged","flag","#ff9f0a",0)),R("h6",{},"My Lists"),W("Reminders","#ff9f0a",2,!0),W("Trips","#0a84ff",3),W("Home","#30d158",4)),R("div.main",{},R("div.bar",{},n9(),X9(zJ("share")),X9(zJ("dots"),g7("plus","New reminder",()=>Q.focus()))),R("div.top",{},R("h4",{},"Reminders"),Z),J,R("form.fresh",{onsubmit:(G)=>{if(G.preventDefault(),Q.value.trim())Y.add(Q.value.trim()),Q.value=""}},R("i.ring"),Q))),U=()=>Z.textContent=$.filter((G)=>!G.done).length,X=(G)=>{let N=R("button.item",{"aria-pressed":String(!!G.done),onclick:()=>{G.done=!G.done,N.setAttribute("aria-pressed",G.done),U()}},R("i.ring"),R("span",{},R("b",{},G.title),G.when?R("small",{},G.when):null));return N},Y={el:H,input:Q,reset(){$=[{title:"Water the plants",when:"Today, 18:00"},{title:"Send the invoice",when:"Tomorrow, 9:00"},{title:"Call the bank",done:!0}],J.replaceChildren(...$.map(X)),Q.value="",U()},add(G,N){let E={title:G,when:N},q=X(E);return $.push(E),J.append(q),q.classList.add("new"),J.scrollTop=999,U(),q}};return Y.reset(),Y}var WH=null;function FD(){if(WH)return WH;let J=document.createElement("canvas");J.width=J.height=480;let Q=J.getContext("2d"),Z=11,$=()=>(Z=Z*16807%2147483647)/2147483647;Q.strokeStyle="#fff",Q.lineWidth=2.4,Q.lineCap=Q.lineJoin="round";let K=["M-9 6V-4a9 9 0 0 1 18 0V6Zm-3 0h24","M0-10 3-3l7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z","M-9-6h14v9a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5ZM5-3h3a3 3 0 0 1 0 7H5","M-10 0c4-9 16-9 20 0-4 9-16 9-20 0Zm7 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0","M-8 8V-7l13-3V5M-8 8a3 3 0 1 1-1-3M5 5a3 3 0 1 1-1-3","M0 9C-13 0-8-10 0-4 8-10 13 0 0 9Z","M-10-7h20V6H0l-5 5V6h-5Z","M-10 2 10-8 2 10-1 3Z","M-7-9h14v18h-14Zm4 15h6","M0-10v20M-10 0h20M-7-7 7 7M7-7-7 7","M-9 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0M-3-3v1M3-3v1M-4 3c2 3 6 3 8 0","M-10 5c2-12 18-12 20 0ZM0 5v6"];for(let W=0;W<8;W++)for(let H=0;H<8;H++){let U=[W*60+30+H%2*22+($()-0.5)*14,H*60+30+($()-0.5)*14],X=($()-0.5)*1.4,Y=0.85+$()*0.45,G=new Path2D(K[Math.floor($()*K.length)]);for(let N of[0,-480])Q.save(),Q.translate(U[0]+N,U[1]),Q.rotate(X),Q.scale(Y,Y),Q.stroke(G),Q.restore()}return WH=`url(${J.toDataURL()})`}function O$({small:J=!1}={}){let Q=()=>({Maya:[["in","Are we still on for March?","18:02"],["in","I can take the dates off","18:03"]],"Design team":[["in","The review is on Monday, right?","17:20","Sam"],["out","Yes, 10:30","17:24"]],You:[["out","Printer: 2nd floor, by the window","Mon"]],Dad:[["in","Call me when you can","12:11"]]}),Z={Maya:["last seen today at 18:05","sea"],"Design team":["Sam, Noor, Alex, You",null,"group"],You:["Message yourself",null,"person"],Dad:["last seen today at 12:40","hills"]},$=Q(),K="Maya",W=(D)=>{let[,O,B]=Z[D];return R("i.face",{"data-kind":B??"photo",style:O?{"background-image":Z7(O)}:{}},B?MJ(B):null)},H=R("div.list",{"data-lenis-prevent-wheel":""}),U=R("span.who"),X=R("div.talk",{"data-lenis-prevent-wheel":""}),Y=R("textarea",{placeholder:"Type a message","aria-label":"Message",rows:1,spellcheck:"false",oninput:()=>M.typed(),onkeydown:(D)=>{if(D.key==="Enter"&&!D.shiftKey){if(D.preventDefault(),Y.value.trim())M.send()}}}),G=R("button.go",{"aria-label":"Send",type:"submit"},MJ("mic"),MJ("send"));G.type="submit";let N=R(J?"div.chat.small":"div.chat",{},J?null:R("div.rail",{"aria-hidden":"true"},R("i",{class:"on"},MJ("chats")),R("i",{},MJ("call")),R("i",{},MJ("ring")),R("i",{},MJ("archive")),n9(),R("i",{},MJ("gear"))),J?null:R("div.side",{},R("div.bar",{},R("b",{},"Chats"),n9(),zJ("compose"),zJ("sort")),R("div.seek",{"aria-hidden":"true"},MJ("search"),"Search"),R("div.sieve",{"aria-hidden":"true"},R("i",{class:"on"},"All"),R("i",{},"Unread"),R("i",{},"Groups")),H),R("div.main",{style:{"--doodle":FD()}},R("div.bar",{},J?MJ("back"):null,U,n9(),zJ("video"),zJ("call"),J?null:zJ("search")),X,R("form.fresh",{onsubmit:(D)=>{if(D.preventDefault(),Y.value.trim())M.send()}},zJ("plus"),R("span.write",{},Y,MJ("smile")),G))),E=(D)=>R("i",{html:'<svg viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="m1 5.800 3.300 3.500L10.500 1.700M8 9.200 14.600 1.700"/></svg>',class:D?"read":null}),q=([D,O,B,L],I,C)=>R("div.bubble",{"data-side":D,class:C[I-1]?.[0]!==D?"bubble first":"bubble"},L?R("strong",{},L):null,R("span",{},O),R("small",{},B,D==="out"?E(B!=="now"):null)),F=()=>{U.replaceChildren(W(K),R("span",{},R("b",{},K),R("small",{},Z[K][0]))),X.replaceChildren(R("em.day",{},"Today"),...$[K].map(q)),X.scrollTop=9999,M.typed(),H.replaceChildren(...Object.keys($).map((D)=>{let O=$[D].at(-1);return R("button.item",{class:D===K?"item on":"item","data-who":D,onclick:()=>M.open(D)},W(D),R("span",{},R("b",{},D,R("em",{},O[2])),R("small",{},O[0]==="out"?E(!0):null,(O[3]?O[3]+": ":"")+O[1])))}))},M={el:N,box:Y,go:G,typed(){N.classList.toggle("typed",!!Y.value.trim())},reset(){$=Q(),K="Maya",Y.value="",F()},open(D){return K=D,Y.value="",F(),N.querySelector(`[data-who="${D}"]`)},send(){$[K].push(["out",Y.value.trim(),"now"]),Y.value="",F();let D=X.lastElementChild;return D.classList.add("new"),D}};return M.reset(),M}function hY(){let J=R("div.page",{"data-lenis-prevent-wheel":""}),Q=R("span.address"),Z=g7("back","Back",()=>q.show("start")),$=R("b"),K=R("div.web",{},R("div.bar",{},X9(zJ("sidebar")),X9(Z,zJ("next")),R("div.where",{},MJ("lock"),Q,MJ("reload")),X9(zJ("share"),zJ("plus"),zJ("tabs"))),J),W=[["6:15","9:55","Northline",142],["9:40","13:20","Blue Air",118],["11:05","14:45","Northline",171],["14:15","17:55","Blue Air",96],["17:30","21:10","Vela",133],["20:45","0:25","Vela",88]],H=[["Hôtel du Quai","8.9","Excellent","On the river · 2 min to the metro",128,412],["Maison Lune","8.6","Very good","Quiet street · Breakfast included",114,268],["Le Petit Pont","8.2","Very good","Small rooms · View of the bridge",97,731]],U={Northline:["#c8102e","M4 17 12 6l8 11h-4.500L12 12l-3.500 5Z"],"Blue Air":["#1457c7","M3 14c6 1 9-3 18-8-3 8-9 13-18 11Z"],Vela:["#0b7d6e","M12 4v13H4ZM13.500 8v9H20Z"]},X=(F)=>R("i.logo",{html:`<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="${U[F][0]}"/><path d="${U[F][1]}" fill="#fff" transform="translate(3.600 3.600) scale(.7)"/></svg>`}),Y=(F,M,D)=>R(typeof D==="string"?"a.fav":"button.fav",typeof D==="string"?{href:D,target:"_blank",rel:"noopener"}:{onclick:D},R("i",{style:{background:M[1]}},MJ(M[0])),R("small",{},F)),G=(F)=>R("div.site",{},R("b",{},"meridian"),...[["Flights","plane"],["Hotels","bed"],["Cars","car"]].map(([M,D])=>R("span",{class:M===F?"on":null},MJ(D),M)),n9(),R("i.me",{style:{"background-image":Z7("leaf")}})),N={start:["",()=>[R("div.favs",{},R("h5",{},"Favourites"),R("div",{},Y("Flights",["plane","linear-gradient(#3f8efc,#1457c7)"],()=>q.show("flights")),Y("Hotels",["bed","linear-gradient(#ff9d5c,#e25822)"],()=>q.show("hotels")),Y("Friday",["star","linear-gradient(#3a4256,#12161f)"],"https://github.com/sidgaikwad/friday")),R("h5",{},"Reading List"),R("p",{},R("i",{style:{"background-image":Z7("sea",160,110)}}),R("span",{},R("b",{},"Five quiet walks along the Seine"),R("small",{},"stay.example"))),R("p",{},R("i",{style:{"background-image":Z7("hills",160,110)}}),R("span",{},R("b",{},"What to pack for a week in March"),R("small",{},"flights.example"))))]],flights:["flights.example",()=>[G("Flights"),R("div.ask",{},R("span",{},R("small",{},"From"),"Home"),MJ("swap"),R("span",{},R("small",{},"To"),"Paris (CDG)"),R("span",{},R("small",{},"Depart"),"Wed 3 Mar"),R("span.wide",{},R("small",{},"Travellers"),"1 adult")),R("div.sieve",{},R("i",{},"Nonstop"),R("i",{},"Times",MJ("down")),R("i",{},"Airlines",MJ("down")),R("i.wide",{},"Bags",MJ("down")),n9(),R("small",{},"6 flights")),...W.map(([F,M,D,O])=>R("button.row",{"data-key":F,onclick:(B)=>E(B.currentTarget)},X(D),R("span",{},R("b",{},`${F} – ${M}`),R("small",{},D)),R("span.wide",{},R("b",{},"2 h 40"),R("small",{},"Nonstop")),O===88?R("u",{},"Cheapest"):null,R("em",{},`€${O}`)))]],hotels:["stay.example",()=>[G("Hotels"),R("div.ask",{},R("span",{},R("small",{},"Where"),"Paris, by the Seine"),R("span",{},R("small",{},"Dates"),"3 – 7 Mar"),R("span.wide",{},R("small",{},"Guests"),"1 adult")),...H.map(([F,M,D,O,B,L],I)=>R("button.row.hotel",{"data-key":F,onclick:(C)=>E(C.currentTarget)},R("i.photo",{style:{"background-image":`url(assets/room-${I+1}.webp)`}}),R("span",{},R("b",{},F),R("small",{},O),R("small.mark",{},R("u",{},M),R("strong",{},D),` · ${L} reviews`)),R("em",{},`€${B}`,R("small",{},"a night"))))]]},E=(F)=>{return J.querySelector(".picked")?.classList.remove("picked"),F.classList.add("picked"),F},q={el:K,address:Q,reset(){q.show("start")},show(F){let[M,D]=N[F];Q.textContent=M||"Search or enter website name",K.dataset.page=F,Z.disabled=F==="start",J.replaceChildren(...D()),J.scrollTop=0},row:(F)=>J.querySelector(`[data-key="${F}"]`),rows:()=>[...J.querySelectorAll(".row")],pick:(F)=>E(q.row(F))};return q.reset(),q}function gY(){let J=R("b"),Q=R("div.list",{"data-lenis-prevent-wheel":""}),Z=R("small.foot2"),$=R("div.places"),K="Documents",W={Desktop:[["Paris","folder","Today, 9:20","–"],["Screenshot 09.14","picture","Today, 9:14","1.8 MB"]],Documents:[["Trips","folder","Yesterday, 18:40","–"],["Work","folder","26 Feb, 11:02","–"],["Budget 2027","grid","1 Mar, 16:30","84 KB"],["Letter to the bank","page","24 Feb, 9:55","21 KB"],["Notes from the workshop","page","18 Feb, 15:12","36 KB"]],Downloads:[["Friday","archive","Today, 8:02","31 MB"],["Boarding card","page","Today, 9:31","212 KB"]],Trash:[]},H={Desktop:"desktop",Documents:"page",Downloads:"get",Trash:"trash"},U=()=>{if(J.textContent=K,$.replaceChildren(R("h6",{},"Favourites"),...Object.keys(W).map((Y)=>R("button",{class:Y===K?"on":null,onclick:()=>X.show(Y)},MJ(H[Y]),Y))),Q.replaceChildren(...W[K].map(([Y,G,N,E])=>R("button.item",{onclick:(q)=>{Q.querySelector(".on")?.classList.remove("on"),q.currentTarget.classList.add("on")}},MJ(G,"."+G),R("b",{},Y),R("small",{},N),R("small",{},E)))),!W[K].length)Q.append(R("p.none",{},"Nothing in here"));Z.textContent=`${W[K].length} items, 412 GB available`},X={el:R("div.files",{},R("div.side",{},R("div.bar"),$),R("div.main",{},R("div.bar",{},X9(zJ("back"),zJ("next")),J,n9(),X9(zJ("grid"),zJ("rows")),X9(zJ("share")),X9(zJ("search"))),R("div.cols",{"aria-hidden":"true"},R("b",{},"Name"),R("small",{},"Date Modified"),R("small",{},"Size")),Q,Z)),show(Y){K=Y,U()},reset(){K="Documents",U()}};return X.reset(),X}var r0=(J,Q)=>({app:J,words:Q,state:"waiting",proof:""}),u8=[{id:"trip",from:"mac",on:"mac",short:"Plan a trip to Paris and tell Maya",about:"16 steps, five apps",tab:"Plan a trip to Paris",path:["browser","calendar","notes","reminders","whatsapp"],said:"Plan my trip to Paris, 3 to 7 March, and tell Maya",truth:"New, and not tried with real apps yet",lines:()=>[r0("browser","Search flights to Paris"),r0("browser","Read times and prices"),r0("you","Which flight?"),r0("browser","Search hotels by the Seine"),r0("calendar","Look at 3 to 7 March"),r0("calendar","Add the trip"),r0("calendar","Add the flight out"),r0("calendar","Add the flight back"),r0("notes","New note: Paris"),r0("notes","Write a plan for each day"),r0("reminders","Check the passport"),r0("reminders","Check in online"),r0("whatsapp","Open Maya's chat"),r0("whatsapp","Write the message"),r0("you","Send it?"),r0("whatsapp","Send it, once")]},{id:"week",from:"phone",on:"mac",short:"Move my Monday to Tuesday, from the iPhone",about:"13 steps, asked on the iPhone",tab:"iPhone runs the Mac",chip:"Move my Monday to Tuesday",path:["iphone","mac"],said:"On my Mac, move Monday's meetings to Tuesday and tell the team",truth:"New, and not tried with real apps yet",lines:()=>[r0("mac","Pass it to the Mac"),r0("calendar","Find Monday's meetings"),r0("calendar","Look at Tuesday"),r0("calendar","Move Stand-up"),r0("calendar","Move Design review"),r0("calendar","Move Lunch with Sam"),r0("you","Where does Budget go?"),r0("calendar","Move Budget"),r0("calendar","Move Interview"),r0("calendar","Check that nothing overlaps"),r0("whatsapp","Write to the team"),r0("you","Send it?"),r0("whatsapp","Send it, once")]},{id:"pack",from:"mac",on:"phone",short:"Get my iPhone ready for the flight",about:"11 steps, done on the iPhone",tab:"Mac runs the iPhone",path:["mac","iphone"],said:"Get my iPhone ready for the flight tomorrow",truth:"Not built yet, but this is the plan",lines:()=>[r0("iphone","Pass it to the iPhone"),r0("clock","Alarm at 5:30"),r0("clock","A second one at 5:45"),r0("weather","Add Paris"),r0("maps","Save the map of Paris"),r0("wallet","Put in the boarding card"),r0("music","Download “Long flight”"),r0("settings","Sleep focus from 22:00"),r0("settings","Low Power Mode on"),r0("you","Turn on roaming?"),r0("settings","Data roaming")]},{id:"again",from:"mac",on:"mac",short:"WhatsApp myself: buy bread",about:"Learned, so no AI",tab:"Again, without AI",path:["whatsapp"],said:"WhatsApp myself: buy bread",truth:"Works today",lines:()=>[r0("whatsapp","Open my own chat"),r0("whatsapp","Write “buy bread”"),r0("you","Send it?"),r0("whatsapp","Send it, once")]}],OD=(J)=>u8.find((Q)=>Q.id===J);class HH{constructor(){this.calm=!1,this.fly=async()=>{},this.look=async()=>{},this.rest=()=>{},this.sound=()=>{}}meet(J,Q){this.mac=J,this.phone=Q}get busy(){return["hear","think","work","asks"].includes(ZJ.state)}stop(){if(this.busy)this.off?.abort()}answer(J){this.reply?.(J)}nap(J){return Z9(this.calm?J*0.25:J,this.off.signal)}async run(J,Q={}){let Z=OD(J);if(this.busy)this.off.abort(),await Z9(30);if(J!=="again"&&Z.from!==Z.on&&!f0.link||Z.id==="week"&&!f0.link){this.mac.friday.reply("I don't see your iPhone","Connect it under Settings, iPhone."),this.look("mac"),setTimeout(()=>this.mac.friday.open("iphone"),1400);return}let $=this.off=new AbortController,K=performance.now();this.waited=0;let W=Z.lines();this.mac.tidyFor?.(Z),this.phone.reset(),this.phone.open("friday");try{if(M9({state:"hear",task:Z,said:"",note:"",lines:[],from:Z.from,at:-1,ask:null}),this.sound("hear"),Q.typed)M9({said:Z.said}),await this.nap(250);else{let X=Z.said.split(" ");await this.nap(420);for(let Y=1;Y<=X.length;Y++)M9({said:X.slice(0,Y).join(" ")}),await this.nap(Y%4?85:140);await this.nap(420)}M9({state:"think",said:Z.said}),await this.nap(Z.id==="again"?180:950),M9({state:"work",lines:W,at:-1}),await this.nap(250);let H=await this[Z.id](W),U=(performance.now()-K-this.waited)/1000;if(M9({state:"done",note:H,seconds:U}),this.sound("done"),f0.history)c9.unshift({words:Z.said,how:H,took:`${U.toFixed(1)} s${Z.id==="again"?", no AI":""}`,ok:!0});return this.rest(),!0}catch(H){if(!(H instanceof Q7))throw H;if(this.reply=null,this.rest(),this.off!==$)return!1;for(let U of W)if(U.state==="going"||U.state==="asks")U.state="stopped";if(M9({state:"stopped",ask:null,note:this.why??"Stopped. Nothing more was done"}),this.why=null,this.sound("stopped"),f0.history)c9.unshift({words:Z.said,how:ZJ.note,took:`${((performance.now()-K-this.waited)/1000).toFixed(1)} s`,ok:!1});return!1}}async step(J,Q,Z){let $=ZJ.lines[J];$.state="going",M9({state:"work",at:J,ask:null});let K=await Z();$.state="done",$.proof=typeof K==="string"?K:Q,M9({}),await this.nap(230)}async ask(J,Q){let Z=ZJ.lines[J],$=performance.now();Z.state="asks",this.rest(),M9({state:"asks",at:J,ask:{on:"mac",...Q}}),this.sound("asks");let K=this.off.signal,W=await new Promise((H,U)=>{let X=setTimeout(()=>H(void 0),40000),Y=()=>{clearTimeout(X),U(new Q7)};K.addEventListener("abort",Y,{once:!0}),this.reply=(G)=>{clearTimeout(X),K.removeEventListener("abort",Y),H(G)}});if(this.reply=null,this.waited+=performance.now()-$,W===void 0&&Q.options)return Z.proof=`No answer, so ${Q.options[Q.best]}`,Z.state="done",M9({state:"work"}),Q.options[Q.best];if(W===void 0||W===!1){if(Q.soft)return Z.state="done",Z.proof=W===!1?"You said no":"No answer, so no",M9({state:"work"}),!1;throw this.why=W===!1?"All right, nothing was sent":"No answer, so nothing was sent",new Q7}return Z.state="done",Z.proof=`You said ${W===!0?"yes":W}`,M9({state:"work"}),await this.nap(260),W}async use(J,Q=560){return this.mac.around.bring(J),await this.nap(Q),this.mac.apps[J]}write(J,Q,Z){return D$(($)=>{J.value=$,J.dispatchEvent(new Event("input",{bubbles:!0}))},Q,{signal:this.off.signal,calm:this.calm,speed:Z})}async trip(){let{mac:J}=this,Q=this.off.signal,Z=(E)=>this.use(E);J.aside();let $,K,W,H,U,X;await this.step(0,"The page is open",async()=>{$=await Z("browser"),await J.touch($.address,Q),$.show("flights"),await this.nap(500)}),await this.step(1,"6 found",async()=>{for(let E of $.rows())E.classList.add("read"),await this.nap(150);await this.nap(300)}),X=await this.ask(2,{app:"browser",line:"Which flight on 3 March?",options:["9:40, €118","14:15, €96"],best:0});let Y=X.startsWith("9"),G=Y?9.666666666666666:14.25;await this.step(3,"3 found",async()=>{await J.touch($.pick(Y?"9:40":"14:15"),Q),$.show("hotels"),await this.nap(420);for(let E of $.rows())E.classList.add("read"),await this.nap(170)}),await this.step(4,"Nothing in the way",async()=>{K=await Z("calendar"),await this.nap(520)}),await this.step(5,"Wednesday to Sunday",async()=>{await J.touch(K.add({week:0,day:2,long:5,whole:!0,title:"Paris",tone:"violet"}),Q)}),await this.step(6,Y?"3 March, 9:40":"3 March, 14:15",async()=>{await J.touch(K.add({week:0,day:2,from:G,to:G+2.2,title:"Flight to Paris",tone:"blue"}),Q)}),await this.step(7,"7 March, 16:30",async()=>{await J.touch(K.add({week:0,day:6,from:16.5,to:18.5,title:"Flight home",tone:"blue"}),Q)}),await this.step(8,"The title says Paris",async()=>{W=await Z("notes"),await J.touch(W.fresh,Q),W.add(""),await D$((E)=>W.write(E),"Paris, 3 to 7 March",{signal:Q,calm:this.calm})}),await this.step(9,"5 days in the note",async()=>{let E=W.text;await D$((q)=>W.write(E+q),`

Wed  Land at ${Y?"13:20":"17:55"}, walk by the river
Thu  The Louvre at 9, before the crowds
Fri  Montmartre, dinner with a view
Sat  Bikes along the canal
Sun  Market, then home at 16:30

Stay: Hôtel du Quai, or Maison Lune`,{signal:Q,calm:this.calm,speed:13})}),await this.step(10,"20 February",async()=>{H=await Z("reminders"),await J.touch(H.input,Q),await this.write(H.input,"Check the passport"),H.input.value="",H.add("Check the passport","20 February, 9:00")}),await this.step(11,"2 March",async()=>{await this.write(H.input,"Check in online"),H.input.value="",H.add("Check in online","2 March, 10:00")}),await this.step(12,"The title says Maya",async()=>{U=await Z("whatsapp"),await J.touch(U.el.querySelector('[data-who="Maya"]'),Q),U.open("Maya")});let N=`I'm in Paris from 3 to 7 March and land at ${Y?"13:20":"17:55"}. The plan is in my notes. Coming?`;return await this.step(13,"The box says exactly that",async()=>{await J.touch(U.box,Q),await this.write(U.box,N,18)}),await this.ask(14,{app:"whatsapp",line:"Send this to Maya?",text:N,hint:"Say “send” or “no”",yes:"Send"}),await this.step(15,"It is in the chat",async()=>{await J.touch(U.go,Q),U.send(),await this.nap(500)}),"Done. Paris is planned, and Maya knows"}async week(){let{mac:J,phone:Q}=this,Z=this.off.signal,$=J.apps.calendar,K=["Stand-up","Design review","Lunch with Sam","Budget","Interview"],W;await this.step(0,"Your Mac has it",async()=>{Q.passes("To your Mac",Z).catch(()=>{}),await this.nap(500),await this.fly("phone","mac",Z),J.aside(),await this.nap(250)}),await this.step(1,"5 found",async()=>{await this.use("calendar"),await J.touch($.next,Z),$.week(1),await this.nap(300),$.mark(K),await this.nap(450)}),await this.step(2,"Dentist at 14:00",async()=>{await J.touch($.box("Dentist"),Z,{press:!1}),await this.nap(250)});let H=(Y,G,N)=>this.step(Y,`Tuesday, ${N}`,async()=>{await J.touch($.box(G),Z);let[E,q]=N.split(":");$.move(G,1,+E+q/60),await this.nap(420)});await H(3,"Stand-up","9:00"),await H(4,"Design review","10:30"),await H(5,"Lunch with Sam","12:30"),await this.fly("mac","phone",Z);let U=await this.ask(6,{on:"phone",app:"calendar",line:"You're at the dentist at 14:00. Where does Budget go?",options:["15:00","17:00"],best:0});await this.fly("phone","mac",Z),await H(7,"Budget",U),await H(8,"Interview","16:00"),await this.step(9,"All clear",async()=>{for(let Y of K)$.box(Y).classList.add("found"),await this.nap(110);await this.nap(300);for(let Y of K)$.box(Y).classList.remove("found")});let X=`Monday's meetings are on Tuesday now, at the same times. Only Budget moves, to ${U}.`;return await this.step(10,"The box says exactly that",async()=>{W=await this.use("whatsapp"),await J.touch(W.el.querySelector('[data-who="Design team"]'),Z),W.open("Design team"),await J.touch(W.box,Z),await this.write(W.box,X,18)}),await this.fly("mac","phone",Z),await this.ask(11,{on:"phone",app:"whatsapp",line:"Send this to Design team?",text:X,hint:"Say “send” or “no”",yes:"Send"}),await this.fly("phone","mac",Z),await this.step(12,"It is in the chat",async()=>{await J.touch(W.go,Z),W.send(),await this.nap(500)}),"Done. Your Monday is free, and the team knows"}async pack(){let{mac:J,phone:Q}=this,Z=this.off.signal,$=async(W)=>{if(Q.now!==W){if(Q.now!=="home")Q.open("home"),await this.nap(330);await Q.touch(Q.screens.home.querySelector(`[aria-label^="${W[0].toUpperCase()+W.slice(1)}"]`),Z),Q.open(W),await this.nap(380)}};await this.step(0,"Your iPhone has it",async()=>{await this.fly("mac","phone",Z),await Q.passes("From your Mac",Z)}),await this.step(1,"It is on",async()=>{await $("clock"),await Q.touch(Q.alarm("5:30","Flight",!0,!0),Z)}),await this.step(2,"It is on",async()=>{await Q.touch(Q.alarm("5:45","Really",!0,!0),Z)}),await this.step(3,"11°, rain on Thursday",async()=>{await $("weather"),await Q.touch(Q.city("Paris","11°","Rain on Thursday","rain",!0),Z)}),await this.step(4,"210 MB, works offline",async()=>{await $("maps"),await Q.touch(Q.save,Z),await Q.offline(Z)}),await this.step(5,"9:40, seat 14A",async()=>{await $("wallet"),Q.pass.classList.add("in"),await this.nap(560)}),await this.step(6,"42 songs",async()=>{await $("music"),await Q.touch(Q.get,Z),await Q.load(Z)}),await this.step(7,"It is on",async()=>{await $("settings"),await Q.touch(Q.sw.sleep,Z),Q.flip("sleep")}),await this.step(8,"It is on",async()=>{await Q.touch(Q.sw.power,Z),Q.flip("power")});let K=await this.ask(9,{on:"phone",app:"settings",line:"Turn on data roaming?",text:"It can cost money abroad.",hint:"Say “yes” or “no”",yes:"Turn it on",no:"Leave it off",soft:!0});return await this.step(10,K?"It is on":"Left off",async()=>{if(K)await Q.touch(Q.sw.roam,Z),Q.flip("roam");await this.nap(300)}),"Done. Your iPhone is ready to fly"}async again(){let{mac:J}=this,Q=this.off.signal,Z;return await this.step(0,"The title says You",async()=>{J.aside(),Z=await this.use("whatsapp",260),Z.open("You"),await this.nap(160)}),await this.step(1,"The box says exactly that",async()=>{Z.box.value="buy bread",Z.typed(),await this.nap(120)}),await this.ask(2,{app:"whatsapp",line:"Send this to yourself?",text:"buy bread",hint:"Say “send” or “no”",yes:"Send"}),await this.step(3,"It is in the chat",async()=>{await J.touch(Z.go,Q),Z.send(),await this.nap(200)}),"Sent to yourself"}ask_(J,Q="mac"){let Z=J.toLowerCase(),{mac:$,phone:K}=this,W=(E,q)=>(Q==="phone"?K:$.friday).reply(E,q),H=(...E)=>E.some((q)=>Z.includes(q)),U=Object.entries(lJ).find(([E,q])=>H(E,q.name.toLowerCase())),X=Object.entries(Z$).find(([E])=>H(E));if(H("paris","trip","maya"))return this.run("trip",{typed:!0});if(H("monday","tuesday","meeting","week"))return this.run("week",{typed:!0});if(H("iphone","flight","pack"))return this.run("pack",{typed:!0});if(H("bread","myself"))return this.run("again",{typed:!0});if(U)return pJ("theme",U[0]),W(`${U[1].name} it is`,"Under Look and feel there are seven more.");if(H("solid"))return pJ("glass",!1),W("Solid it is");if(H("glass"))return pJ("glass",!0),W("Glass it is");if(X&&X[0]!=="none")return pJ("weather",X[0]),W({snow:"Let it snow",rain:"Rain it is",sun:"Here comes the sun",blossom:"Petals it is",autumn:"Leaves it is",eerie:"Mind the fog"}[X[0]]??"By season it is");if(/\b(day|light|bright)\b/.test(Z))return pJ("looks","day"),W("Good morning, then");if(/\b(night|dark)\b/.test(Z))return pJ("looks","night"),W("Lights out");if(H("time"))return W(`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}`);let Y=Z.replace(/times|x|×/g,"*").replace(/plus/g,"+").replace(/minus/g,"-").replace(/divided by|÷/g,"/").match(/(-?\d+(?:\.\d+)?)\s*([*+\-/])\s*(-?\d+(?:\.\d+)?)/);if(Y){let[,E,q,F]=Y,M={"*":E*F,"+":+E+ +F,"-":E-F,"/":E/F}[q];return W(`That's ${+M.toFixed(4)}`,"No AI needed for that.")}let G=["notes","calendar","reminders","whatsapp","browser"].find((E)=>Z.includes(E)),N=(Z.includes(":")?J.slice(J.indexOf(":")+1):J.match(/(?:remind me to|note that|write down)\s+(.+)/i)?.[1]??"").trim();if(N&&H("remind"))return $.around.bring("reminders"),$.apps.reminders.add(N,"Today"),W("It's on your list",N);if(N&&H("note","write down"))return $.around.bring("notes"),$.apps.notes.add(N),W("It's in your notes",N);if(G)return $.around.bring(G),W("There you go");if(/\b(hi|hello|hey)\b/.test(Z))return W("Hello","Try one of the four below, or “make it purple”.");W("On this page I only know a few things","Try “plan a trip”, “make it purple”, “let it rain” or “12 times 48”.")}}var RD=(J)=>Math.min(1,Math.max(0,J)),pY=new Path2D(D6);class UH{constructor(J,Q){this.canvas=J,this.pen=J.getContext("2d"),this.box=Q,this.at=null,this.bits=[],this.much=0,this.calm=!1}resize(){let J=this.canvas;this.dots=Math.min(2,devicePixelRatio||1),J.width=this.box.clientWidth*this.dots,J.height=this.box.clientHeight*this.dots}spot(J){if(typeof J==="function")return J();let Q=J.getBoundingClientRect(),Z=this.box.getBoundingClientRect();return[Q.left+Q.width/2-Z.left,Q.top+Q.height/2-Z.top]}show(J){this.at=this.spot(J),this.on=J,this.want=1}hide(){this.want=0}go(J,Q=430,Z=0.16){if(!this.at||!this.want)this.at=this.at&&this.much>0.1?this.at:this.spot(J);this.want=1,this.path={from:[...this.at],to:J,start:performance.now(),long:Q,arc:Z}}async touch(J,Q,{press:Z=!0}={}){if(!J)return;if(this.go(J,this.calm?1:430),await Z9(this.calm?60:440,Q),!Z)return;this.ring=performance.now(),J.classList.add("pressed"),setTimeout(()=>J.classList.remove("pressed"),260),await Z9(this.calm?40:170,Q)}draw(J,Q){let{pen:Z,bits:$,dots:K,box:W}=this;if(this.much+=((this.want??0)-this.much)*(1-Math.exp(-Q*11)),this.much<0.01&&!this.want&&!$.length){if(this.used)Z.setTransform(1,0,0,1,0,0),Z.clearRect(0,0,this.canvas.width,this.canvas.height),this.used=!1;return null}if(!this.at)return null;this.used=!0,Z.setTransform(K,0,0,K,0,0),Z.clearRect(0,0,W.clientWidth,W.clientHeight),Z.globalCompositeOperation="lighter";let H=lJ[f0.theme].light,U=(F)=>`rgb(${H.map((M)=>Math.round(M*255)).join(" ")} / ${F})`,X=this.path,Y=0;if(X){let F=RD((J-X.start)/X.long),M=F<0.5?4*F**3:1-(2-2*F)**3/2,D=X.from,O=this.spot(X.to),B=Math.hypot(O[0]-D[0],O[1]-D[1]),L=[(D[0]+O[0])/2,(D[1]+O[1])/2-B*X.arc],I=(C)=>(1-M)**2*D[C]+2*M*(1-M)*L[C]+M*M*O[C];if(this.at=[I(0),I(1)],Y=Math.sin(Math.PI*F)*Math.min(1,B/260),F>=1)this.on=X.to,this.path=null}else if(this.on){let F=this.spot(this.on);this.at=[this.at[0]+(F[0]-this.at[0])*Math.min(1,Q*18),this.at[1]+(F[1]-this.at[1])*Math.min(1,Q*18)]}let[G,N]=this.at,E=(13+15*Y)*(0.4+0.6*this.much);if(Y>0.05)for(let F=0;F<1+Y*2.4;F++)$.push({x:G+(Math.random()-0.5)*7,y:N+(Math.random()-0.5)*7,vx:(Math.random()-0.5)*34,vy:(Math.random()-0.3)*40,life:1,size:0.5+Math.random()*1.6});Z.globalAlpha=this.much;let q=Z.createRadialGradient(G,N,0,G,N,E*3.4);if(q.addColorStop(0,U(0.55)),q.addColorStop(0.25,U(0.18)),q.addColorStop(1,U(0)),Z.fillStyle=q,Z.beginPath(),Z.arc(G,N,E*3.4,0,7),Z.fill(),this.ring){let F=(J-this.ring)/480;if(F>1)this.ring=0;else Z.strokeStyle=U((1-F)*0.9),Z.lineWidth=1.6*(1-F)+0.4,Z.beginPath(),Z.arc(G,N,7+24*(1-(1-F)**3),0,7),Z.stroke()}Z.globalCompositeOperation="source-over",Z.save(),Z.translate(G,N),Z.rotate(Y*0.5),Z.scale(E/17,E/17),Z.translate(-17,-17),Z.fillStyle="#fff",Z.shadowColor="rgb(8 18 44 / .75)",Z.shadowBlur=5*K,Z.fill(pY),Z.shadowColor=U(1),Z.shadowBlur=13*K,Z.fill(pY),Z.restore(),Z.globalCompositeOperation="lighter",Z.globalAlpha=1;for(let F=$.length-1;F>=0;F--){let M=$[F];if(M.life-=Q*1.5,M.life<=0){$.splice(F,1);continue}M.x+=M.vx*Q,M.y+=M.vy*Q,M.vy+=46*Q,Z.fillStyle=U(M.life*0.9),Z.beginPath(),Z.arc(M.x,M.y,M.size*M.life,0,7),Z.fill()}return{x:G,y:N,much:(0.3+0.7*Y)*this.much}}}var R$=["x","y","z","rx","ry","rz","s","t","a","d"],XH={x:0,y:0,z:0,rx:0,ry:0,rz:0,s:0.0036,t:1,a:1,d:0},mY={s:0.000004,a:0.003,d:0.003},MD=new Z8(0,0,0,"YXZ"),uY=new K8;class p7{constructor(J,Q,Z,{room:$="mac",mesh:K=null}={}){this.el=J,this.w=Q,this.h=Z,this.room=$,this.mesh=K,this.now={...XH},this.want={...XH},this.speed=Object.fromEntries(R$.map((W)=>[W,0])),this.soft=0.5,this.wait=0,this.moves=!0,J.classList.add("float"),this.size(Q,Z)}size(J,Q){if(this.w=J,this.h=Q,this.el.style.width=J+"px",this.el.style.height=Q?Q+"px":"auto",!Q)this.h=this.el.offsetHeight;this.moves=!0}set(J){Object.assign(this.now,XH,J),Object.assign(this.want,this.now);for(let Q of R$)this.speed[Q]=0;return this.moves=!0,this}to(J,{soft:Q=0.5,wait:Z=0,then:$=null}={}){if(this.next=J,this.wait=Z,this.soft_=Q,this.then=$,!Z)this.go();return this}go(){Object.assign(this.want,VD(this.next)),this.next=null,this.soft=this.soft_,this.moves=!0}step(J,Q){if(this.next){if(this.wait-=J,this.wait>0&&!Q)return!1;this.go()}if(!this.moves)return!1;let Z=!1,$=6.283/Math.max(0.05,this.soft)*0.78,K=Math.exp(-$*J);for(let W of R$){let H=this.now[W]-this.want[W],U=(this.speed[W]+$*H)*J;if(Q){this.now[W]=this.want[W],this.speed[W]=0;continue}if(this.speed[W]=(this.speed[W]-$*U)*K,this.now[W]=this.want[W]+(H+U)*K,Math.abs(H)>(mY[W]??0.0012)||Math.abs(this.speed[W])>(mY[W]??0.0012)*8)Z=!0}if(!Z){Object.assign(this.now,this.want);for(let H of R$)this.speed[H]=0;this.moves=!1;let W=this.then;this.then=null,W?.()}return!0}corners(){let{x:J,y:Q,z:Z,rx:$,ry:K,rz:W,s:H,t:U}=this.now,X=this.w*H/2,Y=this.h*H*U/2;return uY.setFromEuler(MD.set($,K,W)),[[-X,Y],[X,Y],[X,-Y],[-X,-Y]].map(([G,N])=>new v(G,N,0).applyQuaternion(uY).add({x:J,y:Q,z:Z}))}lay(J){let{el:Q,now:Z,mesh:$}=this,K=Z.a>0.004;if(K!==this.seen){if(this.seen=K,Q.style.visibility=K?"visible":"hidden",$)$.visible=!1}if(!K)return;let W=J.flat(this.corners(),this.room);if(!Y$(W)){Q.style.visibility="hidden",this.seen=void 0;return}this.map=G$(this.w,this.h,W),Q.style.transform=X$(this.w,this.h,W),Q.style.opacity=Z.a>0.996?"":Z.a.toFixed(3),Q.style.setProperty("--dark",Z.d.toFixed(3));let H=J.cameraOf(this.room).position,U=Math.hypot(Z.x-H.x,Z.y-H.y,Z.z-H.z);if(this.far=U,Q.style.zIndex=Math.round((40-U)*100),$)$.visible=Z.a>0.5,$.position.set(Z.x,Z.y,Z.z),$.rotation.set(Z.rx,Z.ry,Z.rz,"YXZ"),$.scale.set(this.w*Z.s,this.h*Z.s*Z.t,1)}}var VD=(J)=>({rx:0,ry:0,rz:0,t:1,a:1,d:0,...J});var LD=(J,Q)=>{Q.style.width=Q.style.height="auto";let{offsetWidth:Z,offsetHeight:$}=Q;J(Z,$)};class YH{constructor({stop:J,answer:Q,name:Z,card:$=!0}){this.cards=$,this.canvas=R("canvas"),this.sky=new e6(this.canvas,84,60),this.sky.at={x:42,y:30,size:44},this.sky.dots=3,this.sky.sparks=!1,this.words=R("span.tells"),this.icon=R("i.icon"),this.trail=q$(),this.halt=R("button.halt",{"aria-label":"Stop",onclick:J},WJ("stop")),this.card=R("div.card"),this.line=R("div.line",{},this.icon,this.words,this.trail.el,this.halt),this.el=R("div.pill",{role:"status"},this.canvas,this.line,this.card),this.answer=Q,this.name=Z,this.el.dataset.at=f0.barAt,P8(()=>{this.el.dataset.at=f0.barAt,this.tint()}),M6((K)=>this.show(K))}tint(){let J=this.state;this.sky.light=J==="asks"?U9.asks:J==="done"?U9.done:J==="stopped"?U9.stopped:lJ[f0.theme].light,this.sky.energy={hear:1,think:0.6,work:0.5,asks:0.6}[J]??0.45}show(J){let Q=J.state==="asks"&&J.ask.on===this.name,Z=Q&&this.cards,$=J.state==="asks"&&!Q;if(this.state=J.state,this.tint(),clearTimeout(this.leaves),this.el.dataset.state=Q?"asks":J.state,J.state==="rest"){this.el.classList.remove("there");return}this.el.classList.add("there");let K=J.lines[J.at],W=J.state==="hear"?J.said||"I'm listening":J.state==="think"?J.said:J.state==="work"?K?.words??J.said:J.state==="asks"?$?"Waiting for your iPhone":J.ask.line:J.note;if(this.words.textContent!==W){if(this.words.textContent=W,J.state!=="hear")this.words.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:220,easing:"cubic-bezier(.23,1,.32,1)"})}let H=J.state==="work"&&K?K.app:J.state==="asks"?J.ask.app:null;if(H!==this.shown)this.shown=H,this.icon.replaceChildren(...H?[yJ(H,18)]:[]),this.icon.hidden=!H;if(this.trail.el.hidden=!(J.lines.length&&(J.state==="work"||J.state==="done"||$)),J.lines.length)this.trail.show(J.lines);if(this.halt.hidden=J.state==="done"||J.state==="stopped"||Q,Z&&this.asked!==J.ask)this.card.replaceChildren(...xQ(J.ask,this.answer));if(!Z)this.card.replaceChildren();if(this.asked=Z?J.ask:null,Z)this.card.querySelector(".yes")?.focus?.({preventScroll:!0});let U=[this.el.offsetWidth,this.el.offsetHeight];if(LD((X,Y)=>{this.el.style.width=U[0]+"px",this.el.style.height=U[1]+"px",this.el.offsetWidth,this.el.style.width=Math.min(520,X)+"px",this.el.style.height=Y+"px"},this.el),J.state==="done"||J.state==="stopped")this.sky.burst(),this.leaves=setTimeout(()=>this.el.classList.remove("there"),5200)}}function xQ(J,Q){return[J.text?R("p.text",{},J.text):null,R("div.foot",{},R("small",{},J.hint),J.options?J.options.map((Z,$)=>R("button",{class:$===J.best?"yes":"",onclick:()=>Q(Z)},Z)):[R("button.no",{onclick:()=>Q(!1)},J.no??"Don't"),R("button.yes",{onclick:()=>Q(!0)},J.yes)])].filter(Boolean)}var bQ=(J,Q,Z="")=>R("button.soft"+Z,{onclick:Q},J),X8=(J,Q)=>{let Z=R("button.switch",{role:"switch","aria-label":Q,"aria-checked":String(f0[J]),onclick:()=>{pJ(J,!f0[J]),Z.setAttribute("aria-checked",f0[J])}},R("i"));return Z},GH=(J,Q)=>{let Z=R("div.choice",{role:"group"},Q.map(([$,K])=>R("button",{"aria-pressed":String(f0[J]===$),onclick:()=>{pJ(J,$),[...Z.children].forEach((W,H)=>W.setAttribute("aria-pressed",Q[H][0]===$))}},K)));return Z},FJ=(J,Q,Z)=>R("div.row",{},R("span",{},R("b",{},J),Q?R("small",{},Q):null),Z),mJ=(J,Q,Z)=>R("section",{},J?R("h5",{},J):null,R("div.card",{},Q),Z?R("p.note",{},Z):null),z8=(J,Q,...Z)=>R("div.scroll",{"data-lenis-prevent-wheel":""},R("div.inside",{},R("h4",{},J),Q?R("p.about",{},Q):null,Z)),M$=(J,Q)=>Q.map(([Z,$,K,W])=>R("button.row.radio",{"data-id":Z,role:"radio","aria-checked":String(f0[J]===Z),onclick:(H)=>{pJ(J,Z);for(let U of H.currentTarget.parentNode.querySelectorAll(".radio"))U.setAttribute("aria-checked",U.dataset.id===Z)}},R("i.dot",{},WJ("star")),R("span",{},R("b",{},$),K?R("small",{},K):null),W?R("em",{},W):null)),hQ=(J)=>{let Q=R("i.mini",{},R("i"),R("i.star",{html:""},WJ("star")),R("i.slot"));return vQ(Q,J),Q},V$=(J,Q,Z,$)=>R("section",{},R("h5",{},J),R("div.pictures",{style:{"--wide":Z}},$),Q?R("p.note",{},Q):null),L$=(J,Q,Z,$)=>R("button.pick",{"aria-pressed":String(Q),onclick:Z},$,R("span",{},J)),BD=[["Calculator","what is ___"],["Notes","make a note: ___"],["Reminders","in Reminders, add ___"],["WhatsApp","WhatsApp myself: ___"]];class EH{constructor({tasks:J,go:Q,ask:Z,stop:$,connect:K,offer:W}){this.act={go:Q,ask:Z,stop:$,connect:K,offer:W},this.tasks=J,this.canvas=R("canvas.sky"),this.main=R("div.main");let H=(U,X,Y)=>R("button.tab",{"data-id":U,onclick:()=>this.open(U)},WJ(Y),X);this.side=R("nav.side",{"aria-label":"Friday's pages"},R("div.top"),H("home","Friday","star"),H("learned","Learned","again"),H("activity","Activity","clock"),H("usage","Usage","gauge"),R("h6",{},"Settings"),H("look","Look and feel","half"),H("voice","Voice","wave"),H("brain","Brain and keys","brain"),H("iphone","iPhone","phone"),H("safety","Safety","hand"),H("privacy","Privacy","eye"),H("shortcuts","Shortcuts","keys"),H("about","About","info"),R("p.hey",{},WJ("star"),R("span"))),this.el=R("div.friday",{},this.canvas,this.side,this.main),this.sky=new e6(this.canvas,730,476),this.home=this.makeHome(),this.open("home"),this.dress(),this.kept=BD.map((U)=>[...U]),P8((U)=>{if(this.dress(),["theme","glass","looks","weather","barAt","link","hey"].includes(U)&&this.page!=="home")this.open(this.page,!0)}),M6((U)=>this.show(U))}dress(){vQ(this.el);let J=this.sky;J.night=U8(),J.weather=$$(),J.sparks=f0.sparks,this.tint(),this.side.querySelector(".hey span").textContent=f0.hey?"Listening for “Hey Friday”":"Hold Right ⌘ to talk"}tint(){let J=ZJ.state;this.sky.light=J==="asks"?U9.asks:J==="done"?U9.done:J==="stopped"?U9.stopped:lJ[f0.theme].light,this.sky.energy={hear:0.85,think:0.55,work:0.5,asks:0.5}[J]??0.42}size(J,Q,Z){this.w=J,this.h=Q,this.slim=Z,this.el.classList.toggle("slim",Z),this.sky.resize(J,Q),this.star()}star(){let{w:J=730,h:Q=476}=this,Z=this.slim?J/2:(J+164)/2,$=ZJ.state!=="rest"||this.answer;this.sky.at=this.page!=="home"?{x:Z,y:-30,size:90}:this.slim?{x:Z,y:62,size:104}:$?{x:Z,y:74,size:128}:{x:Z,y:Q*0.262,size:208},this.sky.thin=this.page==="home"&&!$?1:0.38;let K=this.home.querySelector(".big");K.style.transform=`translate(${this.sky.at.x-(this.slim?0:164)-40}px, ${this.sky.at.y-40}px)`}open(J,Q=!1){let Z=Q?this.main.querySelector(".scroll")?.scrollTop:0;this.page=J;for(let $ of this.side.querySelectorAll(".tab"))$.setAttribute("aria-current",$.dataset.id===J?"page":"false");if(this.main.replaceChildren(J==="home"?this.home:this[J]()),Q)this.main.querySelector(".scroll").scrollTop=Z;else if(J!=="home")this.main.firstChild.classList.add("comes");this.star()}makeHome(){this.list=N$(),this.head=R("h3",{},yQ()),this.sub=R("p",{},"What can I do for you?"),this.count=R("b"),this.input=R("input",{placeholder:"Ask or tell Friday anything","aria-label":"Ask or tell Friday anything",autocomplete:"off",oninput:()=>this.box.classList.toggle("full",!!this.input.value)}),this.box=R("form.box",{onsubmit:(Q)=>{Q.preventDefault();let Z=this.input.value.trim();if(Z)this.input.value="",this.box.classList.remove("full"),this.act.ask(Z)}},R("button.mic",{"aria-label":"Talk to Friday",onclick:()=>this.input.focus()},WJ("mic")),this.input,R("kbd",{},"Right ⌘"),R("button.go",{"aria-label":"Ask",type:"submit"},WJ("send")),R("button.halt",{onclick:()=>this.act.stop()},WJ("stop"),"Stop")),this.box.querySelector(".go").type="submit";let J=R("div.cards",{},R("h5",{},"Try one of these"),R("div",{},this.tries=this.tasks.map((Q,Z)=>R("button.try",{onclick:()=>this.act.offer(Z)},R("b",{},Q.short),R("span",{},Q.path.map(($)=>yJ($,15)),R("small",{},Q.about)),WJ("out")))));return R("div.home",{},R("button.big",{"aria-label":"The star",onclick:()=>this.sky.burst()}),R("div.head",{},this.head,this.sub),R("div.list",{},R("div.count",{},this.count,R("button.round",{"aria-label":"Close the list",onclick:()=>this.act.go(null)},WJ("cross"))),this.list.el),J,this.box)}reply(J,Q=""){if(this.answer=[J,Q],this.page!=="home")this.open("home");this.show(ZJ),this.sky.burst()}show(J){if(J.state!=="rest")this.answer=null;let Q=["hear","think","work","asks"].includes(J.state),Z=J.state==="done"||J.state==="stopped";if(this.home.dataset.state=this.answer?"answer":J.state,this.home.classList.toggle("lists",!!J.lines.length&&J.state!=="rest"),this.head.textContent=this.answer?this.answer[0]:J.state==="rest"?yQ():J.state==="hear"?J.said||"I'm listening":J.state==="asks"?J.ask.line:Z?J.note:J.said,this.sub.textContent=this.answer?this.answer[1]:J.state==="rest"?"What can I do for you?":J.state==="think"?"Thinking":J.state==="work"?"Press Esc twice to stop me.":"",this.input.placeholder=Q?"What's next?":"Ask or tell Friday anything",this.box.classList.toggle("busy",Q),J.lines.length)this.list.show(J),this.count.textContent=E$(J.lines);if(Q&&this.page!=="home")this.open("home");if(Z&&this.was!==J.state)this.sky.burst();this.was=J.state,this.tint(),this.star()}learned(){return(()=>z8("Learned","What worked once, Friday can do again without AI: faster, and at no cost.",this.kept.length?this.kept.map((Q,Z)=>mJ(Q[0],[R("div.row",{},R("span",{},R("b",{},Q[1])),bQ("Forget",()=>{this.kept.splice(Z,1),this.open("learned",!0)}))])):mJ(null,[FJ("Nothing yet","Ask for something, and it shows here.")]),R("p.note",{},"A gap like ___ is filled with your new words. Names and messages are never kept here."),this.kept.length?bQ("Forget everything",()=>{this.kept=[],this.open("learned",!0)},".bad"):null))()}activity(){let J=c9.filter(($)=>$.ok).length,Q=c9.filter(($)=>/no AI/.test($.took)).length,Z=c9.reduce(($,K)=>$+parseFloat(K.took),0)/Math.max(1,c9.length);return z8("Activity","What you asked for, and how it went. Only on this Mac.",R("div.figures",{},[[J,`of ${c9.length} done`],[Q,"without AI"],[Z.toFixed(1)+" s","each, on average"]].map(([$,K])=>R("div.card",{},R("b",{},String($)),R("small",{},K)))),c9.length?mJ("Today",c9.map(($)=>R("div.row",{},R("i.how",{"data-ok":String($.ok)},WJ($.ok?"check":"stop")),R("span",{},R("b",{},$.words),R("small",{},$.how)),R("em",{},$.took)))):null,bQ("Clear history",()=>{c9.length=0,this.open("activity")}))}usage(){let J=(Z,$,K)=>R("div.card.ring",{},R("i",{style:{"--much":Z}},WJ("star")),R("span",{},R("small",{},$),R("b",{},`${Z}% used`),R("small",{},K))),Q=[4,9,6,13,8,17,11];return z8("Usage",null,R("section",{},R("h5",{},"Your Claude plan"),R("div.two",{},J(23,"Now","Resets in 3 hours"),J(41,"This week","Resets on Monday")),R("p.note",{},"It covers everything you use Claude for, and is updated each time Friday asks Claude. The numbers here are made up.")),mJ("Requests to the AI",[R("div.bars",{},Q.map((Z,$)=>R("div",{style:{"--b":Z/17}},R("em",{},String(Z)),R("i"),R("small",{},["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][$]))))],"What Friday has learned isn't in here, because it needs no AI."))}look(){let J=f0,Q=U8();return z8("Look and feel",null,V$("Theme","The star has the same colour. Amber always means Friday asks you something, green that it is done, and red that it stopped.",4,Object.entries(lJ).map(([Z,$])=>L$($.name,J.theme===Z,()=>pJ("theme",Z),hQ({theme:Z})))),V$("Material","Glass lets your desktop shine through the window.",2,[["Solid",!1],["Glass",!0]].map(([Z,$])=>L$(Z,J.glass===$,()=>pJ("glass",$),hQ({glass:$})))),V$("Appearance",null,3,[["auto","Like the Mac"],["night","Night"],["day","Day"]].map(([Z,$])=>L$($,J.looks===Z,()=>pJ("looks",Z),Z==="auto"?R("i.halves",{},hQ({night:!1}),hQ({night:!0})):hQ({night:Z==="night"})))),V$("Weather","By season: snow in winter, cherry blossom in spring, sun in summer and leaves in autumn.",4,Object.entries(Z$).map(([Z,$])=>L$($,J.weather===Z,()=>pJ("weather",Z),R("i.air",{},WJ(Z))))),mJ("Star",[FJ("Sparks through the window","They fly off the star.",X8("sparks","Sparks through the window"))]),mJ("Star bar",[FJ("Where it sits","Pick one, then start a task.",GH("barAt",[["bottom","Bottom"],["top","Top"]])),FJ("Show in screen sharing","Off: the bar asks to be left out of calls and recordings. Not every app follows that.",X8("sharing","Show in screen sharing")),FJ("Sounds","A soft tone when it starts to listen, when it is done and when it asks.",X8("sounds","Sounds"))]),mJ("Mac",[FJ("Open at login","Friday waits in the menu bar.",X8("login","Open at login"))]))}voice(){let J=R("em",{},"630 MB"),Q=R("button.soft",{onclick:()=>{Q.remove();let W=R("i.load"),H=performance.now(),U=(X)=>{let Y=Math.min(1,(X-H)/2600);if(W.style.setProperty("--much",Y),J.textContent=Y<1?`${Math.round(Y*100)}% of 630 MB`:"630 MB",Y<1)requestAnimationFrame(U);else W.remove(),pJ("ultra",!0)};J.before(W),requestAnimationFrame(U)}},"Download"),Z=M$("ears",[["redux","Parakeet Redux","Small and quick. English and 24 more European languages.","220 MB"],["ultra","Parakeet Ultra","Makes the fewest mistakes. The same 25 languages."],["apple","Apple","For Hindi, Marathi and many more.","Part of the Mac"]]);Z[1].append(J);let $=R("div.pair",{},Z[1],f0.ultra?null:Q),K=R("input",{type:"range",min:0.7,max:1.4,step:0.05,value:f0.speed,"aria-label":"Speed",oninput:(W)=>{f0.speed=+W.target.value,W.target.nextSibling.textContent=`${f0.speed.toFixed(2)}×`}});return z8("Voice","Hearing and speaking happen on this Mac, unless you pick a voice service or live talk.",mJ("Hearing you",[FJ("Listen for “Hey Friday”","“Hello Friday” works too. The day Friday is ignored.",X8("hey","Listen for Hey Friday")),FJ("Keep listening after an answer","For 10 seconds you can go on without its name: “and tomorrow?”",X8("keeps","Keep listening after an answer"))]),mJ("What turns your speech into words",[Z[0],$,Z[2]],"All of these work without internet. Friday uses the one you pick."),mJ("Only my voice",[FJ("Follow only my voice","This helps against the TV and other people. It isn't a lock.",X8("mine","Follow only my voice"))]),mJ("Friday's voice",[FJ("Speak answers",null,GH("speaks",[[!0,"When I talk"],["always","Always"],[!1,"Never"]])),...M$("voice",[["heart","Heart","Warm, English"],["bella","Bella","Bright, English"],["michael","Michael","Calm, English"]]),FJ("Speed",null,R("span.slide",{},K,R("em",{},`${f0.speed.toFixed(2)}×`)))]))}brain(){return z8("Brain and keys","Who does the thinking. Friday asks it only for what it hasn't learned yet.",mJ("Without a key",M$("brain",[["claude","Your Claude plan","Through Claude Code, with its own sign-in"],["chatgpt","Your ChatGPT plan","Through Codex, with its own sign-in"]]),"Friday never sees your password. You sign in to them yourself."),mJ("With a key",M$("brain",[["anthropic","Claude","Opus 5.6, Sonnet 5.6, Haiku 5.5"],["openai","OpenAI","GPT-6.2"],["own","Your own","A model on this Mac, or any that speaks the same way"]]),"Keys are kept in this Mac's Keychain, never in a file. You pay each company for your own use."))}iphone(){let J=R("i.code",{html:`<svg viewBox="0 0 21 21">${Array.from({length:441},(Q,Z)=>{let $=Z%21,K=Z/21|0;return!($<7&&K<7||$>13&&K<7||$<7&&K>13)&&Math.sin($*12.9+K*78.2)*43758%1>0.02?`<rect x="${$}" y="${K}" width="1" height="1"/>`:""}).join("")}${[[0,0],[14,0],[0,14]].map(([Q,Z])=>`<path fill-rule="evenodd" d="M${Q} ${Z}h7v7h-7Zm1 1v5h5v-5Z"/><rect x="${Q+2}" y="${Z+2}" width="3" height="3"/>`).join("")}</svg>`});return z8("iPhone","Ask on your iPhone, and this Mac does it.",mJ(null,f0.link?[FJ("Take requests from my iPhone",null,R("em",{},"On")),R("div.row",{},yJ("iphone",30),R("span",{},R("b",{},"Connected"),R("small",{},"It's here now.")),bQ("Forget it",()=>this.act.connect(!1),".bad"))]:[R("div.row.scan",{},J,R("span",{},R("b",{},"Open Friday on your iPhone"),R("small",{},"Go to Settings, Your Mac, and scan the code. This one is only a drawing."),bQ("Connect it here",()=>this.act.connect(!0))))]),mJ("Good to know",[FJ("You still say yes","Before a message is sent, or anything risky, the question comes to your iPhone and to this Mac."),FJ("The Mac must be awake, with Friday open","While it's locked, it only answers questions. It never presses anything."),FJ("Encrypted, on your own network","Nothing goes through a server.")]))}safety(){let J=R("em.on",{},WJ("check"),"On");return z8("Safety",null,mJ("What the Mac allows",[FJ("Accessibility","To press buttons and type in your apps.",J),FJ("Microphone","To hear you.",J.cloneNode(!0)),FJ("Screen recording","Only when you ask about your screen.",J.cloneNode(!0))]),mJ("Before it acts",[FJ("Ask before a message goes to Claude Code","Say “tell Claude Code to…”.",X8("asksForClaude","Ask before a message goes to Claude Code")),FJ("Wait for my answer","No answer means no.",GH("answerSeconds",[[15,"15 s"],[30,"30 s"],[60,"1 min"]]))],"This can't be turned off: Friday asks before it presses anything that sends, deletes, pays or signs in. It never types a password, and never answers the Mac's own permission questions."),mJ("Stopping",[FJ("Press Esc twice","Always on, in every app. Here too.",R("em",{},WJ("lock"))),FJ("Stop when I move the mouse","So you and Friday never work against each other. Off on this page, so you can look around.",R("em",{},"Off"))]))}privacy(){let J=($,K,W,H)=>R("div.side2",{"data-tone":W},R("b",{},WJ(K),$),H.map((U)=>R("p",{},U))),Q=R("pre",{hidden:!0},ZJ.said?`“${ZJ.said}”
Today's date
Names of buttons and boxes in ${[...new Set(ZJ.lines.map(($)=>$.app))].filter(($)=>$!=="you").join(", ")||"the app"}`:""),Z=R("button.soft",{disabled:!ZJ.said,onclick:()=>{Q.hidden=!Q.hidden,Z.textContent=Q.hidden?"Show":"Hide"}},"Show");return z8("Privacy",null,R("div.card.pad",{},J(`Goes to ${{claude:"Claude",anthropic:"Claude",chatgpt:"ChatGPT",openai:"OpenAI",own:"your own model"}[f0.brain]}`,"out","warn",["Your words, and the date","Names of an app's own buttons and boxes","What you two said in the last 10 minutes"]),R("hr"),J("Stays on this Mac","lock","good",["Your voice","Names of people, notes and lists that you didn't say, unless you ask about your screen","What is typed in a box, unless you ask about your screen","Passwords"])),mJ("Last request",[FJ("See exactly what was sent",ZJ.said?null:"Nothing has been sent yet.",Z),Q]),mJ("What Friday remembers",[FJ("Learn what worked","So it can be repeated without AI. Names and messages are left out.",X8("learns","Learn what worked")),FJ("Keep a history","What you asked for and how it went.",X8("history","Keep a history"))]))}shortcuts(){let J=(Z)=>R("kbd",{},Z),Q=R("input",{type:"range",min:0.05,max:1,step:0.05,value:f0.ignore,"aria-label":"Ignore shorter than",oninput:(Z)=>{f0.ignore=+Z.target.value,Z.target.nextSibling.textContent=f0.ignore.toFixed(2)+" s"}});return z8("Shortcuts","They work in every app.",mJ("Talk to Friday",[R("div.row.keys",{},J("Right ⌘")),FJ("Double-tap to keep listening","Tap the key twice, and talk with your hands free.",X8("double","Double-tap to keep listening")),FJ("Ignore shorter than","So that a quick tap doesn't open the microphone.",R("span.slide",{},Q,R("em",{},f0.ignore.toFixed(2)+" s")))],"Hold it while you speak, and let go when you are done."),mJ("Other keys",[FJ("Open Friday",null,J("⌥ Space")),FJ("Stop","Can't be changed, so it always works.",J("Esc  Esc"))]),mJ("Say",[FJ("“Hey Friday”","Then what you want, in one go."),FJ("“Yes” or “No”","When it asks you something. Only a clear yes counts."),FJ("“Stop”","While it works.")]))}about(){return R("div.about2",{},R("i.glow",{},WJ("star")),R("h3",{},"Friday"),R("p",{},"Free and open source, MIT licence"),R("p",{},"An AI writes the plan once. Friday does it, checks every step, and remembers what worked."),R("a.soft",{href:"https://github.com/sidgaikwad/friday",target:"_blank",rel:"noopener"},"See the code on GitHub"))}}var Y8=1000,gQ=649.4,V6={files:[150,70,560,340],friday:[70,36,860,540],browser:[70,50,660,470],calendar:[110,46,720,500],notes:[120,66,680,440],reminders:[250,80,520,380],whatsapp:[130,54,720,490]};class NH{constructor(J,Q){this.wall=R("canvas.wall"),this.field=R("div.field"),this.local=(Z,$)=>[Z,$],this.wins={},this.top=1,this.calm=!1,this.apps={browser:hY(),calendar:fY(),notes:xY(),reminders:bY(),whatsapp:O$(),files:gY()},this.friday=new EH({tasks:J,...Q}),this.pill=new YH({stop:Q.stop,answer:Q.answer,name:"mac",card:!1}),this.dock=R("div.dock",{role:"toolbar","aria-label":"Dock"},Object.keys(V6).map((Z)=>R("button",{"aria-label":B9[Z],"data-app":Z,onclick:()=>this.press(Z)},yJ(Z),R("span",{},B9[Z]))),R("hr"),R("button.trash",{"aria-label":"Trash",onclick:()=>{this.apps.files.show("Trash"),this.open("files")}},yJ("trash"),R("span",{},"Trash"))),this.swell(),this.el=R("div.mac",{},this.wall,this.field,this.dock,this.menus(J,Q),R("i.notch",{},R("i")),this.pill.el);for(let Z of Object.keys(V6))this.make(Z);this.paper(),P8((Z)=>{if(Z==="theme")this.paper()}),this.open("friday")}paper(){let J=lJ[f0.theme],Q=K$(Y8,650,J.light,J.deep,11,1.6);this.wall.width=Q.width,this.wall.height=Q.height,this.wall.getContext("2d").drawImage(Q,0,0),this.el.style.setProperty("--light",NJ(J.light)),this.el.style.setProperty("--behind",`url(${kY(Q).toDataURL()})`)}make(J){let Q=J==="friday"?this.friday.el:this.apps[J].el,Z=(W,H,U)=>R("button."+W,{"aria-label":`${H} ${B9[J]}`,onclick:(X)=>{X.stopPropagation(),U()}}),$=R("section.win",{"data-app":J,"aria-label":B9[J],hidden:!0},R("div.lights",{},Z("close","Close",()=>this.close(J)),Z("mini","Minimise",()=>this.close(J,!0)),Z("zoom","Enlarge",()=>this.zoom(J))),Q),K=this.wins[J]={name:J,el:$,open:!1};this.put(J,V6[J]),$.addEventListener("pointerdown",()=>this.front(J),!0),$.addEventListener("pointerdown",(W)=>{if(W.button||W.target.closest("button, input, a, [contenteditable], .scroll, .list, .page, .talk"))return;let H=$.getBoundingClientRect();if(this.local(W.clientX,W.clientY)[1]-K.y>(J==="friday"?60:46)||!H.width)return;let X=this.local(W.clientX,W.clientY),Y=[K.x,K.y];$.setPointerCapture(W.pointerId),$.classList.add("held");let G=(E)=>{let q=this.local(E.clientX,E.clientY);this.put(J,[Math.min(Y8-60,Math.max(60-K.w,Y[0]+q[0]-X[0])),Math.min(gQ-70,Math.max(23,Y[1]+q[1]-X[1])),K.w,K.h])},N=()=>{$.classList.remove("held"),$.removeEventListener("pointermove",G)};$.addEventListener("pointermove",G),$.addEventListener("pointerup",N,{once:!0}),$.addEventListener("pointercancel",N,{once:!0})}),this.field.append($)}put(J,[Q,Z,$,K],W=!1){let H=this.wins[J];Object.assign(H,{x:Q,y:Z,w:$,h:K});for(let[U,X]of Object.entries({x:Q,y:Z}))H.el.style.setProperty("--"+U,X+"px");if(H.el.style.width!==$+"px"||H.el.style.height!==K+"px"||J==="friday"&&this.friday.slim!==W){if(H.el.style.width=$+"px",H.el.style.height=K+"px",J==="friday")this.friday.size($,K,W)}}floats(J){let Q=this.around?.apps[J];return Q&&!Q.in?Q:null}open(J,Q,Z=!1){if(this.floats(J))return this.around.enter(J,Q??V6[J],()=>this.show(J)),this.apps[J];return this.show(J,Q,Z)}show(J,Q,Z=!1){let $=this.wins[J];if(Q)this.put(J,Q,Z);if($.small=!1,!$.open)$.open=!0,$.el.hidden=!1,$.el.classList.add("comes"),$.el.offsetWidth,$.el.classList.remove("comes","goes");return this.icon(J).dataset.open=!0,this.front(J),this.apps[J]??this.friday}close(J,Q=!1){if(this.floats(J))return this.around.into(J);let Z=this.wins[J];if(!Z.open)return;if(this.around?.apps[J]&&!Q){if(Z.open=!1,this.active===J)this.active=null;this.around.leave(J);return}if(Z.open=!1,Z.small=Q,Z.el.style.setProperty("--to",this.icon(J).offsetLeft+this.dock.offsetLeft+20-Z.x-Z.w/2+"px"),Z.el.classList.add("goes"),Z.el.classList.toggle("shrinks",Q),setTimeout(()=>{if(!Z.open)Z.el.hidden=!0,Z.el.classList.remove("goes","shrinks")},260),!Q)delete this.icon(J).dataset.open}tidyFor(){for(let J of Object.keys(this.apps)){if(this.wins[J].open)this.close(J);else if(this.around?.apps[J]?.gone)this.around.apps[J].gone=!1;this.apps[J].reset()}if(this.around?.update(),this.friday.slim||!this.wins.friday.open)this.open("friday",V6.friday);else this.front("friday")}aside(){this.open("friday",[690,36,296,540],!0)}zoom(J){let Q=this.wins[J],Z=[8,27,Y8-16,gQ-95];if(this.floats(J))return this.open(J,Z);this.put(J,Q.w===Z[2]?V6[J]:Z)}front(J){if(this.floats(J))return;let Q=this.wins[J];if(this.active!==J){Q.el.style.zIndex=++this.top,this.active=J;for(let Z of Object.values(this.wins))Z.el.classList.toggle("active",Z.name===J);this.title.textContent=B9[J]}}press(J){if(J==="files")this.apps.files.show("Documents");let Q=this.wins[J];if(Q.open&&this.active===J)return this.close(J,!0);if(!Q.open){let Z=this.icon(J).firstChild;if(!this.calm)Z.animate([{transform:"none"},{transform:"translateY(-14px)",offset:0.4},{transform:"none"}],{duration:420,easing:"ease-out"})}this.open(J,Q.small?null:Q.open?null:V6[J])}icon(J){return this.dock.querySelector(`[data-app="${J}"]`)}tidy(){this.tidyFor()}swell(){let J=[...this.dock.querySelectorAll("button")];this.dock.onpointermove=(Q)=>{if(Q.pointerType==="touch"||this.calm)return;let Z=this.local(Q.clientX,Q.clientY)[0]-this.dock.offsetLeft+this.dock.offsetWidth/2;for(let $ of J)$.style.setProperty("--big",1+0.42*Math.max(0,1-Math.abs($.offsetLeft+20-Z)/82)**1.4)},this.dock.onpointerleave=()=>{for(let Q of J)Q.style.setProperty("--big",1)}}menus(J,Q){this.title=R("b",{},"Friday");let Z=R("span.time"),$=()=>{let X=new Date;Z.textContent=X.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})+"  "+X.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})};$(),setInterval($,5000);let K=(X,Y)=>[X,()=>{this.open("friday"),this.friday.open(Y)}],W=(X,Y)=>{let G=R("div.menu",{role:"menu",hidden:!0}),N=R("button",{"aria-haspopup":"menu","aria-expanded":"false",onclick:()=>G.hidden?U(N,G,Y):H()},X);return N.onpointerenter=()=>{if(this.menu&&this.menu!==G)U(N,G,Y)},R("span",{},N,G)},H=()=>{if(!this.menu)return;this.menu.hidden=!0,this.menu.previousSibling.setAttribute("aria-expanded","false"),this.menu=null},U=(X,Y,G)=>{H(),Y.replaceChildren(...G().map((N)=>N?R("button",{role:"menuitem",onclick:()=>{H(),N[1]()}},R("i",{},N[2]?"✓":""),N[0]):R("hr"))),Y.hidden=!1,X.setAttribute("aria-expanded","true"),this.menu=Y};return document.addEventListener("pointerdown",(X)=>{if(this.menu&&!this.menu.parentNode.contains(X.target))H()}),document.addEventListener("keydown",(X)=>{if(X.key==="Escape")H()}),R("div.menubar",{},W(WJ("star"),()=>[K("About Friday","about"),K("Look and feel…","look"),K("Privacy…","privacy")]),this.title,W("File",()=>[["New note",()=>{this.open("notes").add("")}],["Close window",()=>this.close(this.active)],["Minimise",()=>this.close(this.active,!0)]]),W("View",()=>[...Object.entries(lJ).map(([X,Y])=>[Y.name,()=>pJ("theme",X),f0.theme===X]),null,["Night",()=>pJ("looks","night"),U8()],["Day",()=>pJ("looks","day"),!U8()]]),W("Window",()=>[...Object.keys(V6).map((X)=>[B9[X],()=>this.open(X),this.wins[X].open||!!this.floats(X)]),null,["Tidy up",()=>this.tidy()]]),W("Try",()=>J.map((X,Y)=>[X.short,()=>Q.offer(Y)])),R("span.gap"),WJ("wifi"),R("i.battery",{},R("i")),Z)}}var d8={browser:[470,352],calendar:[520,372],notes:[424,344],reminders:[300,336],whatsapp:[450,404]},B$=Object.keys(d8),PD=0.00318,zD={browser:{x:-2.12,y:2.36,z:-0.95,ry:0.26},notes:{x:-2.16,y:1.13,z:-0.25,ry:0.32},calendar:{x:2.08,y:2.36,z:-1,ry:-0.25},whatsapp:{x:2.13,y:1.07,z:-0.15,ry:-0.31},reminders:{x:-1.42,y:0.56,z:0.75,ry:0.18}};class qH{constructor(J,Q,{mac:Z,page:$,act:K,tasks:W}){Object.assign(this,{layer:J,stage:Q,mac:Z,page:$,act:K,tasks:W}),this.apps={},this.out=!1,this.front=null,this.others=[],Z.around=this;for(let H of B$){let U=this.apps[H]=new p7(Z.wins[H].el,...d8[H],{mesh:Q.cast("mac")});U.name=H,U.el.hidden=!1,J.append(U.el),U.set({...this.dockOf(H),a:0}),this.hold(U)}this.shade=R("div.shade"),J.append(this.shade),this.makeCards(),this.parcels=[],this.mac.apps.calendar.where=(H)=>{let U=this.apps.calendar;return U.in?Z.local(H.clientX,H.clientY):this.local(U,H)}}local(J,Q){let Z=this.stage.box.getBoundingClientRect();return J.map?J.map.from(Q.clientX-Z.left,Q.clientY-Z.top):[0,0]}get view(){return{free:[this.page.head,this.page.free]}}camera(J="mac",Q=0){return this.stage.plan(J,{...this.view,deep:Q})}place(J,Q,Z,$,K="mac",W={}){let H=this.camera(K),U=K==="phone"?H.position.distanceTo({x:0,y:0.1,z:0}):H.position.distanceTo({x:0,y:1.4,z:-1.2}),X=U-Z,Y=this.stage.under(J,Q,X,H);return{x:Y.x,y:Y.y,z:Y.z,s:$/this.stage.unit(X,H),...W}}onScreen([J,Q,Z,$],K){let W=p8.w*S0/Y8,H=this.stage.mac.face;this.stage.mac.group.updateMatrixWorld(!0);let U=H.localToWorld(H.position.clone().set((J+Z/2)*W-p8.w*S0/2,p8.h*S0/2-(Q+$/2)*W,0.004));return{x:U.x,y:U.y,z:U.z,rx:this.stage.mac.lid.rotation.x,s:W*Z/K}}dockOf(J){let Q=this.mac.icon(J),Z=this.mac.dock,$=this.apps[J];return{...this.onScreen([Z.offsetLeft-Z.offsetWidth/2+Q.offsetLeft+4,Z.offsetTop+6,36,36*($?$.h/$.w:0.75)],$?.w??450),a:0}}rest(J){let Q=this.apps[J],Z=this.page.deepWant,$=this.front&&this.front!==J;if(Q.moved)return{...Q.moved,d:Z||$?0.5:0};if(!this.stage.tall){let O={...zD[J],s:PD},B=Math.sign(O.x);if(Z)Object.assign(O,{x:O.x+B*0.95,z:O.z+0.5,d:0.62});else if($)Object.assign(O,{x:O.x+B*0.1,d:0.42});if(this.fan||ZJ.state==="asks")O.d=0.62;return O}let{w:K,h:W}=this.stage,H=this.page.head,U=W-H-this.page.free,X=Math.min(K*0.49/470,U*0.235/352),[,Y]=d8[J],G=(O)=>H+U*O+Y*X/2,N=(O)=>W-this.page.free-U*O-Y*X/2,[E,q,F,M,D]={notes:[0.27,G(0.012),0.3,0.14,1],calendar:[0.72,G(0.05),0.5,-0.14,1],browser:[0.3,G(0.135),0.9,0.14,1],reminders:[0.21,N(0.05),1.5,0.12,0.96],whatsapp:[0.71,N(0.02),1.8,-0.12,0.96]}[J];return this.place(K*E,q,F,X*D,"mac",{ry:M,d:this.fan||$||Z||ZJ.state==="asks"?0.6:0})}before(J){let{w:Q,h:Z}=this.stage,[$,K]=d8[J],W=this.page.head,H=Z-W-this.page.free;return this.stage.tall?this.place(Q/2,W+H*0.3,2.4,Math.min((Q-26)/$,H*0.54/K,1.25)):this.place(Q*0.395,W+H*0.49,2.1,Math.min(1.26,Q*0.43/$,H*0.82/K),"mac",{ry:0.05})}update(J={}){for(let Q of B$){let Z=this.apps[Q];if(Z.in||Z.gone||Z.held)continue;if(!this.out)Z.to(this.dockOf(Q),{soft:0.42});else Z.to(this.front===Q?this.before(Q):this.rest(Q),{soft:0.62,...J});Z.el.classList.toggle("active",this.front===Q||!this.front)}this.cards_(),this.ask_()}show(J){if(this.out===J)return;if(this.out=J,!J)this.front=null,this.shut();B$.forEach((Q,Z)=>{let $=this.apps[Q];if($.in||$.gone)return;let K=this.mac.icon(Q);if(J)$.set(this.dockOf(Q)),K.dataset.open=!0;$.to(J?this.rest(Q):this.dockOf(Q),{soft:J?0.95:0.4,wait:J?0.07*Z:0.02*Z}),$.el.classList.add("active")})}bring(J){let Q=this.apps[J];if(this.front===J&&!Q.in)return Q;if(this.front=J,Q.gone)Q.gone=!1,Q.set(this.dockOf(J));return this.update(),Q}back(){if(!this.front)return;this.front=null,this.update()}enter(J,Q,Z){let $=this.apps[J],K=this.mac;if(this.front===J)this.front=null;$.in=!0,$.gone=!1,$.el.hidden=!1;let W=()=>{if($.el.classList.remove("float"),$.mesh)$.mesh.visible=!1;$.el.style.cssText="",K.field.append($.el),$.moves=!1,$.next=null,K.put(J,Q),$.el.offsetWidth,Z()};if(!this.out||this.page.calm)return W();$.size(Q[2],Q[3]),$.now.s*=d8[J][0]/Q[2],$.to({...this.onScreen(Q,Q[2])},{soft:0.46,then:W})}leave(J){let Q=this.apps[J],Z=this.mac.wins[J];Q.in=!1;let $=this.onScreen([Z.x,Z.y,Z.w,Z.h],d8[J][0]);if(Q.el.classList.add("float"),this.layer.append(Q.el),Q.size(...d8[J]),Q.set({...$,t:Z.h/Z.w/(d8[J][1]/d8[J][0])}),Q.seen=void 0,!this.out)return Q.to(this.dockOf(J),{soft:0.3});this.update()}into(J){let Q=this.apps[J];if(Q.gone=!0,this.front===J)this.front=null;delete this.mac.icon(J).dataset.open,Q.to(this.dockOf(J),{soft:0.4}),this.update()}hold(J){J.el.addEventListener("pointerdown",(Q)=>{if(J.in||Q.button)return;let Z=!Q.target.closest("button, input, textarea, a, [contenteditable], .scroll, .list, .page, .talk");if(this.front!==J.name&&!this.act.busy()){if(!Z){this.bring(J.name);return}}if(!Z||this.local(J,Q)[1]>46)return;let $=this.stage.camera,K=this.stage.box.getBoundingClientRect(),W={x:0,y:0,z:0};$.getWorldDirection($.position.clone()).toArray().forEach((q,F)=>W["xyz"[F]]=q);let H=(J.now.x-$.position.x)*W.x+(J.now.y-$.position.y)*W.y+(J.now.z-$.position.z)*W.z,U=(q)=>this.stage.under(q.clientX-K.left,q.clientY-K.top,H,$),X=U(Q),Y={...J.want},G=!1;J.el.setPointerCapture(Q.pointerId);let N=(q)=>{let F=U(q);if(!G&&Math.hypot(q.clientX-Q.clientX,q.clientY-Q.clientY)<4)return;G=J.held=!0,J.to({...Y,x:Y.x+F.x-X.x,y:Y.y+F.y-X.y,z:Y.z+F.z-X.z,ry:Y.ry*0.4},{soft:0.16})},E=()=>{if(J.el.removeEventListener("pointermove",N),J.held=!1,!G){if(!this.act.busy())this.front===J.name?this.back():this.bring(J.name);return}if(this.front===J.name)this.front=null;J.moved={...J.want,d:0},this.update()};J.el.addEventListener("pointermove",N),J.el.addEventListener("pointerup",E,{once:!0}),J.el.addEventListener("pointercancel",E,{once:!0})})}makeCards(){let J={mac:"mac",phone:"iphone"},Q=(Z)=>Z.id==="again"?"good":Z.id==="pack"?"far":"new";this.cards=this.tasks.map((Z,$)=>{let K=Z.lines(),W=K.filter((G)=>G.app!=="you"),H=W.filter((G,N)=>!N||G.app!==W[N-1].app).slice(0,5),U=R("button.start",{onclick:(G)=>{G.stopPropagation(),this.pick!==$?this.turn($):this.start(Z)}},Z.from==="phone"?"Go to the iPhone":"Start"),X=R("article.taskcard",{"aria-label":Z.tab,onclick:()=>{if(this.pick!==$)this.turn($)}},R("div.over",{},R("span.way",{},yJ(J[Z.from],26),Z.from!==Z.on?[WJ("next"),yJ(J[Z.on],26)]:null),R("small",{"data-kind":Q(Z)},{good:"Works today",new:"New",far:"Not built yet"}[Q(Z)])),R("h3",{},Z.tab),R("p",{},`“${Z.said}”`),R("ol",{},H.map((G)=>R("li",{},yJ(G.app,19),G.words)),K.length>H.length?R("li.rest",{},`and ${K.length-H.length} more steps`):null),U);this.layer.append(X);let Y=new p7(X,300,398,{mesh:this.stage.cast("mac")});return Y.set({a:0}),X.inert=!0,X.addEventListener("pointerdown",(G)=>{let N=G.clientX;X.addEventListener("pointerup",(E)=>{if(Math.abs(E.clientX-N)>46)this.turn(O6(this.pick+(E.clientX<N?1:-1),0,3))},{once:!0})}),Y})}from(J){let Q=this.mac.friday.tries[J];if(!Q.offsetWidth||this.mac.friday.page!=="home")return{...this.onScreen([Y8/2-130,330,260,54],300),t:0.14};let Z=Q.getBoundingClientRect(),[$,K]=this.mac.local(Z.left+Z.width/2,Z.top+Z.height/2);return{...this.onScreen([$-Q.offsetWidth/2,K-Q.offsetHeight/2,Q.offsetWidth,Q.offsetHeight],300),t:Q.offsetHeight/Q.offsetWidth*300/398}}offer(J=0){if(this.fan)return this.turn(J);this.fan=!0,this.pick=J,this.front=null,this.cards.forEach((Q,Z)=>{Q.set({...this.from(Z),a:0}),Q.el.inert=!1}),this.layer.classList.add("picks");for(let Q of this.mac.friday.tries)Q.style.opacity=0;this.update(),setTimeout(()=>this.fan&&this.cards[this.pick].el.querySelector(".start").focus({preventScroll:!0}),420)}turn(J){this.pick=J,this.cards_(),this.cards[J].el.querySelector(".start").focus({preventScroll:!0})}shut(){if(!this.fan)return;this.fan=!1,this.layer.classList.remove("picks"),this.cards.forEach((J,Q)=>{J.el.inert=!0,J.to({...this.from(Q),a:0},{soft:0.36,wait:0.02*Math.abs(Q-this.pick)})}),setTimeout(()=>{for(let J of this.mac.friday.tries)J.style.opacity=""},260),this.update()}start(J){this.shut(),this.act.go(J.id)}cards_(){if(!this.fan)return;let{w:J,h:Q}=this.stage,Z=this.page.head,$=Q-Z-this.page.free;if(J>=1040&&!this.stage.tall){let H=Math.min(1.14,(J-90)/1160,$*0.92/420),U=Z+$*0.5;this.cards.forEach((X,Y)=>{let G=Y-1.5,N=Y-this.pick;X.el.classList.toggle("picked",!N),X.to(this.place(J/2+G*280*H+Math.sign(N)*11*H,U+(N?9:-5),N?2.75-Math.abs(G)*0.12:3.35,H*(N?0.94:1.05),"mac",{ry:N?-G*0.13:-G*0.035,d:N?0.16:0}),{soft:0.62,wait:0.04*Math.abs(N)})});return}let K=Math.min(1.12,(J-88)/300,$*0.94/398),W=Z+$*0.5;this.cards.forEach((H,U)=>{let X=U-this.pick,Y=Math.abs(X),G=Math.sign(X);H.el.classList.toggle("picked",!X),H.to(this.place(J/2+G*(Y?(this.stage.tall?292:268)*K+(Y-1)*(this.stage.tall?280:172)*K:0),W+Y*4,3.3-Y*1.05,K*(Y?0.93-0.05*Y:1),"mac",{ry:-G*Math.min(0.62,0.34+0.12*Y),d:Y?0.2+0.16*Y:0}),{soft:0.62,wait:0.035*Y})})}ask(J){if(!(J.state==="asks"&&J.ask.on==="mac")){if(this.asks){let K=this.asks;this.asks=null,this.others.push(K),K.el.inert=!0,K.to({...this.onScreen([Y8/2-60,548,120,34],330),t:0.3,a:0},{soft:0.3,then:()=>{this.others=this.others.filter((W)=>W!==K),K.el.remove(),K.mesh?.removeFromParent()}}),this.update()}return}if(this.asks?.of===J.ask)return;let Z=R("div.askcard",{role:"group","aria-label":J.ask.line},R("span.who2",{},yJ(J.ask.app,22),R("small",{},"Friday asks")),R("b",{},J.ask.line),...xQ(J.ask,this.act.answer));this.layer.append(Z);let $=this.asks=new p7(Z,330,0,{mesh:this.stage.cast("mac")});$.of=J.ask,$.set({...this.onScreen([Y8/2-60,548,120,34],330),t:0.3,a:0}),this.update(),Z.querySelector(".yes")?.focus({preventScroll:!0})}ask_(){let J=this.asks;if(!J)return;let{w:Q,h:Z}=this.stage,$=this.page.head,K=Z-$-this.page.free;J.to(this.place(this.stage.tall?Q/2:Q*0.5,$+K*(this.stage.tall?0.7:0.54),3.5,Math.min(1.16,(Q-36)/330)),{soft:0.5})}load(J){if(this.unload(),!J)return;this.parcels=J.filter((Q)=>!["you","iphone","mac"].includes(Q.app)).map((Q,Z)=>{let $=R("div.parcel",{},yJ(Q.app,28),R("span",{},R("b",{},Q.words),R("small",{},"from your Mac")));this.table.append($);let K=new p7($,236,54,{room:"phone"});return K.line=Q,K.set({...this.queue(Z),a:0}),K.now.x-=3.2,K.want.x=K.now.x,K}),this.sort(!0)}unload(){for(let J of this.parcels??[])J.el.remove(),J.mesh?.removeFromParent();this.parcels=[]}queue(J){let{w:Q,h:Z}=this.stage,$=this.page.head,K=Z-$-this.page.free;if(this.stage.tall)return{...this.place(Q*0.5-Q*0.9,$+34,1.3,0.86,"phone"),rx:-1.22,a:0};let W=Q/2-Math.min(Q*0.335,K*0.36+150)-J*15;return{...this.place(W,$+K*(0.3+J*0.128),0.9-J*0.16,Math.max(0.8,1.06-J*0.05),"phone"),rx:-1.1,ry:0.16,a:J>4?0:1,d:Math.min(0.6,J*0.13)}}sort(J){let Q=0,{w:Z,h:$}=this.stage,K=this.page.head,W=$-K-this.page.free;for(let H of this.parcels){let U=H.line.state;if(U==="done"){if(!H.done)H.done=!0,H.to({...this.place(Z/2,K+W*0.5,0.1,0.3,"phone"),rx:-1.3,a:0},{soft:0.42})}else if(U==="going")H.to({...this.queue(0),...this.place(this.stage.tall?Z/2:Z/2-Math.min(Z*0.27,W*0.285+96),this.stage.tall?K+34:K+W*0.3,1.7,this.stage.tall?0.92:1.14,"phone"),d:0,a:1},{soft:0.5}),Q++;else H.to(this.queue(Q),{soft:0.72,wait:J?0.1*Q:0}),Q++}}watch(J){if(this.ask(J),this.parcels.length&&J.lines.length)this.sort()}step(J,Q){let Z=!1,$=this.page.calm;if(this.every((K)=>{if((!K.in||K.next||K.moves)&&K.step(J,$)){if(Z=!0,K.mesh&&K.now.a>0.02)this.stage.shade[K.room]=1}}),Z||Q)this.every((K)=>{if(K.in&&!K.next&&!K.moves)return;if(K.room==="phone"?this.page.slide>0:this.page.slide<1)K.lay(this.stage);else if(K.seen!==!1){if(K.seen=!1,K.el.style.visibility="hidden",K.mesh)K.mesh.visible=!1}});return Z}every(J){for(let Q of B$)J(this.apps[Q]);if(this.cards.forEach(J),this.asks)J(this.asks);for(let Q of[...this.others,...this.parcels])J(Q)}}var V9=(J,Q,Z)=>J+(Q-J)*Z,l8=(J,Q,Z)=>J.map(($,K)=>V9($,Q[K],Z)),u7=(J,Q=0,Z=1)=>Math.min(Z,Math.max(Q,J)),m7=(J)=>J*J*(3-2*J),P9=(J,Q=1)=>`rgb(${J.map(Math.round).join(" ")} / ${Q})`,d7=(J,Q)=>{let Z=document.createElement("canvas");return Z.width=Math.max(1,Math.round(J)),Z.height=Math.max(1,Math.round(Q)),Z},FH=(J)=>()=>(J=J*16807%2147483647)/2147483647,dY=[[[13,20,44],[27,41,80],[66,78,122],[142,118,134],[214,152,118]],[[7,11,24],[11,18,39],[20,30,58],[38,46,76],[66,62,82]],[[22,33,66],[52,68,114],[118,116,156],[214,158,152],[255,204,152]]],CD=[0,0.34,0.64,0.87,1],lY=[[255,188,104],[255,160,78],[255,222,174],[206,226,255],[255,84,62],[255,206,128]];class DH{constructor(J){this.canvas=J,this.pen=J.getContext("2d",{alpha:!1}),this.discs=lY.map(_D),this.points=lY.map(AD),this.key=""}resize(){let J=this.canvas,Q=Math.min(1.5,devicePixelRatio||1),Z=J.clientWidth,$=J.clientHeight;if(!Z||Z===this.w&&$===this.h)return;this.w=Z,this.h=$,this.dots=Q,J.width=Math.round(Z*Q),J.height=Math.round($*Q),this.key="",this.tall=Z<$,this.line=$*(this.tall?0.74:0.72),this.tower=[Z*(this.tall?0.7:0.735),$*(this.tall?0.4:0.6)],this.lights=TD(Z,$,this.line,this.tower),this.land=wD(kD(Z,$,this.line,this.tower),Q),this.clouds=jD(Z,$)}draw({day:J,soft:Q,lean:Z=[0,0],far:$=0}){this.resize();let{pen:K,w:W,h:H,dots:U,line:X}=this;if(!W)return;let Y=[J.toFixed(3),Q.toFixed(3),Z.map((h)=>h.toFixed(3)),$.toFixed(3),W,H].join();if(Y===this.key)return;this.key=Y;let G=J*2,N=dY[Math.min(1,G|0)],E=dY[Math.min(1,G|0)+1],q=m7(G-Math.min(1,G|0)),F=(h)=>[Z[0]*-(4+40*h),Z[1]*-(2+18*h)-$*H*(0.02+0.16*h)];K.setTransform(U,0,0,U,0,0),K.globalCompositeOperation="source-over",K.globalAlpha=1;let M=X+F(0.05)[1],D=K.createLinearGradient(0,0,0,M);CD.forEach((h,y)=>D.addColorStop(h,P9(l8(N[y],E[y],q)))),K.fillStyle=D,K.fillRect(0,0,W,H);let O=l8([232,160,116],[255,206,158],J),B=Math.abs(J-0.5)*2,L=K.createRadialGradient(this.tower[0]-W*0.1,M,0,this.tower[0]-W*0.1,M,H*0.8);L.addColorStop(0,P9(O,0.46*B)),L.addColorStop(0.4,P9(O,0.14*B)),L.addColorStop(1,P9(O,0)),K.globalCompositeOperation="screen",K.fillStyle=L,K.fillRect(0,0,W,H),K.globalAlpha=0.16+0.4*B;let I=F(0.02);K.drawImage(this.clouds,-W*0.04+I[0]*0.7,I[1]*0.6-H*0.02,W*1.08,M*1.02),K.globalAlpha=1,K.globalCompositeOperation="source-over";let[C,P]=F(0.09),V=Q*(this.land.length-1.001),z=V|0;K.globalAlpha=1,K.drawImage(this.land[z],C-W*0.05,P-H*0.05,W*1.1,H*1.18),K.globalAlpha=V-z,K.drawImage(this.land[z+1],C-W*0.05,P-H*0.05,W*1.1,H*1.18),K.globalAlpha=1;let T=K.createLinearGradient(0,X-H*0.2,0,X+H*0.16),j=l8(l8(N[3],E[3],q),[120,130,170],0.25);T.addColorStop(0,P9(j,0)),T.addColorStop(0.55,P9(j,0.3)),T.addColorStop(1,P9(j,0)),K.fillStyle=T,K.fillRect(0,X-H*0.2+P,W,H*0.36),K.globalCompositeOperation="lighter";let S=1.05-0.55*m7(u7(J*2-1));for(let h of this.lights){let[y,b]=F(h.z),d=h.r+Q*h.blur,s=h.x+y,g=h.y+b;if(s<-d||s>W+d||g<-d||g>H+d)continue;let t=u7((d-2.4)/4);if(t<1){let c=h.r*5+d*1.4;K.globalAlpha=(1-t)*h.a*S,K.drawImage(this.points[h.hue],s-c,g-c,c*2,c*2)}if(t>0)K.globalAlpha=t*S*h.a*u7(2.2*(6/(d+5))**0.95,0.05,0.85),K.drawImage(this.discs[h.hue],s-d,g-d,d*2,d*2)}K.globalAlpha=1,K.globalCompositeOperation="source-over"}}function _D(J){let Q=d7(160,160),Z=Q.getContext("2d"),$=Z.createRadialGradient(80,80,0,80,80,79),K=l8(J,[255,255,255],0.28);for(let[W,H,U]of[[0,0.5,J],[0.55,0.54,J],[0.82,0.64,J],[0.915,0.92,K],[0.95,0.84,K],[0.985,0.2,J],[1,0,J]])$.addColorStop(W,P9(U,H));return Z.fillStyle=$,Z.fillRect(0,0,160,160),Q}function AD(J){let Q=d7(96,96),Z=Q.getContext("2d"),$=Z.createRadialGradient(48,48,0,48,48,48),K=l8(J,[255,255,255],0.75);for(let[W,H,U]of[[0,1,K],[0.1,0.95,K],[0.17,0.42,J],[0.36,0.12,J],[1,0,J]])$.addColorStop(W,P9(U,H));return Z.fillStyle=$,Z.fillRect(0,0,96,96),Q}function TD(J,Q,Z,[$]){let K=FH(4711),W=Q/900,H=[],U=(Y,G,N,E,q=1,F=1)=>H.push({x:Y,y:G,z:N,hue:E,a:q,r:F*W,blur:(7+40*N**0.8)*W}),X=(Y)=>Y[K()*Y.length|0];for(let Y=0;Y<Math.round(J/12);Y++)U(K()*J,Z+(K()*K()*46-4)*W,0.03+K()*0.08,X([0,0,1,2,5,3]),0.3+K()*0.5,0.6+K()*0.5);for(let[Y,G,N]of[[-0.1*J,-0.1*J,21],[$+J*0.3,J*0.06,15]])for(let E=0;E<N;E++){let q=((E+0.5)/N)**1.9,F=V9($-J*0.02,Y,q)+G*Math.sin(q*3.1)+(K()-0.5)*9*W,M=V9(Z+12*W,Q*1.02,q),D=0.07+q*0.72;if(U(F,M-14*W*q,D,X([0,1,5,0]),0.85,0.8+1.5*q),K()<0.34)U(F+(K()-0.5)*90*q*W,M+10*W*q,D,X([4,4,3]),0.65,0.8+q)}for(let Y=0;Y<52;Y++){let G=K()**1.5,N=0.1+G*0.6;U(K()*J,V9(Z+24*W,Q*0.99,G),N,X([0,2,5,2,0,3]),0.3+K()*0.45,0.7+1.1*G)}for(let Y=0;Y<8;Y++)U((K()<0.55?K()*0.34:0.7+K()*0.32)*J,Q*(0.84+K()*0.2),0.9+K()*0.5,X([0,1,3,5]),0.36,2.2);return H.sort((Y,G)=>Y.z-G.z)}function kD(J,Q,Z,[$,K]){let W=J*1.1,H=Q*1.18,U=d7(W*1.5,H*1.5),X=U.getContext("2d"),Y=FH(99),G=Q/900;X.scale(1.5,1.5),X.translate(J*0.05,Q*0.05),X.fillStyle="#4b5376",X.beginPath(),X.moveTo(-J*0.05,Q*1.2);for(let q=-J*0.05;q<=J*1.06;q+=6)X.lineTo(q,Z-4*G-24*G*(0.5+0.5*Math.sin(q/J*5+1.4)*Math.sin(q/J*2.3+2.8)));X.lineTo(J*1.06,Q*1.2),X.fill();let N=(q)=>{let F=V9(9,92,q**1.5)*G,M=V9(Z+5*G,Q*1.13,q**1.25),D=l8([66,74,108],[15,19,34],q**0.55),O=l8(D,[92,98,134],0.52*(1-q*0.72)),B=l8(D,[112,124,164],0.2),L=X.createLinearGradient(0,M-F,0,M+F*1.3);L.addColorStop(0,P9(D)),L.addColorStop(1,P9(O));let I=-J*0.06-Y()*F;while(I<J*1.06){let P=F*(0.8+Y()*2.1),V=F*(0.66+Y()*0.5)*(Y()<0.06?1.3:1),z=F*(0.2+Y()*0.12),T=M-V,j=z*(0.3+Y()*0.3);if(X.fillStyle=L,X.fillRect(I,T,P+0.7,Q*1.3-T),X.fillStyle=P9(B),X.beginPath(),X.moveTo(I,T+0.5),X.lineTo(I+j,T-z),X.lineTo(I+P-j,T-z),X.lineTo(I+P,T+0.5),X.fill(),X.fillStyle=P9(D),X.fillRect(I+j*0.7,T-z-F*0.018,P-j*1.4,F*0.035),F>12)for(let S=0.5;S<P/F*2.6-0.4;S++)X.fillRect(I+S*F/2.6,T-z*0.76,F*0.11,z*0.55);for(let S=0;S<0.6+Y()*2.6;S++){let h=F*(0.09+Y()*0.2),y=F*(0.12+Y()*0.16),b=I+j+Y()*Math.max(0,P-j*2-h),d=T-z;if(X.fillRect(b,d-y,h,y+1),F>9)for(let s=0;s<h/F*16;s++)X.fillRect(b+s*F/16+F*0.012,d-y-F*0.05,F*0.034,F*0.055)}if(F>16)for(let S=0;S<P/F*5-1;S++)for(let h=0;h<4;h++){let y=Y();if(y>0.3)continue;X.fillStyle=y<0.1?P9([255,204,132],0.62):P9([24,28,48],0.5),X.fillRect(I+(S+0.7)*F/5,T+F*(0.1+h*0.2),F*0.062,F*0.115)}I+=P}let C=X.createLinearGradient(0,M-F*0.4,0,M+F*1.1);C.addColorStop(0,"rgb(104 108 146 / 0)"),C.addColorStop(1,`rgb(104 108 146 / ${(0.2*(1-q)).toFixed(3)})`),X.fillStyle=C,X.fillRect(-J*0.06,M-F*0.4,J*1.12,Q)},E=Array.from({length:15},(q,F)=>F/14);for(let q of E.slice(0,2))N(q);SD(X,$,Z+14*G,K,"#2b3150");for(let q of E.slice(2))N(q);return U}function SD(J,Q,Z,$,K){let W=$/330,H=(G)=>59*Math.exp(-G/86)+2.6,U=(G)=>G<57?V9(25,14.5,G/57):G<115?V9(13,9,(G-57)/58):9,X=(G,N)=>{let E=H(G),q=Math.max(0,E-U(G));return V9(E,q,N)};J.save(),J.translate(Q,Z),J.scale(W,-W),J.strokeStyle=J.fillStyle=K,J.lineCap="round",J.lineJoin="round";let Y=(G,N)=>{J.lineWidth=N,J.beginPath(),G.forEach(([E,q],F)=>F?J.lineTo(E,q):J.moveTo(E,q)),J.stroke()};for(let G of[-1,1]){for(let E of[0,1])Y(Array.from({length:70},(q,F)=>[G*X(F/69*276,E),F/69*276]),E?1.5:2.3);Y(Array.from({length:30},(E,q)=>[G*X(q/29*115,0.5),q/29*115]),0.9);let N=0;while(N<272){let E=Math.max(3.4,U(N)*0.72+(N>115?-(N-115)*0.012:0)),q=Math.min(276,N+E);if(N<190)Y([[G*X(N,0),N],[G*X(q,1),q]],0.95),Y([[G*X(N,1),N],[G*X(q,0),q]],0.95),Y([[G*X(q,0),q],[G*X(q,1),q]],0.8);else Y([[G*H(N),N],[-G*H(q),q]],0.8);N=q}}for(let[G,N]of[[35.5,1.7],[38.8,1.1]])J.lineWidth=N,J.beginPath(),J.ellipse(0,13,G,G*0.97,0,0.08,Math.PI-0.08),J.stroke();for(let G=1;G<26;G++){let N=G/26*Math.PI;Y([[Math.cos(N)*35.5,13+Math.sin(N)*34.4],[Math.cos(N)*38.8,13+Math.sin(N)*37.6]],0.6)}for(let[G,N,E]of[[57,3.4,5],[115,2.4,4],[276,3.6,3.4]]){let q=H(G)+N;J.fillRect(-q,G-E/2,q*2,E),J.fillRect(-q+1.4,G+E/2,(q-1.4)*2,E*0.55)}J.fillRect(-H(57),50.5,H(57)*2,1.3),J.fillRect(-3.8,278,7.6,7),J.fillRect(-2.6,285,5.2,6),J.beginPath(),J.arc(0,291,2.7,0,7),J.fill(),Y([[0,291],[0,312]],1.7),Y([[0,312],[0,330]],0.8),J.globalAlpha=0.3,J.beginPath();for(let G=0;G<=40;G++)J.lineTo(H(115+G*4.02),115+G*4.02);for(let G=40;G>=0;G--)J.lineTo(-H(115+G*4.02),115+G*4.02);J.fill(),J.restore()}function wD(J,Q){let Z=[J];for(let $ of[2,3,4,5]){let K=J,W=[];for(let H=0;H<$;H++){let U=d7(K.width/2,K.height/2),X=U.getContext("2d");X.imageSmoothingQuality="high",X.drawImage(K,0,0,U.width,U.height),W.push(U),K=U}for(let H=$-2;H>=0;H--){let U=d7(W[H].width,W[H].height),X=U.getContext("2d");X.imageSmoothingQuality="high",X.drawImage(K,0,0,U.width,U.height),K=U}Z.push(K)}return Z}function jD(J,Q){let K=d7(360,220),W=K.getContext("2d"),H=W.createImageData(360,220),U=FH(23),X=Array.from({length:4096},U),Y=(G,N)=>{let E=Math.floor(G),q=Math.floor(N),F=m7(G-E),M=m7(N-q),D=(O,B)=>X[(E+O&63)+(q+B&63)*64];return V9(V9(D(0,0),D(1,0),F),V9(D(0,1),D(1,1),F),M)};for(let G=0;G<220;G++)for(let N=0;N<360;N++){let E=0,q=0.5,F=N/74+G/190,M=G/13;for(let L=0;L<5;L++)E+=q*Y(F+L*9,M+L*5),F*=2.03,M*=1.9,q*=0.5;let D=G/220,O=u7((E-0.47)*3.1)*m7(u7(D*1.6))*(1-m7(u7((D-0.86)/0.14))),B=(G*360+N)*4;H.data.set([V9(150,255,D),V9(150,190,D),V9(200,164,D),O*255*V9(0.4,0.85,D)],B)}return W.putImageData(H,0,0),K}var vD='<svg viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="m1 5.800 3.300 3.500L10.500 1.700M8 9.200 14.600 1.700"/></svg>',l7=["browser","calendar","notes","reminders","whatsapp","you"],c8=(J,Q=0,Z=1)=>Math.min(Z,Math.max(Q,J)),yD=(J)=>J*J*(3-2*J),fD=(J)=>document.querySelector(J),s9={flight:0,send:!0},aY=()=>s9.flight===0,I$=()=>aY()?"9:40":"14:15",P$=()=>aY()?"13:20":"17:55",xD=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],cY=(...J)=>R("div.t-week",{},xD.map((Q,Z)=>R("span",{class:Z>1?"in":null},Q,R("b",{},Z+1))),...J),nY=(J,Q)=>R("div.t-event",{},R("b",{},J),R("small",{},Q)),sY=(J,Q)=>R("div.t-todo",{},R("i"),R("span",{},R("b",{},J),R("small",{},Q))),iY=()=>`I'm in Paris from 3 to 7 March and land at ${P$()}. The plan is in my notes. Coming?`,oY=(J,Q,Z,$)=>R("div.t-ask",{role:"group","aria-label":J},Q.map((K,W)=>R("button",{"aria-pressed":String(Z()===W),onclick:()=>$(W)},K))),bD=[{proof:()=>"The page is open",there:()=>R("div.t-address",{},MJ("lock"),R("span",{},"flights.example"),MJ("reload"))},{proof:()=>"6 found",there:()=>R("div.t-page",{},[["9:40 – 13:20","Blue Air","€118","blue"],["14:15 – 17:55","Blue Air","€96","blue"],["6:15 – 9:55","Northline","€142","red"]].map(([J,Q,Z,$])=>R("p",{},R("i",{"data-k":$}),R("b",{},J),R("span",{},Q),R("em",{},Z))))},{proof:()=>`You said ${I$()}`,asks:!0,there:(J)=>R("div",{},oY("Which flight on 3 March?",["9:40, €118","14:15, €96"],()=>s9.flight,(Q)=>{s9.flight=Q,J([2,6,9,13,15])}),R("small.t-hint",{},"Pick the other one, and see what changes below"))},{proof:()=>"3 found",there:()=>R("div.t-stays",{},[["Hôtel du Quai","€128"],["Maison Lune","€114"],["Le Petit Pont","€97"]].map(([J,Q],Z)=>R("figure",{},R("i",{style:{"background-image":`url("assets/room-${Z+1}.webp")`}}),R("figcaption",{},R("b",{},J),R("small",{},Q)))))},{proof:()=>"Nothing in the way",there:()=>cY()},{proof:()=>"Wednesday to Sunday",there:()=>cY(R("div.t-long",{},"Paris"))},{proof:()=>`3 March, ${I$()}`,takes:[[2,I$]],there:()=>nY("Flight to Paris",`Wednesday, ${I$()}`)},{proof:()=>"7 March, 16:30",there:()=>nY("Flight home","Sunday, 16:30")},{proof:()=>"The title says Paris",there:()=>R("div.t-note",{},R("b",{},"Paris, 3 to 7 March"))},{proof:()=>"5 days in the note",takes:[[2,P$],[3,()=>"Hôtel du Quai"]],there:()=>R("div.t-note.long",{},[["Wed",`Land at ${P$()}, walk by the river`],["Thu","The Louvre at 9, before the crowds"],["Fri","Montmartre, dinner with a view"],["Sat","Bikes along the canal"],["Sun","Market, then home at 16:30"]].map(([J,Q])=>R("p",{},R("em",{},J),Q)),R("p.stay",{},"Stay: Hôtel du Quai, or Maison Lune"))},{proof:()=>"20 February",there:()=>sY("Check the passport","20 February, 9:00")},{proof:()=>"2 March",there:()=>sY("Check in online","2 March, 10:00")},{proof:()=>"The title says Maya",there:()=>R("div.t-who",{},R("i",{style:{"background-image":Z7("sea")}}),R("span",{},R("b",{},"Maya"),R("small",{},"last seen today at 18:05")))},{proof:()=>"The box says exactly that",takes:[[2,P$]],there:()=>R("div.t-box",{},R("p",{},iY()),R("i",{},MJ("send")))},{proof:()=>s9.send?"You said yes":"You said no",asks:!0,no:()=>!s9.send,there:(J)=>oY("Send this to Maya?",["Don't","Send"],()=>+s9.send,(Q)=>{s9.send=!!Q,J([14,15,16])})},{proof:()=>s9.send?"It is in the chat":"Nothing was sent",no:()=>!s9.send,there:()=>s9.send?R("div.t-bubble",{},iY(),R("small",{},"9:14",R("i.ic",{html:vD}))):R("p.t-none",{},"Without your yes, the message stays in the box.")}];class OH{constructor(J,Q){this.page=J,this.act=Q;let Z=u8.find((G)=>G.id==="trip"),$=Z.lines(),K=this.box=fD(".trip");this.words=[];let W=K.querySelector("h2"),H=W.textContent.trim();W.setAttribute("aria-label",H),W.replaceChildren(...H.split(" ").flatMap((G)=>{let N=R("span",{"aria-hidden":"true"},G);return this.words.push(N),[N," "]})),this.lines=[...K.querySelectorAll(".saying > *")],this.city=new DH(K.querySelector(".paris canvas")),this.wrap=K.querySelector(".table"),this.dusk=K.querySelector(".dusk"),this.only=null;let U=l7.map((G,N)=>R("button",{style:{"--a":N},"aria-pressed":"false","aria-label":`Only ${B9[G]}`,onclick:()=>this.show(G)},yJ(G),R("span",{},B9[G])));this.heads=U,this.head=R("div.heads",{role:"row"},R("span",{role:"columnheader"},"Step"),R("div.lane",{role:"columnheader","aria-label":"App"},U),R("span",{role:"columnheader"},"What is there now")),this.rows=bD.map((G,N)=>{let E=$[N],q=l7.indexOf(E.app),F=R("small"),M=R("div.holds"),D=R("span.takes"),O=R("div.leg",{role:"row","data-app":E.app,"data-asks":G.asks},R("div.step",{role:"cell"},R("em",{},N+1),R("div",{},R("b",{},E.words),F,D)),R("div.lane",{role:"cell","aria-label":B9[E.app]},R("i.node",{style:{"--a":q}},yJ(E.app))),R("div.finds",{role:"cell"},M));return{...G,el:O,a:q,node:O.querySelector(".node"),there_:M,proof_:F,takes_:D,find:O.querySelector(".finds")}}),this.last=R("b"),this.end=R("div.end",{},R("i.goal"),R("div",{},this.last,R("p",{},"It booked nothing and paid nothing. That part stays yours."),R("button.button.second",{type:"button",onclick:()=>Q.watchTrip()},"Watch it in the apps")));let X="http://www.w3.org/2000/svg",Y=(G)=>{let N=document.createElementNS(X,"svg");return N.setAttribute("aria-hidden","true"),N.setAttribute("class",G),N};this.svg=Y("path"),this.gone=Y("path gone"),this.flyer=R("div.flyer",{"aria-hidden":"true"},WJ("star")),this.glow=R("i.lamp"),this.sheet=R("div.sheet",{},R("div.pane",{"aria-hidden":"true"},this.glow),R("div.rows",{role:"table","aria-label":"Sixteen steps for a trip to Paris"},this.head,this.rows.map((G)=>G.el)),this.end,this.svg,this.gone,this.flyer),this.wrap.append(this.sheet),this.at=-1,this.y=0,this.speed=0,this.lean=[0,0];for(let G=0;G<=16;G++)this.fill(G);if(J.calm){K.classList.add("calm");for(let G of this.rows)G.el.classList.add("on");this.end.classList.add("on")}new IntersectionObserver((G)=>{this.seen=G.at(-1).isIntersecting},{rootMargin:"20% 0px"}).observe(K),new ResizeObserver(()=>this.measure()).observe(this.sheet),this.measure()}fill(J){if(J===16){this.last.textContent=s9.send?"Done. Paris is planned, and Maya knows.":"Paris is planned. Nothing was sent.",this.end.classList.toggle("no",!s9.send);return}let Q=this.rows[J],Z=($)=>{let K=document.activeElement?.closest(".t-ask")?[...document.activeElement.parentNode.children].indexOf(document.activeElement):-1;for(let W of $)if(this.fill(W),W!==J&&W<16){let H=this.rows[W].there_;H.classList.remove("renewed"),H.offsetWidth,H.classList.add("renewed")}if(K>=0)Q.there_.querySelectorAll(".t-ask button")[K]?.focus({preventScroll:!0})};Q.proof_.replaceChildren(WJ("star"),Q.proof()),Q.el.classList.toggle("no",!!Q.no?.()),Q.there_.replaceChildren(Q.there(Z)),Q.takes_.replaceChildren(...(Q.takes??[]).map(([$,K])=>R("i.take",{},yJ(this.app($)),K()))),Q.takes_.hidden=!Q.takes}app(J){return J===2?"you":this.rows[J]?.el.dataset.app??"browser"}ready(){[0,0.3,0.6,1].forEach((J,Q)=>setTimeout(()=>{if(!this.seen)this.city.draw({day:0,soft:J})},Q*120))}show(J){this.only=this.only===J?null:J,this.heads.forEach((Q,Z)=>Q.setAttribute("aria-pressed",String(l7[Z]===this.only)));for(let Q of this.rows)Q.el.classList.toggle("off",!!this.only&&Q.el.dataset.app!==this.only);this.sheet.classList.toggle("only",!!this.only)}measure(){let J=this.sheet,Q=J.offsetWidth,Z=J.offsetHeight;if(!Q)return;let $=(O)=>{let B=O.offsetWidth/2,L=O.offsetHeight/2;for(let I=O;I&&I!==J;I=I.offsetParent)B+=I.offsetLeft,L+=I.offsetTop;return[B,L]},K=this.rows.map((O)=>$(O.node)),W=$(this.end.querySelector(".goal")),H=innerWidth>760,U=H?this.head.offsetHeight:22,X=[K[0][0],U];this.drift=H?0.035:0.01,this.stops=[...K,W],this.tall=Z,this.node=this.rows[0].node.offsetWidth;let Y=[X,...K,W];this.line=[];let G=`M${X}`;for(let O=1;O<Y.length;O++){let[B,L]=Y[O-1],[I,C]=Y[O],P=(C-L)*0.52;G+=`C${B} ${L+P} ${I} ${C-P} ${I} ${C}`;for(let V=0;V<24;V++){let z=V/24,T=1-z,j=(S,h,y,b)=>T**3*S+3*T*T*z*h+3*T*z*z*y+z**3*b;this.line.push([j(B,B,I,I),j(L,L+P,C-P,C)])}}this.line.push(W);let N=this.rows[0].el.querySelector(".lane"),E=$(N)[0]-N.offsetWidth/2,q=(O)=>E+(O+0.5)*N.offsetWidth/l7.length,F=K[15][1]+46,M=l7.map((O,B)=>`M${q(B)} ${U}V${F}`).join(""),D=l7.slice(0,5).map((O,B)=>`M${q(B)} ${K[this.rows.findIndex((L)=>L.a===B)][1]}V${F}`).join("");for(let O of[this.svg,this.gone])O.setAttribute("viewBox",`0 0 ${Q} ${Z}`),O.style.height=Z+"px";if(this.svg.innerHTML=`<path class="rails" d="${M}"/><path class="plan" d="${G}"/>`,this.gone.innerHTML=`<path class="used" d="${D}"/><path class="halo" d="${G}"/><path class="core" d="${G}"/>`,this.first=X[1],this.at<0)this.y=X[1];this.key=""}across(J){let Q=this.line,Z=0,$=Q.length-1;while($-Z>1){let X=Z+$>>1;if(Q[X][1]<=J)Z=X;else $=X}let[K,W]=Q[Z],[H,U]=Q[$];return U===W?H:K+(H-K)*c8((J-W)/(U-W))}carry(J){for(let[Q,Z]of this.rows[J].takes??[]){let $=this.rows[Q].there_.getBoundingClientRect(),K=this.rows[J].there_.getBoundingClientRect(),W=this.wrap.getBoundingClientRect();if($.bottom<40||this.page.calm)continue;let H=R("i.carried",{"aria-hidden":"true"},yJ(this.app(Q)),Z());this.wrap.append(H);let U=$.left+40-W.left,X=$.top+$.height/2-W.top,Y=K.left+30-W.left,G=K.top+K.height/2-W.top,N=(E,q)=>`translate(${U+(Y-U)*E+q}px, ${X+(G-X)*E}px) translate(0, -50%)`;H.animate([{transform:N(0,0)+" scale(.9)",opacity:0},{transform:N(0.08,26)+" scale(1)",opacity:1,offset:0.16},{transform:N(0.55,74)+" scale(1.04)",opacity:1,offset:0.56},{transform:N(0.97,8)+" scale(1)",opacity:1,offset:0.9},{transform:N(1,0)+" scale(.92)",opacity:0}],{duration:820,easing:"cubic-bezier(.5, 0, .2, 1)"}).finished.then(()=>H.remove(),()=>H.remove())}}frame(J){if(!this.seen||!this.line)return;let{page:Q,box:Z}=this,$=innerHeight,K=Z.getBoundingClientRect(),W=this.wrap.getBoundingClientRect(),H=Q.calm,U=1-Math.exp(-J*5);for(let P of[0,1])this.lean[P]+=((H?0:Q.aim[P])-this.lean[P])*U;let X=c8(($-K.top)/($*0.42));if(X!==this.dark)this.dusk.style.opacity=this.dark=X;let Y=c8(($*0.78-K.top)/($*0.62)),G=H?this.words.length:Math.round(Y*this.words.length);if(G!==this.told)this.told=G,this.words.forEach((P,V)=>P.classList.toggle("told",V<G));if(K.top<0&&W.top>-200&&!H)for(let P of this.lines){let V=K.top+P.offsetTop+P.offsetHeight*0.4,z=c8((V-56)/90).toFixed(2);if(P.o!==z)P.style.opacity=P.o=z}let N=H?1:yD(c8(($*1.02-W.top)/($*0.66))),E=1-N;if(E!==this.lie)this.lie=E,this.sheet.style.transform=E?`translate3d(0, ${(E*40).toFixed(2)}px, ${(-E*260).toFixed(1)}px) rotateX(${(E*48).toFixed(3)}deg)`:"";if(W.top<-8!==this.stuck)this.stuck=W.top<-8,this.sheet.classList.toggle("stuck",this.stuck);let q=$*0.64-W.top,F=-1;while(F<16&&this.stops[F+1][1]<=q)F++;let M=F<0?this.first:this.stops[F][1];if(H)this.y=this.tall;else if(this.y!==M){if(Math.abs(this.y-M)>$)this.y=M+Math.sign(this.y-M)*$,this.speed=0;let P=9.5,V=this.y-M,z=Math.exp(-P*J),T=(this.speed+P*V)*J;if(this.speed=(this.speed-P*T)*z,this.y=M+(V+T)*z,Math.abs(this.y-M)<0.15&&Math.abs(this.speed)<2)this.y=M,this.speed=0}let D=-1;while(D<16&&this.stops[D+1][1]<=this.y+5)D++;if(D!==this.at&&!H){if(D>this.at&&D-this.at<3&&D<16)this.carry(D);this.at=D,this.rows.forEach((V,z)=>{V.el.classList.toggle("on",z<=D),V.el.classList.toggle("here",z===D)}),this.end.classList.toggle("on",D===16),this.sheet.dataset.mood=D===16?"done":D>=0&&this.rows[D].asks?"asks":"work"}let O=this.across(this.y),B=[this.y.toFixed(1),O.toFixed(1),f0.theme,D].join();if(B!==this.key&&!H){this.key=B;let P=c8(Math.abs(this.speed)/700),V=D===16||F<0?0:1-P,z=this.node*0.5*V,T=D===16?2.1:1-0.3*V;this.gone.style.clipPath=`inset(0 0 ${Math.max(0,this.tall-this.y).toFixed(1)}px 0)`,this.flyer.style.transform=`translate3d(${(O+z).toFixed(2)}px, ${(this.y-z).toFixed(2)}px, 0) scale(${(T*(1+P*0.35)).toFixed(3)}, ${(T*(1+P*0.9)).toFixed(3)})`,this.flyer.style.opacity=F<0&&this.y-this.first<2?0:1,this.glow.style.transform=`translate3d(${O.toFixed(1)}px, ${this.y.toFixed(1)}px, 0)`}if(!H)for(let P=0;P<16;P++){let V=W.top+this.stops[P][1];if(V<-200||V>$+200)continue;let z=Math.round(-this.lean[0]*9*2)/2,T=Math.round((-this.lean[1]*5+(V-$*0.5)*this.drift)*2)/2,j=z+","+T;if(this.rows[P].k!==j)this.rows[P].k=j,this.rows[P].find.style.transform=`translate3d(${z}px, ${T}px, 0)`}let L=c8((this.y-this.first)/(this.stops[16][1]-this.first)),I=c8((K.bottom-$*0.55)/($*0.5)),C=c8(-K.top/Math.max(1,K.height-$));this.city.draw({day:H?0.12:L,soft:H?0.75:0.24+0.76*Math.min(N,I*0.8+0.2),lean:this.lean,far:C})}}var L6=290,tY=630.5,rY={light:[0.98,0.66,0.7],deep:[0.46,0.13,0.18]};class RH{constructor(J,Q){this.act=Q,this.local=($,K)=>[$,K],this.calm=!1,this.wall=K$(L6,631,rY.light,rY.deep,23,2),this.wall.className="wall",this.body=R("div.screen"),this.bar=R("div.status",{},R("b"),R("span.gap"),R("i.bars",{},R("i"),R("i"),R("i"),R("i")),WJ("wifi"),R("i.battery",{},R("i")));let Z=()=>this.bar.firstChild.textContent=new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"});Z(),setInterval(Z,5000),this.island=this.makeIsland(),this.makeFriday(J),this.chat=O$({small:!0}),this.screens={home:this.home(),friday:this.fridayEl,clock:this.clock(),weather:this.weather(),maps:this.maps(),wallet:this.wallet(),music:this.music(),settings:this.settings(),whatsapp:R("div.app.wa",{},this.chat.el)},this.el=R("div.ios",{},this.wall,this.body,this.bar,this.island,R("button.homebar",{"aria-label":"Home Screen",onclick:()=>this.open("home")}),this.ask),this.body.append(...Object.values(this.screens));for(let $ of Object.values(this.screens))$.hidden=!0;this.open("friday"),P8(()=>this.dress()),this.dress(),M6(($)=>this.show($))}open(J){if(this.now===J)return this.screens[J];let Q=this.screens[this.now],Z=this.screens[J];if(this.now=J,this.el.dataset.app=J,Z.hidden=!1,Q){if(Q.hidden=!0,!this.calm)Z.animate(J==="home"?[{opacity:0.2,transform:"scale(1.12)"},{opacity:1,transform:"none"}]:[{opacity:0,transform:"scale(.82)",borderRadius:"50px"},{opacity:1,transform:"none",borderRadius:"44px"}],{duration:340,easing:"cubic-bezier(.23,1,.32,1)"})}return this.show(ZJ),Z}makeFriday(J){this.canvas=R("canvas.sky"),this.sky=new e6(this.canvas,L6,631),this.head=R("h3"),this.sub=R("p"),this.said=R("div.said"),this.list=N$(),this.count=R("b.count"),this.ask=R("div.asks2",{role:"group"}),this.input=R("input",{placeholder:"Ask Friday","aria-label":"Ask Friday on the iPhone",autocomplete:"off"});let Q=R("div.chips",{"data-lenis-prevent":""},J.filter((Z)=>Z.chip).map((Z)=>R("button",{onclick:()=>this.act.go(Z.id)},Z.chip)),["Make it purple","What is 12 times 48?"].map((Z)=>R("button",{onclick:()=>this.act.ask(Z,"phone")},Z)));this.fridayEl=R("div.app.fri",{},this.canvas,R("button.big",{"aria-label":"The star on the iPhone",onclick:()=>this.sky.burst()}),R("div.head",{},this.head,this.sub),this.said,R("div.list",{},this.count,this.list.el),Q,R("form.box",{onsubmit:(Z)=>{Z.preventDefault();let $=this.input.value.trim();if($)this.input.value="",this.act.ask($,"phone")}},WJ("plus"),this.input,R("button.mic",{"aria-label":"Talk",onclick:()=>["work","hear","think"].includes(ZJ.state)?this.act.stop():this.input.focus()},WJ("mic"),WJ("stop"))))}dress(){this.el.style.setProperty("--light",NJ(lJ[f0.theme].light)),vQ(this.fridayEl,{glass:!1,night:!0});let J=this.sky;J.weather=$$(),J.sparks=f0.sparks,this.tint()}tint(){let J=ZJ.state,Q=ZJ.from==="phone"||J==="rest";this.sky.light=!Q?lJ[f0.theme].light:J==="asks"?U9.asks:J==="done"?U9.done:J==="stopped"?U9.stopped:lJ[f0.theme].light,this.sky.energy=Q?{hear:1,think:0.6,work:0.5}[J]??0.42:0.42}reply(J,Q=""){this.answer=[J,Q],this.show(ZJ),this.sky.burst()}show(J){if(!this.screens)return;if(J.state!=="rest")this.answer=null;let Q=J.from==="phone"&&J.state!=="rest",Z=Q&&J.lines.length>0&&!["hear","think"].includes(J.state),$=Q&&J.state==="hear";if(this.fridayEl.dataset.state=Q?J.state:this.answer?"answer":"rest",this.fridayEl.classList.toggle("lists",Z),this.head.textContent=this.answer?this.answer[0]:$?J.said||"I'm listening":Q?J.state==="think"?"Thinking":"":yQ(),this.sub.textContent=this.answer?this.answer[1]:$?"Tap the star when you're done":Q?"":"Tap the star, or say “Hey Friday”",this.said.textContent=Z||Q&&J.state==="think"?J.said:"",Z)this.list.show(J),this.count.textContent=J.state==="done"||J.state==="stopped"?J.note:`Your Mac: ${E$(J.lines)}`;let K=J.state==="asks"&&J.ask.on==="phone";if(K&&this.asked!==J.ask)this.ask.replaceChildren(R("b",{},J.ask.line),...xQ(J.ask,this.act.answer));if(!K)this.ask.replaceChildren();if(this.asked=K?J.ask:null,this.ask.hidden=!K,this.sky.at=Z?{x:L6/2,y:104,size:92}:$?{x:L6/2,y:236,size:210}:{x:L6/2,y:232,size:176},this.sky.thin=Z?0.38:1,this.tint(),Q&&J.state==="done"&&this.was!=="done")this.sky.burst();this.was=J.state,this.pulse(J)}makeIsland(){return this.iwords=R("span"),this.itrail=q$(),this.iside=R("b"),R("div.island",{},R("i.istar",{},WJ("star")),this.iwords,this.iside,R("i.lens"))}pulse(J){let Q=this.now!=="friday"&&J.task?.on==="phone",Z=["work","asks","think"].includes(J.state),$=J.state==="done"||J.state==="stopped",K=this.sent||Q&&(Z||$);this.island.dataset.wide=this.sent?"words":K?$?"words":"small":"",this.island.dataset.tone=this.sent?"":J.state,this.iwords.textContent=this.sent??($&&Q?J.note:""),this.iside.textContent=!this.sent&&Q&&Z?`${J.lines.filter((W)=>W.state==="done").length}/${J.lines.length}`:""}async passes(J,Q){this.sent=J,this.pulse(ZJ);try{await Z9(this.calm?300:1500,Q)}finally{this.sent=null,this.pulse(ZJ)}}home(){let J=(Q)=>R("button",{"aria-label":`${B9[Q]} on the iPhone`,onclick:()=>this.open(Q)},yJ(Q),R("span",{},B9[Q]));return R("div.springboard",{},R("div.icons",{},["clock","weather","maps","wallet","music","settings"].map(J)),R("div.shelf",{},["friday","whatsapp"].map(J)))}app(J,Q,...Z){return R("div.app."+J,{},R("h4",{},Q),Z)}toggle(J,Q){let Z=R("button.switch",{role:"switch","aria-label":Q,"aria-checked":String(J),onclick:()=>Z.setAttribute("aria-checked",Z.getAttribute("aria-checked")!=="true")},R("i"));return Z}clock(){let J=R("div.list");return this.alarms=J,this.alarm=(Q,Z,$,K)=>{let W=R("div.alarm",{"data-t":Q},R("span",{},R("b",{},Q),R("small",{},Z)),this.toggle($,`Alarm at ${Q}`));if(J.append(W),K)W.classList.add("new");return W},this.app("clock","Alarms",J)}weather(){let J=R("div.list");return this.cities=J,this.city=(Q,Z,$,K,W)=>{let H=R("div.city",{"data-tone":K},R("span",{},R("b",{},Q),R("small",{},$)),R("em",{},Z));if(J.prepend(H),W)H.classList.add("new");return H},this.app("weather","Weather",J)}maps(){return this.save=R("button.save",{onclick:()=>this.offline()},R("i"),R("span",{},"Save this map")),this.map=R("div.map",{html:'<svg viewBox="0 0 290 631" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="290" height="631" fill="#e8e5da"/><path d="M0 0h130v150L40 200 0 160Z" fill="#cfe3bd"/><path d="M210 430h80v120l-60 30-50-60Z" fill="#cfe3bd"/><g stroke="#fff" fill="none"><path d="M-10 120 300 40M-10 250 300 170M-10 460 300 520M40-10 110 640M170-10 210 640M250-10 220 640" stroke-width="7"/><path d="M-10 180 300 100M-10 540 300 600M80-10 150 640M-10 60 300-20M130-10 180 640M-10 400 300 450" stroke-width="3"/></g><path d="M-20 390C60 400 70 300 140 290s90 60 170 10" stroke="#9cc9f0" stroke-width="30" fill="none"/><g stroke="#f6d27a" stroke-width="6" fill="none"><path d="M-10 330C90 330 120 220 300 230"/></g><g font-family="-apple-system, Inter, sans-serif" font-size="11" fill="#5a6270"><text x="24" y="100">Montmartre</text><text x="176" y="370">Le Marais</text><text x="26" y="452">Saint-Germain</text></g><text x="112" y="322" font-size="10" font-style="italic" fill="#4d85b8" transform="rotate(-24 112 322)">La Seine</text><text x="116" y="250" font-size="22" font-weight="700" fill="#2b313c" font-family="-apple-system, Inter, sans-serif">Paris</text></svg>'}),R("div.app.maps",{},this.map,R("div.find",{},WJ("search"),"Paris"),this.save)}async offline(J){this.save.dataset.state="going";let Q=this.save.lastChild;for(let Z=0;Z<=10;Z++)this.save.style.setProperty("--much",Z/10),Q.textContent=`Saving, ${Z*21} of 210 MB`,await Z9(this.calm?20:95,J);return this.save.dataset.state="done",Q.textContent="Paris is saved. It works offline",this.save}wallet(){let J=R("div.pass",{},R("div",{},R("small",{},"Blue Air"),R("small",{},"3 March")),R("div.way",{},R("b",{},"HOME"),WJ("plane"),R("b",{},"CDG")),R("div",{},R("span",{},R("small",{},"Leaves"),"9:40"),R("span",{},R("small",{},"Gate"),"B22"),R("span",{},R("small",{},"Seat"),"14A")),R("i.stripes"));return this.pass=J,this.app("wallet","Wallet",R("div.stack",{},J,R("div.pass.old",{},R("div",{},R("small",{},"Library card")))))}music(){return this.get=R("button.save",{onclick:()=>this.load()},R("i"),R("span",{},"Download")),this.app("music","Long flight",R("p",{},"42 songs, 2 h 51 min"),this.get,R("div.songs",{},["Slow river","Window seat","Paper moon","North, then east","Blue hour","Before we land"].map((J,Q)=>R("div",{},R("em",{},Q+1),R("span",{},J),R("i",{},WJ("check"))))))}async load(J){let Q=[...this.screens.music.querySelectorAll(".songs div")],Z=this.get.lastChild;this.get.dataset.state="going";for(let $=0;$<=42;$+=3)this.get.style.setProperty("--much",$/42),Z.textContent=`${$} of 42`,Q[Math.floor($/7)]?.classList.add("have"),await Z9(this.calm?15:70,J);return this.get.dataset.state="done",Z.textContent="All 42 are here",this.get}settings(){let J=(Q,Z,$,K)=>{let W=this.toggle(K,Z+" on the iPhone");return(this.sw??={})[Q]=W,R("div.row",{},R("span",{},R("b",{},Z),$?R("small",{},$):null),W)};return this.app("settings","Settings",R("div.card",{},J("wifi","Wi-Fi","Home",!0),J("roam","Data roaming","It can cost money abroad",!1)),R("div.card",{},J("sleep","Sleep focus","From 22:00 to 5:30",!1),J("power","Low Power Mode",null,!1)))}flip(J,Q=!0){return this.sw[J].setAttribute("aria-checked",String(Q)),this.sw[J]}reset(){this.alarms.replaceChildren(),this.alarm("7:00","Weekdays",!0),this.alarm("8:30","Weekend",!1),this.cities.replaceChildren(),this.city("Oslo","-3°","Snow","snow"),this.city("Lisbon","17°","Clear","sun");for(let[J,Q]of[[this.save,"Save this map"],[this.get,"Download"]])J.removeAttribute("data-state"),J.style.setProperty("--much",0),J.lastChild.textContent=Q;this.pass.classList.remove("in");for(let J of this.screens.music.querySelectorAll(".have"))J.classList.remove("have");for(let J of["roam","sleep","power"])this.flip(J,!1);this.chat.reset()}}var A9=(J)=>document.querySelector(J),$G=new URLSearchParams(location.search),uJ=A9(".stage"),uQ=A9(".opening"),gD=matchMedia("(prefers-reduced-motion: reduce)");document.documentElement.classList.toggle("plain",$G.has("plain"));class W7{constructor(J,Q){this.at=this.want=J,this.long=Q,this.speed=0}step(J,Q){if(this.at===this.want)return!1;if(Q)return this.at=this.want,!0;let Z=4.9/this.long,$=this.at-this.want,K=Math.exp(-Z*J),W=(this.speed+Z*$)*J;if(this.speed=(this.speed-Z*W)*K,this.at=this.want+($+W)*K,Math.abs(this.at-this.want)<0.0006&&Math.abs(this.speed)<0.004)this.at=this.want,this.speed=0;return!0}}var i9=new W7(0,0.34),lQ=new W7(0,1.15),i8=new W7(0,0.8),dQ=new W7(0,1.9),$7=new W7(0,1.25),n7=new W7(0,1.6),pD=[i9,lQ,i8,dQ,$7,n7],p0={near:i9,room:"mac",lean:[0,0],aim:[0,0],calm:gD.matches,head:76,free:92,get slide(){return lQ.at},get deepWant(){return i8.want}},fJ=new HH,s8=new UH(A9("#star"),uJ),DJ=null,B6={offer:(J)=>{if(fJ.busy)return;I6(0),DJ.offer(J)},async go(J){if(!J){M9({state:"rest",task:null,lines:[],at:-1,ask:null}),DJ.back(),o9.tidy(),z9.reset(),z9.open("friday");return}I6(0),DJ.shut(),await T$();let Q=u8.find((Z)=>Z.id===J);if(Q.from==="phone"&&f0.link&&p0.room!=="phone"){if(ZJ.state!=="rest")B6.go(null);await G8("phone"),z9.open("friday"),z9.el.classList.add("invites");return}if(Q.from==="mac"&&p0.room!=="mac")await G8("mac");z9.el.classList.remove("invites"),DJ.unload(),fJ.run(J)},async ask(J,Q){z9.el.classList.remove("invites"),fJ.ask_(J,Q)},stop:()=>fJ.stop(),answer:(J)=>fJ.answer(J),busy:()=>fJ.busy,async watchTrip(){await YG(),B6.go("trip")},async connect(J){if(pJ("link",J),J)o9.friday.sky.burst()}},o9=new NH(u8,B6),z9=new RH(u8,B6);z9.reset();fJ.meet(o9,z9);var K7={mac:{el:R("div.lay.on-mac",{"aria-label":"Friday on a Mac. You can use it.",role:"group"},o9.el),w:Y8,h:gQ},phone:{el:R("div.lay.on-phone",{"aria-label":"Friday on an iPhone. You can use it.",role:"group"},z9.el),w:L6,h:tY}},n8={mac:R("div.room"),phone:R("div.room")};for(let[J,Q]of Object.entries(K7))Q.el.style.width=Q.w+"px",Q.el.style.height=Q.h+"px",n8[J].append(Q.el);A9(".screens").append(n8.mac,n8.phone);for(let[J,Q]of[[o9,K7.mac],[z9,K7.phone]])J.local=(Z,$)=>{if(!Q.map)return[0,0];let K=uJ.getBoundingClientRect();return Q.map.from(Z-K.left,$-K.top)};for(let J of[o9,z9])J.touch=(Q,Z,$)=>s8.touch(Q,Z,$),J.calm=p0.calm;fJ.rest=()=>s8.hide();fJ.calm=s8.calm=p0.calm;var eY=(J)=>()=>{let Q=K7[J];if(!Q.map||!Q.seen)return[uJ.clientWidth*(J==="mac"?-0.3:1.3),uJ.clientHeight*0.5];return J==="mac"?Q.map.to(Y8/2,f0.barAt==="top"?47:gQ-88):Q.map.to(L6/2,23)};async function G8(J,Q){if(p0.room===J)return;p0.room=J;for(let Z of document.querySelectorAll("[data-room]"))Z.setAttribute("aria-pressed",String(Z.dataset.room===J));if(XG(),DJ.shut(),I6(0),lQ.want=J==="phone"?1:0,J==="phone"){if(dQ.want=1,!p0.met)p0.met=!0,$7.at=p0.calm?1:0,setTimeout(()=>$7.want=1,p0.calm?0:1050)}await Z9(p0.calm?60:900,Q)}async function mD(J,Q,Z){if(p0.calm)return await G8(Q,Z),Z9(150,Z);if(Q==="phone")DJ.load(ZJ.task?.id==="pack"?ZJ.lines:null);s8.show(eY(J)),await Z9(140,Z),s8.go(eY(Q),980,0.1),G8(Q).catch(()=>{});let $=Q==="phone"&&$7.at<0.9;await Z9($?2100:1080,Z),s8.hide(),(Q==="mac"?o9.pill.sky:z9.sky).burst()}fJ.fly=mD;fJ.look=G8;var _$=A9(".panel"),mQ=A9(".does"),KG=A9(".choose"),JG=A9(".said"),WG=mQ.lastElementChild,uD=WG.textContent;for(let J of _$.querySelectorAll("[data-room]"))J.onclick=()=>{if(fJ.busy)return;G8(J.dataset.room)};KG.onclick=async()=>{if(fJ.busy)return fJ.stop();if(DJ.fan)return DJ.shut();if(await T$(),await G8("mac"),ZJ.state!=="rest")B6.go(null);DJ.offer(0)};M6((J)=>{let Q=J.task,Z=J.state!=="rest"&&Q,$=J.lines[J.at],K=!Z?mQ.dataset.idle:J.state==="work"&&$?$.words:J.state==="asks"?J.ask.line:["done","stopped"].includes(J.state)?J.note:J.said||"I'm listening";mQ.firstElementChild.textContent=K,WG.textContent=Z?`${Q.truth}. All made up here.`:uD,mQ.style.setProperty("--much",Z&&J.lines.length?J.lines.filter((H)=>H.state==="done").length/J.lines.length:0),mQ.dataset.state=J.state,KG.textContent=fJ.busy?"Stop":Z?"Another task":"Pick a task";let W=J.state==="asks"?J.ask.line:["done","stopped"].includes(J.state)?J.note:"";if(JG.textContent!==W)JG.textContent=W;if(DJ?.watch(J),J.state==="done"&&J.task.on==="mac")setTimeout(()=>ZJ.state==="done"&&DJ.back(),1500)});var o8=p0.calm?null:new mH({lerp:0.1}),IH=()=>innerHeight*(p0.calm?0.5:1.55),HG=()=>{let J=O6((scrollY-uQ.offsetTop)/IH());return p0.calm?+(J>0.5):J},A$=()=>i9.want>0.92;uH(uJ,p0.calm);async function T$(){if(A$())return;let J=uQ.offsetTop+IH()*1.06;if(o8)o8.scrollTo(J,{duration:1.9,easing:(Q)=>Q<0.5?2*Q*Q:1-(2-2*Q)**2/2});else scrollTo(0,J);await Z9(p0.calm?160:2050)}addEventListener("scroll",()=>{let J=HG();if(p0.calm&&J!==i9.want)uJ.classList.remove("cut"),uJ.offsetWidth,uJ.classList.add("cut");if(i9.want=J,i9.want<0.9&&p0.room==="phone"&&!fJ.busy)G8("mac");if(i9.want<0.9)I6(0);XG()},{passive:!0});uJ.addEventListener("pointermove",(J)=>{if(J.pointerType==="touch")return;p0.aim=J.target.closest(".lay, .float")?p0.aim:[J.clientX/innerWidth*2-1,J.clientY/innerHeight*2-1]});function I6(J){if(i8.want===J)return;i8.want=J,uJ.classList.toggle("deep",!!J),DJ?.update()}K7.mac.el.addEventListener("click",(J)=>{if(fJ.busy||DJ.fan||!A$()||J.target.closest(".try, .big, .pill, .box, .menubar"))return;if(J.target.closest(".win, .dock"))I6(1)});uJ.addEventListener("click",(J)=>{if(J.target.closest(".lay, .float, .panel"))return;if(DJ.fan)DJ.shut();else if(i8.want)I6(0);else if(!fJ.busy)DJ.back()});var QG=0;addEventListener("keydown",(J)=>{if(DJ?.fan&&(J.key==="ArrowLeft"||J.key==="ArrowRight"))J.preventDefault(),DJ.turn(O6(DJ.pick+(J.key==="ArrowRight"?1:-1),0,u8.length-1));if(J.key!=="Escape")return;if(fJ.busy){if(J.timeStamp-QG<700)fJ.stop();QG=J.timeStamp}else if(DJ.fan)DJ.shut();else if(i8.want)I6(0);else DJ.back()});document.addEventListener("focusin",(J)=>{if(J.target.closest(".room")&&!A$()&&J.target.matches(":focus-visible"))T$()});var C$=null;uJ.addEventListener("pointerdown",(J)=>{C$=J.pointerType==="touch"&&!J.target.closest(".lay, .float, .panel")?[J.clientX,J.clientY]:null});uJ.addEventListener("pointerup",(J)=>{if(!C$||!A$()||fJ.busy)return;let Q=J.clientX-C$[0];if(Math.abs(Q)>56&&Math.abs(Q)>Math.abs(J.clientY-C$[1])*1.4)G8(Q<0?"phone":"mac")});var UG=[...document.querySelectorAll(".sections a")],ZG=(J,Q)=>A9(J).getBoundingClientRect().top<innerHeight*Q;function XG(){let J=ZG("#get",0.55)?"get":ZG("#trip",0.5)?"trip":i9.want<0.5?"":p0.room;for(let Q of UG)Q.toggleAttribute("aria-current",Q.dataset.to===J)}async function YG(){if(scrollY>uQ.offsetTop+uQ.offsetHeight-innerHeight){let J=uQ.offsetTop+IH()*1.1;o8?o8.scrollTo(J,{duration:1.4}):scrollTo(0,J),await Z9(p0.calm?160:1450)}await T$()}for(let J of UG)J.onclick=async(Q)=>{let Z=J.dataset.to;if(Z==="get"||Z==="trip"){if(o8)Q.preventDefault(),o8.scrollTo("#"+Z,{duration:1.6,offset:Z==="trip"?Math.max(0,A9(".trip h2").offsetTop-innerHeight*0.15):0});return}if(Q.preventDefault(),await YG(),!fJ.busy)G8(Z)};A9(".logo").onclick=(J)=>{J.preventDefault(),o8?o8.scrollTo(0,{duration:1.4}):scrollTo(0,0)};var pQ;fJ.sound=(J)=>{if(!f0.sounds)return;pQ??=new AudioContext;let Q=pQ.currentTime;({hear:[660],asks:[520,780],done:[620,930],stopped:[420]})[J].forEach((Z,$)=>{let K=pQ.createOscillator(),W=pQ.createGain();K.frequency.value=Z,W.gain.setValueAtTime(0,Q+$*0.11),W.gain.linearRampToValueAtTime(0.055,Q+$*0.11+0.015),W.gain.exponentialRampToValueAtTime(0.0001,Q+$*0.11+0.42),K.connect(W).connect(pQ.destination),K.start(Q+$*0.11),K.stop(Q+$*0.11+0.5)})};var W9=null,LH=performance.now(),BH="",MH=0,PH=!0,C8=new l0(...lJ[f0.theme].light),c7=new l0,GG=()=>{document.documentElement.style.setProperty("--light",lJ[f0.theme].light.map((J)=>Math.round(J*255)).join(" ")),A9(".screens").dataset.night=U8()};P8(GG);GG();new IntersectionObserver((J)=>{PH=J.at(-1).isIntersecting}).observe(uJ);var z$=(J,Q,Z)=>{if(J[Q]!==Z)J[Q]=Z,J.style.setProperty(Q,Z)};function dD(J){let Q=Math.min(0.05,(J-LH)/1000);if(LH=J,!PH)return;let Z=1-Math.exp(-Q*5);for(let E of pD)E.step(Q,p0.calm);for(let E of[0,1]){let q=p0.calm?0:p0.aim[E];if(p0.lean[E]+=(q-p0.lean[E])*Z,Math.abs(q-p0.lean[E])<0.002)p0.lean[E]=q}let $=ZJ.state==="asks"?U9.asks:ZJ.state==="done"?U9.done:ZJ.state==="stopped"?U9.stopped:lJ[f0.theme].light;if(c7.setRGB(...$),C8.lerp(c7,1-Math.exp(-Q*4)),Math.abs(C8.r-c7.r)+Math.abs(C8.g-c7.g)+Math.abs(C8.b-c7.b)<0.004)C8.copy(c7);let K=i9.at,W=m8(R6(K,0.03,0.6)),H=m8(R6(K,0.24,0.5));if(z$(uJ,"--words",(1-m8(R6(K,0.03,0.3))).toFixed(3)),z$(uJ,"--hint",(1-m8(R6(K,0.01,0.12))).toFixed(3)),K>0.8!==p0.close)p0.close=K>0.8,uJ.classList.toggle("close",p0.close),A9(".words").inert=p0.close,DJ.show(p0.close);W9.light.copy(C8);let U=s8.draw(J,Q),X=DJ.step(Q,!1),Y=lQ.at,G=[K,Y,i8.at,dQ.at,$7.at,n7.at,p0.free,p0.lean.map((E)=>E.toFixed(3)),C8.getHexString(),U8(),W9.w,W9.h,Y<1&&W9.shade.mac>0||Y>0&&W9.shade.phone>0||X||U?J:0].join();if(G!==BH){BH=G,MH=0;let E=U&&W9.camera.position.length()*0.72,q=W9.look({near:K,deep:i8.at,slide:Y,lid:W,wake:H,badge:n7.at*(1-R6(W,0.1,0.55)),come:dQ.at,flip:$7.at,free:[p0.head,p0.free],lean:p0.lean,night:U8()?1:0.8,light:C8,star:U&&{at:W9.under(U.x,U.y,Y<0.5?E:W9.table.camera.position.length()*0.9,W9.cameraOf(Y<0.5?"mac":"phone")),much:U.much,light:C8}});W9.draw();for(let[F,M]of Object.entries(K7)){let D=q[F],O=!!D&&Y$(D)&&(F==="phone"||H>0.01);if(O!==M.seen)M.seen=O,M.el.classList.toggle("there",O);if(!O)continue;M.map=G$(M.w,M.h,D),M.el.style.transform=X$(M.w,M.h,D)}if(z$(K7.mac.el,"opacity",H>0.995?"1":H.toFixed(3)),DJ.step(0,!0),Y!==p0.edge){p0.edge=Y;let F=Y>0&&Y<1;uJ.classList.toggle("turns",F),z$(uJ,"--edge",((1-Y)*100).toFixed(3)+"%"),n8.mac.style.visibility=Y===1?"hidden":"",n8.phone.style.visibility=Y===0?"hidden":"",n8.mac.inert=Y===1,n8.phone.inert=Y===0}}else MH+=Q;let N=MH<0.14;if(N!==p0.moving)p0.moving=N,uJ.classList.toggle("moving",N);if(Y<1&&H>0){if(o9.wins.friday.open)o9.friday.sky.draw(Q);if(ZJ.state!=="rest")o9.pill.sky.draw(Q)}if(Y>0&&z9.now==="friday")z9.sky.draw(Q)}function VH(){s8.resize(),p0.free=Math.round(uJ.clientHeight-_$.parentNode.offsetTop-_$.offsetTop)+14,p0.head=innerWidth<700?66:76,W9.resize(),BH="",DJ?.update({soft:0.3}),dispatchEvent(new Event("scroll"))}var lD=(J)=>new Promise((Q,Z)=>new pZ().load(J,Q,void 0,Z));async function cD(){try{if($G.has("flat"))throw 0;W9=new U$(A9("#room"),uJ,{plaster:await lD("assets/plaster.webp")})}catch($){if($)console.info("No 3D here:",$.message);W9=new U$(null,uJ),document.documentElement.classList.add("flat")}W9.look({near:1,deep:0,slide:0,lid:1,wake:1,badge:0,come:0,flip:0,free:[0,0],lean:[0,0],night:1,light:C8}),DJ=new qH(R("div.around"),W9,{mac:o9,page:p0,act:B6,tasks:u8}),n8.mac.append(DJ.layer),DJ.table=R("div.around"),n8.phone.append(DJ.table),DJ.watch(ZJ),addEventListener("resize",VH),new ResizeObserver(VH).observe(_$),i9.at=i9.want=HG(),VH(),document.documentElement.classList.add("lit"),n7.at=p0.calm?1:0,n7.want=1,setTimeout(()=>W9.ready(),1200);let J=window.friday.trip=new OH(p0,B6),Q=performance.now();addEventListener("pointermove",($)=>{if($.pointerType!=="touch"&&!PH)p0.aim=[$.clientX/innerWidth*2-1,$.clientY/innerHeight*2-1]},{passive:!0}),setTimeout(()=>J.ready(),1700);let Z=($)=>{o8?.raf($),dD($),J.frame(Math.min(0.05,Math.max(0,$-Q)/1000)),Q=$,requestAnimationFrame(Z)};LH=performance.now(),requestAnimationFrame(Z)}window.friday={page:p0,runner:fJ,mac:o9,phone:z9,job:ZJ,act:B6,settings:f0,set:pJ,star:s8,turnTo:G8,dive:I6,softs:{near:i9,slide:lQ,deep:i8,come:dQ,flip:$7,badge:n7},get stage(){return W9},get around(){return DJ}};cD();
