/* Local DSU demo. All balance changes are persisted together with their receipts. */
(() => {
  const root = new URL('.', document.currentScript.src);
  const accountURL = new URL('portal.html#/me?tab=dsu', root).href;
  const minimum = 100, monthlyPrice = 99, monthlyQuota = 300, articlePrice = 1, aiPrice = 1;
  // Demo prices and quotas can be changed together without changing payment flows.
  const plans = {
    month:{name:'月度会员',price:monthlyPrice,quota:monthlyQuota,months:1},
    'pro-month':{name:'月度 Pro 会员',price:599,quota:2000,months:1},
    'month-auto':{name:'连续包月',price:89,quota:300,months:1,auto:true},
    year:{name:'年度会员',price:999,quota:3600,months:12},
    'year-auto':{name:'连续包年',price:899,quota:3600,months:12,auto:true},
    pro:{name:'年度 Pro',price:3599,quota:5000,months:12},
    'pro-auto':{name:'年度 Pro · 连续包年',price:3299,quota:5000,months:12,auto:true}
  };
  const yuan=new Intl.NumberFormat('zh-CN',{style:'currency',currency:'CNY'});
  const purchaseRows=kind=>profile()?(window.clubSession.contentRows?.(kind)||[]):[];
  function ownsIssue(title,edition){
    const now=Date.now();
    return purchaseRows('subscription').some(row=>row.title===title&&Number.isFinite(row.time)&&addMonths(row.time,12)>now)
      ||purchaseRows('issue').some(row=>row.title===title&&row.edition?.replace(/\s/g,'')===edition?.replace(/\s/g,''));
  }
  const planFor = subscription => plans[subscription?.code] || plans['month-auto'];
  const membershipURL=new URL('portal.html#/membership',root).href;
  function addMonths(time,count){
    const end=new Date(time);
    const day=end.getUTCDate();
    end.setUTCDate(1);end.setUTCMonth(end.getUTCMonth()+count);
    const last=new Date(end);last.setUTCMonth(last.getUTCMonth()+1,0);
    end.setUTCDate(Math.min(day,last.getUTCDate()));
    return end.getTime();
  }
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const profile = () => window.clubSession?.profile;
  const identity = p => p?.dsuId || (p && (p.email?.trim().toLowerCase() || p.nickname.trim().toLowerCase()));
  const key = id => 'qikan-dsu:' + id;
  const purchasedMembership=state=>Boolean(state.everMember||state.subscription||state.payments?.some(row=>/^(购买会员|会员续费) · /.test(row.title)));
  function resetPurchasesOnReload(){
    if(window.clubSession?.personalPreview)return;
    let navigation=performance;
    try{navigation=window.top.performance;}catch{}
    if(navigation.getEntriesByType('navigation')[0]?.type!=='reload')return;
    const resetKey='qikan-purchase-reset';
    const stamp=String(navigation.timeOrigin);
    const owner=identity(profile());
    if(!owner)return;
    try{
      if(sessionStorage.getItem(resetKey)===stamp)return;
      const ledger=JSON.parse(localStorage.getItem(key(owner))||'null');
      if(plans[ledger?.subscription?.code]?.auto)return;
      if(ledger){
        const {walletEnabled}=ledger;
        localStorage.setItem(key(owner),JSON.stringify({everMember:purchasedMembership(ledger),balance:0,subscription:null,records:[],walletEnabled}));
      }
      const contentKey='club-demo:reading-content:'+owner;
      const content=JSON.parse(localStorage.getItem(contentKey)||'null');
      if(Array.isArray(content)){
        localStorage.setItem(contentKey,JSON.stringify(content.filter(row=>row.kind!=='issue'&&row.kind!=='subscription')));
      }
      sessionStorage.setItem(resetKey,stamp);
    }catch{}
  }
  resetPurchasesOnReload();
  const month = time => new Intl.DateTimeFormat('sv-SE', {year:'numeric', month:'2-digit', timeZone:'Asia/Shanghai'}).format(time);
  function nextMonth(time, day) {
    const end = new Date(time);
    end.setUTCDate(1);
    end.setUTCMonth(end.getUTCMonth() + 1);
    const last = new Date(end);
    last.setUTCMonth(last.getUTCMonth() + 1, 0);
    end.setUTCDate(Math.min(day, last.getUTCDate()));
    return end.getTime();
  }
  function demoLedger(){
    const state={balance:0,subscription:null,records:[]};
    loadSample(state);
    populateUsageDemo(state);
    return state;
  }
  function load(id) {
    const session=window.clubSession;
    let state;
    if(session?.personalPreview){
      state=session.read('dsu-preview',null);
      if(!state){state=demoLedger();session.write('dsu-preview',state);}
    }else state=JSON.parse(localStorage.getItem(key(id)) || 'null') ?? {balance:0, subscription:null, records:[]};
    const plan = state.subscription;
    const now = Date.now();
    if (plan?.autoRenew && plan.expires <= now) {
      do {
        plan.start = plan.expires;
        const recurring=planFor(plan);
        plan.day??=new Date(plan.start).getUTCDate();
        plan.expires=recurring.months===1?nextMonth(plan.start,plan.day):addMonths(plan.start,recurring.months);
        (state.payments??=[]).unshift({title:'会员续费 · '+recurring.name,amount:recurring.price,time:plan.start});
      } while (plan.expires <= now);
      plan.used = 0;
      delete plan.usageCarry;
      if(session?.personalPreview)session.write('dsu-preview',state);
      else localStorage.setItem(key(id),JSON.stringify(state));
    }
    return state;
  }
  const active = state => state.subscription?.expires > Date.now();
  const remaining = state => active(state) ? Math.max(0,planFor(state.subscription).quota-state.subscription.used) : 0;
  const walletAvailable = state => state.walletEnabled === false ? 0 : state.balance;
  const articleId = a => a.url?.match(/\/(?:article|articleinfo)\/([^/?#]+)\.html/i)?.[1]?.toLowerCase()
    || a.contentKey || a.url || [a.rid || a.resource, a.title].join('/');
  const unlocked = (state, id) => state.records.some(record => record.type === 'article' && record.article === id);
  const date = time => new Intl.DateTimeFormat('zh-CN', {dateStyle:'medium', timeStyle:'short', timeZone:'Asia/Shanghai'}).format(time);

  async function change(update) {
    const id = identity(profile());
    if (!id) throw Error('请先登录。');
    const commit = () => {
      if (identity(profile()) !== id) throw Error('账号已切换，请重试。');
      const state = load(id);
      update(state);
      if(window.clubSession?.personalPreview)window.clubSession.write('dsu-preview',state);
      else localStorage.setItem(key(id), JSON.stringify(state));
    };
    if (navigator.locks) await navigator.locks.request(key(id), commit);
    else commit();
    window.dispatchEvent(new Event('dsu-change'));
  }

  function applyCharge(state, type, description, amount, article, publication) {
    if(!purchasedMembership(state))throw Error('请先开通会员。');
    if (article && unlocked(state, article)) return;
    const quota = Math.min(remaining(state), amount);
    const wallet = amount - quota;
    if (wallet && state.walletEnabled === false) throw Error('充值余额扣费已关闭，可在 DSU 账户开启。');
    if (wallet > state.balance) throw Error('可用 DSU 不足，请充值或开通会员。');
    if (quota) state.subscription.used += quota;
    state.balance -= wallet;
    state.records.unshift({type, description, amount, quota, wallet, article, publication, time:Date.now()});
  }

  function charge(type, description, amount, article) {
    return change(state => applyCharge(state,type,description,amount,article));
  }

  function loadSample(state) {
    if (state.subscription || state.balance || state.records.length) throw Error('演示数据只能载入空白账户。');
    const now = Date.now(), day = 86400000, hour = 3600000;
    const start = now - 8*day;
    const subscriptionDay = new Date(start).getUTCDate();
    state.subscription = {start, day:subscriptionDay, expires:nextMonth(start,subscriptionDay), used:0, autoRenew:true};
    state.balance = 154;
    const record = (type, description, amount, time) =>
      ({type, description, amount, quota:amount, wallet:0, time});
    const topics = ['比较城市更新中的社区参与方式','梳理睡眠经济的主要消费趋势','提炼电影市场变化的阅读线索',
      '从期刊文章梳理深度阅读的方法','比较科技报道的不同视角','帮我整理本期商业观察的阅读顺序'];
    const articles = [
      ['dycy20260901','你睡得好吗？'],['dycy20260902','大事件'],['dycy20260903','趋势'],['dycy20260904','数字世界']
    ];
    state.records = [
      ...articles.map(([article,title], index) =>
        ({...record('article',title,articlePrice, now-(index+1)*hour),article})),
      ...Array.from({length:30},(_, index) => {
        const topic = topics[index % topics.length];
        const followUp = ['','，补充相关背景','，列出阅读线索','，归纳主要观点','，给出延伸问题'][Math.floor(index/topics.length)];
        return record('ai',topic+followUp,aiPrice,now-(index+1)*5*hour);
      })
    ].sort((a,b)=>b.time-a.time);
    state.subscription.used = state.records.reduce((total,row)=>total+row.quota,0);
    state.sample = true;
    addSampleHistory(state);
  }

  function addSampleHistory(state) {
    if (!state.sample || state.sampleHistory) return;
    const oldest = Math.min(state.subscription.start,...state.records.map(record=>record.time));
    const hour = 3600000;
    const topics = ['整理公共交通与城市更新的相关报道','查找关于消费习惯变化的文章','归纳本期人物报道的共同主题',
      '比较不同文章对电影市场变化的解释','梳理数字阅读对注意力的影响','找出关于科技与日常生活的阅读线索',
      '按阅读时长整理本期商业报道','总结期刊对社区商业的观察'];
    const history = Array.from({length:16},(_, index)=>({
      type:'ai', description:topics[index%topics.length]+(index>=topics.length?'，并给出进一步阅读的建议':''),
      amount:aiPrice, quota:aiPrice, wallet:0, time:oldest-(index+3)*9*hour
    }));
    for (const [article,title,hours] of [['dycy20260905','人物',30],['dycy20260912','市场退潮，新导演如何“上岸”',58]]) {
      if (!unlocked(state,article)) history.push({type:'article', description:title, article, amount:articlePrice, quota:articlePrice, wallet:0, time:oldest-hours*hour});
    }
    state.records = [...state.records,...history].sort((a,b)=>b.time-a.time);
    state.sampleHistory = true;
  }

  function populateUsageDemo(state) {
    if (!active(state) || state.usageDemoSeeded) return;
    const plan = state.subscription;
    const current = state.records.filter(record=>record.time>=plan.start);
    const aiUsed = current.reduce((sum, record)=>sum+(record.type==='ai'?record.quota:0),0);
    const titles = (window.natureTopicData?.articles || []).map(article=>({title:article.title,id:articleId(article)}));
    const additions = [];
    let budget = remaining(state);
    for (const article of titles) {
      if (budget<articlePrice) break;
      if (unlocked(state,article.id)) continue;
      additions.push({type:'article',description:article.title,article:article.id,amount:articlePrice});
      budget-=articlePrice;
    }
    const topics = ['梳理本期商业观察的阅读线索','比较期刊里的城市议题','总结睡眠经济报道的观点','找出自然专题里的动物故事','归纳电影市场变化的线索','整理适合短时间阅读的篇目'];
    const count = Math.min(Math.floor(budget/aiPrice),Math.max(0,Math.ceil((90-aiUsed)/aiPrice)));
    for (let index=0;index<count;index++) {
      const question = topics[index%topics.length];
      const angle = ['','，补充背景','，比较观点','，列出阅读顺序','，给出延伸问题'][Math.floor(index/topics.length)];
      additions.push({type:'ai',description:question+angle,amount:aiPrice});
    }
    const span = Math.min(Date.now()-plan.start,6*86400000);
    additions.forEach((record,index)=>{
      plan.used+=record.amount;
      state.records.push({...record,quota:record.amount,wallet:0,example:true,time:Math.max(plan.start,Date.now()-Math.floor(span*(index+1)/(additions.length+1)))});
    });
    state.records.sort((a,b)=>b.time-a.time);
    state.usageDemoSeeded = true;
    delete state.showSampleLedger;
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'dsu-dialog';
  dialog.setAttribute('aria-labelledby', 'dsu-dialog-title');
  document.body.append(dialog);

  function confirm({title, message, label, submit, accountLink = false, article = null}) {
    if (dialog.open) return Promise.resolve(false);
    dialog.classList.toggle('dsu-dialog-article',Boolean(article));
    dialog.innerHTML = article ? articleConfirmation(article, label) : `<form class="dsu-settings-form" novalidate>
      <button type="button" class="dsu-purchase-close" data-cancel aria-label="关闭取消订阅弹窗" autofocus><i class="iconfont icon-Close" aria-hidden="true"></i></button>
      <header><h2 id="dsu-dialog-title">${esc(title)}</h2><p class="dsu-dialog-message">${esc(message)}</p></header>
      <p id="dsu-dialog-status" role="status" class="dsu-error"></p>
      <footer class="dsu-dialog-actions">
        ${accountLink?`<a href="${esc(accountURL)}">前往 DSU 账户</a>`:''}
        <button type="submit" class="dsu-button dsu-primary">${esc(label)}</button>
      </footer></form>`;
    return new Promise(resolve => {
      let completed = false;
      const form = dialog.querySelector('form');
      const button = form.querySelector('[type=submit]');
      const status = form.querySelector('[role=status]');
      dialog.querySelector('[data-cancel]').onclick = () => dialog.close();
      dialog.querySelector('a')?.addEventListener('click', () => dialog.close());
      dialog.oncancel = event => { if (button?.disabled) event.preventDefault(); };
      dialog.addEventListener('close', () => resolve(completed), {once:true});
      form.onsubmit = async event => {
        event.preventDefault();
        if (!button) return;
        button.disabled = true;
        dialog.querySelector('[data-cancel]').disabled = true;
        try {
          await submit(form);
          completed = true;
          dialog.close();
        } catch (error) {
          status.textContent = error.message;
          if (article) form.querySelector('.dsu-purchase-account')?.removeAttribute('hidden');
          button.disabled = false;
          dialog.querySelector('[data-cancel]').disabled = false;
        }
      };
      dialog.showModal();
    });
  }

  function signedIn() {
    if (profile()) return true;
    window.clubSession.login();
    return false;
  }

  const invitation=document.createElement('dialog');
  invitation.className='dsu-member-invite';
  invitation.setAttribute('aria-labelledby','dsu-invite-title');
  invitation.setAttribute('aria-describedby','dsu-invite-rule');
  invitation.innerHTML=`
    <button type="button" aria-label="关闭" class="dsu-invite-close"><i class="iconfont icon-Close" aria-hidden="true"></i></button>
    <div class="invite-art" aria-hidden="true">
      <img alt="" decoding="async">
    </div>
    <h2 id="dsu-invite-title" tabindex="-1" autofocus>请先开通期刊网会员</h2>
    <p id="dsu-invite-rule">成为会员后，使用或充值 DSU 额度完成购买</p>
    <section aria-label="月度会员权益">
      <div>月度会员每月可用 <strong>${monthlyQuota} DSU</strong></div>
      <ul>
        <li><b>阅读</b>解锁单篇文章，阅读整期杂志</li>
        <li><b>搜索</b>从期刊中查找可信来源</li>
        <li><b>问答</b>向可信 AI 提问或追问</li>
      </ul>
    </section>
    <a href="${esc(membershipURL)}">去开通会员</a>`;
  invitation.querySelector('button').onclick=()=>invitation.close();
  invitation.querySelector('a').onclick=()=>invitation.close();
  document.body.append(invitation);

  function requireMember(){
    if(!signedIn())return false;
    if(purchasedMembership(load(identity(profile()))))return true;
    return showInvitation();
  }
  window.addEventListener('click',event=>{
    if(profile())return;
    const link=event.target.closest('a[href]');
    if(!link)return;
    const url=new URL(link.href,location.href);
    if(url.origin!==location.origin||url.hash.split('?')[0]!=='#/me'||new URLSearchParams(url.hash.split('?')[1]).get('tab')!=='dsu')return;
    event.preventDefault();
    event.stopImmediatePropagation();
    signedIn();
    document.querySelector('.qikan-auth-dialog:modal')?.addEventListener('close',()=>{
      if(profile())location.href=url.href;
    },{once:true});
  },true);
  if(new URLSearchParams(location.search).has('previewInvite')){
    window.addEventListener('DOMContentLoaded',showInvitation,{once:true});
  }
  function showInvitation(){
    const art=invitation.querySelector('img');
    if(!art.hasAttribute('src'))art.src=new URL('https://kasparelr.github.io/agentui-shared-images/objects/f0/f0212d5e2751d36c5176636f70de01603c6d86fcc5b7a8ca5adb0a070217d84d.webp',root).href;
    if(!invitation.open)invitation.showModal();
    return false;
  }

  function articleConfirmation(article, label) {
    const state = load(identity(profile()));
    const quota = Math.min(articlePrice, remaining(state));
    const available = remaining(state) + walletAvailable(state);
    const sufficient = available >= articlePrice;
    const source = quota === articlePrice ? '会员额度' : '充值余额';
    return `<form class="dsu-purchase">
      <button type="button" class="dsu-purchase-close" data-cancel aria-label="关闭解锁弹窗" autofocus><i class="iconfont icon-Close" aria-hidden="true"></i></button>
      <span class="dsu-purchase-icon" aria-hidden="true"><i class="iconfont icon-Lock"></i></span>
      <h2 id="dsu-dialog-title">解锁全文</h2>
      <p class="dsu-purchase-title">${esc(article)}</p>
      <dl class="dsu-purchase-breakdown">
        <div><dt>本次支付</dt><dd><strong>${articlePrice}</strong> DSU</dd></div>
        <div><dt>可用额度</dt><dd>${available} DSU</dd></div>
      </dl>
      <p class="dsu-purchase-note">${sufficient?'从'+source+'扣除。解锁后可随时回来阅读。':'可用额度不足。充值或开通会员后即可解锁。'}</p>
      <p role="status" class="dsu-error"></p>
      ${sufficient?`<button type="submit" class="dsu-button dsu-primary dsu-purchase-primary">${esc(label)}</button>
        <a class="dsu-purchase-account" href="${esc(accountURL)}" hidden>前往 DSU 账户</a>`:
        `<a class="dsu-button dsu-primary dsu-purchase-primary" href="${esc(accountURL)}">前往 DSU 账户</a>`}
    </form>`;
  }

  function showInsufficient(product){
    window.magazineCheckout.open({
      title:'单篇购买',product,issue:'永久有效',price:articlePrice,
      dsu:{available:()=>summary().available,isMember:()=>summary().isMember,membershipURL,balanceOnly:true}
    });
  }
  async function purchaseArticle(button){
    if(button.disabled||!requireMember('article'))return false;
    button.disabled=true;
    try{
      await change(state=>{
        const article=button.dataset.dsuArticle;
        if(ownsIssue(button.dataset.publication,button.dataset.edition))return;
        if(unlocked(state,article))return;
        applyCharge(state,'article',button.dataset.title,articlePrice,article);
        state.records[0].route=location.hash;
      });
      return true;
    }
    catch{showInsufficient(button.dataset.title);return false;}
    finally{button.disabled=false;}
  }
  function confirmAI(question,anchor=document.querySelector('#generate-dsu')){
    return window.longyuanConversation.confirmAt(question,anchor);
  }
  async function spendAI(question,operation){
    await change(state=>{
      applyCharge(state,'ai',question,aiPrice);
      const row=state.records[0];
      row.operation=operation;
      const previous=state.records.find((r,i)=>i>0&&r.operation===operation);
      if(previous){
        for(const key of ['amount','quota','wallet'])row[key]+=previous[key];
        state.records.splice(state.records.indexOf(previous),1);
      }
    });
  }
  function summary(){
    const owner=identity(profile());
    const state=owner?load(owner):{balance:0,records:[]};
    const quota=active(state)?planFor(state.subscription).quota:0;
    const left=remaining(state);
    const used=state.records.filter(row=>month(row.time)===month(Date.now()));
    return {isMember:active(state),left,quota,wallet:walletAvailable(state),available:left+walletAvailable(state),
      ai:used.reduce((total,row)=>total+(row.type==='ai'?row.amount:0),0),
      articles:used.reduce((total,row)=>total+(purchaseTypes.has(row.type)?row.amount:0),0)};
  }
  function rollPlan(previous,current){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const fields='.dsu-price-amount strong,.dsu-price-quota strong,.dsu-plan-features strong';
    const old=previous.querySelectorAll(fields);
    current.querySelectorAll(fields).forEach((field,index)=>{
      const text=field.textContent;
      if(text===old[index].textContent)return;
      const number=/[0-9][0-9,]*/;
      const source=old[index].textContent.match(number);
      const target=text.match(number);
      if(!source||!target) return;
      const start=Number(source[0].replaceAll(',',''));
      const end=Number(target[0].replaceAll(',',''));
      if(start===end)return;
      // Sample the whole amount so even equal end digits move together.
      const width=Math.max(source[0].length,target[0].length);
      const totals=[0,.137,.283,.426,.569,.714,.861,1].map(t=>
        Math.round(start+(end-start)*t).toLocaleString('zh-CN').padStart(width,'\u00a0'));
      const increasing=end>start;
      const reels=[];
      field.replaceChildren(text.slice(0,target.index));
      for(let i=0;i<width;i++){
        const values=totals.map(value=>value[i]);
        const cell=document.createElement('span');
        cell.textContent=values.at(-1).trim();
        cell.style.cssText='display:inline-block;position:relative;vertical-align:baseline;font:inherit;color:inherit;visibility:hidden;font-variant-numeric:tabular-nums';
        field.append(cell);
        const shadow=cell.attachShadow({mode:'open'});
        const clip=document.createElement('span');
        clip.setAttribute('aria-hidden','true');
        clip.style.cssText='position:absolute;visibility:visible;top:50%;left:50%;transform:translate(-50%,-50%);width:1em;height:1.1em;overflow:hidden;text-align:center;mask-image:linear-gradient(transparent,#000 17%,#000 83%,transparent)';
        const strip=document.createElement('span');
        strip.style.cssText='display:block;white-space:pre;line-height:1.1em';
        strip.textContent=(increasing?values:values.reverse()).join('\n');
        clip.append(strip);
        const spacer=document.createElement('span');
        spacer.textContent=values.includes(',')?',':'0';
        shadow.append(spacer,clip);
        const frames=['translateY(0)','translateY(-'+(100-100/values.length)+'%)'];
        const timing={duration:860,delay:(width-1-i)*34,fill:'both',easing:'cubic-bezier(.32,0,.24,1)'};
        reels.push(strip.animate({transform:increasing?frames:frames.reverse()},timing).finished);
        if(!totals[0][i].trim()||!totals.at(-1)[i].trim()){
          const size=spacer.getBoundingClientRect().width+'px';
          const widths=totals.map((_,step)=>step?size:'0px');
          reels.push(cell.animate({width:increasing?widths:widths.reverse()},timing).finished);
        }
      }
      field.append(text.slice(target.index+target[0].length));
      Promise.all(reels).then(()=>field.textContent=text);
    });
    const labels='.dsu-price-amount > span,.dsu-cycle-label,.dsu-plan-description';
    const before=previous.querySelectorAll(labels);
    current.querySelectorAll(labels).forEach((el,i)=>{
      if(!before[i]||el.textContent===before[i].textContent)return;
      const incoming=document.createElement('span');
      incoming.textContent=el.textContent;
      incoming.style.cssText='font:inherit;color:inherit';
      const outgoing=incoming.cloneNode(false);
      outgoing.textContent=before[i].firstElementChild?.textContent??before[i].textContent;
      outgoing.setAttribute('aria-hidden','true');
      outgoing.style.cssText+=';position:absolute;left:0;top:0;white-space:nowrap';
      el.style.position='relative';
      el.replaceChildren(incoming,outgoing);
      outgoing.animate({opacity:[1,0]},{duration:170,fill:'forwards'});
      incoming.animate({opacity:[0,1]},{duration:300,delay:110,fill:'both',easing:'ease-out'}).onfinish=()=>{
        el.replaceChildren(incoming.textContent);
        el.style.removeProperty('position');
      };
    });
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest('.dsu-billing-switch a');
    if(!link||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(link.hasAttribute('aria-current'))return;
    const previous=link.closest('.dsu-price-card');
    const period=new URLSearchParams(link.hash.split('?')[1]).get('period');
    const template=document.createElement('template');
    template.innerHTML=membership(null,period,true);
    const card=template.content.firstElementChild;
    history.replaceState(history.state,'',link.hash);
    previous.replaceWith(card);
    card.querySelector('[aria-current]').focus({preventScroll:true});
    rollPlan(previous,card);
  });
  function purchaseControls(base,auto){
    const key=auto?base+'-auto':base;
    const plan=plans[key],cycle=plan.months===12?'年':'月';
    const tier=base==='pro'?'Pro 会员':'AI 会员';
    return `<div class="dsu-plan-price-row">
      <div aria-live="polite">
        <div class="dsu-price-amount"><strong>¥${plan.price}</strong><span>/${cycle}</span></div>
        <p class="dsu-price-quota">每${cycle} <strong>${plan.quota.toLocaleString('zh-CN')} DSU</strong></p>
      </div>
      <div class="dsu-renew-controls">
        <button type="button" role="switch" class="dsu-switch dsu-plan-renewal" data-renew-plan="${base}" aria-label="${tier}连续包${cycle}" aria-checked="${auto}"><span class="dsu-cycle-label">连续包${cycle}</span><span class="dsu-switch-track" aria-hidden="true"></span></button>
      </div>
    </div>
    <button type="button" class="dsu-button dsu-primary dsu-plan-buy" data-dsu-checkout="${key}">开通${tier}</button>`;
  }
  document.addEventListener('click',event=>{
    const toggle=event.target.closest('[data-renew-plan]');
    if(!toggle)return;
    const host=toggle.closest('.dsu-plan-purchase');
    const previous=host.cloneNode(true);
    host.innerHTML=purchaseControls(toggle.dataset.renewPlan,toggle.getAttribute('aria-checked')!=='true');
    rollPlan(previous,host);
    host.querySelector('[role=switch]').focus({preventScroll:true});
  });
  function membership(code, period, cardOnly=false){
    const owner=identity(profile());
    const state=owner?load(owner):null;
    const buyQuota='<button type="button" class="dsu-button" data-dsu-recharge>购买额度</button>';
    const selected=period||code;
    const annual=['year','year-auto'].includes(selected);
    const ordinaryPlan=annual?'year':'month';
    const billing=`<nav class="dsu-billing-switch" aria-label="普通会员计费周期">
      <a href="#/membership?period=month" ${annual?'':'aria-current="true"'} aria-label="月付">月</a>
      <a href="#/membership?period=year" ${annual?'aria-current="true"':''} aria-label="年付">年</a>
    </nav>`;
    const aiUsage={issues:'约 50 本',articles:'约 300 篇',queries:'约 200 次'};
    const ordinaryUsage=annual?{issues:'约 600 本',articles:'约 3,600 篇',queries:'约 2,400 次'}:aiUsage;
    const proUsage={issues:'约 300 本',articles:'约 5,000 篇',queries:'约 5,000 次'};
    const planCard=(key,title,description,benefits)=>{
      const isPro=key==='pro';
      return `
      <article class="dsu-price-card ${isPro?'dsu-price-pro':''}">
        <div class="dsu-plan-head"><div><h2>${title}</h2><p class="dsu-plan-description">${description}</p></div>${isPro?'':billing}</div>
        <div class="dsu-plan-purchase">${purchaseControls(key,selected===key+'-auto')}</div>
        <ul class="dsu-plan-features" aria-label="${title}权益说明">
          ${benefits.map(([name,detail])=>`<li><i class="iconfont icon-Check" aria-hidden="true"></i><div><strong>${name}</strong><small>${detail}</small></div></li>`).join('')}
        </ul>
      </article>`;
    };
    const ordinaryCard=planCard(ordinaryPlan,'AI 会员',annual?'适合长期阅读与提问':'享 600 元权益',[
          [`解锁${ordinaryUsage.articles}文章`,'按篇解锁，继续阅读全文'],
          [`阅读${ordinaryUsage.issues}期刊`,'挑一期喜欢的杂志，从封面故事读起'],
          [`${ordinaryUsage.queries} AI 查询或对话`,'围绕感兴趣的话题查资料、接着问']
        ]);
    if(cardOnly)return ordinaryCard;
    const usagePanel=(tier,title,subtitle,description,quota,usage)=>`
      <div class="dsu-usage-panel" id="dsu-usage-${tier}">
        <div class="dsu-usage-overview">
          <h3>${title}</h3><p class="dsu-usage-subtitle">${subtitle}</p><p class="dsu-usage-description">${description}</p>
          <p class="dsu-usage-total"><strong>${quota}</strong><span>DSU/${tier==='pro'?'年':'月'}</span></p>
        </div>
        <dl class="dsu-usage-stats">
          ${[[usage.issues,'期刊'],[usage.articles,'文章'],[usage.queries,'AI查询和可信问答']].map(([value,label])=>{
            const [number,unit]=value.slice(2).split(' ');
            return `<div class="dsu-usage-stat"><dt>${label}</dt><dd><strong>${number.replaceAll(',','')}</strong><span>${unit}</span></dd></div>`;
          }).join('')}
        </dl>
      </div>`;
    const featuredIssues=['读者','第一财经','意林']
      .map(title=>window.magazinesHomeData?.magazines.find(issue=>issue.title===title))
      .filter(Boolean);
    const siteLink=route=>new URL(`index.html#/${route}`,root).href;
    const cover=issue=>`<img src="${esc(new URL(issue.cover,root).href)}" alt="" loading="lazy" width="180" height="244">`;
    const posterIssues=['读者','第一财经','译林','北京文学','环球人文地理','摄影世界','南风窗','瞭望东方周刊','科学24小时','财经','当代','南都周刊'];
    const posterTitles=[
      '屋之忆','一煲鸡带火一座城，幸福的烦恼','艾雅苏克河的猞猁','波伏瓦，在中国的40年',
      '活成“一人公司”，他们决定单干','悲剧“重生”为希望','创业补贴背后，一条灰色生意链','对话姚洋：AI过热遮住了更紧迫的现实',
      '知识产权案，挤爆中国法院？','《霍去病》爆火背后，AI短剧要变天了吗？','进口滴眼液涨价3倍，谁在助推？','伊朗战争干扰美国战略调整'
    ];
    const natureTitle='艾雅苏克河的猞猁';
    const posterIllustrations={
      '屋之忆':'https://kasparelr.github.io/agentui-shared-images/objects/f4/f48732d1e0c12ef2ce5013727e5c990c38a9ad3066f14a68d74217dfe7a94d69.webp',
      '一煲鸡带火一座城，幸福的烦恼':'https://kasparelr.github.io/agentui-shared-images/objects/d3/d3adba4659cf0e64fa12ac8d43b7edf596939e24e80de5af47de4d56e3db0e90.webp',
      '艾雅苏克河的猞猁':'https://kasparelr.github.io/agentui-shared-images/objects/c3/c3d610e097a25dbbc4e7adc9130fc9948eb1533860dc78d89f7560eb673e4d71.webp',
      '波伏瓦，在中国的40年':'https://kasparelr.github.io/agentui-shared-images/objects/b9/b9e668d804cc4c239465bf89d17d0f6a8cab0e9e3d18fca42d516f781dfafb62.webp',
      '活成“一人公司”，他们决定单干':'https://kasparelr.github.io/agentui-shared-images/objects/0d/0dc29c6bb1f2fd672d45e598082d6ed35dd2a306c830c6e6e808e688e341941a.webp',
      '悲剧“重生”为希望':'https://kasparelr.github.io/agentui-shared-images/objects/e0/e097c7589e7a4a1eb6d21d8840ae545c7dbf89cebdc6b88c21b68c3fd7b87ac3.webp',
      '创业补贴背后，一条灰色生意链':'https://kasparelr.github.io/agentui-shared-images/objects/0a/0a77a87de8b19b06231f21130ce0642da7e34f174beeb1289c54421733201514.webp',
      '对话姚洋：AI过热遮住了更紧迫的现实':'https://kasparelr.github.io/agentui-shared-images/objects/ca/ca3b9050f54c3b0073f96f5c7f303e0b8ab01d1f1d0afb9eaf8c71cb68153bf3.webp',
      '知识产权案，挤爆中国法院？':'https://kasparelr.github.io/agentui-shared-images/objects/70/7050133b24900fb30f9a131a5c2fb007455e8e9fd714ef5dbc50a4ddf1fbc029.webp',
      '《霍去病》爆火背后，AI短剧要变天了吗？':'https://kasparelr.github.io/agentui-shared-images/objects/7a/7a3f40459d9322a14cc189c3dd1d4644d4ef356fbbfef2a05f5ef45ab1a1c65c.webp',
      '进口滴眼液涨价3倍，谁在助推？':'https://kasparelr.github.io/agentui-shared-images/objects/d6/d6a2fa56995176801e4a1f6b330c3379a7a75049132d98396c6170ff731e4145.webp',
      '伊朗战争干扰美国战略调整':'https://kasparelr.github.io/agentui-shared-images/objects/ea/eab0c52ec7d03097f0cfe3ab134908b48d388767cddf34a2e675b33587864e36.webp'
    };
    const posterTracks=[0,4,8].map(start=>{
      const tiles=posterIssues.slice(start,start+4).flatMap((name,index)=>{
        const issue=name==='南风窗'?{title:name,cover:'assets/claimed-nanfc/nafc202609-z.jpg'}:
          window.magazinesHomeData?.magazines.find(item=>item.title===name);
        const title=posterTitles[start+index];
        const photo=posterIllustrations[title];
        return [
          issue?`<li class="dsu-poster-cover"><img src="${esc(new URL(issue.cover,root).href)}" alt="${esc(issue.title)}" loading="lazy" decoding="async" width="180" height="244"></li>`:'',
          photo?`<li class="dsu-poster-story"><img src="${esc(new URL(photo,root).href)}" alt="" loading="lazy" decoding="async" width="320" height="180"><div><span>${title===natureTitle?'十月少年文学':'南风窗'}</span><strong>${esc(title)}</strong></div></li>`:''
        ];
      }).join('');
      return tiles?`<div class="dsu-poster-row"><div class="dsu-poster-track"><ul>${tiles}</ul><ul aria-hidden="true">${tiles}</ul></div></div>`:'';
    }).join('');
    const faq=[
      ['如何开具发票？','当前是演示环境，支付为模拟操作，无法开具发票。会员购买和充值的演示订单可在个人中心的「消费记录」查看。'],
      ['如何升级会员套餐？','可在本页选择新的会员套餐。演示中支付成功后，新套餐立即生效，当前已消耗的会员额度计入新套餐。'],
      ['DSU 用完了，如何购买额外额度？',`点击上方的「购买额度」即可充值，单笔 ${minimum} DSU 起充。消费时优先使用会员额度，剩余部分从可用的充值余额扣除。`],
      ['会员权益有效期是多久？','月度会员自开通起有效 1 个月，普通年费会员和年度 Pro 套餐有效 1 年。连续订阅会在到期后进入下一周期，本期未用完的会员额度到期失效。'],
      ['在哪里查看额度与消耗明细？','打开个人中心的「会员与 DSU」，可以查看会员额度、可用的充值余额，以及购买和问答的消耗明细。'],
      ['怎么取消自动续费？','在个人中心的「会员与 DSU」打开当前套餐，选择「取消订阅」。取消后，本期剩余额度仍可用至到期。']
    ];
    return `<section class="dsu-pricing dsu-pricing-comparison">
      <header class="dsu-offer-hero">
        <h1>阅读更尽兴，<br><span>思考更深入</span></h1>
        <p>把喜欢的内容读进去，把好奇的问题问下去。用一份 DSU，读期刊、读文章，也能用可信搜索和 AI 问答继续探索。</p>
      </header>
      <div class="dsu-membership-grid" aria-label="会员套餐">
        ${ordinaryCard}
        ${planCard('pro','Pro 会员','适合学术和专业研究',[
          [`查阅${proUsage.articles}文章`,'围绕课题集中查阅相关文章'],
          [`阅读${proUsage.issues}期刊`,'跨期查找资料，比较不同报道和观点'],
          [`${proUsage.queries} AI 对话`,'用可信搜索、AI 对话与可信 API 继续追问']
        ])}
      </div>

      <div class="dsu-pricing-foot">
        <div>${state?`<span class="dsu-pricing-balance-label">当前余额</span>
          <strong data-dsu-pricing-balance>${(remaining(state)+walletAvailable(state)).toLocaleString('zh-CN')} DSU 可用</strong>`:'<strong>单独购买额度</strong>'}
          <p>单笔 ${minimum} DSU 起充</p>
        </div>${buyQuota}
      </div>

      <section class="dsu-offer-section dsu-usage-summary" aria-labelledby="dsu-uses-heading">
        <div class="dsu-usage-heading">
          <h2 id="dsu-uses-heading">DSU 怎么用，由你决定</h2>
          <p>DSU 是龙源的阅读单位，可用于读期刊、读文章、可信搜索、AI 对话和调用可信 API。</p>
        </div>
        <div class="dsu-usage-content">
          <fieldset class="dsu-usage-switch" aria-label="查看会员额度">
            <label><input type="radio" name="dsu-usage-tier" value="ai" aria-controls="dsu-usage-ai" checked><span>AI会员</span></label>
            <label><input type="radio" name="dsu-usage-tier" value="pro" aria-controls="dsu-usage-pro"><span>Pro会员</span></label>
          </fieldset>
          ${usagePanel('ai','AI会员','每一份 DSU，都花在阅读与思考上','适合日常阅读与提问。每月 300 DSU，可按需阅读期刊和文章，使用可信搜索和 AI 对话。',monthlyQuota,aiUsage)}
          ${usagePanel('pro','Pro会员','研究更深入，额度也更从容','面向学术和专业研究。每年 5,000 DSU，支持更频繁的期刊阅读、文章检索和 AI 对话。',plans.pro.quota,proUsage)}
        </div>
      </section>

      <section class="dsu-offer-section dsu-reading-section" aria-labelledby="dsu-reading-scenes">
        <h2 id="dsu-reading-scenes">从随便翻翻，到读有所得</h2>
        <p>挑一本期刊、读一篇文章，或带着问题继续查下去。</p>
        <div class="dsu-reading-scenes">
          <article class="dsu-reading-card dsu-reading-periodicals">
            <div class="dsu-reading-copy">
              <h3><a href="${siteLink('magazines')}">翻开一本期刊</a></h3>
              <p>从《读者》的生活故事，到《第一财经》的商业观察，再到《意林》的成长与思考。</p>
            </div>
            <div class="dsu-mini-covers" aria-hidden="true">${featuredIssues.slice(0,3).map(cover).join('')}</div>
          </article>
          <article class="dsu-reading-card dsu-reading-article">
            <img class="dsu-reading-photo" src="${new URL('assets/claimed-october/topic.png',root).href}" alt="" width="640" height="360" loading="lazy">
            <div class="dsu-reading-copy">
              <span class="dsu-reading-label">十月少年文学 · 动物小说</span>
              <h3><a href="#/article/2?context=magazine&amp;resource=${encodeURIComponent('十月少年文学')}&amp;topic=topic-mudsnwbq">艾雅苏克河的猞猁</a></h3>
              <p>一封来自森林深处的消息，把猞猁、驯鹿和鄂温克人的生活连在一起。</p>
            </div>
          </article>
          <article class="dsu-reading-card dsu-reading-answer">
            <div>
              <span class="dsu-reading-label" aria-label="可信问答示例">可信问答</span>
              <h3>写猞猁的故事，为什么还要写驯鹿和鄂温克人？</h3>
            </div>
            <div>
              <p>把三者放在一起，读者就能从一只动物的故事，看到森林如何连接野生动物与人的生活。重读时，可以留意作者何时把视角从猞猁转向驯鹿和人。</p>
            </div>
          </article>
        </div>
      </section>
      ${posterTracks?`<section class="dsu-poster-wall" aria-labelledby="dsu-featured-issues">
        <h2 id="dsu-featured-issues">今天想读什么？</h2>
        <p class="dsu-poster-note">文章海报采用 AI 生成配图</p>
        <div class="dsu-poster-rows" id="dsu-poster-rows" tabindex="0" aria-label="杂志封面与文章海报">
          ${posterTracks}
        </div>
      </section>`:''}


      <section class="dsu-pricing-faq" aria-labelledby="dsu-faq-heading">
        <div class="dsu-faq-inner">
        <h2 id="dsu-faq-heading">常见问题</h2>
        <div class="dsu-faq-list">${faq.map(([question,answer])=>`<details>
          <summary>${esc(question)}<i class="iconfont icon-Arrow_Forward-3 dsu-faq-arrow" aria-hidden="true"></i></summary>
          <p>${esc(answer)}</p>
        </details>`).join('')}</div>
        </div>
      </section>
    </section>`;
  }
  function updatePosterSpeed(event){
    if(event.pointerType!=='mouse')return;
    const rows=event.target.closest?.('.dsu-poster-rows');
    if(!rows||rows.contains(event.relatedTarget))return;
    const rate=event.type==='pointerover'?0.35:1;
    for(const track of rows.querySelectorAll('.dsu-poster-track')){
      track.getAnimations().find(animation=>animation.animationName==='dsu-poster-scroll')?.updatePlaybackRate(rate);
    }
  }
  document.addEventListener('pointerover',updatePosterSpeed,true);
  document.addEventListener('pointerout',updatePosterSpeed,true);

  const purchaseTypes=new Set(['article','issue','subscription','purchase']);
  function usageType(record){
    if(purchaseTypes.has(record.type))return 'purchase';
    if(record.type==='ai')return 'ai';
  }
  function quotaUsage(state){
    const member=active(state),plan=state.subscription;
    const quota=member?planFor(plan).quota:0;
    const used=member?plan.used:0;
    let remaining=used;
    const totals={purchase:0,ai:0};
    function count(kind,amount){
      if(!kind||!remaining)return;
      const recorded=Math.min(remaining,Math.max(0,Number(amount)||0));
      totals[kind]+=recorded;
      remaining-=recorded;
    }
    if(member){
      for(const record of state.records){
        if(record.time>=plan.start)count(usageType(record),record.quota);
      }
      count('purchase',plan.usageCarry?.purchase??plan.usageCarry?.article);
      count('ai',plan.usageCarry?.ai);
      // Older accounts carried the used total but did not persist its split.
      if(remaining){
        const previous=state.records.filter(record=>record.time<plan.start).sort((a,b)=>b.time-a.time);
        for(const record of previous)count(usageType(record),record.quota);
      }
    }
    return {used,quota,percent:quota?used/quota*100:0,...totals,missing:remaining};
  }
  function quotaProgress(usage){
    const scale=Math.max(usage.used,usage.quota,1);
    return {total:usage.used/scale*100,
      segments:[['purchase',usage.purchase/scale*100],['ai',usage.ai/scale*100]]};
  }
  function quotaSegments(progress){
    return progress.segments.map(([kind,percent])=>`<span data-usage="${kind}" style="width:${percent}%"></span>`).join('');
  }
  function panel(filter = 'all', view) {
    const state = load(identity(profile()));
    const records = state.records.filter(record => filter === 'all' || usageType(record) === (filter==='article'?'purchase':filter));
    const groups = new Map();
    const dayFormat = new Intl.DateTimeFormat('zh-CN',{dateStyle:'long',timeZone:'Asia/Shanghai'});
    const timeFormat = new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Shanghai'});
    for (const record of records) {
      const day = dayFormat.format(record.time);
      if (!groups.has(day)) groups.set(day,[]);
      groups.get(day).push(record);
    }
    const ledger = `<section class="dsu-section dsu-ledger" id="dsu-ledger"><header class="dsu-row"><h3>消费流水</h3>
        <nav class="dsu-filters" aria-label="消费类型">${[['all','全部'],['article','购买记录'],['ai','问答消耗']].map(([id,label]) =>
          `<a class="dsu-button dsu-filter" href="#/me?tab=dsu&amp;view=usage&amp;filter=${id}" ${filter===id?'aria-current="page"':''}>${label}</a>`).join('')}</nav></header>
        ${records.length ? [...groups].map(([day,rows])=>`<section class="dsu-record-day"><h4>${day}</h4>
          <ul class="dsu-records">${rows.map(record=>{
          const source = (record.example?'样例 · ':'')+[record.quota && '会员额度 '+record.quota,record.wallet && '充值余额 '+record.wallet].filter(Boolean).join(' + ')+' DSU';
          return `<li title="${esc(source)}"><time datetime="${new Date(record.time).toISOString()}">${timeFormat.format(record.time)}</time>
          <div class="dsu-record-copy"><span class="dsu-record-type">${({article:'解锁文章',issue:'购买单期',subscription:'订阅期刊',purchase:'购买',ai:'问答消耗'})[record.type]||'DSU'}</span><strong>${esc(record.description)}</strong></div>
          <b>−${record.amount} DSU</b><small class="dsu-record-source">${esc(source)}</small></li>`;
          }).join('')}</ul></section>`).join(''):'<p>暂无此类消费记录。</p>'}</section>`;
    const member=active(state),plan=state.subscription,totals=quotaUsage(state);
    const {used,quota,percent,missing}=totals;
    const progress=quotaProgress(totals);
    const walletEnabled=state.walletEnabled!==false;
    const planManagement=member&&view==='plan';
    const walletUsage=state.records.reduce((total,row)=>total+(row.wallet||0),0);
    const walletTotal=walletUsage+state.balance;
    const expiry=member?(plan.autoRenew?'下次续费 '+date(plan.expires)+' · ¥'+planFor(plan).price:(planFor(plan).auto?'已取消自动续费，权益至 ':'本期额度有效至 ')+date(plan.expires)):'开通会员后可使用套餐额度。';
    return `<div class="dsu-panel dsu-subscriptions dsu-account-overview">
      <header class="dsu-account-title"><h2>DSU 订阅与用量</h2><p>会员额度与充值余额</p></header>
      <section class="dsu-summary dsu-account-card" aria-label="当前套餐">
        <div><p class="dsu-card-label">当前套餐</p>
          <strong>${member?`<a href="#/me?tab=dsu${planManagement?'':'&amp;view=plan'}" aria-label="管理${esc(planFor(plan).name)}">${esc(planFor(plan).name)}</a>`:'尚未订阅'}</strong>
          <p class="dsu-card-detail">${expiry}</p>
        </div>
        <div class="dsu-actions">
          ${planManagement?(plan.autoRenew?'<button type="button" class="dsu-button" data-dsu-cancel>取消订阅</button>':
            '<button type="button" class="dsu-button" data-dsu-renew>续费</button>'):''}
          <a class="dsu-button" href="#/membership">购买会员</a>
        </div>
      </section>
      <section class="dsu-section dsu-usage"><h3>会员额度用量</h3>
        <div class="dsu-usage-progress">
        <div class="dsu-row"><p>已用 <b>${used} / ${quota} DSU</b></p><span class="dsu-tag">${percent.toFixed(1)}%</span></div>
        <div class="dsu-progress" style="--usage-total:${progress.total}%" aria-hidden="true">${quotaSegments(progress)}</div>
        <div class="dsu-legend"><span title="${totals.purchase} DSU">购买消耗</span><span title="${totals.ai} DSU">问答消耗</span></div>
        ${missing?'<p class="dsu-usage-history-note">部分历史流水缺失。</p>':''}</div>
      </section>
      <section class="dsu-section dsu-wallet"><h3>充值额度</h3><div class="dsu-wallet-card dsu-account-card">
        <div><p class="dsu-card-label">当前余额</p>
          <strong>${walletAvailable(state)} DSU 可用</strong>
          <p class="dsu-card-detail">单笔 ${minimum} DSU 起充</p>
        </div>
        <button type="button" class="dsu-button" data-dsu-recharge>购买额度</button>
        <div class="dsu-account-card-settings">
          <p class="dsu-card-detail">已消耗 ${walletUsage} / ${walletTotal} DSU</p>
          <div class="dsu-progress" role="progressbar" aria-label="充值额度消耗" aria-valuemin="0" aria-valuemax="${walletTotal||1}" aria-valuenow="${walletUsage}"><span data-usage="purchase" style="width:${walletTotal?100*walletUsage/walletTotal:0}%"></span></div>
        </div>
        <div class="dsu-account-card-settings">
         <div class="dsu-row"><p>使用充值余额</p><button type="button" class="dsu-switch" role="switch" aria-label="使用充值余额" aria-checked="${walletEnabled}" data-dsu-wallet><span class="dsu-switch-track" aria-hidden="true"></span></button></div>
        </div>
      </div></section>
      ${ledger}</div>`;
  }

  function openMembershipPayment(selected,renewal){
    const owner=identity(profile());
    const code=renewal?(load(owner).subscription?.code||'month-auto'):selected;
    const plan=plans[code];
    if(!plan)return;
    window.magazineCheckout.open({
      title:renewal?'会员续费':'支付会员订单',
      product:plan.name,
      issue:plan.months===1?'1个月':'1年',
      membership:{quota:plan.quota,renewal:plan.auto&&!renewal?'每'+(plan.months===12?'年':'月')+'自动续费 ¥'+plan.price+'，可随时取消':'到期后按需续订'},
      price:plan.price,
      success:renewal?'续费成功':'会员开通成功',
      onPaid:()=>change(state=>{
        if(identity(profile())!==owner)throw Error('账号已切换，请重新提交订单。');
        if(plan.auto&&!renewal&&active(state)&&state.subscription.autoRenew&&state.subscription.code===code)throw Error('已开通'+plan.name+'，请勿重复支付。');
        const start=Date.now();
        (state.payments??=[]).unshift({title:(renewal?'会员续费 · ':'购买会员 · ')+plan.name,amount:plan.price,time:start});
        if(renewal){
          if(!active(state)||planFor(state.subscription)!==plan)throw Error('会员状态已更新，请重新提交订单。');
          state.subscription.expires=addMonths(state.subscription.expires,plan.months);
          return;
        }
        const {used,purchase,ai}=quotaUsage(state);
        state.subscription={code,start,day:new Date(start).getUTCDate(),expires:addMonths(start,plan.months),used,autoRenew:Boolean(plan.auto),
          usageCarry:{purchase,ai}};
      }),
      onDone:()=>{location.hash=plan.auto?'#/me?tab=dsu&view=plan':'#/me?tab=dsu';}
    });
  }

  document.addEventListener('click', async event => {
    const checkout=event.target.closest('[data-dsu-checkout],[data-dsu-renew]');
    if(checkout){
      const selected=checkout.dataset.dsuCheckout;
      const renewal=checkout.hasAttribute('data-dsu-renew');
      if(signedIn())openMembershipPayment(selected,renewal);
      else document.querySelector('.qikan-auth-dialog:modal')?.addEventListener('close',()=>{
        if(profile())openMembershipPayment(selected,renewal);
      },{once:true});
      return;
    }
    const button = event.target.closest('[data-dsu-article],[data-dsu-recharge],[data-dsu-wallet],[data-dsu-cancel]');
    if (!button) return;
    if (button.hasAttribute('data-dsu-article')) {
      if (await purchaseArticle(button)) window.dispatchEvent(new CustomEvent('dsu-article-unlocked', {detail:button}));
      return;
    }
    if (!signedIn()) return;
    if (button.hasAttribute('data-dsu-wallet')) {
      await change(state => { state.walletEnabled = state.walletEnabled === false; });
      document.querySelector('[data-dsu-wallet]')?.focus();
      return;
    }
    if (button.hasAttribute('data-dsu-cancel')) {
      const cancelOwner=identity(profile()),cancelPlan=load(cancelOwner).subscription;
      await confirm({title:'取消订阅',label:'确认取消订阅',
        message:'本期剩余额度可用至到期，到期后停止续订。',
        submit:()=>change(state=>{
          if(!active(state)||!state.subscription.autoRenew)throw Error('当前没有自动续订的套餐。');
          if(identity(profile())!==cancelOwner||state.subscription.start!==cancelPlan.start)throw Error('套餐已变更，请重新确认。');
          state.subscription.autoRenew=false;
        })});
      return;
    }
    openRecharge();
  });

  function openRecharge(onDone){
    if(!requireMember('recharge'))return;
    const owner=identity(profile());
    window.magazineCheckout.open({
      title:'充值 DSU',product:'DSU 额度',minimum,success:'充值成功',onDone,
      onPaid:amount=>change(state=>{
        if(identity(profile())!==owner)throw Error('账号已切换，请重新提交订单。');
        state.balance+=amount;
        (state.payments??=[]).unshift({title:'充值 DSU',amount,time:Date.now()});
      })
    });
  }

  function mountPublicationPurchase(trigger,{kind,id,...options}){
    const owned=()=>kind==='issue'?ownsIssue(options.publication,options.edition):purchaseRows(kind).some(row=>row.id===id&&addMonths(row.time,12)>Date.now());
    const originalLabel=trigger.textContent;
    function reflectOwnership(){
      trigger.disabled=Boolean(owned());
      trigger.textContent=trigger.disabled?(kind==='subscription'?'已订购':'已购买'):originalLabel;
    }
    reflectOwnership();
    window.addEventListener('club-session-change',reflectOwnership);
    function open(){
      const owner=identity(profile());
      if(!owner||!trigger.isConnected||!requireMember(kind))return;
      const publication=kind+':'+id;
      const hasPurchase=state=>state.records.some(record=>record.publication===publication&&(kind==='issue'||addMonths(record.time,12)>Date.now()));
      if(owned()){reflectOwnership();return;}
      const annual=kind==='subscription';
      const now=Date.now();
      const validity=time=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(time).replaceAll('-','.');
      window.magazineCheckout.open({
        ...options,
        title:annual?'期刊订购':'单期购买',
        product:annual?id:id==='dycy202609'?'第一财经 2026年09期':options.product,
        issue:annual?validity(now)+'–'+validity(addMonths(now,12)):'永久有效',
        dsu:{available:()=>summary().available,isMember:()=>summary().isMember,membershipURL},
        onPaid:async amount=>{
          await change(state=>{
            if(identity(profile())!==owner)throw Error('账号已切换，请重新提交订单。');
            if(owned())throw Error('已拥有该刊阅读权益。');
            if(!hasPurchase(state))applyCharge(state,kind,options.title,amount,undefined,publication);
          });
          options.onPaid?.();
          reflectOwnership();
        }
      });
    }
    trigger.addEventListener('click',()=>{
      if(signedIn())open();
      else document.querySelector('.qikan-auth-dialog:modal')?.addEventListener('close',open,{once:true});
    });
  }

  window.qikanDSU = {
    page(a) { return window.qikanArticleRoutes?.[articleId(a)]; },
    panel, membership, summary, requireMember, mountPublicationPurchase, ownsIssue, confirmAI,
    aiPromptKey(kind){
      const owner=identity(profile());
      return owner?'qikan-ai-prompt:'+owner+':'+kind+':'+aiPrice:null;
    },
    chargeAI: question=>change(state=>applyCharge(state,'ai',question,aiPrice)),
    paymentHistory(){
      const owner=identity(profile());
      const rows=owner?load(owner).payments||[]:[];
      return `<h2>消费记录</h2>${rows.length?`<ul class="qikan-cash-history">${rows.map(row=>`<li><div><strong>${esc(row.title)}</strong><small>${date(row.time)}</small></div><b>${yuan.format(row.amount)}</b></li>`).join('')}</ul>`:'<p>暂无消费记录。</p>'}`;
    },
    accountSummary(){
      const owner=identity(profile());
      const usage=summary();
      const state=owner?load(owner):null;
      const plan=state&&active(state)?state.subscription:null;
      const totals=plan?quotaUsage(state):null;
      return {plan:plan?planFor(plan).name:'尚未订阅',expires:plan?new Intl.DateTimeFormat('sv-SE',{dateStyle:'short',timeZone:'Asia/Shanghai'}).format(plan.expires):'',
        available:usage.available,purchase:totals?.purchase??usage.articles,answers:totals?.ai??usage.ai};
    },
    readingUnlocks(){const owner=identity(profile());return owner?load(owner).records.filter(row=>row.type==='article'&&row.article):[];}, spendAI, signedIn, accountURL, membershipURL, articleId, articlePrice, aiPrice,
    canRead(a) {
      const owner=identity(profile()),article=articleId(a);
      if(!owner)return false;
      return unlocked(load(owner),article)||ownsIssue(a.resource||a.rid,a.issueLabel||(a.rid==='第一财经'?'2026年09期':''));
    },
    gate(a, preview) {
      return `<div class="dsu-gate">
        <div class="portal-prose dsu-reading-excerpt">${preview}</div>
        <section class="dsu-reading-unlock" aria-label="全文解锁">
          <div class="dsu-reading-divider" aria-hidden="true"><i class="iconfont icon-Lock"></i></div>
          <h2>解锁全文</h2>
          <p>解锁后可以随时回来阅读。</p>
          <button type="button" class="dsu-button dsu-reading-button" data-dsu-article="${esc(articleId(a))}" data-publication="${esc(a.resource||a.rid)}" data-edition="${esc(a.issueLabel||(a.rid==='第一财经'?'2026年09期':''))}" data-title="${esc(a.title)}">用 ${articlePrice} DSU 解锁全文</button>
        </section>
      </div>`;
    }
  };
  const quickMenu=document.createElement('div');
  quickMenu.setAttribute('role','navigation');
  quickMenu.className='dsu-avatar-menu';
  quickMenu.id='dsu-avatar-menu';
  quickMenu.setAttribute('popover','manual');
  quickMenu.setAttribute('aria-label','账户快捷菜单');
  const observedAccounts=new WeakSet();
  let activeAccount,closeTimer,ignoreFocus=false,menuKey='';
  function closeMenu(){
    clearTimeout(closeTimer);
    if(!activeAccount)return;
    quickMenu.hidePopover();
    activeAccount.setAttribute('aria-expanded','false');
    activeAccount=null;
  }
  const inRail=account=>account?.closest('.topbar') && getComputedStyle(account).getPropertyValue('--kr-rail').trim();
  // Handle the rail before the shared document-level profile navigation.
  window.addEventListener('click',event=>{
    const account=event.target.closest('.nav-login.is-signed-in');
    if(!inRail(account)||!profile())return;
    event.preventDefault();
    event.stopPropagation();
    if(activeAccount===account)closeMenu();
    else openMenu(account);
  },true);
  window.addEventListener('hashchange',closeMenu);
  function placeMenu(){
    const bounds=activeAccount.getBoundingClientRect();
    const rail=activeAccount.closest('.topbar');
    if(inRail(activeAccount)){
      quickMenu.style.left=rail.getBoundingClientRect().right+8+'px';
      quickMenu.style.top=Math.max(8,Math.min(bounds.bottom,innerHeight-8)-quickMenu.offsetHeight)+'px';
      return;
    }
    quickMenu.style.left=Math.max(8,Math.min(bounds.left,innerWidth-quickMenu.offsetWidth-8))+'px';
    quickMenu.style.top=Math.min(bounds.bottom+8,Math.max(8,innerHeight-quickMenu.offsetHeight-8))+'px';
  }
  function openMenu(account){
    clearTimeout(closeTimer);
    if(account===activeAccount||!profile())return;
    closeMenu();
    activeAccount=account;
    account.after(quickMenu);
    quickMenu.showPopover();
    placeMenu();
    account.setAttribute('aria-expanded','true');
  }
  function maybeClose(){
    if(inRail(activeAccount))return;
    clearTimeout(closeTimer);
    closeTimer=setTimeout(()=>{
      if(activeAccount?.matches(':hover')||quickMenu.matches(':hover')||quickMenu.contains(document.activeElement))return;
      closeMenu();
    },160);
  }
  quickMenu.addEventListener('pointerenter',()=>clearTimeout(closeTimer));
  quickMenu.addEventListener('pointerleave',maybeClose);
  quickMenu.addEventListener('focusout',maybeClose);
  quickMenu.addEventListener('click',event=>{
    if(event.target.closest('[data-avatar-signout]')){
      closeMenu();
      window.clubSession.logout();
      return;
    }
    if(event.target.closest('a'))closeMenu();
  });
  document.addEventListener('pointerdown',event=>{
    if(activeAccount&&!activeAccount.contains(event.target)&&!quickMenu.contains(event.target))closeMenu();
  });
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape'||!activeAccount)return;
    const account=activeAccount;
    const restore=quickMenu.contains(document.activeElement);
    closeMenu();
    if(restore){
      ignoreFocus=true;
      account.focus({preventScroll:true});
      ignoreFocus=false;
    }
  });
  window.addEventListener('resize',()=>{if(activeAccount)placeMenu();});
  window.addEventListener('scroll',()=>{if(activeAccount)placeMenu();},{passive:true});
  window.addEventListener('hashchange',closeMenu);
  function refreshAvatarUsage(){
    const owner=profile();
    if(!owner){
      closeMenu();menuKey='';
      document.querySelectorAll('header [aria-controls="dsu-avatar-menu"]').forEach(account=>{
        account.removeAttribute('aria-description');
        account.removeAttribute('aria-controls');
        account.removeAttribute('aria-expanded');
      });
      return;
    }
    if(activeAccount&&!activeAccount.isConnected)closeMenu();
    const state=load(identity(owner));
    const totals=quotaUsage(state);
    const {used,quota,percent,purchase,ai,missing}=totals;
    const progress=quotaProgress(totals);
    const quotaLeft=remaining(state),available=quotaLeft+walletAvailable(state);
    const plan=active(state)?state.subscription:null;
    const planName=plan?planFor(plan).name:'尚未订阅';
    const expiry=plan?new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short'}).format(plan.expires).replaceAll('-','.'):'';
    const nextKey=JSON.stringify([owner.avatar,owner.nickname,planName,expiry,used,quota,purchase,ai,missing]);
    if(nextKey!==menuKey){
      menuKey=nextKey;
      const avatarURL=new URL(owner.avatar,root);
      const links=[['overview','我的阅读'],['profile','基本信息'],['dsu','会员与 DSU']];
      const arrow=new URL('assets/figma-identity/account-menu-arrow.svg',root);
      const flash=new URL('assets/figma-identity/account-plan-flash.svg',root);
      quickMenu.innerHTML=`<div class="dsu-menu-profile">
       <img src="${esc(avatarURL)}" class="dsu-menu-avatar" width="40" height="40" alt="">
       <div><strong>${esc(owner.nickname)}</strong><p><span>${esc(planName)}</span>${expiry?`<span>有效期至：${expiry}</span>`:''}</p></div>
      </div>
      <div class="dsu-menu-usage">
       <div class="dsu-menu-usage-line"><p>已用 <b>${used} / ${quota} DSU</b></p><span>${percent.toFixed(1)}%</span></div>
       <div class="dsu-menu-progress" style="--usage-total:${progress.total}%" aria-hidden="true">${quotaSegments(progress)}</div>
       <div class="dsu-menu-legend"><span>购买消耗</span><span>问答消耗</span></div>${missing?'<p class="dsu-usage-history-note">部分历史流水缺失。</p>':''}
      </div>
      <div class="dsu-menu-links">${links.map(([tab,label])=>`<a href="${esc(new URL('portal.html#/me?tab='+tab,root))}">${label}<img src="${esc(arrow)}" alt=""></a>`).join('')}</div>
      <div class="dsu-menu-links dsu-menu-plan-link"><a href="${esc(membershipURL)}">会员套餐<img src="${esc(flash)}" alt=""></a></div>
      <div class="dsu-menu-links"><button type="button" data-avatar-signout>退出登录</button></div>`;
    }
    for(const avatar of document.querySelectorAll('header .club-account-avatar')){
      const account=avatar.closest('.login,.nav-login');
      if(!account)continue;
      let meter=avatar.closest('.dsu-avatar-meter');
      if(!meter){
        meter=document.createElement('span');
        meter.className='dsu-avatar-meter';
        meter.innerHTML=`<svg viewBox="0 0 40 40" aria-hidden="true">
          <circle class="dsu-avatar-track" cx="20" cy="20" r="18"/>
          <circle class="dsu-avatar-total" cx="20" cy="20" r="18" pathLength="100"/>
          ${progress.segments.map(([kind])=>`<circle class="dsu-avatar-arc" data-usage="${kind}" cx="20" cy="20" r="18" pathLength="100"/>`).join('')}
        </svg>`;
        avatar.before(meter);meter.prepend(avatar);
      }
      meter.querySelector('.dsu-avatar-total').setAttribute('stroke-dasharray',`${progress.total} 100`);
      let offset=0;
      for(const [kind,length] of progress.segments){
        const arc=meter.querySelector(`circle[data-usage="${kind}"]`);
        arc.setAttribute('stroke-dasharray',`${length} 100`);
        arc.setAttribute('stroke-dashoffset',String(-offset));
        offset+=length;
      }
      account.setAttribute('aria-description',`已用 ${used} / ${quota} DSU（${percent.toFixed(1)}%），可用 ${available} DSU。按向下键打开账户快捷菜单。`);
      account.setAttribute('aria-controls',quickMenu.id);
      account.setAttribute('aria-expanded',String(activeAccount===account));
      if(observedAccounts.has(account))continue;
      observedAccounts.add(account);
      account.addEventListener('pointerenter',event=>{if(!inRail(account)&&event.pointerType!=='touch')openMenu(account);});
      account.addEventListener('pointerleave',maybeClose);
      account.addEventListener('focus',()=>{if(!inRail(account)&&!ignoreFocus&&account.matches(':focus-visible'))openMenu(account);});
      account.addEventListener('blur',maybeClose);
      account.addEventListener('keydown',event=>{
        if(event.key!=='ArrowDown'||!profile())return;
        event.preventDefault();
        openMenu(account);
        quickMenu.querySelector('a')?.focus();
      });
    }
  }
  window.addEventListener('dsu-change',()=>{
    refreshAvatarUsage();
    const balance=document.querySelector('[data-dsu-pricing-balance]');
    if(balance)balance.textContent=summary().available.toLocaleString('zh-CN')+' DSU 可用';
  });
  window.addEventListener('club-session-change',refreshAvatarUsage);
  window.addEventListener('storage',event=>{if(event.key?.startsWith('qikan-dsu:'))refreshAvatarUsage();});
  const header=document.querySelector('body > header');
  if(header)new MutationObserver(refreshAvatarUsage).observe(header,{childList:true,subtree:true});
  refreshAvatarUsage();
})();

// All share actions use the publication dialog, including the manual copy fallback.
window.qikanShare = function(kind,title,url){
 let dialog=document.getElementById('mh-share-dialog');
 if(!dialog){
  dialog=document.createElement('dialog');
  dialog.id='mh-share-dialog';
  dialog.innerHTML=`<div class="mh-dialog-head"><h2></h2><button id="mh-close-share" aria-label="关闭分享"><i class="iconfont icon-Close" aria-hidden="true"></i></button></div><p></p><label for="mh-share-url"></label><div class="mh-copy-row"><input id="mh-share-url" readonly><button class="mh-button mh-primary" id="mh-copy">复制链接</button></div>`;
  document.body.append(dialog);
 }
 dialog.setAttribute('aria-label','分享'+kind);
 dialog.querySelector('h2').textContent='分享'+(kind==='刊物'?'这本刊':kind);
 dialog.querySelector('p').textContent=kind==='报告'?'链接包含问题和研究设置，分享前请核对内容。':'把《'+title+'》分享给同样好奇世界的人。';
 dialog.querySelector('label').textContent=kind+'链接';
 const input=dialog.querySelector('input'),copy=dialog.querySelector('#mh-copy');
 input.value=url;
 copy.textContent='复制链接';
 dialog.querySelector('#mh-close-share').onclick=()=>dialog.close();
 copy.onclick=async()=>{
  input.select();
  try{await navigator.clipboard.writeText(input.value);copy.textContent='已复制'}
  catch{input.focus();input.select();copy.textContent='请手动复制'}
 };
 dialog.showModal();
};
