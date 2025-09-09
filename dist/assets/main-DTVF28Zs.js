import{i as st,x as M,a as Ie,C as Ce}from"./auto-D8bG3oJC.js";class Pa extends st{static properties={appear:{type:Boolean}};constructor(){super()}firstUpdated(){this.dialog=this.querySelector("dialog"),this.form=this.querySelector("form");const e=this.querySelector("#tanggal");e.value=new Date().toISOString().split("T")[0],this.form.addEventListener("submit",a=>{a.preventDefault();const r=this.form.elements.gaji.value,n=this.form.elements.tanggal.value,i=this.form.elements.jenis.value,o=this.form.elements.kategori.value,s=this.form.elements.deskripsi.value;let l={gaji:Number(r),tanggal:n,jenis:i,kategori:o,deskripsi:s};const c=JSON.parse(localStorage.getItem("data")||"[]");c.push(l),localStorage.setItem("data",JSON.stringify(c)),this.form.reset(),e.value=new Date().toISOString().split("T")[0],window.dispatchEvent(new CustomEvent("transactionAdded",{detail:Data})),this.closeDialog()})}createRenderRoot(){return this}openDialog(){const e=this.querySelector("dialog");e.showModal(),e.classList.add("animate-in"),e.classList.remove("animate-out"),e.addEventListener("click",a=>{const r=e.getBoundingClientRect();(a.clientX<r.left||a.clientX>r.right||a.clientY<r.top||a.clientY>r.bottom)&&this.closeDialog()})}closeDialog(){const e=this.querySelector("dialog");e.classList.add("animate-out"),e.classList.remove("animate-in"),e.addEventListener("animationend",()=>{e.close()},{once:!0})}render(){return M`
      <button class="add-transaction btn btn-primary" @click=${this.openDialog}>
        Tambah transaksi
      </button>

      <dialog class="w-100">
        <button
          type="button"
          class="close-modal btn btn-close float-end"
          @click=${this.closeDialog}
        ></button>
        <div class="container">
          <form class="form-card" method="dialog">
            <h2>Catat Keuangan</h2>

            <label class="form-label" for="gaji">Gaji</label>
            <input
              class="form-control"
              type="number"
              id="gaji"
              name="gaji"
              placeholder="Rp"
            />

            <label class="form-label" for="tanggal">Tanggal</label>
            <input
              class="form-control"
              type="date"
              id="tanggal"
              name="tanggal"
            />

            <label class="form-label" for="jenis">Jenis</label>
            <select class="form-select" id="jenis" name="jenis">
              <option value="pemasukan">Pemasukan</option>
              <option value="pengeluaran">Pengeluaran</option>
            </select>

            <label class="form-label" for="kategoriInput">Kategori</label>
            <input
              list="kategori"
              id="kategoriInput"
              name="kategori"
              class="form-control"
            />
            <datalist id="kategori">
              <option value="Makanan"></option>
              <option value="Transportasi"></option>
              <option value="Gaji"></option>
              <option value="Hiburan"></option>
              <option value="Liburan"></option>
              <option value="Istri"></option>
            </datalist>

            <label class="form-label" for="deskripsi">Deskripsi</label>
            <textarea
              class="form-control"
              id="deskripsi"
              name="deskripsi"
            ></textarea>

            <button class="btn btn-info w-100 mt-3" type="submit">
              Simpan
            </button>
          </form>
        </div>
      </dialog>
    `}}customElements.define("form-add",Pa);/*!
 * Font Awesome Free 7.0.1 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2025 Fonticons, Inc.
 */function kt(t,e){(e==null||e>t.length)&&(e=t.length);for(var a=0,r=Array(e);a<e;a++)r[a]=t[a];return r}function Fa(t){if(Array.isArray(t))return t}function ja(t){if(Array.isArray(t))return kt(t)}function Oa(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function Ta(t,e){for(var a=0;a<e.length;a++){var r=e[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,Pe(r.key),r)}}function Na(t,e,a){return e&&Ta(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1}),t}function et(t,e){var a=typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(!a){if(Array.isArray(t)||(a=$t(t))||e){a&&(t=a);var r=0,n=function(){};return{s:n,n:function(){return r>=t.length?{done:!0}:{done:!1,value:t[r++]}},e:function(l){throw l},f:n}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){a=a.call(t)},n:function(){var l=a.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||a.return==null||a.return()}finally{if(s)throw i}}}}function g(t,e,a){return(e=Pe(e))in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}function _a(t){if(typeof Symbol<"u"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)}function Da(t,e){var a=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(a!=null){var r,n,i,o,s=[],l=!0,c=!1;try{if(i=(a=a.call(t)).next,e===0){if(Object(a)!==a)return;l=!1}else for(;!(l=(r=i.call(a)).done)&&(s.push(r.value),s.length!==e);l=!0);}catch(m){c=!0,n=m}finally{try{if(!l&&a.return!=null&&(o=a.return(),Object(o)!==o))return}finally{if(c)throw n}}return s}}function Ma(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function $a(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function qt(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter(function(n){return Object.getOwnPropertyDescriptor(t,n).enumerable})),a.push.apply(a,r)}return a}function f(t){for(var e=1;e<arguments.length;e++){var a=arguments[e]!=null?arguments[e]:{};e%2?qt(Object(a),!0).forEach(function(r){g(t,r,a[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):qt(Object(a)).forEach(function(r){Object.defineProperty(t,r,Object.getOwnPropertyDescriptor(a,r))})}return t}function lt(t,e){return Fa(t)||Da(t,e)||$t(t,e)||Ma()}function C(t){return ja(t)||_a(t)||$t(t)||$a()}function La(t,e){if(typeof t!="object"||!t)return t;var a=t[Symbol.toPrimitive];if(a!==void 0){var r=a.call(t,e);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Pe(t){var e=La(t,"string");return typeof e=="symbol"?e:e+""}function nt(t){"@babel/helpers - typeof";return nt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},nt(t)}function $t(t,e){if(t){if(typeof t=="string")return kt(t,e);var a={}.toString.call(t).slice(8,-1);return a==="Object"&&t.constructor&&(a=t.constructor.name),a==="Map"||a==="Set"?Array.from(t):a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?kt(t,e):void 0}}var Kt=function(){},Lt={},Fe={},je=null,Oe={mark:Kt,measure:Kt};try{typeof window<"u"&&(Lt=window),typeof document<"u"&&(Fe=document),typeof MutationObserver<"u"&&(je=MutationObserver),typeof performance<"u"&&(Oe=performance)}catch{}var Ra=Lt.navigator||{},Vt=Ra.userAgent,Qt=Vt===void 0?"":Vt,N=Lt,p=Fe,Zt=je,Z=Oe;N.document;var T=!!p.documentElement&&!!p.head&&typeof p.addEventListener=="function"&&typeof p.createElement=="function",Te=~Qt.indexOf("MSIE")||~Qt.indexOf("Trident/"),gt,za=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|jr|jfr|jdr|cr|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,Wa=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Slab Press|Slab|Whiteboard)?.*/i,Ne={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"},slab:{"fa-regular":"regular",faslr:"regular"},"slab-press":{"fa-regular":"regular",faslpr:"regular"},thumbprint:{"fa-light":"light",fatl:"light"},whiteboard:{"fa-semibold":"semibold",fawsb:"semibold"},notdog:{"fa-solid":"solid",fans:"solid"},"notdog-duo":{"fa-solid":"solid",fands:"solid"},etch:{"fa-solid":"solid",faes:"solid"},jelly:{"fa-regular":"regular",fajr:"regular"},"jelly-fill":{"fa-regular":"regular",fajfr:"regular"},"jelly-duo":{"fa-regular":"regular",fajdr:"regular"},chisel:{"fa-regular":"regular",facr:"regular"}},Ya={GROUP:"duotone-group",PRIMARY:"primary",SECONDARY:"secondary"},_e=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press"],w="classic",K="duotone",De="sharp",Me="sharp-duotone",$e="chisel",Le="etch",Re="jelly",ze="jelly-duo",We="jelly-fill",Ye="notdog",Ue="notdog-duo",Be="slab",He="slab-press",Ge="thumbprint",Xe="whiteboard",Ua="Classic",Ba="Duotone",Ha="Sharp",Ga="Sharp Duotone",Xa="Chisel",Ja="Etch",qa="Jelly",Ka="Jelly Duo",Va="Jelly Fill",Qa="Notdog",Za="Notdog Duo",tr="Slab",er="Slab Press",ar="Thumbprint",rr="Whiteboard",Je=[w,K,De,Me,$e,Le,Re,ze,We,Ye,Ue,Be,He,Ge,Xe];gt={},g(g(g(g(g(g(g(g(g(g(gt,w,Ua),K,Ba),De,Ha),Me,Ga),$e,Xa),Le,Ja),Re,qa),ze,Ka),We,Va),Ye,Qa),g(g(g(g(g(gt,Ue,Za),Be,tr),He,er),Ge,ar),Xe,rr);var nr={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"},slab:{400:"faslr"},"slab-press":{400:"faslpr"},whiteboard:{600:"fawsb"},thumbprint:{300:"fatl"},notdog:{900:"fans"},"notdog-duo":{900:"fands"},etch:{900:"faes"},chisel:{400:"facr"},jelly:{400:"fajr"},"jelly-fill":{400:"fajfr"},"jelly-duo":{400:"fajdr"}},ir={"Font Awesome 7 Free":{900:"fas",400:"far"},"Font Awesome 7 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 7 Brands":{400:"fab",normal:"fab"},"Font Awesome 7 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 7 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 7 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"},"Font Awesome 7 Jelly":{400:"fajr",normal:"fajr"},"Font Awesome 7 Jelly Fill":{400:"fajfr",normal:"fajfr"},"Font Awesome 7 Jelly Duo":{400:"fajdr",normal:"fajdr"},"Font Awesome 7 Slab":{400:"faslr",normal:"faslr"},"Font Awesome 7 Slab Press":{400:"faslpr",normal:"faslpr"},"Font Awesome 7 Thumbprint":{300:"fatl",normal:"fatl"},"Font Awesome 7 Notdog":{900:"fans",normal:"fans"},"Font Awesome 7 Notdog Duo":{900:"fands",normal:"fands"},"Font Awesome 7 Etch":{900:"faes",normal:"faes"},"Font Awesome 7 Chisel":{400:"facr",normal:"facr"},"Font Awesome 7 Whiteboard":{600:"fawsb",normal:"fawsb"}},or=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["chisel",{defaultShortPrefixId:"facr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["etch",{defaultShortPrefixId:"faes",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["jelly",{defaultShortPrefixId:"fajr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-duo",{defaultShortPrefixId:"fajdr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-fill",{defaultShortPrefixId:"fajfr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["notdog",{defaultShortPrefixId:"fans",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["notdog-duo",{defaultShortPrefixId:"fands",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["slab",{defaultShortPrefixId:"faslr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-press",{defaultShortPrefixId:"faslpr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["thumbprint",{defaultShortPrefixId:"fatl",defaultStyleId:"light",styleIds:["light"],futureStyleIds:[],defaultFontWeight:300}],["whiteboard",{defaultShortPrefixId:"fawsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}]]),sr={chisel:{regular:"facr"},classic:{brands:"fab",light:"fal",regular:"far",solid:"fas",thin:"fat"},duotone:{light:"fadl",regular:"fadr",solid:"fad",thin:"fadt"},etch:{solid:"faes"},jelly:{regular:"fajr"},"jelly-duo":{regular:"fajdr"},"jelly-fill":{regular:"fajfr"},notdog:{solid:"fans"},"notdog-duo":{solid:"fands"},sharp:{light:"fasl",regular:"fasr",solid:"fass",thin:"fast"},"sharp-duotone":{light:"fasdl",regular:"fasdr",solid:"fasds",thin:"fasdt"},slab:{regular:"faslr"},"slab-press":{regular:"faslpr"},thumbprint:{light:"fatl"},whiteboard:{semibold:"fawsb"}},qe=["fak","fa-kit","fakd","fa-kit-duotone"],te={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},lr=["kit"],fr="kit",cr="kit-duotone",ur="Kit",dr="Kit Duotone";g(g({},fr,ur),cr,dr);var mr={kit:{"fa-kit":"fak"}},hr={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},gr={kit:{fak:"fa-kit"}},ee={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},vt,tt={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},vr=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press"],pr="classic",br="duotone",yr="sharp",xr="sharp-duotone",wr="chisel",kr="etch",Sr="jelly",Ar="jelly-duo",Er="jelly-fill",Ir="notdog",Cr="notdog-duo",Pr="slab",Fr="slab-press",jr="thumbprint",Or="whiteboard",Tr="Classic",Nr="Duotone",_r="Sharp",Dr="Sharp Duotone",Mr="Chisel",$r="Etch",Lr="Jelly",Rr="Jelly Duo",zr="Jelly Fill",Wr="Notdog",Yr="Notdog Duo",Ur="Slab",Br="Slab Press",Hr="Thumbprint",Gr="Whiteboard";vt={},g(g(g(g(g(g(g(g(g(g(vt,pr,Tr),br,Nr),yr,_r),xr,Dr),wr,Mr),kr,$r),Sr,Lr),Ar,Rr),Er,zr),Ir,Wr),g(g(g(g(g(vt,Cr,Yr),Pr,Ur),Fr,Br),jr,Hr),Or,Gr);var Xr="kit",Jr="kit-duotone",qr="Kit",Kr="Kit Duotone";g(g({},Xr,qr),Jr,Kr);var Vr={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"},slab:{"fa-regular":"faslr"},"slab-press":{"fa-regular":"faslpr"},whiteboard:{"fa-semibold":"fawsb"},thumbprint:{"fa-light":"fatl"},notdog:{"fa-solid":"fans"},"notdog-duo":{"fa-solid":"fands"},etch:{"fa-solid":"faes"},jelly:{"fa-regular":"fajr"},"jelly-fill":{"fa-regular":"fajfr"},"jelly-duo":{"fa-regular":"fajdr"},chisel:{"fa-regular":"facr"}},Qr={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"],slab:["faslr"],"slab-press":["faslpr"],whiteboard:["fawsb"],thumbprint:["fatl"],notdog:["fans"],"notdog-duo":["fands"],etch:["faes"],jelly:["fajr"],"jelly-fill":["fajfr"],"jelly-duo":["fajdr"],chisel:["facr"]},St={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"},slab:{faslr:"fa-regular"},"slab-press":{faslpr:"fa-regular"},whiteboard:{fawsb:"fa-semibold"},thumbprint:{fatl:"fa-light"},notdog:{fans:"fa-solid"},"notdog-duo":{fands:"fa-solid"},etch:{faes:"fa-solid"},jelly:{fajr:"fa-regular"},"jelly-fill":{fajfr:"fa-regular"},"jelly-duo":{fajdr:"fa-regular"},chisel:{facr:"fa-regular"}},Zr=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands","fa-semibold"],Ke=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt","faslr","faslpr","fawsb","fatl","fans","fands","faes","fajr","fajfr","fajdr","facr"].concat(vr,Zr),tn=["solid","regular","light","thin","duotone","brands","semibold"],Ve=[1,2,3,4,5,6,7,8,9,10],en=Ve.concat([11,12,13,14,15,16,17,18,19,20]),an=["aw","fw","pull-left","pull-right"],rn=[].concat(C(Object.keys(Qr)),tn,an,["2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","inverse","layers","layers-bottom-left","layers-bottom-right","layers-counter","layers-text","layers-top-left","layers-top-right","li","pull-end","pull-start","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul","width-auto","width-fixed",tt.GROUP,tt.SWAP_OPACITY,tt.PRIMARY,tt.SECONDARY]).concat(Ve.map(function(t){return"".concat(t,"x")})).concat(en.map(function(t){return"w-".concat(t)})),nn={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}},j="___FONT_AWESOME___",At=16,Qe="fa",Ze="svg-inline--fa",L="data-fa-i2svg",Et="data-fa-pseudo-element",on="data-fa-pseudo-element-pending",Rt="data-prefix",zt="data-icon",ae="fontawesome-i2svg",sn="async",ln=["HTML","HEAD","STYLE","SCRIPT"],ta=["::before","::after",":before",":after"],ea=(function(){try{return!0}catch{return!1}})();function V(t){return new Proxy(t,{get:function(a,r){return r in a?a[r]:a[w]}})}var aa=f({},Ne);aa[w]=f(f(f(f({},{"fa-duotone":"duotone"}),Ne[w]),te.kit),te["kit-duotone"]);var fn=V(aa),It=f({},sr);It[w]=f(f(f(f({},{duotone:"fad"}),It[w]),ee.kit),ee["kit-duotone"]);var re=V(It),Ct=f({},St);Ct[w]=f(f({},Ct[w]),gr.kit);var Wt=V(Ct),Pt=f({},Vr);Pt[w]=f(f({},Pt[w]),mr.kit);V(Pt);var cn=za,ra="fa-layers-text",un=Wa,dn=f({},nr);V(dn);var mn=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],pt=Ya,hn=[].concat(C(lr),C(rn)),X=N.FontAwesomeConfig||{};function gn(t){var e=p.querySelector("script["+t+"]");if(e)return e.getAttribute(t)}function vn(t){return t===""?!0:t==="false"?!1:t==="true"?!0:t}if(p&&typeof p.querySelector=="function"){var pn=[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-search-pseudo-elements","searchPseudoElements"],["data-search-pseudo-elements-warnings","searchPseudoElementsWarnings"],["data-search-pseudo-elements-full-scan","searchPseudoElementsFullScan"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]];pn.forEach(function(t){var e=lt(t,2),a=e[0],r=e[1],n=vn(gn(a));n!=null&&(X[r]=n)})}var na={styleDefault:"solid",familyDefault:w,cssPrefix:Qe,replacementClass:Ze,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};X.familyPrefix&&(X.cssPrefix=X.familyPrefix);var B=f(f({},na),X);B.autoReplaceSvg||(B.observeMutations=!1);var d={};Object.keys(na).forEach(function(t){Object.defineProperty(d,t,{enumerable:!0,set:function(a){B[t]=a,J.forEach(function(r){return r(d)})},get:function(){return B[t]}})});Object.defineProperty(d,"familyPrefix",{enumerable:!0,set:function(e){B.cssPrefix=e,J.forEach(function(a){return a(d)})},get:function(){return B.cssPrefix}});N.FontAwesomeConfig=d;var J=[];function bn(t){return J.push(t),function(){J.splice(J.indexOf(t),1)}}var W=At,P={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function yn(t){if(!(!t||!T)){var e=p.createElement("style");e.setAttribute("type","text/css"),e.innerHTML=t;for(var a=p.head.childNodes,r=null,n=a.length-1;n>-1;n--){var i=a[n],o=(i.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(r=i)}return p.head.insertBefore(e,r),t}}var xn="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function ne(){for(var t=12,e="";t-- >0;)e+=xn[Math.random()*62|0];return e}function H(t){for(var e=[],a=(t||[]).length>>>0;a--;)e[a]=t[a];return e}function Yt(t){return t.classList?H(t.classList):(t.getAttribute("class")||"").split(" ").filter(function(e){return e})}function ia(t){return"".concat(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function wn(t){return Object.keys(t||{}).reduce(function(e,a){return e+"".concat(a,'="').concat(ia(t[a]),'" ')},"").trim()}function ft(t){return Object.keys(t||{}).reduce(function(e,a){return e+"".concat(a,": ").concat(t[a].trim(),";")},"")}function Ut(t){return t.size!==P.size||t.x!==P.x||t.y!==P.y||t.rotate!==P.rotate||t.flipX||t.flipY}function kn(t){var e=t.transform,a=t.containerWidth,r=t.iconWidth,n={transform:"translate(".concat(a/2," 256)")},i="translate(".concat(e.x*32,", ").concat(e.y*32,") "),o="scale(".concat(e.size/16*(e.flipX?-1:1),", ").concat(e.size/16*(e.flipY?-1:1),") "),s="rotate(".concat(e.rotate," 0 0)"),l={transform:"".concat(i," ").concat(o," ").concat(s)},c={transform:"translate(".concat(r/2*-1," -256)")};return{outer:n,inner:l,path:c}}function Sn(t){var e=t.transform,a=t.width,r=a===void 0?At:a,n=t.height,i=n===void 0?At:n,o="";return Te?o+="translate(".concat(e.x/W-r/2,"em, ").concat(e.y/W-i/2,"em) "):o+="translate(calc(-50% + ".concat(e.x/W,"em), calc(-50% + ").concat(e.y/W,"em)) "),o+="scale(".concat(e.size/W*(e.flipX?-1:1),", ").concat(e.size/W*(e.flipY?-1:1),") "),o+="rotate(".concat(e.rotate,"deg) "),o}var An=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 7 Free";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 7 Free";
  --fa-font-light: normal 300 1em/1 "Font Awesome 7 Pro";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 7 Pro";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 7 Duotone";
  --fa-font-duotone-regular: normal 400 1em/1 "Font Awesome 7 Duotone";
  --fa-font-duotone-light: normal 300 1em/1 "Font Awesome 7 Duotone";
  --fa-font-duotone-thin: normal 100 1em/1 "Font Awesome 7 Duotone";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 7 Brands";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 7 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 7 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 7 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 7 Sharp";
  --fa-font-sharp-duotone-solid: normal 900 1em/1 "Font Awesome 7 Sharp Duotone";
  --fa-font-sharp-duotone-regular: normal 400 1em/1 "Font Awesome 7 Sharp Duotone";
  --fa-font-sharp-duotone-light: normal 300 1em/1 "Font Awesome 7 Sharp Duotone";
  --fa-font-sharp-duotone-thin: normal 100 1em/1 "Font Awesome 7 Sharp Duotone";
  --fa-font-slab-regular: normal 400 1em/1 "Font Awesome 7 Slab";
  --fa-font-slab-press-regular: normal 400 1em/1 "Font Awesome 7 Slab Press";
  --fa-font-whiteboard-semibold: normal 600 1em/1 "Font Awesome 7 Whiteboard";
  --fa-font-thumbprint-light: normal 300 1em/1 "Font Awesome 7 Thumbprint";
  --fa-font-notdog-solid: normal 900 1em/1 "Font Awesome 7 Notdog";
  --fa-font-notdog-duo-solid: normal 900 1em/1 "Font Awesome 7 Notdog Duo";
  --fa-font-etch-solid: normal 900 1em/1 "Font Awesome 7 Etch";
  --fa-font-jelly-regular: normal 400 1em/1 "Font Awesome 7 Jelly";
  --fa-font-jelly-fill-regular: normal 400 1em/1 "Font Awesome 7 Jelly Fill";
  --fa-font-jelly-duo-regular: normal 400 1em/1 "Font Awesome 7 Jelly Duo";
  --fa-font-chisel-regular: normal 400 1em/1 "Font Awesome 7 Chisel";
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0%, 90% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
  }
  10% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    transform: scale(1, 1) translateY(0);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-flip {
  50% {
    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(-15deg);
  }
  4% {
    transform: rotate(15deg);
  }
  8%, 24% {
    transform: rotate(-18deg);
  }
  12%, 28% {
    transform: rotate(18deg);
  }
  16% {
    transform: rotate(-22deg);
  }
  20% {
    transform: rotate(22deg);
  }
  32% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(12deg);
  }
  40%, 100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function oa(){var t=Qe,e=Ze,a=d.cssPrefix,r=d.replacementClass,n=An;if(a!==t||r!==e){var i=new RegExp("\\.".concat(t,"\\-"),"g"),o=new RegExp("\\--".concat(t,"\\-"),"g"),s=new RegExp("\\.".concat(e),"g");n=n.replace(i,".".concat(a,"-")).replace(o,"--".concat(a,"-")).replace(s,".".concat(r))}return n}var ie=!1;function bt(){d.autoAddCss&&!ie&&(yn(oa()),ie=!0)}var En={mixout:function(){return{dom:{css:oa,insertCss:bt}}},hooks:function(){return{beforeDOMElementCreation:function(){bt()},beforeI2svg:function(){bt()}}}},O=N||{};O[j]||(O[j]={});O[j].styles||(O[j].styles={});O[j].hooks||(O[j].hooks={});O[j].shims||(O[j].shims=[]);var I=O[j],sa=[],la=function(){p.removeEventListener("DOMContentLoaded",la),it=1,sa.map(function(e){return e()})},it=!1;T&&(it=(p.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(p.readyState),it||p.addEventListener("DOMContentLoaded",la));function In(t){T&&(it?setTimeout(t,0):sa.push(t))}function Q(t){var e=t.tag,a=t.attributes,r=a===void 0?{}:a,n=t.children,i=n===void 0?[]:n;return typeof t=="string"?ia(t):"<".concat(e," ").concat(wn(r),">").concat(i.map(Q).join(""),"</").concat(e,">")}function oe(t,e,a){if(t&&t[e]&&t[e][a])return{prefix:e,iconName:a,icon:t[e][a]}}var yt=function(e,a,r,n){var i=Object.keys(e),o=i.length,s=a,l,c,m;for(r===void 0?(l=1,m=e[i[0]]):(l=0,m=r);l<o;l++)c=i[l],m=s(m,e[c],c,e);return m};function fa(t){return C(t).length!==1?null:t.codePointAt(0).toString(16)}function se(t){return Object.keys(t).reduce(function(e,a){var r=t[a],n=!!r.icon;return n?e[r.iconName]=r.icon:e[a]=r,e},{})}function Ft(t,e){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=a.skipHooks,n=r===void 0?!1:r,i=se(e);typeof I.hooks.addPack=="function"&&!n?I.hooks.addPack(t,se(e)):I.styles[t]=f(f({},I.styles[t]||{}),i),t==="fas"&&Ft("fa",e)}var q=I.styles,Cn=I.shims,ca=Object.keys(Wt),Pn=ca.reduce(function(t,e){return t[e]=Object.keys(Wt[e]),t},{}),Bt=null,ua={},da={},ma={},ha={},ga={};function Fn(t){return~hn.indexOf(t)}function jn(t,e){var a=e.split("-"),r=a[0],n=a.slice(1).join("-");return r===t&&n!==""&&!Fn(n)?n:null}var va=function(){var e=function(i){return yt(q,function(o,s,l){return o[l]=yt(s,i,{}),o},{})};ua=e(function(n,i,o){if(i[3]&&(n[i[3]]=o),i[2]){var s=i[2].filter(function(l){return typeof l=="number"});s.forEach(function(l){n[l.toString(16)]=o})}return n}),da=e(function(n,i,o){if(n[o]=o,i[2]){var s=i[2].filter(function(l){return typeof l=="string"});s.forEach(function(l){n[l]=o})}return n}),ga=e(function(n,i,o){var s=i[2];return n[o]=o,s.forEach(function(l){n[l]=o}),n});var a="far"in q||d.autoFetchSvg,r=yt(Cn,function(n,i){var o=i[0],s=i[1],l=i[2];return s==="far"&&!a&&(s="fas"),typeof o=="string"&&(n.names[o]={prefix:s,iconName:l}),typeof o=="number"&&(n.unicodes[o.toString(16)]={prefix:s,iconName:l}),n},{names:{},unicodes:{}});ma=r.names,ha=r.unicodes,Bt=ct(d.styleDefault,{family:d.familyDefault})};bn(function(t){Bt=ct(t.styleDefault,{family:d.familyDefault})});va();function Ht(t,e){return(ua[t]||{})[e]}function On(t,e){return(da[t]||{})[e]}function $(t,e){return(ga[t]||{})[e]}function pa(t){return ma[t]||{prefix:null,iconName:null}}function Tn(t){var e=ha[t],a=Ht("fas",t);return e||(a?{prefix:"fas",iconName:a}:null)||{prefix:null,iconName:null}}function _(){return Bt}var ba=function(){return{prefix:null,iconName:null,rest:[]}};function Nn(t){var e=w,a=ca.reduce(function(r,n){return r[n]="".concat(d.cssPrefix,"-").concat(n),r},{});return Je.forEach(function(r){(t.includes(a[r])||t.some(function(n){return Pn[r].includes(n)}))&&(e=r)}),e}function ct(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=e.family,r=a===void 0?w:a,n=fn[r][t];if(r===K&&!t)return"fad";var i=re[r][t]||re[r][n],o=t in I.styles?t:null,s=i||o||null;return s}function _n(t){var e=[],a=null;return t.forEach(function(r){var n=jn(d.cssPrefix,r);n?a=n:r&&e.push(r)}),{iconName:a,rest:e}}function le(t){return t.sort().filter(function(e,a,r){return r.indexOf(e)===a})}var fe=Ke.concat(qe);function ut(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=e.skipLookups,r=a===void 0?!1:a,n=null,i=le(t.filter(function(h){return fe.includes(h)})),o=le(t.filter(function(h){return!fe.includes(h)})),s=i.filter(function(h){return n=h,!_e.includes(h)}),l=lt(s,1),c=l[0],m=c===void 0?null:c,u=Nn(i),v=f(f({},_n(o)),{},{prefix:ct(m,{family:u})});return f(f(f({},v),Ln({values:t,family:u,styles:q,config:d,canonical:v,givenPrefix:n})),Dn(r,n,v))}function Dn(t,e,a){var r=a.prefix,n=a.iconName;if(t||!r||!n)return{prefix:r,iconName:n};var i=e==="fa"?pa(n):{},o=$(r,n);return n=i.iconName||o||n,r=i.prefix||r,r==="far"&&!q.far&&q.fas&&!d.autoFetchSvg&&(r="fas"),{prefix:r,iconName:n}}var Mn=Je.filter(function(t){return t!==w||t!==K}),$n=Object.keys(St).filter(function(t){return t!==w}).map(function(t){return Object.keys(St[t])}).flat();function Ln(t){var e=t.values,a=t.family,r=t.canonical,n=t.givenPrefix,i=n===void 0?"":n,o=t.styles,s=o===void 0?{}:o,l=t.config,c=l===void 0?{}:l,m=a===K,u=e.includes("fa-duotone")||e.includes("fad"),v=c.familyDefault==="duotone",h=r.prefix==="fad"||r.prefix==="fa-duotone";if(!m&&(u||v||h)&&(r.prefix="fad"),(e.includes("fa-brands")||e.includes("fab"))&&(r.prefix="fab"),!r.prefix&&Mn.includes(a)){var y=Object.keys(s).find(function(k){return $n.includes(k)});if(y||c.autoFetchSvg){var b=or.get(a).defaultShortPrefixId;r.prefix=b,r.iconName=$(r.prefix,r.iconName)||r.iconName}}return(r.prefix==="fa"||i==="fa")&&(r.prefix=_()||"fas"),r}var Rn=(function(){function t(){Oa(this,t),this.definitions={}}return Na(t,[{key:"add",value:function(){for(var a=this,r=arguments.length,n=new Array(r),i=0;i<r;i++)n[i]=arguments[i];var o=n.reduce(this._pullDefinitions,{});Object.keys(o).forEach(function(s){a.definitions[s]=f(f({},a.definitions[s]||{}),o[s]),Ft(s,o[s]);var l=Wt[w][s];l&&Ft(l,o[s]),va()})}},{key:"reset",value:function(){this.definitions={}}},{key:"_pullDefinitions",value:function(a,r){var n=r.prefix&&r.iconName&&r.icon?{0:r}:r;return Object.keys(n).map(function(i){var o=n[i],s=o.prefix,l=o.iconName,c=o.icon,m=c[2];a[s]||(a[s]={}),m.length>0&&m.forEach(function(u){typeof u=="string"&&(a[s][u]=c)}),a[s][l]=c}),a}}])})(),ce=[],Y={},U={},zn=Object.keys(U);function Wn(t,e){var a=e.mixoutsTo;return ce=t,Y={},Object.keys(U).forEach(function(r){zn.indexOf(r)===-1&&delete U[r]}),ce.forEach(function(r){var n=r.mixout?r.mixout():{};if(Object.keys(n).forEach(function(o){typeof n[o]=="function"&&(a[o]=n[o]),nt(n[o])==="object"&&Object.keys(n[o]).forEach(function(s){a[o]||(a[o]={}),a[o][s]=n[o][s]})}),r.hooks){var i=r.hooks();Object.keys(i).forEach(function(o){Y[o]||(Y[o]=[]),Y[o].push(i[o])})}r.provides&&r.provides(U)}),a}function jt(t,e){for(var a=arguments.length,r=new Array(a>2?a-2:0),n=2;n<a;n++)r[n-2]=arguments[n];var i=Y[t]||[];return i.forEach(function(o){e=o.apply(null,[e].concat(r))}),e}function R(t){for(var e=arguments.length,a=new Array(e>1?e-1:0),r=1;r<e;r++)a[r-1]=arguments[r];var n=Y[t]||[];n.forEach(function(i){i.apply(null,a)})}function D(){var t=arguments[0],e=Array.prototype.slice.call(arguments,1);return U[t]?U[t].apply(null,e):void 0}function Ot(t){t.prefix==="fa"&&(t.prefix="fas");var e=t.iconName,a=t.prefix||_();if(e)return e=$(a,e)||e,oe(ya.definitions,a,e)||oe(I.styles,a,e)}var ya=new Rn,Yn=function(){d.autoReplaceSvg=!1,d.observeMutations=!1,R("noAuto")},Un={i2svg:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return T?(R("beforeI2svg",e),D("pseudoElements2svg",e),D("i2svg",e)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=e.autoReplaceSvgRoot;d.autoReplaceSvg===!1&&(d.autoReplaceSvg=!0),d.observeMutations=!0,In(function(){Hn({autoReplaceSvgRoot:a}),R("watch",e)})}},Bn={icon:function(e){if(e===null)return null;if(nt(e)==="object"&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:$(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){var a=e[1].indexOf("fa-")===0?e[1].slice(3):e[1],r=ct(e[0]);return{prefix:r,iconName:$(r,a)||a}}if(typeof e=="string"&&(e.indexOf("".concat(d.cssPrefix,"-"))>-1||e.match(cn))){var n=ut(e.split(" "),{skipLookups:!0});return{prefix:n.prefix||_(),iconName:$(n.prefix,n.iconName)||n.iconName}}if(typeof e=="string"){var i=_();return{prefix:i,iconName:$(i,e)||e}}}},A={noAuto:Yn,config:d,dom:Un,parse:Bn,library:ya,findIconDefinition:Ot,toHtml:Q},Hn=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=e.autoReplaceSvgRoot,r=a===void 0?p:a;(Object.keys(I.styles).length>0||d.autoFetchSvg)&&T&&d.autoReplaceSvg&&A.dom.i2svg({node:r})};function dt(t,e){return Object.defineProperty(t,"abstract",{get:e}),Object.defineProperty(t,"html",{get:function(){return t.abstract.map(function(r){return Q(r)})}}),Object.defineProperty(t,"node",{get:function(){if(T){var r=p.createElement("div");return r.innerHTML=t.html,r.children}}}),t}function Gn(t){var e=t.children,a=t.main,r=t.mask,n=t.attributes,i=t.styles,o=t.transform;if(Ut(o)&&a.found&&!r.found){var s=a.width,l=a.height,c={x:s/l/2,y:.5};n.style=ft(f(f({},i),{},{"transform-origin":"".concat(c.x+o.x/16,"em ").concat(c.y+o.y/16,"em")}))}return[{tag:"svg",attributes:n,children:e}]}function Xn(t){var e=t.prefix,a=t.iconName,r=t.children,n=t.attributes,i=t.symbol,o=i===!0?"".concat(e,"-").concat(d.cssPrefix,"-").concat(a):i;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:f(f({},n),{},{id:o}),children:r}]}]}function Jn(t){var e=["aria-label","aria-labelledby","title","role"];return e.some(function(a){return a in t})}function Gt(t){var e=t.icons,a=e.main,r=e.mask,n=t.prefix,i=t.iconName,o=t.transform,s=t.symbol,l=t.maskId,c=t.extra,m=t.watchable,u=m===void 0?!1:m,v=r.found?r:a,h=v.width,y=v.height,b=[d.replacementClass,i?"".concat(d.cssPrefix,"-").concat(i):""].filter(function(F){return c.classes.indexOf(F)===-1}).filter(function(F){return F!==""||!!F}).concat(c.classes).join(" "),k={children:[],attributes:f(f({},c.attributes),{},{"data-prefix":n,"data-icon":i,class:b,role:c.attributes.role||"img",viewBox:"0 0 ".concat(h," ").concat(y)})};!Jn(c.attributes)&&!c.attributes["aria-hidden"]&&(k.attributes["aria-hidden"]="true"),u&&(k.attributes[L]="");var x=f(f({},k),{},{prefix:n,iconName:i,main:a,mask:r,maskId:l,transform:o,symbol:s,styles:f({},c.styles)}),S=r.found&&a.found?D("generateAbstractMask",x)||{children:[],attributes:{}}:D("generateAbstractIcon",x)||{children:[],attributes:{}},E=S.children,z=S.attributes;return x.children=E,x.attributes=z,s?Xn(x):Gn(x)}function ue(t){var e=t.content,a=t.width,r=t.height,n=t.transform,i=t.extra,o=t.watchable,s=o===void 0?!1:o,l=f(f({},i.attributes),{},{class:i.classes.join(" ")});s&&(l[L]="");var c=f({},i.styles);Ut(n)&&(c.transform=Sn({transform:n,width:a,height:r}),c["-webkit-transform"]=c.transform);var m=ft(c);m.length>0&&(l.style=m);var u=[];return u.push({tag:"span",attributes:l,children:[e]}),u}function qn(t){var e=t.content,a=t.extra,r=f(f({},a.attributes),{},{class:a.classes.join(" ")}),n=ft(a.styles);n.length>0&&(r.style=n);var i=[];return i.push({tag:"span",attributes:r,children:[e]}),i}var xt=I.styles;function Tt(t){var e=t[0],a=t[1],r=t.slice(4),n=lt(r,1),i=n[0],o=null;return Array.isArray(i)?o={tag:"g",attributes:{class:"".concat(d.cssPrefix,"-").concat(pt.GROUP)},children:[{tag:"path",attributes:{class:"".concat(d.cssPrefix,"-").concat(pt.SECONDARY),fill:"currentColor",d:i[0]}},{tag:"path",attributes:{class:"".concat(d.cssPrefix,"-").concat(pt.PRIMARY),fill:"currentColor",d:i[1]}}]}:o={tag:"path",attributes:{fill:"currentColor",d:i}},{found:!0,width:e,height:a,icon:o}}var Kn={found:!1,width:512,height:512};function Vn(t,e){!ea&&!d.showMissingIcons&&t&&console.error('Icon with name "'.concat(t,'" and prefix "').concat(e,'" is missing.'))}function Nt(t,e){var a=e;return e==="fa"&&d.styleDefault!==null&&(e=_()),new Promise(function(r,n){if(a==="fa"){var i=pa(t)||{};t=i.iconName||t,e=i.prefix||e}if(t&&e&&xt[e]&&xt[e][t]){var o=xt[e][t];return r(Tt(o))}Vn(t,e),r(f(f({},Kn),{},{icon:d.showMissingIcons&&t?D("missingIconAbstract")||{}:{}}))})}var de=function(){},_t=d.measurePerformance&&Z&&Z.mark&&Z.measure?Z:{mark:de,measure:de},G='FA "7.0.1"',Qn=function(e){return _t.mark("".concat(G," ").concat(e," begins")),function(){return xa(e)}},xa=function(e){_t.mark("".concat(G," ").concat(e," ends")),_t.measure("".concat(G," ").concat(e),"".concat(G," ").concat(e," begins"),"".concat(G," ").concat(e," ends"))},Xt={begin:Qn,end:xa},at=function(){};function me(t){var e=t.getAttribute?t.getAttribute(L):null;return typeof e=="string"}function Zn(t){var e=t.getAttribute?t.getAttribute(Rt):null,a=t.getAttribute?t.getAttribute(zt):null;return e&&a}function ti(t){return t&&t.classList&&t.classList.contains&&t.classList.contains(d.replacementClass)}function ei(){if(d.autoReplaceSvg===!0)return rt.replace;var t=rt[d.autoReplaceSvg];return t||rt.replace}function ai(t){return p.createElementNS("http://www.w3.org/2000/svg",t)}function ri(t){return p.createElement(t)}function wa(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=e.ceFn,r=a===void 0?t.tag==="svg"?ai:ri:a;if(typeof t=="string")return p.createTextNode(t);var n=r(t.tag);Object.keys(t.attributes||[]).forEach(function(o){n.setAttribute(o,t.attributes[o])});var i=t.children||[];return i.forEach(function(o){n.appendChild(wa(o,{ceFn:r}))}),n}function ni(t){var e=" ".concat(t.outerHTML," ");return e="".concat(e,"Font Awesome fontawesome.com "),e}var rt={replace:function(e){var a=e[0];if(a.parentNode)if(e[1].forEach(function(n){a.parentNode.insertBefore(wa(n),a)}),a.getAttribute(L)===null&&d.keepOriginalSource){var r=p.createComment(ni(a));a.parentNode.replaceChild(r,a)}else a.remove()},nest:function(e){var a=e[0],r=e[1];if(~Yt(a).indexOf(d.replacementClass))return rt.replace(e);var n=new RegExp("".concat(d.cssPrefix,"-.*"));if(delete r[0].attributes.id,r[0].attributes.class){var i=r[0].attributes.class.split(" ").reduce(function(s,l){return l===d.replacementClass||l.match(n)?s.toSvg.push(l):s.toNode.push(l),s},{toNode:[],toSvg:[]});r[0].attributes.class=i.toSvg.join(" "),i.toNode.length===0?a.removeAttribute("class"):a.setAttribute("class",i.toNode.join(" "))}var o=r.map(function(s){return Q(s)}).join(`
`);a.setAttribute(L,""),a.innerHTML=o}};function he(t){t()}function ka(t,e){var a=typeof e=="function"?e:at;if(t.length===0)a();else{var r=he;d.mutateApproach===sn&&(r=N.requestAnimationFrame||he),r(function(){var n=ei(),i=Xt.begin("mutate");t.map(n),i(),a()})}}var Jt=!1;function Sa(){Jt=!0}function Dt(){Jt=!1}var ot=null;function ge(t){if(Zt&&d.observeMutations){var e=t.treeCallback,a=e===void 0?at:e,r=t.nodeCallback,n=r===void 0?at:r,i=t.pseudoElementsCallback,o=i===void 0?at:i,s=t.observeMutationsRoot,l=s===void 0?p:s;ot=new Zt(function(c){if(!Jt){var m=_();H(c).forEach(function(u){if(u.type==="childList"&&u.addedNodes.length>0&&!me(u.addedNodes[0])&&(d.searchPseudoElements&&o(u.target),a(u.target)),u.type==="attributes"&&u.target.parentNode&&d.searchPseudoElements&&o([u.target],!0),u.type==="attributes"&&me(u.target)&&~mn.indexOf(u.attributeName))if(u.attributeName==="class"&&Zn(u.target)){var v=ut(Yt(u.target)),h=v.prefix,y=v.iconName;u.target.setAttribute(Rt,h||m),y&&u.target.setAttribute(zt,y)}else ti(u.target)&&n(u.target)})}}),T&&ot.observe(l,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function ii(){ot&&ot.disconnect()}function oi(t){var e=t.getAttribute("style"),a=[];return e&&(a=e.split(";").reduce(function(r,n){var i=n.split(":"),o=i[0],s=i.slice(1);return o&&s.length>0&&(r[o]=s.join(":").trim()),r},{})),a}function si(t){var e=t.getAttribute("data-prefix"),a=t.getAttribute("data-icon"),r=t.innerText!==void 0?t.innerText.trim():"",n=ut(Yt(t));return n.prefix||(n.prefix=_()),e&&a&&(n.prefix=e,n.iconName=a),n.iconName&&n.prefix||(n.prefix&&r.length>0&&(n.iconName=On(n.prefix,t.innerText)||Ht(n.prefix,fa(t.innerText))),!n.iconName&&d.autoFetchSvg&&t.firstChild&&t.firstChild.nodeType===Node.TEXT_NODE&&(n.iconName=t.firstChild.data)),n}function li(t){var e=H(t.attributes).reduce(function(a,r){return a.name!=="class"&&a.name!=="style"&&(a[r.name]=r.value),a},{});return e}function fi(){return{iconName:null,prefix:null,transform:P,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function ve(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},a=si(t),r=a.iconName,n=a.prefix,i=a.rest,o=li(t),s=jt("parseNodeAttributes",{},t),l=e.styleParser?oi(t):[];return f({iconName:r,prefix:n,transform:P,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:l,attributes:o}},s)}var ci=I.styles;function Aa(t){var e=d.autoReplaceSvg==="nest"?ve(t,{styleParser:!1}):ve(t);return~e.extra.classes.indexOf(ra)?D("generateLayersText",t,e):D("generateSvgReplacementMutation",t,e)}function ui(){return[].concat(C(qe),C(Ke))}function pe(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!T)return Promise.resolve();var a=p.documentElement.classList,r=function(u){return a.add("".concat(ae,"-").concat(u))},n=function(u){return a.remove("".concat(ae,"-").concat(u))},i=d.autoFetchSvg?ui():_e.concat(Object.keys(ci));i.includes("fa")||i.push("fa");var o=[".".concat(ra,":not([").concat(L,"])")].concat(i.map(function(m){return".".concat(m,":not([").concat(L,"])")})).join(", ");if(o.length===0)return Promise.resolve();var s=[];try{s=H(t.querySelectorAll(o))}catch{}if(s.length>0)r("pending"),n("complete");else return Promise.resolve();var l=Xt.begin("onTree"),c=s.reduce(function(m,u){try{var v=Aa(u);v&&m.push(v)}catch(h){ea||h.name==="MissingIcon"&&console.error(h)}return m},[]);return new Promise(function(m,u){Promise.all(c).then(function(v){ka(v,function(){r("active"),r("complete"),n("pending"),typeof e=="function"&&e(),l(),m()})}).catch(function(v){l(),u(v)})})}function di(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;Aa(t).then(function(a){a&&ka([a],e)})}function mi(t){return function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=(e||{}).icon?e:Ot(e||{}),n=a.mask;return n&&(n=(n||{}).icon?n:Ot(n||{})),t(r,f(f({},a),{},{mask:n}))}}var hi=function(e){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=a.transform,n=r===void 0?P:r,i=a.symbol,o=i===void 0?!1:i,s=a.mask,l=s===void 0?null:s,c=a.maskId,m=c===void 0?null:c,u=a.classes,v=u===void 0?[]:u,h=a.attributes,y=h===void 0?{}:h,b=a.styles,k=b===void 0?{}:b;if(e){var x=e.prefix,S=e.iconName,E=e.icon;return dt(f({type:"icon"},e),function(){return R("beforeDOMElementCreation",{iconDefinition:e,params:a}),Gt({icons:{main:Tt(E),mask:l?Tt(l.icon):{found:!1,width:null,height:null,icon:{}}},prefix:x,iconName:S,transform:f(f({},P),n),symbol:o,maskId:m,extra:{attributes:y,styles:k,classes:v}})})}},gi={mixout:function(){return{icon:mi(hi)}},hooks:function(){return{mutationObserverCallbacks:function(a){return a.treeCallback=pe,a.nodeCallback=di,a}}},provides:function(e){e.i2svg=function(a){var r=a.node,n=r===void 0?p:r,i=a.callback,o=i===void 0?function(){}:i;return pe(n,o)},e.generateSvgReplacementMutation=function(a,r){var n=r.iconName,i=r.prefix,o=r.transform,s=r.symbol,l=r.mask,c=r.maskId,m=r.extra;return new Promise(function(u,v){Promise.all([Nt(n,i),l.iconName?Nt(l.iconName,l.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(h){var y=lt(h,2),b=y[0],k=y[1];u([a,Gt({icons:{main:b,mask:k},prefix:i,iconName:n,transform:o,symbol:s,maskId:c,extra:m,watchable:!0})])}).catch(v)})},e.generateAbstractIcon=function(a){var r=a.children,n=a.attributes,i=a.main,o=a.transform,s=a.styles,l=ft(s);l.length>0&&(n.style=l);var c;return Ut(o)&&(c=D("generateAbstractTransformGrouping",{main:i,transform:o,containerWidth:i.width,iconWidth:i.width})),r.push(c||i.icon),{children:r,attributes:n}}}},vi={mixout:function(){return{layer:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=r.classes,i=n===void 0?[]:n;return dt({type:"layer"},function(){R("beforeDOMElementCreation",{assembler:a,params:r});var o=[];return a(function(s){Array.isArray(s)?s.map(function(l){o=o.concat(l.abstract)}):o=o.concat(s.abstract)}),[{tag:"span",attributes:{class:["".concat(d.cssPrefix,"-layers")].concat(C(i)).join(" ")},children:o}]})}}}},pi={mixout:function(){return{counter:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};r.title;var n=r.classes,i=n===void 0?[]:n,o=r.attributes,s=o===void 0?{}:o,l=r.styles,c=l===void 0?{}:l;return dt({type:"counter",content:a},function(){return R("beforeDOMElementCreation",{content:a,params:r}),qn({content:a.toString(),extra:{attributes:s,styles:c,classes:["".concat(d.cssPrefix,"-layers-counter")].concat(C(i))}})})}}}},bi={mixout:function(){return{text:function(a){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=r.transform,i=n===void 0?P:n,o=r.classes,s=o===void 0?[]:o,l=r.attributes,c=l===void 0?{}:l,m=r.styles,u=m===void 0?{}:m;return dt({type:"text",content:a},function(){return R("beforeDOMElementCreation",{content:a,params:r}),ue({content:a,transform:f(f({},P),i),extra:{attributes:c,styles:u,classes:["".concat(d.cssPrefix,"-layers-text")].concat(C(s))}})})}}},provides:function(e){e.generateLayersText=function(a,r){var n=r.transform,i=r.extra,o=null,s=null;if(Te){var l=parseInt(getComputedStyle(a).fontSize,10),c=a.getBoundingClientRect();o=c.width/l,s=c.height/l}return Promise.resolve([a,ue({content:a.innerHTML,width:o,height:s,transform:n,extra:i,watchable:!0})])}}},Ea=new RegExp('"',"ug"),be=[1105920,1112319],ye=f(f(f(f({},{FontAwesome:{normal:"fas",400:"fas"}}),ir),nn),hr),Mt=Object.keys(ye).reduce(function(t,e){return t[e.toLowerCase()]=ye[e],t},{}),yi=Object.keys(Mt).reduce(function(t,e){var a=Mt[e];return t[e]=a[900]||C(Object.entries(a))[0][1],t},{});function xi(t){var e=t.replace(Ea,"");return fa(C(e)[0]||"")}function wi(t){var e=t.getPropertyValue("font-feature-settings").includes("ss01"),a=t.getPropertyValue("content"),r=a.replace(Ea,""),n=r.codePointAt(0),i=n>=be[0]&&n<=be[1],o=r.length===2?r[0]===r[1]:!1;return i||o||e}function ki(t,e){var a=t.replace(/^['"]|['"]$/g,"").toLowerCase(),r=parseInt(e),n=isNaN(r)?"normal":r;return(Mt[a]||{})[n]||yi[a]}function xe(t,e){var a="".concat(on).concat(e.replace(":","-"));return new Promise(function(r,n){if(t.getAttribute(a)!==null)return r();var i=H(t.children),o=i.filter(function(mt){return mt.getAttribute(Et)===e})[0],s=N.getComputedStyle(t,e),l=s.getPropertyValue("font-family"),c=l.match(un),m=s.getPropertyValue("font-weight"),u=s.getPropertyValue("content");if(o&&!c)return t.removeChild(o),r();if(c&&u!=="none"&&u!==""){var v=s.getPropertyValue("content"),h=ki(l,m),y=xi(v),b=c[0].startsWith("FontAwesome"),k=wi(s),x=Ht(h,y),S=x;if(b){var E=Tn(y);E.iconName&&E.prefix&&(x=E.iconName,h=E.prefix)}if(x&&!k&&(!o||o.getAttribute(Rt)!==h||o.getAttribute(zt)!==S)){t.setAttribute(a,S),o&&t.removeChild(o);var z=fi(),F=z.extra;F.attributes[Et]=e,Nt(x,h).then(function(mt){var Ia=Gt(f(f({},z),{},{icons:{main:mt,mask:ba()},prefix:h,iconName:S,extra:F,watchable:!0})),ht=p.createElementNS("http://www.w3.org/2000/svg","svg");e==="::before"?t.insertBefore(ht,t.firstChild):t.appendChild(ht),ht.outerHTML=Ia.map(function(Ca){return Q(Ca)}).join(`
`),t.removeAttribute(a),r()}).catch(n)}else r()}else r()})}function Si(t){return Promise.all([xe(t,"::before"),xe(t,"::after")])}function Ai(t){return t.parentNode!==document.head&&!~ln.indexOf(t.tagName.toUpperCase())&&!t.getAttribute(Et)&&(!t.parentNode||t.parentNode.tagName!=="svg")}var Ei=function(e){return!!e&&ta.some(function(a){return e.includes(a)})},Ii=function(e){if(!e)return[];var a=new Set,r=e.split(/,(?![^()]*\))/).map(function(l){return l.trim()});r=r.flatMap(function(l){return l.includes("(")?l:l.split(",").map(function(c){return c.trim()})});var n=et(r),i;try{for(n.s();!(i=n.n()).done;){var o=i.value;if(Ei(o)){var s=ta.reduce(function(l,c){return l.replace(c,"")},o);s!==""&&s!=="*"&&a.add(s)}}}catch(l){n.e(l)}finally{n.f()}return a};function we(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(T){var a;if(e)a=t;else if(d.searchPseudoElementsFullScan)a=t.querySelectorAll("*");else{var r=new Set,n=et(document.styleSheets),i;try{for(n.s();!(i=n.n()).done;){var o=i.value;try{var s=et(o.cssRules),l;try{for(s.s();!(l=s.n()).done;){var c=l.value,m=Ii(c.selectorText),u=et(m),v;try{for(u.s();!(v=u.n()).done;){var h=v.value;r.add(h)}}catch(b){u.e(b)}finally{u.f()}}}catch(b){s.e(b)}finally{s.f()}}catch(b){d.searchPseudoElementsWarnings&&console.warn("Font Awesome: cannot parse stylesheet: ".concat(o.href," (").concat(b.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(b){n.e(b)}finally{n.f()}if(!r.size)return;var y=Array.from(r).join(", ");try{a=t.querySelectorAll(y)}catch{}}return new Promise(function(b,k){var x=H(a).filter(Ai).map(Si),S=Xt.begin("searchPseudoElements");Sa(),Promise.all(x).then(function(){S(),Dt(),b()}).catch(function(){S(),Dt(),k()})})}}var Ci={hooks:function(){return{mutationObserverCallbacks:function(a){return a.pseudoElementsCallback=we,a}}},provides:function(e){e.pseudoElements2svg=function(a){var r=a.node,n=r===void 0?p:r;d.searchPseudoElements&&we(n)}}},ke=!1,Pi={mixout:function(){return{dom:{unwatch:function(){Sa(),ke=!0}}}},hooks:function(){return{bootstrap:function(){ge(jt("mutationObserverCallbacks",{}))},noAuto:function(){ii()},watch:function(a){var r=a.observeMutationsRoot;ke?Dt():ge(jt("mutationObserverCallbacks",{observeMutationsRoot:r}))}}}},Se=function(e){var a={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return e.toLowerCase().split(" ").reduce(function(r,n){var i=n.toLowerCase().split("-"),o=i[0],s=i.slice(1).join("-");if(o&&s==="h")return r.flipX=!0,r;if(o&&s==="v")return r.flipY=!0,r;if(s=parseFloat(s),isNaN(s))return r;switch(o){case"grow":r.size=r.size+s;break;case"shrink":r.size=r.size-s;break;case"left":r.x=r.x-s;break;case"right":r.x=r.x+s;break;case"up":r.y=r.y-s;break;case"down":r.y=r.y+s;break;case"rotate":r.rotate=r.rotate+s;break}return r},a)},Fi={mixout:function(){return{parse:{transform:function(a){return Se(a)}}}},hooks:function(){return{parseNodeAttributes:function(a,r){var n=r.getAttribute("data-fa-transform");return n&&(a.transform=Se(n)),a}}},provides:function(e){e.generateAbstractTransformGrouping=function(a){var r=a.main,n=a.transform,i=a.containerWidth,o=a.iconWidth,s={transform:"translate(".concat(i/2," 256)")},l="translate(".concat(n.x*32,", ").concat(n.y*32,") "),c="scale(".concat(n.size/16*(n.flipX?-1:1),", ").concat(n.size/16*(n.flipY?-1:1),") "),m="rotate(".concat(n.rotate," 0 0)"),u={transform:"".concat(l," ").concat(c," ").concat(m)},v={transform:"translate(".concat(o/2*-1," -256)")},h={outer:s,inner:u,path:v};return{tag:"g",attributes:f({},h.outer),children:[{tag:"g",attributes:f({},h.inner),children:[{tag:r.icon.tag,children:r.icon.children,attributes:f(f({},r.icon.attributes),h.path)}]}]}}}},wt={x:0,y:0,width:"100%",height:"100%"};function Ae(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return t.attributes&&(t.attributes.fill||e)&&(t.attributes.fill="black"),t}function ji(t){return t.tag==="g"?t.children:[t]}var Oi={hooks:function(){return{parseNodeAttributes:function(a,r){var n=r.getAttribute("data-fa-mask"),i=n?ut(n.split(" ").map(function(o){return o.trim()})):ba();return i.prefix||(i.prefix=_()),a.mask=i,a.maskId=r.getAttribute("data-fa-mask-id"),a}}},provides:function(e){e.generateAbstractMask=function(a){var r=a.children,n=a.attributes,i=a.main,o=a.mask,s=a.maskId,l=a.transform,c=i.width,m=i.icon,u=o.width,v=o.icon,h=kn({transform:l,containerWidth:u,iconWidth:c}),y={tag:"rect",attributes:f(f({},wt),{},{fill:"white"})},b=m.children?{children:m.children.map(Ae)}:{},k={tag:"g",attributes:f({},h.inner),children:[Ae(f({tag:m.tag,attributes:f(f({},m.attributes),h.path)},b))]},x={tag:"g",attributes:f({},h.outer),children:[k]},S="mask-".concat(s||ne()),E="clip-".concat(s||ne()),z={tag:"mask",attributes:f(f({},wt),{},{id:S,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[y,x]},F={tag:"defs",children:[{tag:"clipPath",attributes:{id:E},children:ji(v)},z]};return r.push(F,{tag:"rect",attributes:f({fill:"currentColor","clip-path":"url(#".concat(E,")"),mask:"url(#".concat(S,")")},wt)}),{children:r,attributes:n}}}},Ti={provides:function(e){var a=!1;N.matchMedia&&(a=N.matchMedia("(prefers-reduced-motion: reduce)").matches),e.missingIconAbstract=function(){var r=[],n={fill:"currentColor"},i={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};r.push({tag:"path",attributes:f(f({},n),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});var o=f(f({},i),{},{attributeName:"opacity"}),s={tag:"circle",attributes:f(f({},n),{},{cx:"256",cy:"364",r:"28"}),children:[]};return a||s.children.push({tag:"animate",attributes:f(f({},i),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:f(f({},o),{},{values:"1;0;1;1;0;1;"})}),r.push(s),r.push({tag:"path",attributes:f(f({},n),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:a?[]:[{tag:"animate",attributes:f(f({},o),{},{values:"1;0;0;0;0;1;"})}]}),a||r.push({tag:"path",attributes:f(f({},n),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:f(f({},o),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:r}}}},Ni={hooks:function(){return{parseNodeAttributes:function(a,r){var n=r.getAttribute("data-fa-symbol"),i=n===null?!1:n===""?!0:n;return a.symbol=i,a}}}},_i=[En,gi,vi,pi,bi,Ci,Pi,Fi,Oi,Ti,Ni];Wn(_i,{mixoutsTo:A});A.noAuto;A.config;var Di=A.library,Ee=A.dom;A.parse;A.findIconDefinition;A.toHtml;A.icon;A.layer;A.text;A.counter;/*!
 * Font Awesome Free 7.0.1 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2025 Fonticons, Inc.
 */var Mi={prefix:"fab",iconName:"github",icon:[512,512,[],"f09b","M173.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM252.8 8c-138.7 0-244.8 105.3-244.8 244 0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1 100-33.2 167.8-128.1 167.8-239 0-138.7-112.5-244-251.2-244zM105.2 352.9c-1.3 1-1 3.3 .7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3 .3 2.9 2.3 3.9 1.6 1 3.6 .7 4.3-.7 .7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3 .7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3 .7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9s4.3 3.3 5.6 2.3c1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"]};Di.add(Mi);class $i extends st{static styles=Ie`
    :host {
      margin-top: 1em;
      padding: 1em;
      background-color: #2d3142;
      text-align: center;
    }
    .fa-icon {
      /* Style untuk ikon, misalnya ukuran */
      width: 1em;
      height: 1em;
      vertical-align: -0.125em;
    }
  `;render(){return M`
      <footer>
        <h4>
          Build by
          <a target="_blank" href="https://github.com/">
            ${Ee.svg("github")}
          </a>
          RenzWay. Made with 💗
        </h4>
      </footer>
    `}updated(){Ee.i2svg()}}customElements.define("footer-bar",$i);class Li extends st{static properties={transactions:{type:Array}};constructor(){super(),this.transactions=[],this._chart=null}createRenderRoot(){return this}firstUpdated(){this.loadTransactions(),this._initChart(),window.addEventListener("transactionAdded",()=>{this.loadTransactions()})}disconnectedCallback(){super.disconnectedCallback(),this._chart&&(this._chart.destroy(),this._chart=null),window.removeEventListener("transactionAdded",this.loadTransactions)}loadTransactions(){const e=localStorage.getItem("data");this.transactions=JSON.parse(e||"[]"),this._chart&&this._updateChart()}_aggregateByCategory(e=[]){const a={};return e.filter(r=>r.jenis==="pengeluaran").forEach(r=>{const n=Number(r.gaji??0),i=r.kategori??"Umum";a[i]=(a[i]||0)+n}),a}_initChart(){const e=this.querySelector("canvas");if(!e)return;const a=this._aggregateByCategory(this.transactions),r=Object.keys(a),n=Object.values(a);r.length===0&&(r.push("Belum ada data"),n.push(1)),this._chart=new Ce(e,{type:"bar",data:{labels:r,datasets:[{label:"Pengeluaran per Kategori",data:n,backgroundColor:["#FF6384","#36A2EB","#FFCE56","#4BC0C0","#9966FF","#FF9F40","#E7E9ED"]}]},options:{responsive:!0,maintainAspectRatio:!1,transitions:!0,plugins:{legend:{display:!1},tooltip:{callbacks:{label:i=>i.label==="Belum ada data"?"Tambahkan transaksi pertama Anda":`${i.label}: ${Number(i.raw).toLocaleString("id-ID",{style:"currency",currency:"IDR"})}`}}},scales:{y:{beginAtZero:!0,ticks:{callback:function(i){return i===1&&r[0]==="Belum ada data"?"":new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",notation:"compact"}).format(i)}}}}}})}_updateChart(){if(!this._chart){this._initChart();return}const e=this._aggregateByCategory(this.transactions);let a=Object.keys(e),r=Object.values(e);a.length===0&&(a=["Belum ada data"],r=[1]),this._chart.data.labels=a,this._chart.data.datasets[0].data=r,this._chart.update()}render(){return M`
      <section class="conta">
        <header>
          <h3>Statistik Pengeluaran</h3>
          <p class="text-muted">Pengeluaran berdasarkan kategori</p>
        </header>

        <div><canvas class="canva"></canvas></div>
      </section>
    `}}customElements.define("chart-mini",Li);class Ri extends st{static properties={transactions:{type:Array}};static styles=Ie`
    :host {
      display: block;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto,
        "Helvetica Neue", Arial;
      color: #e6eef8;
      width: 100%;
    }

    .card {
      background: #20232a;
      border-radius: 12px;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.45);
      padding: 16px;
      overflow: hidden;
      width: 100%;
      max-width: 600px;
      margin: auto;
      box-sizing: border-box;
    }

    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
    }
    h3 {
      margin: 0;
      font-size: 1.2rem;
      color: #fff;
    }
    .sub {
      color: #aab8d6;
      font-size: 0.9rem;
    }

    .chart-wrap {
      width: 100%;
      height: 250px;
      margin-bottom: 12px;
    }
    canvas {
      width: 100% !important;
      height: 100% !important;
      display: block;
    }

    .list {
      max-height: 300px;
      overflow: auto;
      border-top: 1px solid rgba(255, 255, 255, 0.04);
      padding-top: 10px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      color: #cbd9f2;
      font-size: 0.95rem;
    }
    thead th {
      text-align: left;
      padding: 6px 4px;
      font-size: 0.8rem;
      color: #9fb1e0;
      position: sticky;
      top: 0;
      background: linear-gradient(
        180deg,
        rgba(32, 35, 42, 0.85),
        rgba(32, 35, 42, 0.85)
      );
      z-index: 1;
    }
    tbody td {
      padding: 8px 4px;
      border-bottom: 1px dashed rgba(255, 255, 255, 0.03);
    }
    .amount {
      font-weight: 700;
      color: #fff;
      text-align: right;
    }
    .income {
      color: #4dc0b5;
    }
    .expense {
      color: #ff6384;
    }
    .muted {
      color: #98a8cc;
      font-size: 0.85rem;
      text-align: center;
    }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: #98a8cc;
    }

    .empty-state h4 {
      margin: 0 0 8px 0;
      color: #aab8d6;
    }

    .empty-state p {
      margin: 0;
      font-size: 0.9rem;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
      .chart-wrap {
        height: 200px;
      }
      table {
        font-size: 0.88rem;
      }
      thead th {
        font-size: 0.75rem;
      }
      .card {
        max-width: 100%;
        padding: 12px;
      }
    }

    @media (max-width: 480px) {
      .card {
        max-width: 300px !important;
      }
      .chart-wrap {
        height: 180px;
        max-width: 300px;
      }
      table {
        font-size: 0.85rem;
      }
      header {
        flex-direction: column;
        align-items: flex-start;
      }
      .sub {
        font-size: 0.8rem;
      }
    }
  `;constructor(){super(),this.transactions=[],this._chart=null}connectedCallback(){super.connectedCallback(),this.loadTransactions(),window.addEventListener("transactionAdded",this.handleTransactionUpdate.bind(this))}disconnectedCallback(){super.disconnectedCallback(),this._chart&&(this._chart.destroy(),this._chart=null),window.removeEventListener("transactionAdded",this.handleTransactionUpdate)}handleTransactionUpdate(){this.loadTransactions()}loadTransactions(){const e=localStorage.getItem("data");this.transactions=JSON.parse(e||"[]"),this.requestUpdate()}firstUpdated(){this._initChart()}updated(e){e.has("transactions")&&this._updateChart()}_aggregateByCategory(e=[]){const a={};return e.forEach(r=>{const n=Number(r.gaji??0),i=r.kategori??"Umum";a[i]=(a[i]||0)+n}),a}_initChart(){const e=this.renderRoot.querySelector("canvas");if(!e)return;const a=this._aggregateByCategory(this.transactions),r=Object.keys(a),n=Object.values(a);r.length===0&&(r.push("Belum ada transaksi"),n.push(0)),this._chart=new Ce(e,{type:"doughnut",data:{labels:r,datasets:[{data:n,backgroundColor:["#4DC0B5","#36A2EB","#FF6384","#FFCE56","#9966FF","#6C7A89","#17a2b8"],borderWidth:0}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom",labels:{color:"#cbd9f2",filter:function(i){return i.text!=="Belum ada transaksi"}}},tooltip:{callbacks:{label:i=>i.label==="Belum ada transaksi"?"Tambahkan transaksi pertama Anda":`${i.label}: ${Number(i.raw).toLocaleString("id-ID",{style:"currency",currency:"IDR"})}`}}}}})}_updateChart(){if(!this._chart){this._initChart();return}const e=this._aggregateByCategory(this.transactions);let a=Object.keys(e),r=Object.values(e);a.length===0&&(a=["Belum ada transaksi"],r=[0]),this._chart.data.labels=a,this._chart.data.datasets[0].data=r,this._chart.update()}_fmtCurrency(e){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(e)}_fmtDateWithDay(e){if(!e)return"-";const a=new Date(e),r=new Intl.DateTimeFormat("id-ID",{weekday:"long"}).format(a),n=a.toLocaleDateString("id-ID");return`${r}, ${n}`}render(){const e=Array.isArray(this.transactions)?this.transactions:[];return M`
      <div class="card">
        <header>
          <div>
            <h3>Riwayat Transaksi</h3>
            <div class="sub">Ringkasan & daftar terakhir</div>
          </div>
          <div class="sub">${e.length} transaksi</div>
        </header>

        ${e.length===0?M`<div class="empty-state">
              <h4>📊 Belum ada data</h4>
              <p>
                Mulai catat transaksi pertama Anda untuk melihat statistik dan
                riwayat
              </p>
            </div>`:M`
              <div class="chart-wrap">
                <canvas></canvas>
              </div>

              <div class="list">
                <table>
                  <thead>
                    <tr>
                      <th>Tanggal</th>
                      <th>Jenis</th>
                      <th>Kategori</th>
                      <th>Jumlah</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${e.slice().reverse().slice(0,10).map(a=>M`<tr>
                          <td>${this._fmtDateWithDay(a.tanggal)}</td>
                          <td>
                            <span
                              class="${a.jenis==="pemasukan"?"income":"expense"}"
                            >
                              ${a.jenis==="pemasukan"?"📈":"📉"}
                              ${a.jenis}
                            </span>
                          </td>
                          <td>${a.kategori}</td>
                          <td
                            class="amount ${a.jenis==="pemasukan"?"income":"expense"}"
                          >
                            ${a.jenis==="pemasukan"?"+":"-"}${this._fmtCurrency(Math.abs(a.gaji))}
                          </td>
                        </tr>`)}
                  </tbody>
                </table>
              </div>
            `}
      </div>
    `}}customElements.define("transaction-history",Ri);document.addEventListener("DOMContentLoaded",()=>{const t=document.querySelector("transaction-history");if(t){const a=localStorage.getItem("data"),r=JSON.parse(a||"[]");t.transactions=r}const e=document.querySelector("chart-mini");if(e){const a=localStorage.getItem("data"),r=JSON.parse(a||"[]");e.transactions=r}});class zi{constructor(){this.transactions=[],this.init()}init(){this.loadTransactions(),this.setupEventListeners(),this.updateHeaderSummary(),this.initializeComponents()}loadTransactions(){const e=localStorage.getItem("data");this.transactions=JSON.parse(e||"[]")}setupEventListeners(){window.addEventListener("transactionAdded",()=>{this.loadTransactions(),this.updateHeaderSummary()})}getCurrentMonthTransactions(){const e=new Date,a=e.getMonth(),r=e.getFullYear();return this.transactions.filter(n=>{const i=new Date(n.tanggal);return i.getMonth()===a&&i.getFullYear()===r})}calculateMonthlySummary(){const e=this.getCurrentMonthTransactions();let a=0,r=0;return e.forEach(n=>{const i=Number(n.gaji||0);n.jenis==="pemasukan"?a+=i:r+=i}),{totalIncome:a,totalExpense:r,balance:a-r,transactionCount:e.length}}formatCurrency(e){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(e)}updateHeaderSummary(){const e=this.calculateMonthlySummary(),a=document.querySelectorAll(".conta h3");a[0]&&(a[0].textContent=this.formatCurrency(e.totalIncome),a[0].className="current-in text-success"),a[1]&&(a[1].textContent=this.formatCurrency(e.totalExpense),a[1].className="current-in text-danger"),a[2]&&(a[2].textContent=this.formatCurrency(e.balance),a[2].className=e.balance>=0?"text-success":"text-danger");const r=new Date().toLocaleDateString("id-ID",{month:"long",year:"numeric"});document.querySelectorAll(".conta p").forEach(i=>{i.textContent=r}),console.log("Header updated with monthly summary:",e)}initializeComponents(){const e=document.querySelector("transaction-history");e&&(e.transactions=this.transactions);const a=document.querySelector("chart-mini");a&&(a.transactions=this.transactions)}getTopCategories(e="pengeluaran",a=3){const r=this.getCurrentMonthTransactions().filter(i=>i.jenis===e),n={};return r.forEach(i=>{const o=i.kategori||"Lainnya";n[o]=(n[o]||0)+Number(i.gaji||0)}),Object.entries(n).sort((i,o)=>o[1]-i[1]).slice(0,a)}getDailyAverage(){const e=this.calculateMonthlySummary(),a=new Date,r=new Date(a.getFullYear(),a.getMonth()+1,0).getDate(),n=a.getDate();return{incomePerDay:e.totalIncome/n,expensePerDay:e.totalExpense/n,projectedMonthlyIncome:e.totalIncome/n*r,projectedMonthlyExpense:e.totalExpense/n*r}}}document.addEventListener("DOMContentLoaded",()=>{const t=new zi;window.homeManager=t});
