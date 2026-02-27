import{c as g}from"./_commonjsHelpers-Cpj98o6Y.js";function K(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)n.hasOwnProperty(r)&&(e[r]=n[r])}return e}function R(e,t){return Array(t+1).join(e)}function F(e){return e.replace(/^\n*/,"")}function I(e){for(var t=e.length;t>0&&e[t-1]===`
`;)t--;return e.substring(0,t)}function H(e){return I(F(e))}var Q=["ADDRESS","ARTICLE","ASIDE","AUDIO","BLOCKQUOTE","BODY","CANVAS","CENTER","DD","DIR","DIV","DL","DT","FIELDSET","FIGCAPTION","FIGURE","FOOTER","FORM","FRAMESET","H1","H2","H3","H4","H5","H6","HEADER","HGROUP","HR","HTML","ISINDEX","LI","MAIN","MENU","NAV","NOFRAMES","NOSCRIPT","OL","OUTPUT","P","PRE","SECTION","TABLE","TBODY","TD","TFOOT","TH","THEAD","TR","UL"];function S(e){return N(e,Q)}var $=["AREA","BASE","BR","COL","COMMAND","EMBED","HR","IMG","INPUT","KEYGEN","LINK","META","PARAM","SOURCE","TRACK","WBR"];function U(e){return N(e,$)}function Z(e){return _(e,$)}var j=["A","TABLE","THEAD","TBODY","TFOOT","TH","TD","IFRAME","SCRIPT","AUDIO","VIDEO"];function J(e){return N(e,j)}function ee(e){return _(e,j)}function N(e,t){return t.indexOf(e.nodeName)>=0}function _(e,t){return e.getElementsByTagName&&t.some(function(n){return e.getElementsByTagName(n).length})}var m={};m.paragraph={filter:"p",replacement:function(e){return`

`+e+`

`}};m.lineBreak={filter:"br",replacement:function(e,t,n){return n.br+`
`}};m.heading={filter:["h1","h2","h3","h4","h5","h6"],replacement:function(e,t,n){var r=Number(t.nodeName.charAt(1));if(n.headingStyle==="setext"&&r<3){var i=R(r===1?"=":"-",e.length);return`

`+e+`
`+i+`

`}else return`

`+R("#",r)+" "+e+`

`}};m.blockquote={filter:"blockquote",replacement:function(e){return e=H(e).replace(/^/gm,"> "),`

`+e+`

`}};m.list={filter:["ul","ol"],replacement:function(e,t){var n=t.parentNode;return n.nodeName==="LI"&&n.lastElementChild===t?`
`+e:`

`+e+`

`}};m.listItem={filter:"li",replacement:function(e,t,n){var r=n.bulletListMarker+"   ",i=t.parentNode;if(i.nodeName==="OL"){var o=i.getAttribute("start"),c=Array.prototype.indexOf.call(i.children,t);r=(o?Number(o)+c:c+1)+".  "}var d=/\n$/.test(e);return e=H(e)+(d?`
`:""),e=e.replace(/\n/gm,`
`+" ".repeat(r.length)),r+e+(t.nextSibling?`
`:"")}};m.indentedCodeBlock={filter:function(e,t){return t.codeBlockStyle==="indented"&&e.nodeName==="PRE"&&e.firstChild&&e.firstChild.nodeName==="CODE"},replacement:function(e,t,n){return`

    `+t.firstChild.textContent.replace(/\n/g,`
    `)+`

`}};m.fencedCodeBlock={filter:function(e,t){return t.codeBlockStyle==="fenced"&&e.nodeName==="PRE"&&e.firstChild&&e.firstChild.nodeName==="CODE"},replacement:function(e,t,n){for(var r=t.firstChild.getAttribute("class")||"",i=(r.match(/language-(\S+)/)||[null,""])[1],o=t.firstChild.textContent,c=n.fence.charAt(0),d=3,s=new RegExp("^"+c+"{3,}","gm"),a;a=s.exec(o);)a[0].length>=d&&(d=a[0].length+1);var l=R(c,d);return`

`+l+i+`
`+o.replace(/\n$/,"")+`
`+l+`

`}};m.horizontalRule={filter:"hr",replacement:function(e,t,n){return`

`+n.hr+`

`}};m.inlineLink={filter:function(e,t){return t.linkStyle==="inlined"&&e.nodeName==="A"&&e.getAttribute("href")},replacement:function(e,t){var n=t.getAttribute("href");n&&(n=n.replace(/([()])/g,"\\$1"));var r=y(t.getAttribute("title"));return r&&(r=' "'+r.replace(/"/g,'\\"')+'"'),"["+e+"]("+n+r+")"}};m.referenceLink={filter:function(e,t){return t.linkStyle==="referenced"&&e.nodeName==="A"&&e.getAttribute("href")},replacement:function(e,t,n){var r=t.getAttribute("href"),i=y(t.getAttribute("title"));i&&(i=' "'+i+'"');var o,c;switch(n.linkReferenceStyle){case"collapsed":o="["+e+"][]",c="["+e+"]: "+r+i;break;case"shortcut":o="["+e+"]",c="["+e+"]: "+r+i;break;default:var d=this.references.length+1;o="["+e+"]["+d+"]",c="["+d+"]: "+r+i}return this.references.push(c),o},references:[],append:function(e){var t="";return this.references.length&&(t=`

`+this.references.join(`
`)+`

`,this.references=[]),t}};m.emphasis={filter:["em","i"],replacement:function(e,t,n){return e.trim()?n.emDelimiter+e+n.emDelimiter:""}};m.strong={filter:["strong","b"],replacement:function(e,t,n){return e.trim()?n.strongDelimiter+e+n.strongDelimiter:""}};m.code={filter:function(e){var t=e.previousSibling||e.nextSibling,n=e.parentNode.nodeName==="PRE"&&!t;return e.nodeName==="CODE"&&!n},replacement:function(e){if(!e)return"";e=e.replace(/\r?\n|\r/g," ");for(var t=/^`|^ .*?[^ ].* $|`$/.test(e)?" ":"",n="`",r=e.match(/`+/gm)||[];r.indexOf(n)!==-1;)n=n+"`";return n+t+e+t+n}};m.image={filter:"img",replacement:function(e,t){var n=y(t.getAttribute("alt")),r=t.getAttribute("src")||"",i=y(t.getAttribute("title")),o=i?' "'+i+'"':"";return r?"!["+n+"]("+r+o+")":""}};function y(e){return e?e.replace(/(\n+\s*)+/g,`
`):""}function z(e){this.options=e,this._keep=[],this._remove=[],this.blankRule={replacement:e.blankReplacement},this.keepReplacement=e.keepReplacement,this.defaultRule={replacement:e.defaultReplacement},this.array=[];for(var t in e.rules)this.array.push(e.rules[t])}z.prototype={add:function(e,t){this.array.unshift(t)},keep:function(e){this._keep.unshift({filter:e,replacement:this.keepReplacement})},remove:function(e){this._remove.unshift({filter:e,replacement:function(){return""}})},forNode:function(e){if(e.isBlank)return this.blankRule;var t;return(t=k(this.array,e,this.options))||(t=k(this._keep,e,this.options))||(t=k(this._remove,e,this.options))?t:this.defaultRule},forEach:function(e){for(var t=0;t<this.array.length;t++)e(this.array[t],t)}};function k(e,t,n){for(var r=0;r<e.length;r++){var i=e[r];if(te(i,t,n))return i}}function te(e,t,n){var r=e.filter;if(typeof r=="string"){if(r===t.nodeName.toLowerCase())return!0}else if(Array.isArray(r)){if(r.indexOf(t.nodeName.toLowerCase())>-1)return!0}else if(typeof r=="function"){if(r.call(e,t,n))return!0}else throw new TypeError("`filter` needs to be a string, array, or function")}function ne(e){var t=e.element,n=e.isBlock,r=e.isVoid,i=e.isPre||function(f){return f.nodeName==="PRE"};if(!(!t.firstChild||i(t))){for(var o=null,c=!1,d=null,s=D(d,t,i);s!==t;){if(s.nodeType===3||s.nodeType===4){var a=s.data.replace(/[ \r\n\t]+/g," ");if((!o||/ $/.test(o.data))&&!c&&a[0]===" "&&(a=a.substr(1)),!a){s=T(s);continue}s.data=a,o=s}else if(s.nodeType===1)n(s)||s.nodeName==="BR"?(o&&(o.data=o.data.replace(/ $/,"")),o=null,c=!1):r(s)||i(s)?(o=null,c=!0):o&&(c=!1);else{s=T(s);continue}var l=D(d,s,i);d=s,s=l}o&&(o.data=o.data.replace(/ $/,""),o.data||T(o))}}function T(e){var t=e.nextSibling||e.parentNode;return e.parentNode.removeChild(e),t}function D(e,t,n){return e&&e.parentNode===t||n(t)?t.nextSibling||t.parentNode:t.firstChild||t.nextSibling||t.parentNode}var C=typeof window<"u"?window:{};function re(){var e=C.DOMParser,t=!1;try{new e().parseFromString("","text/html")&&(t=!0)}catch{}return t}function ie(){var e=function(){};return ae()?e.prototype.parseFromString=function(t){var n=new window.ActiveXObject("htmlfile");return n.designMode="on",n.open(),n.write(t),n.close(),n}:e.prototype.parseFromString=function(t){var n=document.implementation.createHTMLDocument("");return n.open(),n.write(t),n.close(),n},e}function ae(){var e=!1;try{document.implementation.createHTMLDocument("").open()}catch{C.ActiveXObject&&(e=!0)}return e}var oe=re()?C.DOMParser:ie();function le(e,t){var n;if(typeof e=="string"){var r=se().parseFromString('<x-turndown id="turndown-root">'+e+"</x-turndown>","text/html");n=r.getElementById("turndown-root")}else n=e.cloneNode(!0);return ne({element:n,isBlock:S,isVoid:U,isPre:t.preformattedCode?ce:null}),n}var x;function se(){return x=x||new oe,x}function ce(e){return e.nodeName==="PRE"||e.nodeName==="CODE"}function ue(e,t){return e.isBlock=S(e),e.isCode=e.nodeName==="CODE"||e.parentNode.isCode,e.isBlank=fe(e),e.flankingWhitespace=de(e,t),e}function fe(e){return!U(e)&&!J(e)&&/^\s*$/i.test(e.textContent)&&!Z(e)&&!ee(e)}function de(e,t){if(e.isBlock||t.preformattedCode&&e.isCode)return{leading:"",trailing:""};var n=me(e.textContent);return n.leadingAscii&&B("left",e,t)&&(n.leading=n.leadingNonAscii),n.trailingAscii&&B("right",e,t)&&(n.trailing=n.trailingNonAscii),{leading:n.leading,trailing:n.trailing}}function me(e){var t=e.match(/^(([ \t\r\n]*)(\s*))(?:(?=\S)[\s\S]*\S)?((\s*?)([ \t\r\n]*))$/);return{leading:t[1],leadingAscii:t[2],leadingNonAscii:t[3],trailing:t[4],trailingNonAscii:t[5],trailingAscii:t[6]}}function B(e,t,n){var r,i,o;return e==="left"?(r=t.previousSibling,i=/ $/):(r=t.nextSibling,i=/^ /),r&&(r.nodeType===3?o=i.test(r.nodeValue):n.preformattedCode&&r.nodeName==="CODE"?o=!1:r.nodeType===1&&!S(r)&&(o=i.test(r.textContent))),o}var he=Array.prototype.reduce,pe=[[/\\/g,"\\\\"],[/\*/g,"\\*"],[/^-/g,"\\-"],[/^\+ /g,"\\+ "],[/^(=+)/g,"\\$1"],[/^(#{1,6}) /g,"\\$1 "],[/`/g,"\\`"],[/^~~~/g,"\\~~~"],[/\[/g,"\\["],[/\]/g,"\\]"],[/^>/g,"\\>"],[/_/g,"\\_"],[/^(\d+)\. /g,"$1\\. "]];function w(e){if(!(this instanceof w))return new w(e);var t={rules:m,headingStyle:"setext",hr:"* * *",bulletListMarker:"*",codeBlockStyle:"indented",fence:"```",emDelimiter:"_",strongDelimiter:"**",linkStyle:"inlined",linkReferenceStyle:"full",br:"  ",preformattedCode:!1,blankReplacement:function(n,r){return r.isBlock?`

`:""},keepReplacement:function(n,r){return r.isBlock?`

`+r.outerHTML+`

`:r.outerHTML},defaultReplacement:function(n,r){return r.isBlock?`

`+n+`

`:n}};this.options=K({},t,e),this.rules=new z(this.options)}w.prototype={turndown:function(e){if(!ye(e))throw new TypeError(e+" is not a string, or an element/document/fragment node.");if(e==="")return"";var t=V.call(this,new le(e,this.options));return ge.call(this,t)},use:function(e){if(Array.isArray(e))for(var t=0;t<e.length;t++)this.use(e[t]);else if(typeof e=="function")e(this);else throw new TypeError("plugin must be a Function or an Array of Functions");return this},addRule:function(e,t){return this.rules.add(e,t),this},keep:function(e){return this.rules.keep(e),this},remove:function(e){return this.rules.remove(e),this},escape:function(e){return pe.reduce(function(t,n){return t.replace(n[0],n[1])},e)}};function V(e){var t=this;return he.call(e.childNodes,function(n,r){r=new ue(r,t.options);var i="";return r.nodeType===3?i=r.isCode?r.nodeValue:t.escape(r.nodeValue):r.nodeType===1&&(i=ve.call(t,r)),W(n,i)},"")}function ge(e){var t=this;return this.rules.forEach(function(n){typeof n.append=="function"&&(e=W(e,n.append(t.options)))}),e.replace(/^[\t\r\n]+/,"").replace(/[\t\r\n\s]+$/,"")}function ve(e){var t=this.rules.forNode(e),n=V.call(this,e),r=e.flankingWhitespace;return(r.leading||r.trailing)&&(n=n.trim()),r.leading+t.replacement(n,e,this.options)+r.trailing}function W(e,t){var n=I(e),r=F(t),i=Math.max(e.length-n.length,t.length-r.length),o=`

`.substring(0,i);return n+o+r}function ye(e){return e!=null&&(typeof e=="string"||e.nodeType&&(e.nodeType===1||e.nodeType===9||e.nodeType===11))}const b=new w({headingStyle:"atx",codeBlockStyle:"fenced",bulletListMarker:"-"});function X(e){if(!e.includes("link.zhihu.com/?target="))return e;try{const n=new URL(e).searchParams.get("target");if(n)return decodeURIComponent(n)}catch(t){console.warn("Failed to decode zhihu link:",e,t)}return e}b.addRule("codeBlock",{filter:e=>{var t;return e.nodeName==="PRE"&&((t=e.firstChild)==null?void 0:t.nodeName)==="CODE"},replacement:(e,t)=>{var i;return"\n```"+(((i=t.firstChild.className.match(/language-(\w+)/))==null?void 0:i[1])||"")+`
`+e+"\n```\n"}});b.addRule("images",{filter:"img",replacement:(e,t)=>{const n=t.alt||"",r=t.src||"";return`![${n}](${r})`}});b.addRule("zhihuLinks",{filter:e=>{var t;return e.nodeName==="A"&&((t=e.getAttribute("href"))==null?void 0:t.includes("link.zhihu.com"))},replacement:(e,t)=>{const n=t.getAttribute("href")||"",r=X(n);return`[${e}](${r})`}});function we(e){const t=`---
title: ${e.title}
author: ${e.author}
url: ${e.url}
publishedAt: ${e.publishedAt}
---

`,n=b.turndown(e.content);return t+n}function be(){var s,a;if(!window.location.hostname.includes("zhihu.com"))return null;const e=document.querySelector("h1.Post-RichText, h1.QuestionHeader-title, .PostTitle"),t=((s=e==null?void 0:e.textContent)==null?void 0:s.trim())||"",n=document.querySelector(".AuthorInfo-name a, .UserLink-link"),r=((a=n==null?void 0:n.textContent)==null?void 0:a.trim())||"",i=document.querySelector(".Post-RichText, .RichContent-inner, .RichText");if(!i)return null;i.querySelectorAll("img[data-original]").forEach(l=>{const f=l.getAttribute("data-original");f&&(l.src=f)}),i.querySelectorAll("a[href]").forEach(l=>{const f=l.getAttribute("href");if(f){const u=X(f);l.setAttribute("href",u)}});const d=i.innerHTML;return{title:t,author:r,url:window.location.href,content:d,publishedAt:new Date().toISOString()}}var v={exports:{}},Ae=v.exports,M;function Ee(){return M||(M=1,(function(e,t){(function(n,r){r()})(Ae,function(){function n(a,l){return typeof l>"u"?l={autoBom:!1}:typeof l!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),l={autoBom:!l}),l.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(a.type)?new Blob(["\uFEFF",a],{type:a.type}):a}function r(a,l,f){var u=new XMLHttpRequest;u.open("GET",a),u.responseType="blob",u.onload=function(){s(u.response,l,f)},u.onerror=function(){console.error("could not download file")},u.send()}function i(a){var l=new XMLHttpRequest;l.open("HEAD",a,!1);try{l.send()}catch{}return 200<=l.status&&299>=l.status}function o(a){try{a.dispatchEvent(new MouseEvent("click"))}catch{var l=document.createEvent("MouseEvents");l.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),a.dispatchEvent(l)}}var c=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof g=="object"&&g.global===g?g:void 0,d=c.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),s=c.saveAs||(typeof window!="object"||window!==c?function(){}:"download"in HTMLAnchorElement.prototype&&!d?function(a,l,f){var u=c.URL||c.webkitURL,h=document.createElement("a");l=l||a.name||"download",h.download=l,h.rel="noopener",typeof a=="string"?(h.href=a,h.origin===location.origin?o(h):i(h.href)?r(a,l,f):o(h,h.target="_blank")):(h.href=u.createObjectURL(a),setTimeout(function(){u.revokeObjectURL(h.href)},4e4),setTimeout(function(){o(h)},0))}:"msSaveOrOpenBlob"in navigator?function(a,l,f){if(l=l||a.name||"download",typeof a!="string")navigator.msSaveOrOpenBlob(n(a,f),l);else if(i(a))r(a,l,f);else{var u=document.createElement("a");u.href=a,u.target="_blank",setTimeout(function(){o(u)})}}:function(a,l,f,u){if(u=u||open("","_blank"),u&&(u.document.title=u.document.body.innerText="downloading..."),typeof a=="string")return r(a,l,f);var h=a.type==="application/octet-stream",G=/constructor/i.test(c.HTMLElement)||c.safari,O=/CriOS\/[\d]+/.test(navigator.userAgent);if((O||h&&G||d)&&typeof FileReader<"u"){var A=new FileReader;A.onloadend=function(){var p=A.result;p=O?p:p.replace(/^data:[^;]*;/,"data:attachment/file;"),u?u.location.href=p:location=p,u=null},A.readAsDataURL(a)}else{var L=c.URL||c.webkitURL,E=L.createObjectURL(a);u?u.location=E:location.href=E,u=null,setTimeout(function(){L.revokeObjectURL(E)},4e4)}});c.saveAs=s.saveAs=s,e.exports=s})})(v)),v.exports}var ke=Ee();function Te(e,t={}){const{filename:n="article.md",addTimestamp:r=!0}=t,i=r?n.replace(/\.md$/,"")+"_"+xe(new Date)+".md":n,o=new Blob([e],{type:"text/markdown;charset=utf-8"});ke.saveAs(o,i)}function xe(e){const t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${t}${n}${r}`}function Re(e){return e.replace(/[<>:"/\\|?*]/g,"").replace(/\s+/g,"_").slice(0,200)}function Se(){const e=document.createElement("button");return e.id="zhihu2md-download-btn",e.className="zhihu2md-download-button",e.textContent="📥 转为 Markdown",e.style.cssText=`
    position: fixed;
    top: 50%;
    right: 20px;
    transform: translateY(-50%);
    z-index: 9999;
    padding: 12px 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    transition: all 0.3s ease;
  `,e.addEventListener("mouseenter",()=>{e.style.transform="translateY(-50%) scale(1.05)",e.style.boxShadow="0 6px 16px rgba(102, 126, 234, 0.5)"}),e.addEventListener("mouseleave",()=>{e.style.transform="translateY(-50%) scale(1)",e.style.boxShadow="0 4px 12px rgba(102, 126, 234, 0.4)"}),e.addEventListener("click",q),e}function q(){const e=be();if(!e){alert("无法提取文章内容，请确保在知乎文章页面使用");return}const t=we(e),n=Re(e.title||"zhihu-article")+".md";Te(t,{filename:n,addTimestamp:!0}),Ne("✅ Markdown 文件已下载")}function Ne(e){const t=document.createElement("div");t.textContent=e,t.style.cssText=`
    position: fixed;
    top: 80px;
    right: 20px;
    background: #10b981;
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `,document.body.appendChild(t),setTimeout(()=>{t.style.animation="slideOut 0.3s ease",setTimeout(()=>t.remove(),300)},2e3)}const Y=document.createElement("style");Y.textContent=`
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;document.head.appendChild(Y);document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P):P();function P(){if(document.getElementById("zhihu2md-download-btn")||!(window.location.pathname.includes("/answer/")||window.location.pathname.includes("/p/")))return;const t=Se();document.body.appendChild(t)}chrome.runtime.onMessage.addListener((e,t,n)=>e.action==="ping"?(n({status:"ready"}),!0):(e.action==="download"&&(q(),n({success:!0})),!0));
