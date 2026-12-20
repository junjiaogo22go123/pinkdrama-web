import{a as E,o as _,e as k,k as a,i as D,f as l,t as c,F,g as I,n as L,w as N,L as V,p as x,H as A,r as f}from"./vendor-vue-BqmHX1KY.js";import{g as y,r as T,u as B,S as M,c as P,e as S}from"./index-3T-KEVhc.js";import"./vendor-icons-Brr_l_sp.js";const h=T("FeedbackMail"),g="support@gamezipper.com";async function z(){return y.isNativePlatform()?h.info():{model:navigator.userAgent,os:navigator.platform,language:navigator.language.split("-")[0]||"",country:navigator.language.split("-")[1]||"",timezone:Intl.DateTimeFormat().resolvedOptions().timeZone,appName:"PinkDrama",version:"Web"}}async function R(m,u){return y.isNativePlatform()?(await h.compose({subject:m,body:u,email:g})).opened:new Promise(p=>{let e;const i=d=>{clearTimeout(e),document.removeEventListener("visibilitychange",r),window.removeEventListener("blur",n),p(d)},r=()=>{document.hidden&&i(!0)},n=()=>i(!0);document.addEventListener("visibilitychange",r),window.addEventListener("blur",n),e=setTimeout(()=>i(!1),2e3);const o=document.createElement("a");o.href=`mailto:${g}?subject=${encodeURIComponent(m)}&body=${encodeURIComponent(u)}`,o.click()})}const U={class:"feedback safe-page"},O={class:"fb-header"},Z={class:"fb-form"},H={class:"fb-label"},K={class:"fb-types"},W=["onClick"],j={class:"fb-label"},q=["placeholder"],G={class:"fb-count","data-feedback-count":""},J=["disabled"],Q={key:0,class:"msg",role:"status"},X=E({__name:"FeedbackView",setup(m){const u=A(),p=B(),e=P(),i=[{code:"feature",label:"feedback_type_suggestion"},{code:"crash",label:"feedback_type_performance"},{code:"payout",label:"feedback_type_withdraw"},{code:"other",label:"feedback_type_other"}],r=f("feature"),n=f(""),o=f(""),d=f(!1);async function $(){var v,s;if(!d.value){if(n.value.length===0){o.value=e.value("feedback_empty");return}d.value=!0,o.value="",(v=document.activeElement)==null||v.blur();try{const t=await z(),b=e.value(i.find(C=>C.code===r.value).label),w=`${e.value("feedback_type_title")}: ${b}

${e.value("feedback_content_title")}
${n.value}

============================================

Device Info
Device Model: ${t.model}
OS Version: ${t.os}
System Language: ${t.language}
Country/Region: ${t.country}
Time Zone: ${t.timezone}
User ID: ${((s=p.user)==null?void 0:s.ubeyon)||""}

App Info
App Name: ${t.appName}
App Version: ${t.version}

${e.value("feedback_mail_footer")}`;await R(`[${b}] ${e.value("feedback")}`,w)?u.back():o.value=e.value("feedback_no_email_app")}catch{o.value=e.value("feedback_no_email_app")}finally{d.value=!1}}}return(v,s)=>(_(),k("div",U,[a("div",O,[D(M,{onClick:s[0]||(s[0]=t=>l(u).back())}),a("span",null,c(l(e)("feedback")),1)]),a("div",Z,[a("div",H,c(l(e)("feedback_type_title")),1),a("div",K,[(_(),k(F,null,I(i,t=>a("button",{key:t.code,class:L(["fb-type",{sel:r.value===t.code}]),onClick:b=>r.value=t.code},c(l(e)(t.label)),11,W)),64))]),a("div",j,c(l(e)("feedback_content_title")),1),N(a("textarea",{"onUpdate:modelValue":s[1]||(s[1]=t=>n.value=t),class:"fb-textarea",placeholder:l(e)("feedback_content_hint"),maxlength:"2000",rows:"6"},null,8,q),[[V,n.value]]),a("div",G,c(n.value.length)+"/2000",1),a("button",{class:"fb-submit",disabled:d.value,onClick:$},c(l(e)("feedback_submit")),9,J),o.value?(_(),k("div",Q,c(o.value),1)):x("",!0)])]))}}),ae=S(X,[["__scopeId","data-v-d0b10e24"]]);export{ae as default};
