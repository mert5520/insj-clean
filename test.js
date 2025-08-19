Insider.__external.lt={apiUrl:`https://falcon.useinsider.com/api/v1/log-tracking/hit/${Insider.partner.name}`,pages:["AfterPayment","Cart","Wishlist","Product","RegSuccess","Category","Main"],navInfo:[navigator.userAgent,navigator.platform,Intl?.DateTimeFormat?.().resolvedOptions?.()?.timeZone,`${screen.width}x${screen.height}`,screen.colorDepth,navigator.hardwareConcurrency,navigator.deviceMemory,Insider.storage.localStorage.get("userLocation")?.country,Insider.storage.localStorage.get("userLocation")?.city,Insider.storage.localStorage.get("userLocation")?.request],storage:{name:"ins-log-tracking",_get(){return Insider.storage.localStorage.get(this.name)??[]},_set(t,e=3){Insider.storage.localStorage.set({name:this.name,value:t,expires:e})},_remove(){Insider.storage.localStorage.remove(this.name)}},init(t){this.options=t,this._send()},_send(){const t=Insider.fns.encode(Array.from(Insider.fns.encode(Insider.fns.stringify(this.get()||{}))).map(t=>String.fromCharCode(t.charCodeAt(0)^33+Insider.partner.name.length)).join(""));this._fetchWithRetry({url:this.apiUrl,payload:{log:t},timeout:333,maxAttempts:3}).then(()=>{this.log.track&&(delete this.log.track,this.storage._remove())})},get(){return this.log={t:Insider.dateHelper.now(),gt:Insider.generateTime,iid:Insider.getUserId(),lid:`${this._getId()}.${this._hash(this.navInfo.join("|"),16)}`,own:this.options?.owner??"",task:this.options?.task??"",url:window.location.href.slice(0,333),ref:document.referrer?new URL(document.referrer).hostname:"",lang:Insider.systemRules.call("getLang"),loc:Insider.systemRules.call("getLocale"),page:this.pages.find(t=>Insider.systemRules.call(`isOn${t}Page`))??"Other",lgn:Insider.systemRules.call("isUserLoggedIn"),ioe:Insider.fns.isObject(this._getInsiderObject()),brw:{na:Insider.browser.name,v:Insider.browser.version,pl:Insider.browser.getPlatform()},cart:{iar:Insider.fns.isArray(Insider.storage.localStorage.get("paid-products")),cas:Insider.storageAccessor.totalCartAmount(),pps:Insider.storageAccessor.paidProducts().length,ca:Insider.systemRules.call("getTotalCartAmount"),pp:(Insider.systemRules.call("getPaidProducts")??[]).length,cur:Insider.systemRules.call("getCurrency")}},this.options?.custom&&(this.log.cus=this.options?.custom),Insider.systemRules.call("isOnAfterPaymentPage")&&!Insider.fns.isUndefined(this._getDataFromIO("transaction"))&&(this.log.iot=this._getDataFromIO("transaction"),delete this.log.ioe),Insider.errorBag._errors.length>0&&(this.log.err=Insider.errorBag._errors.length),Insider.dom('script[src*="ins.js"]').length>1&&(this.log.sl=Insider.dom('script[src*="ins.js"]').length),Insider.dom("iframe#insider-worker").exists()||(this.log.iw=0),Insider.fns.isEmptyArray(this.storage._get())||(this.log.track=this.storage._get()),this.log},_getId(){const t=`${this.storage.name}-id`,e=window.localStorage.getItem(t)??this._hash(Insider.getUserId()||this.navInfo.join("|")+Insider.dateHelper.now(),16);return window.localStorage.getItem(t)||localStorage.setItem(t,e),e.slice(0,16)},async _fetchWithRetry(t){for(let e=1;e<=t.maxAttempts;e++)try{const s=await fetch(t.url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t.payload)});if(!s.ok)throw new Error(`[Error][Attempt:${e}] Log Tracking: ${s.status}`);return void Insider.logger.log(`[Success][${this.options.task}] Log Tracking`)}catch(s){Insider.logger.log(`[Error][Attempt:${e}] Log Tracking: ${Insider.fns.stringify(s)}`),e<t.maxAttempts&&await new Promise(e=>setTimeout(e,t.timeout))}},track(t,e){this.storageData=this.storage._get(),this.lastLog=this.storageData[this.storageData.length-1]??{},this.trackLog={id:t,path:window.location.pathname,iar:Insider.fns.isArray(Insider.storage.localStorage.get("paid-products")),cas:Insider.storageAccessor.totalCartAmount(),pps:Insider.storageAccessor.paidProducts().length,ca:Insider.systemRules.call("getTotalCartAmount"),pp:(Insider.systemRules.call("getPaidProducts")??[]).length},Insider.fns.isUndefined(e)||(this.trackLog.data=[e]),this._isSameLastLog(t,e)?(this.trackLog.lc=this.lastLog.lc+1||2,this.storageData[this.storageData.length-1]=this.trackLog):this.storageData.push(this.trackLog),this.storage._set(this.storageData)},_isSameLastLog(t,e){return this.lastLog.id===t&&this.lastLog.cas===Insider.storageAccessor.totalCartAmount()&&this.lastLog.pps===Insider.storageAccessor.paidProducts().length&&this.lastLog.ca===Insider.systemRules.call("getTotalCartAmount")&&this.lastLog.pp===(Insider.systemRules.call("getPaidProducts")??[]).length&&this.lastLog.iar===Insider.fns.isArray(Insider.storage.localStorage.get("paid-products"))&&Insider.fns.stringify((this.lastLog.data??[])[0])===Insider.fns.stringify(e)},_hash(t,e=33){const s=(t,e)=>t<<e|t>>>32-e,r=[...(new TextEncoder).encode(t),128],i=8*r.length-8;for(;(r.length+8)%64!=0;)r.push(0);for(let t=7;t>=0;t--)r.push(i>>>8*t&255);let[a,o,n,g,l]=[1732584193,4023233417,2562383102,271733878,3285377520];for(let t=0;t<r.length;t+=64){const e=Array(80).fill(0);for(let s=0;s<16;s++){const i=t+4*s;e[s]=r[i]<<24|r[i+1]<<16|r[i+2]<<8|r[i+3]}for(let t=16;t<80;t++)e[t]=s(e[t-3]^e[t-8]^e[t-14]^e[t-16],1);let[i,d,c,h,I]=[a,o,n,g,l];for(let t=0;t<80;t++){const r=t<20?d&c|~d&h:t<40?d^c^h:t<60?d&c|d&h|c&h:d^c^h,a=t<20?1518500249:t<40?1859775393:t<60?2400959708:3395469782,o=s(i,5)+r+I+a+e[t]>>>0;[i,d,c,h,I]=[o,i,s(d,30),c,h]}[a,o,n,g,l]=[a+i>>>0,o+d>>>0,n+c>>>0,g+h>>>0,l+I>>>0]}return[a,o,n,g,l].map(t=>t.toString(16).padStart(8,"0")).join("").slice(0,e)},_getInsiderObject:()=>Insider.insiderObject||window.insider_object,_getDataFromIO(t){return this._getInsiderObject()?.[t]}};

