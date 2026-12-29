export const css = `
.mt{--b:clamp(22px,5cqw,72px);display:block;overflow:clip;color:#243336}.mt h1,.mt h2,.mt p,.mt ul{margin:0}.mt img{display:block;width:100%;height:auto}.mt a{color:inherit;text-underline-offset:5px}
.mt .co{max-width:640px;margin:0 auto;padding:0 22px;font-size:21px;line-height:1.7}.mt .co p+p{margin-top:1.5em}.mt strong{font-weight:600}
.mt .so{box-sizing:border-box;max-width:1000px;margin:0 auto;padding:clamp(56px,6cqw,92px) var(--b);font-weight:300;font-size:clamp(33px,4cqw,56px);line-height:1.16;letter-spacing:-.012em;text-wrap:balance}
.mt .ld{font-weight:300;font-size:clamp(25px,2cqw,29px);line-height:1.4;text-wrap:pretty}.mt .co .ld:not(:first-child,:last-child){margin-block:1.7em}
.mt section>.co:last-child{padding-bottom:clamp(96px,11cqw,170px)}
/* abertura */
.mt .ab{position:relative;background:#1B2A2D;color:#F7F6EC;min-height:min(calc(100svh - 80px),56.25cqw);display:flex;align-items:flex-end}.mt .ab picture{position:absolute;inset:0;overflow:hidden}.mt .ab img{width:100%;height:100%;object-fit:cover;object-position:70% 30%}
.mt .ab>div{position:relative;box-sizing:border-box;width:100%;padding:var(--b)}.mt .ab h1{max-width:6.6em;font-weight:300;font-size:clamp(46px,5cqw,84px);line-height:1.06;letter-spacing:-.02em}.mt .tm{font-size:17px}.mt .tm a{font-weight:600}.mt .ab h1{margin-top:20px}.mt .po{margin-top:32px!important;font-size:17px;line-height:1.5}.mt .po a,.mt .po b{font-weight:600}
/* perguntas */
.mt .per{background:#1B2A2D;color:#F7F6EC;padding:clamp(56px,6cqw,96px) var(--b) clamp(72px,8cqw,128px)}.mt .per p{max-width:1000px;margin:0 auto;font-size:21px;line-height:1.5}.mt .per strong{display:block;margin-top:14px;font-weight:300;font-size:clamp(38px,5cqw,72px);line-height:1.12;letter-spacing:-.015em;color:#FC9A7C;text-wrap:balance}
.mt .per .dir{margin-top:clamp(60px,6cqw,96px)}.mt .per .dir strong{color:#C1D3BC}
.mt .per .nao{margin-top:clamp(60px,6cqw,96px);font-weight:300;font-size:clamp(25px,2cqw,29px)}.mt .per+.co{padding-top:clamp(72px,7cqw,112px)}
/* dois lados */
.mt .gr{box-sizing:border-box;max-width:1000px;margin:0 auto;padding:clamp(24px,3cqw,48px) var(--b) clamp(36px,4cqw,56px);font-weight:300;font-size:clamp(34px,4cqw,56px);line-height:1.14;letter-spacing:-.012em;text-wrap:balance}
.mt .par{display:grid;grid-template-columns:1fr 1fr;margin:clamp(70px,8cqw,130px) 0}.mt .par>div{font-size:20px;line-height:1.68;padding-bottom:0}.mt .par p{max-width:500px;margin:26px auto 0;padding:0 var(--b)}.mt .par .ld{margin-top:clamp(36px,4cqw,64px)}
/* mitos */
.mt .mi{position:relative;margin-bottom:clamp(48px,5cqw,80px)}.mt .mi h2{font-weight:300;font-size:clamp(36px,4.2cqw,60px);letter-spacing:-.015em;line-height:1.12;text-wrap:balance}.mt .nu{display:grid;place-items:center;width:56px;height:56px;margin-bottom:24px;border-radius:50% 50% 50% 7px;background:#F7C848;color:#243336;font-weight:500;font-size:25px;line-height:1;letter-spacing:0}
.mt .m1 h2{position:absolute;left:var(--b);top:clamp(26px,2.8cqw,46px);max-width:11.6em;font-size:clamp(27px,3.35cqw,58px)}
.mt .m2,.mt .m3,.mt .m4,.mt .m5{padding:clamp(52px,6.5cqw,104px) var(--b)}.mt .m2,.mt .m3>h2,.mt .m4>h2,.mt .m5>h2{box-sizing:border-box}.mt .m3>h2,.mt .m4>h2,.mt .m5>h2{position:relative;max-width:1000px;margin:0 auto}
.mt .m2{background:#FBE7DC;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,300px);gap:clamp(32px,5cqw,80px);align-items:center;padding-inline:max(var(--b),calc(50cqw - 500px))}.mt .m2 svg{display:block;width:100%;height:auto;isolation:isolate}
.mt .m3{background:#243336;color:#F7F6EC;overflow:hidden}.mt .feed{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-around}.mt .feed p{white-space:pre;font-size:clamp(28px,3.2cqw,46px);line-height:1;font-weight:300;color:#2F4246;translate:calc(var(--k)*-7cqw) 0}
.mt .m4{background:#F7C848}.mt .m4 .nu{background:#243336;color:#F7F6EC}
.mt .m5{background:#E3ECDF}
.mt .sim{box-sizing:border-box;max-width:1000px;margin:clamp(48px,5cqw,72px) auto;padding:0 var(--b);display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,4cqw,56px)}.mt .sim p{font-size:clamp(22px,1.8cqw,26px);font-weight:300;line-height:1.4;text-wrap:balance}.mt .sim b{display:block;margin-top:8px;font-weight:400;font-size:clamp(52px,5.6cqw,80px);line-height:1.1;letter-spacing:-.02em;color:#F2653F}.mt .sim p+p b{color:#6C8B77}
/* intensidade, persistência, prejuízo */
.mt .tres{list-style:none;box-sizing:border-box;max-width:1240px;margin:clamp(48px,5cqw,72px) auto;padding:0 var(--b);display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.mt .tres li{padding:34px 30px 40px;border-radius:14px;font-size:19px;line-height:1.55}.mt .tres strong{display:block;margin-bottom:16px;font-weight:400;font-size:clamp(29px,2.5cqw,36px);line-height:1.1;letter-spacing:-.01em}
.mt .int{background:#FBD3C2}.mt .pst{background:#C1D3BC}.mt .prj{background:#243336;color:#F7F6EC}.mt .prj strong{color:#F7C848}
/* cenas com título */
@container (max-width:860px){.mt .ce picture::after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(#1B2A2D00,#1B2A2Dd9)}}
.mt .ce{position:relative;margin-bottom:clamp(64px,8cqw,120px);color:#F7F6EC}.mt .ce h2{position:absolute;left:var(--b);bottom:var(--b);max-width:7.4em;font-weight:300;font-size:clamp(40px,5cqw,76px);line-height:1.08;letter-spacing:-.015em}
.mt .asp{list-style:none;max-width:1240px;margin:0 auto;padding:clamp(56px,6cqw,90px) var(--b) clamp(96px,11cqw,170px);display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(28px,4cqw,64px);font-size:19px;line-height:1.6}.mt .asp strong{display:block;margin-bottom:14px;font-weight:300;font-size:clamp(27px,2.5cqw,38px);line-height:1.16;letter-spacing:-.01em;text-wrap:balance}
.mt .imp{background:#E3ECDF;padding-top:clamp(72px,8cqw,130px)}.mt .imp h2{box-sizing:border-box;max-width:1000px;margin:0 auto;padding:0 var(--b);font-weight:600;font-size:21px}.mt .imp .so{padding-top:24px}
.mt .rf{max-width:1240px;margin:0 auto;padding:0 var(--b) clamp(64px,7cqw,110px);columns:2;column-gap:56px;font-size:16px;line-height:1.5}.mt .rf h2{column-span:all;margin-bottom:18px;font-size:19px;font-weight:600}.mt .rf p{break-inside:avoid;margin-bottom:14px}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
  .mt .so{animation:surge linear both;animation-timeline:view();animation-range:entry 5% cover 32%}@keyframes surge{from{opacity:.08;translate:0 .35em}}
.mt .ab img{animation:perto linear both;animation-timeline:view();animation-range:exit}@keyframes perto{to{scale:1.08}}}}
@container (min-width:861px) and (max-width:1200px){.mt .m1 .nu{width:42px;height:42px;font-size:20px;margin-bottom:14px}}
@container (max-width:860px){.mt .m1 h2{font-size:34px}.mt .ab h1{max-width:none}.mt .co{font-size:20px;line-height:1.65}.mt .ab{flex-direction:column;align-items:stretch;min-height:0}.mt .ab picture{position:static;max-height:58svh}.mt .ab img{object-position:50% 20%}.mt .ab>div{margin-top:-70px;padding-top:0}.mt .ab picture::after{content:"";position:absolute;left:0;right:0;height:140px;margin-top:-140px;background:linear-gradient(#1B2A2D00,#1B2A2D)}
.mt .m1{background:#E9A677}.mt .m1 h2{position:static;box-sizing:border-box;max-width:none;padding:44px var(--b) 40px}.mt .m1{display:flex;flex-direction:column-reverse}.mt .m2{grid-template-columns:minmax(0,1fr)}.mt .m2 svg{max-width:210px}.mt .m1 img{aspect-ratio:auto}
.mt .par,.mt .sim,.mt .tres,.mt .asp{grid-template-columns:minmax(0,1fr)}.mt .par>div+div{margin-top:64px}.mt .asp{gap:44px}.mt .rf{columns:1}.mt .ce h2{max-width:none;right:var(--b)}}
`;
