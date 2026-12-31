/*
 Xiao Ping · 小苹 — portfolio messenger
 Dependency-free Web Component. Add <xiao-ping-chat></xiao-ping-chat>.
 Original portfolio UI; not an Apple/iMessage clone or connected messaging service.

 Changes made for this portfolio are marked [kmt]: bilingual text, site fonts, cursor, reduced motion,
 larger touch targets, on-screen keyboard, and wake-up. Everything else is as supplied.
*/
(() => {
  'use strict';
  if (customElements.get('xiao-ping-chat')) return;

  const scriptURL = document.currentScript?.src || new URL('xiao-ping-chat.js', document.baseURI).href;
  const defaultAssetBase = new URL('./assets/', scriptURL).href;

  const stateFiles = Object.freeze({
    neutral: '00-neutral.png', welcome: '01-welcome.png',
    thinking: '02-thinking.png', reading: '03-reading.png',
    working: '04-working.png', surprised: '05-surprised.png',
    sleeping: '06-sleeping.png', searching: '07-searching.png',
    cheering: '08-cheering.png'
  });
  const stateCaptions = {
    neutral: 'Here to help', welcome: 'Hello, stranger', thinking: 'Thinking…',
    reading: 'Down the rabbit hole', working: 'Working on it',
    surprised: 'Well, hello!', sleeping: 'Taking a tiny nap',
    searching: 'Looking around', cheering: 'Happy to help'
  };

  const css = `
    :host{
      --xp-ink:#223332;--xp-muted:#6c7c76;--xp-paper:#f9f8f4;--xp-accent:#365c57;
      position:fixed;right:clamp(13px,2.1vw,34px);bottom:clamp(13px,2.1vw,30px);
      z-index:999999;display:block;width:0;height:0;
      color:var(--xp-ink);font-family:"Instrument Sans",Inter,-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Arial,sans-serif;
      font-size:14px;line-height:1.45;pointer-events:none;text-align:left;box-sizing:border-box;
      -webkit-font-smoothing:antialiased;
    }
    :host([hidden]){display:none!important}
    *,*::before,*::after{box-sizing:border-box}
    button,input,textarea{font:inherit}
    button,a{cursor:var(--xp-cursor,pointer)}button{color:inherit} /* [kmt] */
    button:focus-visible,a:focus-visible,textarea:focus-visible{outline:2px solid #92ac91;outline-offset:3px}
    button[disabled]{cursor:not-allowed}
    button,a{-webkit-tap-highlight-color:transparent}
    [hidden]{display:none!important}
    .launcher{pointer-events:auto;position:absolute;bottom:0;right:0;width:114px;height:112px;
      border:0;background:transparent;padding:0;isolation:isolate;display:grid;place-items:end center;
      filter:drop-shadow(0 9px 12px #08141966);transition:transform .24s ease;outline-offset:3px}
    .launcher:hover{transform:translateY(-5px) rotate(-2deg)}
    .launcher:active{transform:scale(.97)}
    .launcher img{width:108px;height:100px;object-fit:contain;object-position:bottom;display:block}
    .launcher-mark{position:absolute;top:1px;right:-1px;background:#f9f7ef;color:#273c36;
      border:1px solid #fff;box-shadow:0 4px 14px #111a2333;border-radius:50%;
      width:32px;height:32px;display:grid;place-items:center;font-size:19px;font-weight:700}
    .launcher-mark::before{content:"";width:13px;height:10px;border:1.6px solid currentColor;border-radius:5px;position:absolute;top:8px;left:8px}
    .launcher-mark::after{content:"";width:5px;height:5px;border-left:1.6px solid currentColor;border-bottom:1.6px solid currentColor;position:absolute;top:15px;left:10px;transform:skewY(-25deg);background:#f9f7ef}
    .launcher-hint{position:absolute;right:105px;bottom:17px;white-space:nowrap;opacity:0;transform:translateX(5px);
      padding:9px 13px;color:#eef4ed;background:#213b36d9;border:1px solid #ffffff30;border-radius:12px;
      pointer-events:none;font-size:12px;transition:opacity .18s,transform .18s;backdrop-filter:blur(12px)}
    .launcher:hover .launcher-hint,.launcher:focus-visible .launcher-hint{opacity:1;transform:translateX(0)}
    .phone{pointer-events:auto;position:absolute;bottom:0;right:0;isolation:isolate;
      width:min(336px,calc(100vw - 30px));height:min(620px,calc(var(--xp-vh,100dvh) - 32px));
      border-radius:44px;padding:7px;background:linear-gradient(122deg,#a0a79e 0%,#e6deca 16%,#9b9b91 34%,#4b514b 68%,#c3b9a5 91%,#878c82 100%);
      border:1px solid #d5d5c6;box-shadow:0 30px 80px #0008,0 7px 24px #09161680,inset 0 0 0 1px #f2f0e8b8;
      transform:translateY(22px) scale(.97);opacity:0;visibility:hidden;pointer-events:none;
      transition:opacity .24s ease,transform .28s cubic-bezier(.2,.75,.25,1),visibility .24s}
    .phone.open{opacity:1;visibility:visible;transform:translateY(0) scale(1);pointer-events:auto}
    .phone::before{content:"";position:absolute;left:-4px;top:113px;width:3px;height:43px;border-radius:2px 0 0 2px;background:#797f75;box-shadow:0 56px #797f75}
    .phone::after{content:"";position:absolute;right:-4px;top:171px;width:3px;height:61px;border-radius:0 2px 2px 0;background:#9c9b8c}
    .bezel{height:100%;width:100%;padding:5px;background:#171c1b;border-radius:39px;box-shadow:inset 0 0 0 1px #060b0a}
    .screen{height:100%;width:100%;overflow:hidden;border-radius:34px;position:relative;background:var(--xp-paper);
      display:grid;grid-template-rows:36px auto minmax(0,1fr) auto auto 16px;
      box-shadow:inset 0 0 0 1px #ffffff70}
    .status{position:relative;display:flex;align-items:center;justify-content:space-between;min-width:0;
      padding:5px 19px 0;height:36px;background:#f7f7f1;color:#283632;font-size:11px;font-weight:700;letter-spacing:.1px}
    .camera{position:absolute;left:50%;transform:translateX(-50%);top:10px;width:61px;height:17px;background:#17201d;border-radius:12px;box-shadow:inset 0 1px 2px #0008;display:flex;align-items:center;justify-content:flex-end;padding-right:5px}
    .camera::after{content:"";width:7px;height:7px;border-radius:50%;background:radial-gradient(circle at 65% 35%,#748ca0 0%,#384950 23%,#101821 43%,#060b0d 68%);border:1px solid #34433b}
    .indicators{display:flex;gap:7px;align-items:center;height:12px}
    .signals{display:flex;align-items:flex-end;gap:2px;height:10px}.signals i{width:2px;background:#40554d;border-radius:1px}.signals i:nth-child(1){height:3px}.signals i:nth-child(2){height:5px}.signals i:nth-child(3){height:7px}.signals i:nth-child(4){height:10px}
    .battery{width:19px;height:9px;border:1px solid #53675e;border-radius:3px;padding:1px;position:relative}.battery::before{content:"";display:block;background:#53675e;width:12px;height:5px;border-radius:1px}.battery::after{content:"";position:absolute;width:2px;height:4px;right:-3px;top:1.5px;background:#53675e;border-radius:0 1px 1px 0}
    .chat-header{padding:9px 12px 11px;display:flex;align-items:center;gap:9px;background:#f7f7f1;
      border-bottom:1px solid #e4e8df;box-shadow:0 2px 7px #9aa89e12;position:relative;z-index:2;}
    .avatar{width:55px;height:55px;border-radius:18px;background:radial-gradient(circle at 55% 45%,#efe5d0,#dfe7d8);border:1px solid #dfe2d7;overflow:hidden;position:relative;flex:none;display:grid;place-items:center}
    .avatar img{width:49px;height:47px;object-fit:contain;object-position:center;display:block;transition:opacity .15s}
    .contact{flex:1;min-width:0}.name{font-family:"Instrument Serif",Georgia,"Songti SC","Noto Serif SC",serif;letter-spacing:-.2px;font-size:25px;font-weight:500;white-space:nowrap;line-height:1.1;color:#2e433a}
    .contact-status{font-size:10.5px;color:#6c7a6c;margin-top:3px;display:flex;align-items:center;gap:5px}
    .status-dot{width:6px;height:6px;background:#91a48c;border-radius:50%;flex:none}
    .circle-action{border:1px solid #dce3d8;background:#fdfdf8;flex:none;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;color:#52645a;font-size:18px;line-height:1;padding:0;transition:background .15s}
    .circle-action:hover{background:#dfe8d8}
    .chat-menu{position:absolute;right:44px;top:53px;z-index:8;background:#fcfbf6;border:1px solid #dce3d8;border-radius:13px;overflow:hidden;box-shadow:0 10px 22px #17262120;padding:4px;min-width:137px}
    .chat-menu button{width:100%;border:0;background:transparent;border-radius:8px;padding:10px;text-align:left;font-size:12px}.chat-menu button:hover{background:#e9eee4}
    .messages{overflow:auto;overscroll-behavior:contain;padding:14px 13px 8px;scrollbar-width:thin;scrollbar-color:#cad5ca transparent;
      background:radial-gradient(ellipse at 12% 0%,#f5f6e9 0%,transparent 60%),linear-gradient(155deg,#f6f8f3,#eef3e9);
      min-height:0;}
    .chat-date{text-align:center;color:#768377;text-transform:none;font-size:10px;letter-spacing:.3px;margin:1px 0 14px;font-weight:550}
    .notice{text-align:center;margin:0 8px 14px;color:#768377;font-size:10.5px;line-height:1.4}
    .message-row{display:flex;align-items:flex-end;gap:7px;margin-bottom:11px;min-width:0;animation:msg-in .2s ease-out}
    @keyframes msg-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
    .message-row.user{justify-content:flex-end}
    .mini-avatar{width:27px;height:27px;object-fit:contain;object-position:bottom;flex:none;margin-bottom:2px}
    .message-body{max-width:calc(100% - 37px);display:flex;flex-direction:column;align-items:flex-start;gap:5px;min-width:0}
    .user .message-body{align-items:flex-end;max-width:83%}
    .bubble{padding:10px 12px 11px;border-radius:5px 17px 17px 17px;
      border:1px solid #e2e6dd;background:#fffefa;color:#304339;font-size:14px;line-height:1.55;
      overflow-wrap:anywhere;white-space:pre-line;box-shadow:0 2px 6px #6675670c}
    .user .bubble{background:#486962;color:#fbfcf8;border:1px solid #42635c;border-radius:17px 17px 5px 17px;box-shadow:0 2px 8px #345c4f15}
    .msg-time{font-size:9px;color:#879387;padding:0 2px;line-height:1}
    .reply-actions{display:flex;gap:5px;flex-wrap:wrap;width:100%}
    .reply-action{background:#e5ece0;border:1px solid #d3ded0;color:#36594d;
      text-decoration:none;font-size:11.5px;font-weight:600;padding:7px 9px;border-radius:9px;line-height:1.2;
      transition:background .15s;text-align:left;display:inline-flex;align-items:center;gap:6px}
    .reply-action:hover{background:#cfdcc9}.reply-action::after{content:"↗";font-size:11px}
    .suggestions{display:flex;gap:6px;flex-wrap:wrap;padding:9px 12px 5px;background:#f7f8f3;
      border-top:1px solid #e4e8df;max-height:95px;overflow:auto;align-items:center}
    .suggestion{border:1px solid #d8e0d4;background:#fffefa;color:#496357;border-radius:20px;font-size:11px;
      font-weight:550;white-space:nowrap;padding:7px 9px;transition:background .15s,transform .15s}
    .suggestion:not(:disabled):hover{background:#e6eee1;transform:translateY(-1px)}.suggestion:disabled{opacity:.52}
    .composer{padding:9px 12px 4px;display:flex;align-items:flex-end;gap:6px;background:#f7f8f3}
    .input-wrap{flex:1;min-width:0;display:flex;align-items:flex-end;background:#fffefa;border:1px solid #d8e0d5;border-radius:19px;padding:4px 4px 4px 11px;box-shadow:inset 0 1px 2px #66706008;transition:border .15s}
    .input-wrap:focus-within{border-color:#a1b49d}
    .composer textarea{display:block;flex:1;width:100%;min-width:0;min-height:32px;max-height:98px;line-height:20px;height:32px;padding:6px 2px 4px;resize:none;border:0;color:#2e443b;background:transparent;font-size:14px;outline:none;scrollbar-width:thin;}
    .composer textarea:focus-visible{outline:none}.composer textarea::placeholder{color:#8a9789}
    .send{border:0;background:#3d6757;color:#fff;width:33px;height:33px;flex:none;display:grid;place-items:center;border-radius:13px;font-size:21px;line-height:1;padding:0;transition:background .15s;align-self:flex-end}
    .send:disabled{background:#bdcbbd;color:#f9fcf7}.send:not(:disabled):hover{background:#2e5043}
    .home-area{display:grid;place-items:center;background:#f7f8f3}.home-line{width:92px;height:3px;border-radius:4px;background:#829083;opacity:.8}
    .typing{display:flex;gap:4px;align-items:center;min-height:35px;padding:10px 13px}.typing span{height:5px;width:5px;border-radius:50%;background:#91a590;animation:pulse 1.1s infinite ease-in-out}.typing span:nth-child(2){animation-delay:.15s}.typing span:nth-child(3){animation-delay:.3s}@keyframes pulse{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-3px);opacity:1}}
    @media(max-width:540px){
      :host{right:max(10px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom))}
      .launcher{width:89px;height:86px}.launcher img{height:82px;width:88px}.launcher-mark{width:28px;height:28px}.launcher-hint{display:none}
      .phone{width:min(340px,calc(100vw - 28px));height:min(620px,calc(var(--xp-vh,100dvh) - 24px - env(safe-area-inset-bottom)));border-radius:37px;padding:5px}
      .bezel{border-radius:31px;padding:4px}.screen{border-radius:27px}
      .suggestions{max-height:76px}.chat-header{padding:7px 10px 9px}.avatar{width:47px;height:47px}.avatar img{width:43px;height:41px}
    }
    @media(max-height:560px){.status{height:26px}.screen{grid-template-rows:26px auto minmax(0,1fr) auto auto 12px}.camera{top:5px}.chat-header{padding:4px 10px 6px}.avatar{width:39px;height:39px}.avatar img{width:36px;height:35px}.suggestions{max-height:42px;flex-wrap:nowrap;overflow-x:auto;padding:5px 9px}.composer{padding-top:4px}.messages{padding-top:8px}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
    /* [kmt] */
    .contact-status,.notice,.chat-date{font-size:12px}.msg-time{font-size:11px;color:#66736a}.bubble{font-size:15px}.reply-action,.suggestion{font-size:13px}.composer textarea::placeholder{color:#66746a}
    .suggestions{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.suggestion{flex:none}
    .circle-action{position:relative}.circle-action::after{content:"";position:absolute;inset:-7px}
    :host([data-big]) .bubble{font-size:18px}:host([data-big]) :is(.reply-action,.suggestion,.contact-status,.notice){font-size:15px}
    :host([data-still]) :is(*,*::before,*::after){animation:none!important;transition:none!important}
    @media(pointer:fine){.suggestions{flex-wrap:wrap;max-height:none}}
    @media(pointer:coarse){.composer textarea{font-size:16px}.send{width:40px;height:40px}.composer textarea{min-height:40px;padding:10px 2px 8px}.suggestion,.reply-action{min-height:40px;padding-inline:13px}.circle-action{width:36px;height:36px}.chat-menu button{min-height:44px;font-size:14px}}
  `;

  const template = `
  <style>${css}</style>
  <button class="launcher" type="button" aria-label="Chat with Xiao Ping" aria-expanded="false" aria-controls="xp-dialog">
    <img class="launcher-img" alt="" draggable="false"><span class="launcher-mark" aria-hidden="true"></span>
    <span class="launcher-hint" aria-hidden="true">Chat with Xiao Ping</span>
  </button>
  <section class="phone" id="xp-dialog" role="dialog" aria-label="Chat with Xiao Ping" aria-hidden="true" inert>
    <div class="bezel">
      <div class="screen">
        <div class="status" aria-hidden="true">
          <span class="clock">11:02</span><span class="camera"></span>
          <span class="indicators"><span class="signals"><i></i><i></i><i></i><i></i></span><span class="battery"></span></span>
        </div>
        <header class="chat-header">
          <div class="avatar"><img class="avatar-img" alt="" draggable="false"></div>
          <div class="contact"><div class="name">Xiao Ping · 小苹</div><div class="contact-status"><span class="status-dot"></span><span class="state-caption">Here to help</span></div></div>
          <button type="button" class="circle-action options" aria-label="Chat options" aria-expanded="false" title="Chat options">⋯</button>
          <button type="button" class="circle-action close" aria-label="Minimise chat" title="Minimise chat">×</button>
          <div class="chat-menu" hidden><button type="button" class="reset">Start over</button><button type="button" class="hide">Hide companion</button></div>
        </header>
        <div class="messages" role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversation"></div>
        <div class="suggestions" aria-label="Suggested questions"></div>
        <form class="composer" autocomplete="off">
          <div class="input-wrap"><textarea aria-label="Your message" placeholder="Ask me anything…" rows="1" maxlength="600"></textarea><button class="send" aria-label="Send message" type="submit" disabled>↑</button></div>
        </form>
        <div class="home-area" aria-hidden="true"><span class="home-line"></span></div>
      </div>
    </div>
  </section>`;

  const initialPrompts = [
    {label:'What is she building?', message:'What is Mei Tong building?'},
    {label:'Her rabbit holes', message:'What is she researching?'},
    {label:'Creative work', message:'Show me her creative work.'},
    {label:'Say hello', message:'How can I collaborate?'}
  ];

  // Local, grounded demo responses. No remote AI is called unless explicitly configured.
  const topics = [
    {
      pattern: /\b(ysp|sustainable policy|policy network|build(?:ing|s|t)?|organisations?|organizations?|founder|venture|projects?)\b|青年|政策|项目/i,
      reply: {state:'working', text:'Mei Tong is currently building Youth for Sustainable Policy (YSP), a transnational youth policy network. She also works on youth-led digital and community projects. Apparently, a single project was never enough.',actions:[{label:'Visit YSP',href:'https://youthforsustainablepolicy.org/'},{label:'Explore projects',route:'projects'}]}
    },
    {
      pattern: /rabbit|research|economics|economy|governance|healthcare|medicine|pediatric|paediatric|demographic|reading|academic|研究|经济|医疗/i,
      reply: {state:'reading',text:'Her current rabbit holes are institutional economics, algorithmic governance in medicine, and pediatric care. She also explores comparative political economy, developmental states, healthcare reform and demographic transition across Singapore and China.',actions:[{label:'Explore rabbit holes',route:'rabbit-holes'}]}
    },
    {
      pattern: /creative|website|design|develop|coding|digital|portfolio|artwork|visual|creative work|摄影|设计|网站/i,
      reply: {state:'working',text:'She designs and develops websites for youth-led projects and community organisations — like this little corner of the internet. You can explore her digital experiences and visual storytelling in the creative portfolio.',actions:[{label:'See creative projects',route:'creative'}]}
    },
    {
      pattern: /impact|impressions|views|hours|community|volunteer|achievement|results|影响|志愿/i,
      reply: {state:'surprised',text:'500K+ cumulative digital impressions and content views across marketing campaigns. 900+ hours of community work. Yes, I have also wondered when she sleeps.',actions:[{label:'Explore impact',route:'impact'}]}
    },
    {
      pattern: /collab|contact|hire|work with|email|linkedin|partnership|reach out|合作|联系/i,
      reply:{state:'welcome',text:'Want to work on something thoughtful together? Lovely. Use her portfolio contact area or connect on LinkedIn, and tell her a little about your idea.',actions:[{label:'Contact Mei Tong',route:'contact'},{label:'LinkedIn',href:'https://www.linkedin.com/in/meitongkim-ysp/'}]}
    },
    {
      pattern: /where|singapore|shenzhen|china|language|mandarin|english|about|person|hobb|介绍|深圳|新加坡/i,
      reply:{state:'neutral',text:'Mei Tong is building across Singapore and Shenzhen. She speaks English, Mandarin, and — allegedly — chronic overcommitment. Her motto is 行胜于言: actions speak louder than words.',actions:[{label:'Meet Mei Tong',route:'about'}]}
    },
    {
      pattern: /hello|hi\b|hey|你好|您好/i,
      reply:{state:'welcome',text:'你好。A visitor! I’m Xiao Ping, her little portfolio companion. What would you like to know?'}
    },
    {
      pattern: /apple|xiao ping|小苹|who are you|mascot/i,
      reply:{state:'cheering',text:'I’m Xiao Ping. My job is to guide you around Mei Tong’s portfolio, find interesting things, and maintain a suitable level of skepticism about her ever-growing project list.'}
    },
    {
      pattern: /thank|thanks|谢谢/i,
      reply:{state:'cheering',text:'Anytime. Go make something interesting. 行胜于言。'}
    }
  ];

  const escapeURL = value => {
    try{const url = new URL(value,document.baseURI);return ['https:','http:'].includes(url.protocol) ? url.href : null;}catch{ return null; }
  };
  const formatTime = () => new Intl.DateTimeFormat(undefined,{hour:'numeric',minute:'2-digit',hour12:false}).format(new Date());

  class XiaoPingChat extends HTMLElement {
    constructor(){
      super();
      this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML = template;
      this.config = {};
      this.history = [];
      this.isOpen = false;
      this.busy = false;
      this.currentState = 'neutral';
      this.requestVersion = 0;
      this.stateVersion = 0;
      this.lastActivity = Date.now();
      this._onKey = e => { if(e.key === 'Escape' && this.isOpen){ e.preventDefault(); if(!this.$('.chat-menu').hidden) this.showMenu(false); else this.close(); } };
    }
    $(s){return this.shadowRoot.querySelector(s)}
    connectedCallback(){
      if(this.initialised) return;
      this.initialised = true;
      this.config = Object.assign({assetBase:defaultAssetBase, idleMs:75000, routes:{}},window.XiaoPingConfig||{},this.options||{});
      this.config.assetBase = new URL(this.config.assetBase,document.baseURI).href;
      if(!this.config.assetBase.endsWith('/')) this.config.assetBase += '/';
      this.$('.launcher').addEventListener('click',()=>this.open());
      this.$('.close').addEventListener('click',()=>this.close());
      this.$('.options').addEventListener('click',()=>this.showMenu(this.$('.chat-menu').hidden));
      this.$('.reset').addEventListener('click',()=>{this.showMenu(false);this.resetConversation();});
      this.$('.hide').addEventListener('click',()=>{this.showMenu(false);this.close(false);this.hideCompanion();});
      this.$('.composer').addEventListener('submit',e=>{e.preventDefault();this.send(this.$('textarea').value)});
      this.$('textarea').addEventListener('input',()=>{this.lastActivity=Date.now();this.syncInput()});
      this.$('textarea').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();this.send(this.$('textarea').value)}});
      this.$('.phone').addEventListener('pointerdown',()=>{this.lastActivity=Date.now()});
      this.$('.messages').addEventListener('click',()=>this.showMenu(false));
      document.addEventListener('keydown',this._onKey);
      this.setState('neutral');
      this.resetConversation();
      this.setState('neutral');
      this._clockTimer=setInterval(()=>{this.$('.clock').textContent=formatTime()},30000);
      this.$('.clock').textContent=formatTime();
      this._idleTimer=setInterval(()=>{if(!this.busy&&Date.now()-this.lastActivity>this.config.idleMs){this.setState('sleeping')}},5000);
      // Do not fetch every image upfront; only warm up greeting and thinking poses.
      for(const name of ['welcome','thinking']) { const img = new Image();img.src = this.asset(name); }
      if(this.hasAttribute('open-on-load')) this.open(false);
    }
    disconnectedCallback(){
      document.removeEventListener('keydown',this._onKey);clearInterval(this._clockTimer);clearInterval(this._idleTimer);
      this.abortController?.abort();
    }
    asset(state){return this.config.assets?.[state]||this.config.assets?.neutral||new URL(stateFiles[state]||stateFiles.neutral,this.config.assetBase).href}
    setState(state){
      if(!Object.hasOwn(stateFiles,state)) state='neutral';
      if(this.currentState===state && this.$('.avatar-img').src===this.asset(state)) return;
      this.currentState=state;
      const src=this.asset(state);
      const avatar=this.$('.avatar-img'), launcher=this.$('.launcher-img');
      const version=++this.stateVersion;
      let applied=false;
      this.$('.state-caption').textContent=this.config.captions?.(state)||stateCaptions[state]||stateCaptions.neutral;
      const replace=()=>{
        if(version!==this.stateVersion||applied)return;
        applied=true;avatar.src=src;launcher.src=src;
        if(!this.hasAttribute('data-still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
          const target=this.isOpen?avatar:launcher;
          target.animate?.([{opacity:.55,transform:'translateY(1px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'});
        }
      };
      if(!avatar.getAttribute('src')){replace();return;}
      const nextImage=new Image();nextImage.onload=replace;nextImage.onerror=()=>{};
      nextImage.src=src;if(nextImage.complete&&nextImage.naturalWidth)replace();
    }
    open(focus=true){
      if(this.isOpen) return;
      this.hidden=false;this.isOpen=true;this.toggleAttribute('data-open',true);this.lastActivity=Date.now();
      this.$('.phone').inert=false;this.$('.phone').setAttribute('aria-hidden','false');this.$('.phone').classList.add('open');
      this.$('.launcher').setAttribute('aria-expanded','true');this.$('.launcher').hidden=true;
      if(this.currentState==='sleeping'||this.currentState==='neutral') this.setState('welcome');
      this.scrollBottom();
      if(focus) requestAnimationFrame(()=>this.$(matchMedia('(pointer: coarse)').matches?'.close':'textarea').focus({preventScroll:true}));
    }
    close(focus=true){
      if(!this.isOpen)return;
      this.isOpen=false;this.toggleAttribute('data-open',false);this.showMenu(false);
      this.$('.phone').classList.remove('open');this.$('.phone').inert=true;this.$('.phone').setAttribute('aria-hidden','true');
      this.$('.launcher').setAttribute('aria-expanded','false');this.$('.launcher').hidden=false;
      if(!this.busy)this.setState('neutral');
      if(focus)this.$('.launcher').focus({preventScroll:true});
    }
    hideCompanion(){this.hidden=true;this.dispatchEvent(new CustomEvent('xiaoping:hidden',{bubbles:true,composed:true}));}
    showCompanion(){this.hidden=false;}
    showMenu(show){this.$('.chat-menu').hidden=!show;this.$('.options').setAttribute('aria-expanded',String(show))}
    resetConversation(){
      ++this.requestVersion;this.abortController?.abort();this.busy=false;this.history=[];this.$('.messages').replaceChildren();
      const date=document.createElement('div');date.className='chat-date';date.textContent=(this.config.today?.()||'Today')+' · '+formatTime();this.$('.messages').append(date);
      const note=this.config.notice?.();if(note){const n=document.createElement('div');n.className='notice';n.textContent=note;this.$('.messages').append(n)}
      this.setState('welcome');
      this.addMessage('assistant',this.config.greeting?.()||'你好。I’m Xiao Ping, Mei Tong’s little portfolio companion. Ask me about her projects, research rabbit holes, or what she’s building.','welcome');
      this.renderSuggestions(this.config.prompts?.()||initialPrompts);
      this.$('textarea').value='';this.syncInput();
    }
    renderSuggestions(prompts){
      const wrap=this.$('.suggestions');wrap.replaceChildren();
      for(const prompt of prompts){const b=document.createElement('button');b.className='suggestion';b.type='button';b.textContent=prompt.label;b.addEventListener('click',()=>this.send(prompt.message));wrap.append(b)}
      wrap.scrollLeft=0;this.syncInput();
    }
    syncInput(){
      const el=this.$('textarea');el.style.height='32px';el.style.height=Math.min(98,Math.max(32,el.scrollHeight))+'px';
      this.$('.send').disabled=this.busy||!el.value.trim();for(const b of this.$('.suggestions').querySelectorAll('button'))b.disabled=this.busy;
    }
    scrollBottom(){requestAnimationFrame(()=>{const log=this.$('.messages');log.scrollTop=log.scrollHeight})}
    addMessage(role,text,state='neutral',actions=[]){
      const row=document.createElement('div');row.className='message-row '+role;
      if(role==='assistant'){const img=document.createElement('img');img.className='mini-avatar';img.alt='';img.loading='lazy';img.src=this.asset(state);row.append(img)}
      const body=document.createElement('div');body.className='message-body';const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;body.append(bubble);
      if(Array.isArray(actions)&&actions.length){
        const group=document.createElement('div');group.className='reply-actions';
        for(const action of actions.slice(0,3)){
          if(!action||typeof action.label!=='string')continue;
          if(action.href){const safe=escapeURL(action.href);if(!safe)continue;const link=document.createElement('a');link.className='reply-action';link.textContent=action.label;link.href=safe;link.target='_blank';link.rel='noopener noreferrer';group.append(link)}
          else if(action.route){const btn=document.createElement('button');btn.className='reply-action';btn.type='button';btn.textContent=action.label;btn.addEventListener('click',()=>this.navigate(action.route));group.append(btn)}
        }
        if(group.childElementCount)body.append(group)
      }
      const time=document.createElement('span');time.className='msg-time';time.textContent=formatTime();body.append(time);row.append(body);
      this.$('.messages').append(row);this.history.push({role,content:text});this.scrollBottom();
    }
    navigate(route){
      const event=new CustomEvent('xiaoping:navigate',{detail:{route},bubbles:true,composed:true,cancelable:true});
      const unhandled=this.dispatchEvent(event);
      const target=this.config.routes?.[route];
      if(unhandled&&typeof target==='function')target(route);
      else if(unhandled&&typeof target==='string'){
        if(target.startsWith('#')){const id=target.slice(1);const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});else location.hash=target;}
        else{const safe=escapeURL(target);if(safe)location.assign(safe);}
      }
      if(!unhandled||target)this.close(false);
    }
    showTyping(){
      const row=document.createElement('div');row.className='message-row assistant';row.dataset.typing='true';
      const img=document.createElement('img');img.className='mini-avatar';img.alt='';img.src=this.asset('thinking');row.append(img);
      const bubble=document.createElement('div');bubble.className='bubble typing';bubble.setAttribute('aria-label','Xiao Ping is thinking');
      for(let i=0;i<3;i++)bubble.append(document.createElement('span'));row.append(bubble);this.$('.messages').append(row);this.scrollBottom();
    }
    async send(raw){
      const message=String(raw||'').trim().slice(0,600);if(!message||this.busy)return;
      this.lastActivity=Date.now();this.busy=true;const version=++this.requestVersion;
      this.addMessage('user',message);this.$('textarea').value='';this.syncInput();
      this.setState('thinking');this.showTyping();this.abortController=new AbortController();
      let answer;
      try{
        if(typeof this.config.reply==='function'){
          answer=await this.config.reply({message,history:this.history.map(item=>({...item})),signal:this.abortController.signal});
          if(typeof answer==='string') answer={state:'neutral',text:answer};
          if(!answer||typeof answer.text!=='string') throw new Error('Invalid adapter response');
        }else{
          await new Promise(resolve=>setTimeout(resolve,650+Math.min(message.length*6,500)));
          answer=this.localReply(message);
        }
      }catch(error){
        if(version!==this.requestVersion)return;
        answer={state:'neutral',text:'I couldn’t retrieve a response just now. Try again in a moment, or explore one of the sections directly.',actions:[{label:'Projects',route:'projects'},{label:'Rabbit holes',route:'rabbit-holes'}]};
      }
      if(version!==this.requestVersion)return;
      this.$('[data-typing="true"]')?.remove();this.busy=false;
      const state=Object.hasOwn(stateFiles,answer.state)?answer.state:'neutral';
      this.setState(state);this.addMessage('assistant',answer.text.slice(0,4000),state,answer.actions);this.syncInput();this.lastActivity=Date.now();
    }
    localReply(message){
      const priority=[4,1,2,3,0,5,7,8,6];
      const found=priority.map(i=>topics[i]).find(t=>t.pattern.test(message));if(found)return found.reply;
      return {state:'searching',text:'I don’t have a verified answer to that yet. I can help you explore Mei Tong’s projects, research interests, creative work, impact, or collaboration opportunities.',actions:[{label:'Project index',route:'projects'},{label:'Rabbit holes',route:'rabbit-holes'}]};
    }
  }
  customElements.define('xiao-ping-chat',XiaoPingChat);
})();
