export const LOOKUP_CSS = `
@media screen {
:root{--header:76px;--paper:#fafbf8;--surface:#fff;--ink:#103c3c;--teal:#09695f;--red:#bd4932;--max:1248px}
html{scroll-padding-top:125px}
.top{background:#fff}
.brand{direction:ltr}
.contentLanguage a{white-space:nowrap}
html:lang(de) .top .nav{gap:0 14px}
html:lang(de) .top .nav a{font-size:13px}
.top .bar{height:auto;min-height:var(--header);display:flex;flex-wrap:wrap;gap:4px 2vw;padding-block:10px}
.top .nav{display:flex;flex-wrap:wrap;justify-content:center;gap:0 clamp(12px,1.5vw,28px);flex:1;order:0;align-self:center}
.top .nav a{height:auto;min-height:44px;font-size:14px;white-space:normal;text-align:center;line-height:1.35;overflow-wrap:anywhere}
.top .nav[hidden],.menuButton[hidden]{display:none}
.headTools{margin-inline-start:auto;gap:8px}
.top .lang{background:#fff;padding:9px;border:1px solid #a2bbb6;border-radius:6px;font-size:14px;width:132px;min-height:44px}
.menuButton{display:grid;place-items:center;background:transparent;width:44px;height:44px;border:none}
.menuButton[aria-expanded=true]{background:#e2f1ec}
.bay{position:relative;background:linear-gradient(115deg,#f5f8f3,#e1f0eb);isolation:isolate}
.bay:before{content:"";position:absolute;inset:0;z-index:-1;background:url('/tokyo-bay.svg') no-repeat right bottom;background-size:auto 100%;max-width:100%;mask-image:linear-gradient(to right,transparent 34%,black 61%)}
.bay .wrap{padding:clamp(46px,4.35vw,74px) 0 clamp(44px,3.8vw,68px)}
.folio{display:flex;align-items:center;gap:11px;letter-spacing:.13em;font-size:12px;font-weight:750;color:#326059;text-transform:uppercase}
.folio:before{content:"";flex:none;width:10px;height:10px;border-radius:50%;background:#c64e38}
.bay h1,.showcase h2,.medicineIndexIntro h1,.medicineHeroCopy h1{font-family:inherit;font-weight:700;letter-spacing:-.035em;line-height:1.15}
.bay h1{font-size:clamp(46px,4.6vw,72px);margin:17px 0;max-width:58%}
.bay p{margin:0 0 28px;max-width:min(48%,570px);font-size:17px;line-height:1.7;color:#3f5c5b}
.lookup{position:relative;display:flex;align-items:center;background:#fff;border:1px solid #8daea5;padding:6px;gap:10px;border-radius:12px;box-shadow:0 6px 20px #123f3810;max-width:720px;z-index:3}
.bay .lookup{width:min(53%,640px)}
.lookup:focus-within{outline:3px solid #09695f;outline-offset:2px}
.lookup svg{margin-inline-start:12px;flex:none;color:var(--teal)}
.lookup input[type=search]{color:#133b3c;background:#fff;margin:0;min-width:0;width:0;flex:1;border:none;padding:0 2px;font:inherit;font-size:17px;outline:none;height:46px;border-radius:0;box-shadow:none}
.lookup input::placeholder{color:#586f6c;opacity:1}
.lookup button{font-size:16px;font-weight:650;border:0;color:white;background:#075e56;border-radius:8px;min-height:50px;padding:0 32px}
.lookup button:hover{background:#073f3b}
.lookup ul{position:absolute;top:calc(100% + 6px);inset-inline:0;max-height:min(46dvh,350px);overflow:auto;list-style:none;margin:0;padding:5px;background:#fff;border-radius:9px;border:1px solid var(--line-strong);box-shadow:0 15px 30px #19373123}
.lookup li{display:flex;flex-wrap:wrap;justify-content:space-between;gap:3px 14px;min-height:48px;align-items:center;padding:10px;cursor:pointer;font-size:16px;color:var(--ink)}
.lookup li span{color:var(--muted);font-size:14px}
.lookup li:hover,.lookup [aria-selected=true]{background:#e3f2ed;box-shadow:inset 3px 0 #12675f}
.srCount{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.examples{display:flex;align-items:center;gap:0 18px;flex-wrap:wrap;margin-top:10px;color:#526864;font-size:14px}
.examples a,.spread a,.medicineFilterLabel a{display:inline-flex;align-items:center;min-height:44px;color:#075d55;font-weight:650}
.examples a:hover,.spread a:hover,.medicineFilterLabel a:hover{text-decoration:underline}
.paths{border-block:1px solid var(--line);background:white}
.paths .wrap{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding-block:24px}
.paths a{display:flex;padding:8px 1.6vw;min-height:56px;align-items:center;gap:13px;border-inline-start:1px solid var(--line);font-weight:650;font-size:17px;line-height:1.35;overflow-wrap:anywhere}
.paths a:first-child{border:none;padding-inline-start:0}
.paths a:last-child{padding-inline-end:0}
.paths svg{flex:none;color:#0b7669;width:28px;height:28px}
.paths b{margin-inline-start:auto;color:#40706c;font-size:16px;font-weight:400}
.paths a:hover,.sample:hover h3{color:#a6402a}
.showcase{padding:40px 0 34px}
.spread{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:18px}
.spread h2{margin:0;font-size:30px}
.spread a{font-size:15px;flex:none}
.samples{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.sample{display:flex;align-items:center;gap:18px;background:white;border:1px solid var(--line);padding:18px;border-radius:10px;overflow-wrap:anywhere}
.sample:hover{border-color:#579387}
.sample img{width:38%;height:112px;object-fit:contain}
.sample h3{margin:4px 0;font:inherit;font-weight:700;font-size:21px;line-height:1.28}
.sample p{font-size:14px;margin:0}
.sample span{font-size:13px;color:#146658;font-weight:650}
.sample small{display:block;font-size:12px;color:#536b67;margin-top:7px}
.showcase>p{font-size:14px;margin:18px 0 0;color:#4b615e}
}
@media screen {
.medicineIndexHero{padding:28px 0 24px;background:#eaf4ef}
.medicineIndexHero .medicineIndexHeroGrid{display:block}
.medicineIndexIntro{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.55fr);gap:4px 36px;align-items:center}
.medicineIndexIntro h1{font-size:clamp(34px,3.6vw,50px);margin:0;grid-column:1;overflow-wrap:anywhere}
.medicineIndexIntro .lookup{grid-column:2;grid-row:1/3}
.medicineIndexIntro .searchHint{grid-column:2;margin:0!important;font-size:14px!important}
.searchHint a{display:inline-flex;align-items:center;min-height:30px}
.medicineIndex .medicineIndexBody{padding:20px 0 52px;background:var(--paper)}
.medicineIndex .medicineToolbar{flex-direction:row;align-items:center;gap:10px;margin-bottom:8px}
.medicineToolbar>div:first-child{min-width:0;flex-wrap:wrap;gap:0 10px}
.medicineToolbar .medicineQuery{overflow-wrap:anywhere;white-space:normal;min-width:0;font-size:15px}
.medicineToolbar .medicineFilterLabel{font-size:14px;flex:none;max-width:42%}
.medicineIndex .medicineFilters,.healthIndex .healthFilters{display:flex;gap:8px;flex-wrap:wrap;overflow:visible;padding:0;margin-bottom:20px}
.medicineIndex .medicineFilters .filter,.healthIndex .healthFilters .filter{padding:7px 12px;gap:6px;font-size:14px;min-height:44px;border-radius:7px;max-width:100%;white-space:normal;overflow-wrap:anywhere}
.medicineIndex .medicineFilters .filter.on,.healthIndex .healthFilters .filter.on{color:white;background:#0c5a51}
.medicineCardGrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.medicineCardGrid .medicineCard{padding:0;border-radius:12px;overflow-wrap:anywhere}
.medicineCard .medicineCardTop{margin:18px 20px 10px}
.medicineCard h2{margin:0 20px;font-family:inherit;font-size:24px;letter-spacing:-.02em;line-height:1.35}
.strengthLine{font-weight:650;font-size:16px;color:#09655c;line-height:1.5}
.medicineCard .strengthLine{margin:5px 20px}
.medicineCard .medicineCardNames{margin:0 20px 14px;line-height:1.55;font-size:14px}
.medicineCard .medicineCardMedia{margin:auto 0 16px;background:#f6f8f6;border-top:1px solid var(--line)}
.medicineCard .medicinePhotoFrame{height:185px;padding:14px 18px}
.medicineCard .medicinePhotoLabel{font-size:12px;padding:9px 20px}
.medicineCard .medicineCardUse{margin:0 20px 12px;border-radius:6px}
.medicineCard .medicineCardMeta{margin:0 20px}
.medicineCard .medicineCardMeta span{font-size:12px}
.medicineCard .medicineCardFoot{margin:14px 20px}
.medicineCard .medicineCardFoot b{font-size:14px}
.medicineIndexBody .medicineIndexTrust{margin-top:32px;border-radius:10px}
.medicineIndexBody .medicineIndexTrust>div:last-of-type{display:flex;grid-column:auto}
.medicineIndexBody .medicineIndexTrust>p{display:block}
.medicineEmpty{border-radius:10px;display:flex;align-items:center;flex-wrap:wrap;gap:18px;padding:26px}
.sectionHead>*{min-width:0;overflow-wrap:anywhere}
.medicineEmpty strong{margin:0;font-size:16px;text-align:start}
.medicineEmpty a{font-size:15px;color:#075d55;display:inline-flex;align-items:center;min-height:44px;text-decoration:underline}
.pageHero.medicineHero{padding:34px 0;background:#eaf4ef;border:none}
.medicineHero .medicineHeroCopy h1{font-size:clamp(36px,3.4vw,48px);line-height:1.28;overflow-wrap:anywhere;margin:12px 0}
.medicineHeroCopy>p{margin-bottom:14px;overflow-wrap:anywhere}
.medicineHero .medicineHeroMedia{border-radius:12px;min-height:0;height:322px}
.medicineHeroMedia figcaption{font-size:13px}
.quickSources{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.quickSources a{display:flex;align-items:center;justify-content:center;color:#08554e;border:1px solid #739d94;padding:8px 15px;border-radius:7px;font-weight:650;font-size:15px;min-height:46px}
.quickSources a:first-child{color:white;background:#075d55;border-color:#075d55}
.quickSources a:hover{text-decoration:underline}
.breadcrumbs{overflow-wrap:anywhere}
.breadcrumbs a{min-height:28px;display:inline-flex;align-items:center}
@media(min-width:1650px){.bay:before{background-size:auto 100%;background-position:calc(50% + 502px) bottom;mask-image:linear-gradient(to right,transparent 42%,black 58%,black calc(50% + 690px),transparent calc(50% + 895px))}}
@media(max-width:1150px){
 .paths a{font-size:15px;gap:8px;padding-inline:14px}
 .paths b{display:none}
 .sample{gap:10px;padding:12px}.sample h3{font-size:18px}
 .top .nav a{font-size:13px}
 .medicineCardGrid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .bay:before{background-size:69% auto;mask-image:linear-gradient(to right,transparent 43%,black 68%)}
}
@media(max-width:1020px){
 :root{--header:66px}
 .top .bar{gap:0;padding-block:8px;justify-content:space-between}
 .top .nav{order:3;flex:0 0 100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 16px;padding:10px 0 4px;max-height:60dvh;overflow:auto}
 .top .nav a{font-size:15px;text-align:start}
 .samples{gap:10px}
 .sample{flex-direction:column;align-items:stretch;padding:14px}
 .sample img{width:100%}
 .bay .lookup{width:60%}
 .paths .wrap{padding-block:14px}
 .paths a{flex-direction:column;text-align:center;justify-content:start}
 .paths a:first-child,.paths a:last-child{padding-inline:10px}
 .medicineIndexIntro{grid-template-columns:1fr 1.5fr;gap:6px 18px}
 .medicineIndexIntro .eyebrow{letter-spacing:.08em}
 .lookup button{padding-inline:20px}
 .bay p{max-width:55%}
}
@media(max-width:760px){
 html{scroll-padding-top:74px;scroll-padding-bottom:78px}
 .wrap{width:calc(100% - 36px)}
 .top .lang{width:112px;font-size:13px}
 .top .brand{gap:5px}
 .top .wordmark small{display:none}
 .top .wordTop b{font-size:13px}
 .top .nav{grid-template-columns:repeat(2,minmax(0,1fr))}
 .bay .wrap{padding:32px 0 146px}
 .bay:before{background-size:auto 182px;mask-image:none}
 .folio{font-size:11px}
 .bay h1{font-size:clamp(34px,9vw,44px);max-width:none;margin:14px 0 10px}
 .bay p{font-size:15px;max-width:none;margin:0 0 20px}
 .bay .lookup{width:100%}
 .lookup{gap:6px;padding:4px;border-radius:9px}
 .lookup svg{width:20px;margin-inline-start:7px}
 .lookup input[type=search]{font-size:16px;height:44px}
 .lookup button{font-size:15px;padding-inline:17px;min-height:44px}
 .examples{font-size:13px;gap:0 14px;margin-top:4px}
 .paths .wrap{width:100%;padding:13px 6px;gap:0}
 .paths a,.paths a:first-child,.paths a:last-child{font-size:13px;padding:4px 5px;border:none;gap:8px}
 .paths a span{text-wrap:balance}
 .paths svg{width:24px;height:24px}
 .showcase{padding:20px 0}
 .spread{margin-bottom:12px}
 .spread h2{font-size:22px}
 .spread a{font-size:14px}
 .samples{grid-template-columns:1fr}
 .sample{flex-direction:row;align-items:center;gap:16px}
 .sample img{width:34%;height:96px}
 .sample h3{font-size:19px}
 .sample small{margin-top:4px}
 .breadcrumbs.wrap{font-size:13px;padding-block:8px}
 .medicineIndexHero{padding:16px 0}
 .medicineIndexIntro{display:block}
 .medicineIndexIntro .eyebrow{display:none}
 .medicineIndexIntro h1{font-size:28px;margin:0 0 14px}
 .medicineIndexIntro .searchHint{margin-top:6px!important;font-size:13px!important}
 .medicineIndex .medicineIndexBody{padding-top:10px}
 .medicineToolbar .medicineResultCount b{font-size:24px}
 .medicineIndex .medicineFilters,.healthIndex .healthFilters{gap:6px;margin-bottom:15px}
 .medicineIndex .medicineFilters .filter,.healthIndex .healthFilters .filter{font-size:13px;padding:5px 9px;gap:4px}
 .medicineIndex .medicineFilters .filter b{min-width:19px;height:19px}
 .medicineIndexBody .medicineIndexTrust{display:grid;grid-template-columns:1fr 1fr;gap:14px}
 .medicineIndexBody .medicineIndexTrust>div{display:flex;flex-direction:column;gap:4px;overflow-wrap:anywhere}
 .medicineIndexBody .medicineIndexTrust>div:last-of-type{grid-column:1/-1}
 .medicineIndexBody .medicineIndexTrust>div strong{font-size:13px}
 .medicineCardGrid{grid-template-columns:1fr;gap:14px}
 .medicineCard .medicineCardTop{margin-top:14px}
 .medicineCard h2{font-size:22px}
 .medicineCard .medicinePhotoFrame{height:166px}
 .pageHero.medicineHero{padding:20px 0}
 .medicineHero .medicineHeroCopy h1{font-size:29px}
 .medicineHero .medicineHeroCopy>p{font-size:15px}
 .medicineHero .medicineHeroMedia{height:240px}
 .medicineHeroGrid{gap:18px}
 .quickSources{gap:7px;margin-top:14px}
 .quickSources a{font-size:14px;padding-inline:10px;flex-grow:1}
}
@media(max-width:540px){
 .bay .wrap{padding-bottom:134px}
 .bay:before{background-size:auto 145px}
 .paths .wrap{grid-template-columns:repeat(5,minmax(0,1fr))}
 html:not(:lang(zh-Hans)):not(:lang(ja)) .paths .wrap{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 0;padding:10px 14px}
 html:not(:lang(zh-Hans)):not(:lang(ja)) .paths a{flex-direction:row;text-align:start;font-size:14px;padding:6px}
 html:not(:lang(zh-Hans)):not(:lang(ja)) .paths a:last-child{grid-column:1/-1}
 .top .brandSymbol{width:32px;height:32px;flex-basis:32px}
 .headTools{gap:3px}
}
@media(max-width:370px){
 .top .lang{min-width:0;width:87px;padding:4px;font-size:12px}
 .top .brandSymbol{width:25px;height:25px;flex-basis:25px}
 .top .brand{gap:2px}
 .top .bar{width:calc(100% - 20px)}
 .top .wordTop{gap:3px}
 .top .wordTop b{font-size:11px}
 .lookup svg{display:none}
 .lookup input[type=search]{padding-inline:7px}
 .folio{letter-spacing:.05em;font-size:10px}
 .examples{gap:0 9px;font-size:12px}
 .spread h2{font-size:19px}
 .spread a{font-size:13px}
}
@media(min-width:761px){
 .medicineCardGrid:has(>:only-child){grid-template-columns:1fr}
 .medicineCardGrid .medicineCard:only-child{display:grid;grid-template-columns:minmax(255px,36%) minmax(0,1fr);padding:12px;column-gap:12px}
 .medicineCard:only-child>*{grid-column:2}
 .medicineCard:only-child .medicineCardMedia{grid-column:1;grid-row:1/8;display:flex;flex-direction:column;margin:0;border:none;border-radius:7px;justify-content:center}
 .medicineCard:only-child .medicinePhotoFrame{height:238px;width:100%;flex:1;position:relative}
 .medicineCard:only-child .medicinePhotoFrame img{position:absolute;inset:16px;width:calc(100% - 32px);height:calc(100% - 32px)}
 .medicineCard:only-child .medicinePhotoLabel{background:transparent}
 .medicineCard:only-child h2{font-size:29px}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important;animation:none!important}}
}
@media print{.quickSources,.menuButton,.lookup,.paths,.examples{display:none!important}}
`;