Insider.__external.lt.init({
    owner: 'yunus.temizel@useinsider.com',
    task: 'SRTR-29091',
});

/* OPT-201490 START */
(() => {
    'use strict';

    const taskId = '201490';
    const mainContainer = 'fancybox-container';
    let popupNumber = '';

    const { firstPopup, secondPopup, submitButton } = {
        firstPopup: `#${ mainContainer }-1`,
        secondPopup: `#${ mainContainer }-2`,
        submitButton: `.${ mainContainer } .membership-action-button.hover-btn-pink:contains("ÜYE OL"):first`
    };

    const setStorage = (isSubmit, storageNumber) => {
        if (!Insider.fns.isEmptyString(storageNumber)) {
            popupNumber = storageNumber;

            Insider.storage.localStorage.set({
                name: isSubmit ? `ins-${ storageNumber }-popup-signup-completed-${ taskId }`
                    : `ins-${ storageNumber }-popup-shown-${ taskId }`,
                value: true,
                expires: Insider.dateHelper.addDay(365)
            });
        }
    };

    Insider.fns.onElementLoaded(firstPopup, () => {
        setStorage(false, 'first');
    }).listen();

    Insider.fns.onElementLoaded(secondPopup, () => {
        setStorage(false, 'second');
    }).listen();

    Insider.eventManager.once(`click.submit:form:${ taskId }`, submitButton, () => {
        Insider.utils.opt.ajaxListener((url, response, data) => {
            if (Insider.fns.has(url, 'uye/register') && !Insider.fns.isNull(data)
                && !Insider.fns.isEmptyString(popupNumber)) {
                setStorage(true, popupNumber);
            }
        });
    });
})();
/* OPT-201490 END */