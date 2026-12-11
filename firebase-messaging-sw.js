<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Rota Calendar">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" href="apple-touch-icon.png">
<link rel="manifest" href="manifest.json">
<title>Rota Calendar</title>

<style>
:root{
    --blue:#3d7ff5;
    --blue-dark:#165dd8;
    --ink:#0d1730;
    --muted:#667085;
    --glass:rgba(246,249,255,.70);
    --glass-white:rgba(255,255,255,.62);
    --glass-border:rgba(255,255,255,.78);
    --shadow:0 18px 45px rgba(40,70,130,.14);
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{
    min-height:100%;
    font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","Segoe UI",sans-serif;
    color:var(--ink);
}
body{
    min-height:100vh;
    background:
      radial-gradient(ellipse 60% 50% at 2% 8%,rgba(70,139,255,.95) 0%,rgba(70,139,255,.45) 48%,transparent 72%),
      radial-gradient(ellipse 55% 48% at 100% 2%,rgba(170,137,255,.82) 0%,rgba(170,137,255,.38) 50%,transparent 75%),
      radial-gradient(ellipse 70% 55% at 80% 100%,rgba(93,161,255,.70) 0%,transparent 65%),
      linear-gradient(145deg,#77a8ff 0%,#9abaff 44%,#c5b7ff 100%);
    background-attachment:fixed;
    overflow-x:hidden;
    padding-bottom:112px;
}
body:after{
    content:"";
    position:fixed;
    width:520px;height:520px;
    left:-250px;top:120px;
    border-radius:50%;
    background:rgba(255,255,255,.09);
    filter:blur(30px);
    pointer-events:none;
}
.container{
    width:min(100%,760px);
    margin:0 auto;
    padding:42px 18px 125px;
}
.app-page{display:none}
.app-page.active{display:block}

/* ---------- ROTA ---------- */
.header{color:white;padding:0 22px 20px}
.header-row{
    display:flex;
    justify-content:space-between;
    align-items:center;
}
h1{
    font-size:clamp(38px,8vw,60px);
    line-height:.98;
    letter-spacing:-.055em;
    font-weight:760;
    text-shadow:0 2px 8px rgba(30,60,130,.10);
}
.header-icon{
    width:62px;height:62px;
    border-radius:50%;
    display:grid;place-items:center;
    background:rgba(255,255,255,.19);
    border:1px solid rgba(255,255,255,.48);
    box-shadow:inset 0 1px 1px rgba(255,255,255,.5),0 8px 22px rgba(20,60,140,.12);
    backdrop-filter:blur(22px);
    -webkit-backdrop-filter:blur(22px);
    color:white;
    font-size:29px;
}
.segmented{
    position:relative;
    height:58px;
    margin-top:22px;
    padding:5px;
    display:flex;
    border-radius:32px;
    background:linear-gradient(180deg,rgba(255,255,255,.30) 0%,rgba(125,166,236,.26) 55%,rgba(64,113,200,.30) 100%);
    border:1px solid rgba(255,255,255,.52);
    box-shadow:
        inset 0 2px 2px rgba(255,255,255,.72),
        inset 0 -4px 10px rgba(30,70,150,.26),
        inset 0 0 20px rgba(255,255,255,.16),
        0 14px 30px rgba(20,55,130,.22),
        0 3px 7px rgba(20,55,130,.14);
    backdrop-filter:blur(26px) saturate(165%);
    -webkit-backdrop-filter:blur(26px) saturate(165%);
}
.segmented:before{
    content:"";
    position:absolute;
    left:9px;right:9px;top:3px;
    height:44%;
    border-radius:28px 28px 46% 46%/28px 28px 16px 16px;
    background:linear-gradient(180deg,rgba(255,255,255,.50),rgba(255,255,255,.06));
    pointer-events:none;
}
.view-btn{
    position:relative;
    z-index:1;
    flex:1;
    border:0;
    background:transparent;
    color:rgba(255,255,255,.94);
    border-radius:28px;
    font-size:20px;
    font-weight:500;
    cursor:pointer;
    text-shadow:0 1px 2px rgba(25,55,120,.28);
    transition:background .18s ease,box-shadow .18s ease,color .18s ease;
}
.view-btn.active{
    color:#172033;
    background:linear-gradient(180deg,rgba(255,255,255,.99) 0%,rgba(247,250,255,.94) 52%,rgba(232,240,252,.90) 100%);
    text-shadow:0 1px 0 rgba(255,255,255,.9);
    box-shadow:
        0 7px 15px rgba(30,65,130,.24),
        0 2px 4px rgba(30,65,130,.16),
        inset 0 2px 1px rgba(255,255,255,1),
        inset 0 -3px 5px rgba(150,177,220,.34);
}

.glass-card{
    background:rgba(239,245,255,.69);
    border:1px solid rgba(255,255,255,.76);
    box-shadow:var(--shadow),inset 0 1px rgba(255,255,255,.76);
    backdrop-filter:blur(25px);
    -webkit-backdrop-filter:blur(25px);
}
.calendar-card{
    border-radius:30px;
    padding:24px 17px 22px;
}
.calendar-controls{
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:0 4px 20px;
}
.month-year{
    font-size:29px;
    font-weight:760;
    letter-spacing:-.045em;
}
.nav-btn{
    width:54px;height:54px;
    border-radius:50%;
    border:1px solid rgba(255,255,255,.78);
    background:rgba(255,255,255,.48);
    box-shadow:0 5px 17px rgba(35,65,120,.09),inset 0 1px rgba(255,255,255,.8);
    color:#172033;
    font-size:36px;
    line-height:1;
    display:grid;
    place-items:center;
    cursor:pointer;
}
.weekdays,.days{
    display:grid;
    grid-template-columns:repeat(7,1fr);
    gap:8px;
}
.weekday{
    text-align:center;
    color:#66748d;
    font-size:14px;
    font-weight:650;
    letter-spacing:.02em;
    padding:2px 0 9px;
}
.day{
    aspect-ratio:1/1;
    min-width:0;
    padding:7px 6px;
    position:relative;
    display:flex;
    flex-direction:column;
    overflow:hidden;
    border-radius:14px;
    border:1px solid rgba(255,255,255,.72);
    background:rgba(249,251,255,.57);
    box-shadow:0 4px 11px rgba(40,60,100,.045),inset 0 1px rgba(255,255,255,.75);
    cursor:pointer;
}
.day.empty{
    background:transparent;
    border-color:transparent;
    box-shadow:none;
    cursor:default;
}
.day.today{
    outline:3px solid #397cf1;
    outline-offset:-2px;
}
.day-number{
    color:#182033;
    font-size:16px;
    font-weight:650;
}
.day-status{
    margin-top:auto;
    text-align:center;
    color:#151c2d;
    font-size:13px;
    line-height:1.05;
    font-weight:520;
    white-space:nowrap;
    overflow:hidden;
    text-overflow:ellipsis;
}
.day-status.bold{font-weight:760}
.day.off{background:rgba(247,249,253,.60)}
.day.off .day-status{
    color:#8b94a6;
    font-weight:500;
}
.day.working{
    background:linear-gradient(180deg,rgba(255,221,96,.93),rgba(253,199,44,.97));
}
.day.shift-relief{
    background:linear-gradient(180deg,rgba(171,229,175,.93),rgba(132,210,138,.97));
}
.day.shift-late{
    background:linear-gradient(180deg,rgba(255,187,133,.93),rgba(253,154,80,.97));
}
.day.shift-night{
    background:linear-gradient(180deg,rgba(221,188,255,.93),rgba(196,151,252,.97));
}
.day.leave{
    background:linear-gradient(180deg,rgba(149,205,255,.90),rgba(93,178,252,.94));
}
.day.both-off{
    background:linear-gradient(180deg,rgba(255,183,190,.90),rgba(255,148,160,.94));
}
.day.both-off-light{
    background:linear-gradient(180deg,rgba(255,220,224,.85),rgba(255,199,204,.88));
}
.day.school-off::after{
    content:"";
    position:absolute;
    left:8px;right:8px;bottom:4px;
    height:3px;
    border-radius:3px;
    background:rgba(20,170,160,.55);
}
.school-tag{
    position:absolute;
    right:6px;top:9px;
    text-align:right;
    font-size:8.5px;
    font-weight:650;
    letter-spacing:.02em;
    color:rgba(10,120,112,.9);
    pointer-events:none;
    white-space:nowrap;
}
.day-indicators ~ .school-tag{top:21px}
.day.school-off{padding-bottom:10px}
.school-legend{
    display:flex;align-items:center;justify-content:center;gap:7px;
    padding:10px 0 2px;
    font-size:11.5px;color:#6b7488;
}
.school-legend i{
    display:inline-block;width:18px;height:3px;border-radius:3px;
    background:rgba(20,170,160,.55);
}
.day-indicators{
    position:absolute;
    top:8px;right:8px;
    display:flex;
    align-items:center;
    gap:4px;
}
.day-dot{
    width:9px;height:9px;
    border-radius:50%;
}
.day-dot.todo{
    background:#ff3b30;
    box-shadow:0 1px 5px rgba(255,59,48,.35);
}
.day-dot.birthday{
    background:#2f7cf6;
    box-shadow:0 1px 5px rgba(47,124,246,.38);
}

/* ---------- LIST PAGES ---------- */
.page-header{
    color:white;
    padding:8px 20px 22px;
    display:flex;
    align-items:center;
    justify-content:space-between;
}
.page-title-wrap{
    display:flex;
    align-items:center;
    gap:14px;
}
.page-icon{
    width:58px;height:58px;
    border-radius:19px;
    display:grid;
    place-items:center;
    background:rgba(255,255,255,.20);
    border:1px solid rgba(255,255,255,.45);
    backdrop-filter:blur(20px);
    -webkit-backdrop-filter:blur(20px);
    font-size:27px;
}
.page-title{
    font-size:36px;
    font-weight:760;
    letter-spacing:-.05em;
}
.page-subtitle{
    margin-top:3px;
    font-size:14px;
    color:rgba(255,255,255,.78);
}
.list-card{
    padding:7px 20px;
    border-radius:30px;
    overflow:hidden;
}
.list-row{
    min-height:76px;
    display:flex;
    align-items:center;
    gap:16px;
    padding:14px 0;
    border-bottom:1px solid rgba(88,105,135,.13);
    cursor:pointer;
}
.list-row:last-child{border-bottom:0}
.list-date{
    min-width:82px;
    color:#3278ee;
    font-size:14px;
    font-weight:720;
}
.list-main{flex:1;min-width:0}
.list-text{
    color:#151d30;
    font-size:17px;
    line-height:1.3;
    font-weight:570;
    overflow-wrap:anywhere;
}
.list-person,.birthday-age{
    margin-top:4px;
    color:#778197;
    font-size:12px;
}
.list-chevron{
    color:#a0a9b8;
    font-size:25px;
}
.birthday-name{
    color:#151d30;
    font-size:19px;
    font-weight:650;
}
.add-birthday{
    width:100%;
    min-height:56px;
    margin-top:14px;
    border-radius:22px;
    border:1px solid rgba(255,255,255,.75);
    background:rgba(255,255,255,.72);
    box-shadow:0 9px 25px rgba(30,70,140,.12),inset 0 1px rgba(255,255,255,.9);
    color:#2468d9;
    font-size:17px;
    font-weight:700;
    cursor:pointer;
}
.empty-state{
    text-align:center;
    padding:60px 20px;
    color:#748098;
}
.empty-icon{font-size:42px;margin-bottom:10px}
.empty-state strong{
    display:block;
    color:#3b465b;
    font-size:17px;
    margin-bottom:5px;
}

/* ---------- MODALS ---------- */
.modal{
    display:none;
    position:fixed;
    inset:0;
    z-index:1000;
    align-items:flex-end;
    justify-content:center;
    background:rgba(10,20,45,.28);
    backdrop-filter:blur(12px);
    -webkit-backdrop-filter:blur(12px);
}
.modal.show{display:flex}
.modal-content{
    width:min(100%,580px);
    max-height:90vh;
    overflow:auto;
    padding:24px 20px 32px;
    border-radius:32px 32px 0 0;
    background:rgba(250,252,255,.94);
    box-shadow:0 -12px 55px rgba(20,40,80,.22);
}
.modal-header{
    font-size:27px;
    font-weight:760;
    letter-spacing:-.04em;
    margin-bottom:18px;
}
.person-section{
    padding:18px;
    margin-bottom:15px;
    border-radius:23px;
    background:rgba(232,239,249,.72);
}
.person-title{
    color:#2466d4;
    font-size:18px;
    font-weight:720;
    margin-bottom:13px;
}
.status-toggle{display:flex;gap:7px;margin-bottom:13px}
.toggle-btn{
    flex:1;
    padding:11px 7px;
    border:1px solid rgba(100,116,139,.18);
    border-radius:14px;
    background:rgba(255,255,255,.72);
    color:#4b5563;
    font-weight:650;
}
.toggle-btn.active{
    color:white;
    background:#3478f6;
    border-color:#3478f6;
}
.shift-input-container{display:none}
.shift-input-container.show{display:block}
.input-label,.birthday-form label{
    display:block;
    color:#68748a;
    font-size:13px;
    font-weight:650;
    margin:12px 0 7px;
}
.shift-input,.todo-input,.birthday-input{
    width:100%;
    border:1px solid rgba(120,135,160,.22);
    border-radius:15px;
    background:rgba(255,255,255,.85);
    padding:14px 15px;
    font-size:16px;
    outline:none;
}
.todo-input{
    min-height:78px;
    resize:vertical;
    font-family:inherit;
}
.modal-actions{display:flex;gap:10px;margin-top:20px}
.modal-btn{
    flex:1;
    padding:15px;
    border:0;
    border-radius:17px;
    font-size:16px;
    font-weight:700;
}
.save-btn{background:#3478f6;color:white}
.cancel-btn{background:#e7ecf4;color:#344054}

/* ---------- BOTTOM TAB BAR ---------- */
.bottom-nav{
    position:fixed;
    z-index:900;
    left:50%;
    bottom:14px;
    transform:translateX(-50%);
    width:min(calc(100% - 26px),620px);
    height:78px;
    padding:7px 8px;
    display:grid;
    grid-template-columns:repeat(3,1fr);
    border-radius:28px;
    background:rgba(249,251,255,.78);
    border:1px solid rgba(255,255,255,.86);
    box-shadow:0 15px 42px rgba(30,55,105,.20),inset 0 1px rgba(255,255,255,.9);
    backdrop-filter:blur(25px);
    -webkit-backdrop-filter:blur(25px);
}
.bottom-btn{
    border:0;
    border-radius:21px;
    background:transparent;
    color:#69758a;
    font-size:13px;
    font-weight:600;
    cursor:pointer;
}
.bottom-btn .nav-icon{
    display:block;
    font-size:25px;
    line-height:28px;
    margin-bottom:3px;
}
.bottom-btn .nav-icon svg{display:block;margin:2px auto}
.bottom-btn.active{
    color:#3478f6;
    background:rgba(52,120,246,.10);
}

/* ---------- SYNC ---------- */
.sync-status{
    position:fixed;
    z-index:1200;
    top:14px;
    left:50%;
    transform:translateX(-50%);
    display:none;
    padding:9px 14px;
    border-radius:18px;
    background:rgba(255,255,255,.92);
    box-shadow:0 8px 20px rgba(0,0,0,.12);
    font-size:13px;
}
.sync-status.show{display:block}
.sync-status.syncing{color:#92400e}
.sync-status.synced{color:#166534}
.sync-status.error{color:#991b1b}

@media(max-width:600px){
    .container{padding:32px 12px 120px}
    .header{padding:0 20px 18px}
    h1{font-size:40px}
    .header-icon{width:58px;height:58px}
    .calendar-card{padding:20px 10px 18px;border-radius:29px}
    .month-year{font-size:25px}
    .nav-btn{width:50px;height:50px}
    .weekdays,.days{gap:5px}
    .weekday{font-size:12px}
    .day{border-radius:12px;padding:5px 2px}
    .day-number{font-size:14px;padding-left:2px}
    .day-status{font-size:10px}
    .day-indicators{top:5px;right:5px;gap:3px}
    .day-dot{width:8px;height:8px}
    .page-header{padding-left:12px;padding-right:12px}
    .page-title{font-size:34px}
}

@media(max-width:345px){
    .day{padding:5px 1px}
    .day-number{font-size:13px}
    .day-status{font-size:9px;letter-spacing:-.01em}
}

/* ---------- ROTA PAGE PREVIEW LISTS ---------- */
.rota-preview-stack{
    display:flex;
    flex-direction:column;
    gap:14px;
    margin-top:14px;
}
.preview-card{
    padding:18px 20px 16px;
    border-radius:30px;
    background:rgba(239,245,255,.69);
    border:1px solid rgba(255,255,255,.76);
    box-shadow:var(--shadow),inset 0 1px rgba(255,255,255,.76);
    backdrop-filter:blur(25px);
    -webkit-backdrop-filter:blur(25px);
}
.preview-header{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:14px;
    margin-bottom:14px;
}
.preview-header-left{
    display:flex;
    align-items:center;
    gap:14px;
    min-width:0;
}
.preview-add-btn{
    flex-shrink:0;
    width:40px;height:40px;
    border-radius:50%;
    border:1px solid rgba(255,255,255,.78);
    background:rgba(255,255,255,.72);
    box-shadow:0 6px 16px rgba(30,70,140,.12),inset 0 1px rgba(255,255,255,.9);
    color:#2468d9;
    font-size:22px;
    font-weight:700;
    display:grid;
    place-items:center;
    line-height:1;
    cursor:pointer;
}
.preview-icon{
    width:56px;height:56px;
    border-radius:18px;
    display:grid;place-items:center;
    color:white;
    font-size:27px;
    background:#3d7ff5;
    box-shadow:0 7px 18px rgba(61,127,245,.22);
}
.preview-icon.birthday{
    background:rgba(255,255,255,.62);
    color:#68748d;
    box-shadow:none;
    border:1px solid rgba(255,255,255,.75);
}
.preview-title{
    font-size:27px;
    font-weight:760;
    letter-spacing:-.045em;
}
.preview-empty{
    min-height:116px;
    border-radius:23px;
    background:rgba(255,255,255,.48);
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    text-align:center;
    color:#728099;
    padding:20px;
}
.preview-empty strong{
    font-size:17px;
    font-style:italic;
    font-weight:600;
    color:#6c7890;
    margin-bottom:6px;
}
.preview-empty span{
    font-size:15px;
    font-style:italic;
    color:#818b9f;
}
.preview-item{
    display:flex;
    align-items:center;
    gap:13px;
    padding:12px 2px;
    border-bottom:1px solid rgba(88,105,135,.12);
    cursor:pointer;
}
.preview-item:last-child{border-bottom:0}
.preview-date{
    min-width:75px;
    color:#3478f6;
    font-size:13px;
    font-weight:750;
}
.preview-content{flex:1;min-width:0}
.preview-text{
    font-size:16px;
    font-weight:570;
    color:#182033;
    white-space:nowrap;
    overflow:hidden;
    text-overflow:ellipsis;
}
.preview-meta{
    color:#7a8496;
    font-size:11px;
    margin-top:3px;
}
.preview-age{
    color:#7a8496;
    font-size:12px;
    margin-top:3px;
}
.preview-more{
    margin-top:9px;
    text-align:center;
    color:#3478f6;
    font-size:13px;
    font-weight:650;
    cursor:pointer;
}
.preview-overdue .preview-text{
    text-decoration:line-through;
    color:#7d8797;
}
.preview-overdue .preview-date,
.preview-overdue .preview-meta{
    color:#8e97a6;
}
.preview-overdue .list-text{
    text-decoration:line-through;
    color:#7d8797;
}
.preview-overdue .list-date,
.preview-overdue .list-person{
    color:#8e97a6;
}
@media(max-width:600px){
    .rota-preview-stack{gap:12px;margin-top:12px}
    .preview-card{padding:17px 17px 15px}
    .preview-title{font-size:25px}
    .preview-icon{width:53px;height:53px}
}

/* ---------- SIGN-IN GATE ---------- */
.auth-overlay{
    position:fixed;
    inset:0;
    z-index:3000;
    display:none;
    align-items:center;
    justify-content:center;
    padding:24px;
    background:
      radial-gradient(ellipse 60% 50% at 2% 8%,rgba(70,139,255,.95) 0%,rgba(70,139,255,.45) 48%,transparent 72%),
      radial-gradient(ellipse 55% 48% at 100% 2%,rgba(170,137,255,.82) 0%,rgba(170,137,255,.38) 50%,transparent 75%),
      linear-gradient(145deg,#77a8ff 0%,#9abaff 44%,#c5b7ff 100%);
}
.auth-overlay.show{display:flex}
.auth-card{
    width:min(100%,380px);
    padding:28px 22px 24px;
    border-radius:30px;
    background:rgba(239,245,255,.82);
    border:1px solid rgba(255,255,255,.8);
    box-shadow:var(--shadow),inset 0 1px rgba(255,255,255,.76);
    backdrop-filter:blur(25px);
    -webkit-backdrop-filter:blur(25px);
}
.auth-overlay.checking .auth-card{display:none}
.auth-title{font-size:28px;font-weight:760;letter-spacing:-.045em;margin-bottom:4px}
.auth-sub{color:#667085;font-size:14px;margin-bottom:18px}
.auth-input{
    width:100%;
    margin-bottom:12px;
    padding:14px 15px;
    font-size:16px;
    border:1px solid rgba(120,135,160,.22);
    border-radius:15px;
    background:rgba(255,255,255,.88);
    outline:none;
}
.auth-btn{
    width:100%;
    margin-top:4px;
    padding:15px;
    border:0;
    border-radius:17px;
    background:#3478f6;
    color:white;
    font-size:16px;
    font-weight:700;
    cursor:pointer;
}
.auth-btn:disabled{opacity:.6}
.auth-error{min-height:20px;margin-top:10px;color:#b42318;font-size:13px;text-align:center}
.alerts-btn{
    display:block;
    margin:14px auto 0;
    padding:11px 18px;
    border:1px solid rgba(255,255,255,.55);
    border-radius:14px;
    background:rgba(255,255,255,.22);
    color:white;
    font-size:15px;
    font-weight:650;
    cursor:pointer;
}
.alerts-status{
    margin:8px 20px 0;
    text-align:center;
    color:rgba(255,255,255,.88);
    font-size:12.5px;
    line-height:1.35;
}
.alerts-info{
    margin:6px 22px 0;
    text-align:center;
    color:rgba(255,255,255,.75);
    font-size:11.5px;
    line-height:1.4;
}
.signout-btn{
    display:block;
    margin:18px auto 0;
    padding:8px 14px;
    border:0;
    background:transparent;
    color:rgba(255,255,255,.9);
    font-size:14px;
    font-weight:600;
    cursor:pointer;
}

</style>
</head>

<body>
<div class="container">

    <section class="app-page active" id="rotaPage">
        <div class="header">
            <div class="header-row">
                <h1>Rota Calendar</h1>
                <div class="header-icon">
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="5" width="18" height="16" rx="3"></rect>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                        <line x1="8" y1="3" x2="8" y2="7"></line>
                        <line x1="16" y1="3" x2="16" y2="7"></line>
                    </svg>
                </div>
            </div>

            <div class="segmented">
                <button class="view-btn active" data-view="mine">Paul</button>
                <button class="view-btn" data-view="yours">Rachel</button>
                <button class="view-btn" data-view="both">Both</button>
            </div>
        </div>

        <div class="glass-card calendar-card">
            <div class="calendar-controls">
                <button class="nav-btn" id="prevMonth" aria-label="Previous month">‹</button>
                <div class="month-year" id="monthYear"></div>
                <button class="nav-btn" id="nextMonth" aria-label="Next month">›</button>
            </div>

            <div class="calendar" id="calendarSwipe">
                <div class="weekdays">
                    <div class="weekday">MON</div><div class="weekday">TUE</div><div class="weekday">WED</div>
                    <div class="weekday">THU</div><div class="weekday">FRI</div><div class="weekday">SAT</div><div class="weekday">SUN</div>
                </div>
                <div class="days" id="days"></div>
            </div>
            <div class="school-legend"><i></i> School holidays &nbsp;·&nbsp; Back / Last = first &amp; last school day</div>
        </div>

        <div class="rota-preview-stack">
            <section class="preview-card">
                <div class="preview-header">
                    <div class="preview-header-left">
                        <div class="preview-icon">
                            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                                <rect x="4" y="5.5" width="3.2" height="3.2" rx="1" fill="currentColor" stroke="none"></rect>
                                <rect x="4" y="10.4" width="3.2" height="3.2" rx="1" fill="currentColor" stroke="none"></rect>
                                <rect x="4" y="15.3" width="3.2" height="3.2" rx="1" fill="currentColor" stroke="none"></rect>
                                <line x1="10.5" y1="7.1" x2="19.5" y2="7.1"></line>
                                <line x1="10.5" y1="12" x2="19.5" y2="12"></line>
                                <line x1="10.5" y1="16.9" x2="19.5" y2="16.9"></line>
                            </svg>
                        </div>
                        <div class="preview-title">To Do List</div>
                    </div>
                    <button class="preview-add-btn" id="addTaskBtn" aria-label="Add task">＋</button>
                </div>
                <div id="rotaTodoPreview"></div>
            </section>

            <section class="preview-card">
                <div class="preview-header">
                    <div class="preview-header-left">
                        <div class="preview-icon birthday">🎂</div>
                        <div class="preview-title">Birthdays</div>
                    </div>
                </div>
                <div id="rotaBirthdayPreview"></div>
            </section>
        </div>
    </section>

    <section class="app-page" id="todoPage">
        <div class="page-header">
            <div class="page-title-wrap">
                <div class="page-icon">☷</div>
                <div>
                    <div class="page-title">To Do</div>
                    <div class="page-subtitle">All scheduled tasks</div>
                </div>
            </div>
        </div>
        <div class="glass-card list-card" id="allTodoList"></div>
    </section>

    <section class="app-page" id="birthdaysPage">
        <div class="page-header">
            <div class="page-title-wrap">
                <div class="page-icon">🎂</div>
                <div>
                    <div class="page-title">Birthdays</div>
                    <div class="page-subtitle">Upcoming birthdays</div>
                </div>
            </div>
        </div>

        <div class="glass-card list-card" id="birthdayList"></div>
        <button class="add-birthday" id="addBirthdayBtn">＋ Add Birthday</button>
        <button class="alerts-btn" id="alertsBtn">🔔 Turn on phone alerts</button>
        <div class="alerts-status" id="alertsStatus"></div>
        <div class="alerts-info" id="alertsInfo"></div>
        <button class="signout-btn" id="signOutBtn">Sign out</button>
    </section>

</div>

<nav class="bottom-nav" aria-label="Main navigation">
    <button class="bottom-btn active" data-page="rotaPage"><span class="nav-icon"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"></rect><line x1="3" y1="10" x2="21" y2="10"></line><line x1="8" y1="3" x2="8" y2="7"></line><line x1="16" y1="3" x2="16" y2="7"></line></svg></span>Rota</button>
    <button class="bottom-btn" data-page="todoPage"><span class="nav-icon"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"></rect><polyline points="8 12 11 15 16 9"></polyline></svg></span>To Do</button>
    <button class="bottom-btn" data-page="birthdaysPage"><span class="nav-icon">🎂</span>Birthdays</button>
</nav>

<!-- ROTA EDIT MODAL -->
<div class="modal" id="modal">
    <div class="modal-content">
        <div class="modal-header" id="modalHeader"></div>

        <div class="person-section">
            <div class="person-title">Paul</div>
            <div class="status-toggle">
                <button class="toggle-btn" data-person="mine" data-status="working">Working</button>
                <button class="toggle-btn" data-person="mine" data-status="leave">Leave</button>
                <button class="toggle-btn" data-person="mine" data-status="off">Day Off</button>
            </div>
            <div class="shift-input-container" id="mineShiftContainer">
                <label class="input-label">Shift Details</label>
                <input type="text" class="shift-input" id="mineShift" placeholder="e.g. 7-19">
            </div>
            <label class="input-label">To Do (Optional)</label>
            <textarea class="todo-input" id="mineTodo" placeholder="Add any tasks or reminders for this day..."></textarea>
        </div>

        <div class="person-section">
            <div class="person-title">Rachel</div>
            <div class="status-toggle">
                <button class="toggle-btn" data-person="yours" data-status="working">Working</button>
                <button class="toggle-btn" data-person="yours" data-status="leave">Leave</button>
                <button class="toggle-btn" data-person="yours" data-status="off">Day Off</button>
            </div>
            <div class="shift-input-container" id="yoursShiftContainer">
                <label class="input-label">Shift Details</label>
                <input type="text" class="shift-input" id="yoursShift" placeholder="e.g. 7-19">
            </div>
            <label class="input-label">To Do (Optional)</label>
            <textarea class="todo-input" id="yoursTodo" placeholder="Add any tasks or reminders for this day..."></textarea>
        </div>

        <div class="modal-actions">
            <button class="modal-btn cancel-btn" id="cancelBtn">Cancel</button>
            <button class="modal-btn save-btn" id="saveBtn">Save</button>
        </div>
    </div>
</div>

<!-- BIRTHDAY MODAL -->
<div class="modal" id="birthdayModal">
    <div class="modal-content">
        <div class="modal-header">Add Birthday</div>
        <div class="birthday-form">
            <label for="birthdayName">Name</label>
            <input class="birthday-input" id="birthdayName" type="text" placeholder="e.g. Rachel">

            <label for="birthdayDob">Date of birth</label>
            <input class="birthday-input" id="birthdayDob" type="date">
        </div>

        <div class="modal-actions">
            <button class="modal-btn cancel-btn" id="birthdayCancelBtn">Cancel</button>
            <button class="modal-btn save-btn" id="birthdaySaveBtn">Save Birthday</button>
        </div>
    </div>
</div>

<div class="auth-overlay checking" id="authOverlay">
    <form class="auth-card" id="authForm">
        <div class="auth-title">Rota Calendar</div>
        <div class="auth-sub">Sign in to continue</div>
        <input class="auth-input" id="authEmail" type="email" placeholder="Email" autocomplete="username" required>
        <input class="auth-input" id="authPassword" type="password" placeholder="Password" autocomplete="current-password" required>
        <button class="auth-btn" id="authSubmit" type="submit">Sign in</button>
        <div class="auth-error" id="authError"></div>
    </form>
</div>

<div class="sync-status" id="syncStatus">Synced</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/firebase/9.22.0/firebase-app-compat.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/firebase/9.22.0/firebase-database-compat.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/firebase/9.22.0/firebase-auth-compat.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/firebase/9.22.0/firebase-messaging-compat.min.js"></script>

<script>
const firebaseConfig = {
    apiKey: "AIzaSyB2bPJ5v4p10BqgSg_3y2_D1bwetmcPXi0",
    authDomain: "shared-rota.firebaseapp.com",
    databaseURL: "https://shared-rota-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "shared-rota",
    storageBucket: "shared-rota.firebasestorage.app",
    messagingSenderId: "632941830643",
    appId: "1:632941830643:web:e4eafb14ac067862bbb286"
};

/* =========================================================
   ROLLING ROTA
   21 September 2026 starts on Week 2.
   ========================================================= */

const ROTA_START = new Date(2026, 8, 21);
const ROTA_END = new Date(2028, 2, 31);

const ROLLING_ROTA = [
    {
        paul: ["","","","","6-18","Relief","14:30-02:30"],
        rachel: ["","","6-18","7-19","14:30-02:30","14:30-02:30",""]
    },
    {
        paul: ["18-06","","","","","","06-18"],
        rachel: ["","","","","6-18","7-19","14:30-2:30"]
    },
    {
        paul: ["6-18","14:30-02:30","18-6","","","",""],
        rachel: ["18-6","","","","","","6-18"]
    },
    {
        paul: ["","6-18","6-18","14:30-02:30","18-6","",""],
        rachel: ["7-19","14:30-02:30","18-6","","","",""]
    },
    {
        paul: ["","","6-18","6-18","14:30-02:30","14:30-02:30",""],
        rachel: ["6-18","7-19","14:30-02:30","18-6","","",""]
    }
];

let database = null;
let firebaseReady = false;
let rotaOverrides = {};
let legacyRotaData = {};
let birthdays = {};
let currentDate = new Date();
let currentView = "mine";
let currentPage = "rotaPage";
let selectedDate = null;
let editingData = {
    mine:{status:"off",shift:"",todo:""},
    yours:{status:"off",shift:"",todo:""}
};
let touchStartX = 0;

function dateKey(date){
    return date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");
}

function getRollingRota(date){
    const d = new Date(date.getFullYear(),date.getMonth(),date.getDate());

    if(d < ROTA_START || d > ROTA_END) return null;

    const daysSinceStart = Math.floor((d - ROTA_START) / 86400000);
    const weekIndex = Math.floor(daysSinceStart / 7) % 5;
    const dayIndex = daysSinceStart % 7;
    const week = ROLLING_ROTA[weekIndex];

    const paulShift = week.paul[dayIndex];
    const rachelShift = week.rachel[dayIndex];

    return {
        mine:{
            status:paulShift ? "working" : "off",
            shift:paulShift || "",
            todo:""
        },
        yours:{
            status:rachelShift ? "working" : "off",
            shift:rachelShift || "",
            todo:""
        }
    };
}

function getDayData(dateStr){
    const date = new Date(dateStr+"T00:00:00");
    const rolling = getRollingRota(date) || {
        mine:{status:"off",shift:"",todo:""},
        yours:{status:"off",shift:"",todo:""}
    };

    const override = rotaOverrides[dateStr];

    if(!override) return JSON.parse(JSON.stringify(rolling));

    return {
        mine:{...rolling.mine,...(override.mine || {})},
        yours:{...rolling.yours,...(override.yours || {})}
    };
}

function showSyncStatus(text,type){
    const el = document.getElementById("syncStatus");
    if(!el) return;
    el.textContent = text;
    el.className = "sync-status show "+(type || "");
    clearTimeout(showSyncStatus.timer);
    showSyncStatus.timer = setTimeout(function(){
        el.classList.remove("show");
    },1800);
}

function saveData(){
    localStorage.setItem("sharedRotaOverrides",JSON.stringify(rotaOverrides));

    if(firebaseReady && database){
        database.ref("rotaOverrides").set(rotaOverrides)
        .then(function(){showSyncStatus("Synced","synced");})
        .catch(function(error){console.error(error);showSyncStatus("Sync error","error");});
    }
}

function loadData(){
    const local = localStorage.getItem("sharedRotaOverrides");

    if(local){
        try{rotaOverrides = JSON.parse(local) || {};}
        catch(e){rotaOverrides = {};}
    }

    if(firebaseReady && database){
        database.ref("rotaOverrides").on("value",function(snapshot){
            rotaOverrides = snapshot.val() || {};
            localStorage.setItem("sharedRotaOverrides",JSON.stringify(rotaOverrides));
            renderCalendar();
            renderAllTodoList();
            renderRotaTodoPreview();
            renderRotaBirthdayPreview();
            renderRotaTodoPreview();
            renderRotaBirthdayPreview();
        });

        /* Existing rota data is read only so old To Dos are preserved. */
        database.ref("rota").on("value",function(snapshot){
            legacyRotaData = snapshot.val() || {};
            renderCalendar();
            renderAllTodoList();
            renderRotaTodoPreview();
            renderRotaBirthdayPreview();
            renderRotaTodoPreview();
            renderRotaBirthdayPreview();
        });
    }
}

function getDisplayDate(dateStr){
    return new Date(dateStr+"T00:00:00").toLocaleDateString("en-GB",{
        weekday:"short",day:"numeric",month:"short",year:"numeric"
    });
}

function shiftColorClass(shift){
    if(!shift) return "";
    const s = shift.trim().toLowerCase();

    if(s === "relief") return "shift-relief";

    const startPart = s.split("-")[0];
    const hour = parseInt(startPart,10);

    if(hour === 14) return "shift-late";
    if(hour === 18) return "shift-night";
    return "";
}

function followsNightShift(dateStr){
    const d = new Date(dateStr+"T00:00:00");
    d.setDate(d.getDate()-1);
    const prevData = getDayData(dateKey(d));

    function isNight(personData){
        return personData && personData.status === "working" && shiftColorClass(personData.shift) === "shift-night";
    }

    return isNight(prevData.mine) || isNight(prevData.yours);
}

function setDayDisplay(dayElement,statusElement,personData){
    if(personData.status === "working"){
        dayElement.classList.add("working");
        const colorClass = shiftColorClass(personData.shift);
        if(colorClass) dayElement.classList.add(colorClass);
        statusElement.classList.add("bold");
        statusElement.textContent = personData.shift || "Working";
    }else if(personData.status === "leave"){
        dayElement.classList.add("leave");
        statusElement.textContent = "Leave";
    }else{
        dayElement.classList.add("off");
        statusElement.textContent = "Day Off";
    }
}

function birthdaysInMonth(year,month){
    const list = [];

    Object.entries(birthdays || {}).forEach(function([id,person]){
        if(!person || !person.dob) return;

        const dob = new Date(person.dob+"T00:00:00");
        if(dob.getMonth() !== month) return;

        let day = dob.getDate();

        /* A 29 February birthday shows on the 28th in non-leap years. */
        if(month === 1 && day === 29){
            const leap = (year%4===0 && year%100!==0) || year%400===0;
            if(!leap) day = 28;
        }

        list.push({
            id:id,
            name:person.name,
            day:day,
            date:new Date(year,month,day),
            turns:year - dob.getFullYear()
        });
    });

    return list.sort(function(a,b){ return a.day - b.day; });
}

function birthdayDaysInMonth(year,month){
    return new Set(birthdaysInMonth(year,month).map(function(entry){
        return entry.day;
    }));
}

// ---------- SCHOOL TERM DATES (Broadacre Primary, 2026-27) ----------
const SCHOOL_HOLIDAYS = [
    ["2026-09-01","2026-09-08"],  // summer holiday + closed to pupils 7-8 Sep
    ["2026-10-24","2026-11-01"],  // October half term
    ["2026-12-19","2027-01-04"],  // Christmas (4 Jan closed to pupils)
    ["2027-02-06","2027-02-14"],  // February half term
    ["2027-03-20","2027-04-05"],  // Easter (5 Apr closed to pupils)
    ["2027-05-03","2027-05-03"],  // May Day
    ["2027-05-29","2027-06-06"],  // May half term
    ["2027-07-24","2027-08-31"]   // summer holiday (26 Jul closed to pupils)
];
const SCHOOL_TAGS = {
    "2026-09-09":"Back","2026-10-23":"Last","2026-11-02":"Back","2026-12-18":"Last",
    "2027-01-05":"Back","2027-02-05":"Last","2027-02-15":"Back","2027-03-19":"Last",
    "2027-04-06":"Back","2027-05-28":"Last","2027-06-07":"Back","2027-07-23":"Last",
    "2026-09-07":"Closed","2026-09-08":"Closed","2027-01-04":"Closed","2027-04-05":"Closed",
    "2027-05-03":"Closed","2027-07-26":"Closed"
};
function isSchoolHoliday(key){
    return SCHOOL_HOLIDAYS.some(function(r){return key >= r[0] && key <= r[1];});
}

function renderCalendar(){
    const daysEl = document.getElementById("days");
    const monthYear = document.getElementById("monthYear");
    if(!daysEl) return;

    monthYear.textContent = currentDate.toLocaleDateString("en-GB",{month:"long",year:"numeric"});
    daysEl.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year,month,1);
    const lastDay = new Date(year,month+1,0);

    let mondayIndex = firstDay.getDay()-1;
    if(mondayIndex < 0) mondayIndex = 6;

    for(let i=0;i<mondayIndex;i++){
        const empty = document.createElement("div");
        empty.className = "day empty";
        daysEl.appendChild(empty);
    }

    const todayKey = dateKey(new Date());
    const birthdayDays = birthdayDaysInMonth(year,month);

    for(let day=1;day<=lastDay.getDate();day++){
        const date = new Date(year,month,day);
        const key = dateKey(date);
        const data = getDayData(key);
        const legacy = legacyRotaData[key] || {};

        const dayEl = document.createElement("div");
        dayEl.className = "day";

        if(key === todayKey) dayEl.classList.add("today");

        const hasTodo =
            (data.mine && data.mine.todo) ||
            (data.yours && data.yours.todo) ||
            (legacy.mine && legacy.mine.todo) ||
            (legacy.yours && legacy.yours.todo);

        if(hasTodo || birthdayDays.has(day)){
            const indicators = document.createElement("div");
            indicators.className = "day-indicators";

            if(birthdayDays.has(day)){
                const birthdayDot = document.createElement("div");
                birthdayDot.className = "day-dot birthday";
                indicators.appendChild(birthdayDot);
            }

            if(hasTodo){
                const todoDot = document.createElement("div");
                todoDot.className = "day-dot todo";
                indicators.appendChild(todoDot);
            }

            dayEl.appendChild(indicators);
        }

        if(isSchoolHoliday(key)) dayEl.classList.add("school-off");
        if(SCHOOL_TAGS[key]){
            const tag = document.createElement("div");
            tag.className = "school-tag";
            tag.textContent = SCHOOL_TAGS[key];
            dayEl.appendChild(tag);
        }

        const number = document.createElement("div");
        number.className = "day-number";
        number.textContent = day;

        const status = document.createElement("div");
        status.className = "day-status";

        if(currentView === "mine"){
            setDayDisplay(dayEl,status,data.mine);
        }else if(currentView === "yours"){
            setDayDisplay(dayEl,status,data.yours);
        }else{
            const mineRestDay = data.mine.status === "off" || data.mine.status === "leave";
            const yoursRestDay = data.yours.status === "off" || data.yours.status === "leave";

            if(mineRestDay && yoursRestDay){
                const isLighter =
                    data.mine.status === "leave" ||
                    data.yours.status === "leave" ||
                    followsNightShift(key);

                dayEl.classList.add(isLighter ? "both-off-light" : "both-off");
                status.textContent = "Both Off";
            }else{
                status.textContent = "-";
            }
        }

        dayEl.appendChild(number);
        dayEl.appendChild(status);
        dayEl.addEventListener("click",function(){openModal(key);});
        daysEl.appendChild(dayEl);
    }
}

function collectTodoItems(){
    const items = [];

    Object.entries(rotaOverrides || {}).forEach(function([key,data]){
        if(data.mine && data.mine.todo) items.push({date:key,person:"Paul",todo:data.mine.todo});
        if(data.yours && data.yours.todo) items.push({date:key,person:"Rachel",todo:data.yours.todo});
    });

    Object.entries(legacyRotaData || {}).forEach(function([key,data]){
        const override = rotaOverrides[key];

        if(!override?.mine?.todo && data.mine && data.mine.todo){
            items.push({date:key,person:"Paul",todo:data.mine.todo});
        }

        if(!override?.yours?.todo && data.yours && data.yours.todo){
            items.push({date:key,person:"Rachel",todo:data.yours.todo});
        }
    });

    const seen = new Set();

    return items.filter(function(item){
        const id = item.date+"|"+item.person+"|"+item.todo;
        if(seen.has(id)) return false;
        seen.add(id);
        return true;
    }).sort(function(a,b){
        return a.date.localeCompare(b.date);
    });
}


function isDatePast(dateStr){
    const today = new Date();
    today.setHours(0,0,0,0);
    const d = new Date(dateStr+"T00:00:00");
    return d < today;
}

function sortTodoItems(items){
    return items.sort(function(a,b){
        const ap = isDatePast(a.date);
        const bp = isDatePast(b.date);

        /* All current/future tasks first, chronological. */
        if(ap !== bp) return ap ? 1 : -1;

        if(!ap){
            return a.date.localeCompare(b.date);
        }

        /* Overdue tasks at the bottom, most recently overdue first. */
        return b.date.localeCompare(a.date);
    });
}

function renderTodoRow(item, compact){
    const row = document.createElement("div");
    row.className = "list-row" + (isDatePast(item.date) ? " preview-overdue" : "");

    const date = document.createElement("div");
    date.className = "list-date";
    date.textContent = new Date(item.date+"T00:00:00").toLocaleDateString("en-GB",{
        day:"numeric",month:"short",year:compact ? undefined : "numeric"
    });

    const main = document.createElement("div");
    main.className = "list-main";

    const text = document.createElement("div");
    text.className = "list-text";
    text.textContent = item.todo;

    const person = document.createElement("div");
    person.className = "list-person";
    person.textContent = item.person;

    main.appendChild(text);
    main.appendChild(person);
    row.appendChild(date);
    row.appendChild(main);

    if(!compact){
        const chevron = document.createElement("div");
        chevron.className = "list-chevron";
        chevron.textContent = "›";
        row.appendChild(chevron);
        row.addEventListener("click",function(){openModal(item.date);});
    }

    return row;
}

function renderRotaTodoPreview(){
    const container = document.getElementById("rotaTodoPreview");
    if(!container) return;

    container.innerHTML = "";

    const monthPrefix = currentDate.getFullYear()+"-"+String(currentDate.getMonth()+1).padStart(2,"0");
    const monthItems = collectTodoItems().filter(function(item){
        return item.date.startsWith(monthPrefix);
    });
    const items = sortTodoItems(monthItems);

    if(!items.length){
        container.innerHTML =
            '<div class="preview-empty"><strong>No tasks scheduled for this month</strong><span>Tap + to add a task</span></div>';
        return;
    }

    const visible = items;

    visible.forEach(function(item){
        const row = document.createElement("div");
        row.className = "preview-item" + (isDatePast(item.date) ? " preview-overdue" : "");

        const date = document.createElement("div");
        date.className = "preview-date";
        date.textContent = new Date(item.date+"T00:00:00").toLocaleDateString("en-GB",{
            day:"numeric",month:"short"
        });

        const content = document.createElement("div");
        content.className = "preview-content";

        const text = document.createElement("div");
        text.className = "preview-text";
        text.textContent = item.todo;

        const meta = document.createElement("div");
        meta.className = "preview-meta";
        meta.textContent = item.person;

        content.appendChild(text);
        content.appendChild(meta);
        row.appendChild(date);
        row.appendChild(content);

        row.addEventListener("click",function(){openModal(item.date);});
        container.appendChild(row);
    });

    if(items.length > visible.length){
        const more = document.createElement("div");
        more.className = "preview-more";
        more.textContent = "View all tasks";
        more.addEventListener("click",function(){showPage("todoPage");});
        container.appendChild(more);
    }
}

function birthdayEntries(){
    return Object.entries(birthdays || {}).map(function([id,person]){
        return {
            id:id,
            name:person.name,
            dob:person.dob,
            next:getNextBirthday(person.dob),
            age:calculateAge(person.dob,new Date())
        };
    }).sort(function(a,b){ return a.next-b.next; });
}

function renderRotaBirthdayPreview(){
    const container = document.getElementById("rotaBirthdayPreview");
    if(!container) return;

    container.innerHTML = "";
    const entries = birthdaysInMonth(currentDate.getFullYear(),currentDate.getMonth());

    if(!entries.length){
        container.innerHTML =
            '<div class="preview-empty"><strong>No birthdays this month</strong><span>Add birthdays from the Birthdays tab</span></div>';
        return;
    }

    const visible = entries;

    visible.forEach(function(person){
        const row = document.createElement("div");
        row.className = "preview-item";

        const date = document.createElement("div");
        date.className = "preview-date";
        date.textContent = person.date.toLocaleDateString("en-GB",{day:"numeric",month:"short"});

        const content = document.createElement("div");
        content.className = "preview-content";

        const name = document.createElement("div");
        name.className = "preview-text";
        name.textContent = person.name;

        const age = document.createElement("div");
        age.className = "preview-age";
        age.textContent = "Turns "+person.turns;

        content.appendChild(name);
        content.appendChild(age);
        row.appendChild(date);
        row.appendChild(content);

        row.addEventListener("click",function(){showPage("birthdaysPage");});
        container.appendChild(row);
    });

    if(entries.length > visible.length){
        const more = document.createElement("div");
        more.className = "preview-more";
        more.textContent = "View all birthdays";
        more.addEventListener("click",function(){showPage("birthdaysPage");});
        container.appendChild(more);
    }
}

function renderAllTodoList(){
    const list = document.getElementById("allTodoList");
    if(!list) return;

    list.innerHTML = "";
    const items = sortTodoItems(collectTodoItems().slice());

    if(!items.length){
        list.innerHTML =
            '<div class="empty-state"><div class="empty-icon">☷</div><strong>No tasks yet</strong><span>Add a task by tapping a day on the Rota.</span></div>';
        return;
    }

    let overdueHeadingAdded = false;

    items.forEach(function(item){
        if(isDatePast(item.date) && !overdueHeadingAdded){
            const heading = document.createElement("div");
            heading.style.cssText = "padding:16px 0 6px;color:#8a94a5;font-size:12px;font-weight:750;letter-spacing:.06em;text-transform:uppercase";
            heading.textContent = "Overdue";
            list.appendChild(heading);
            overdueHeadingAdded = true;
        }

        const row = renderTodoRow(item,false);
        if(isDatePast(item.date)) row.classList.add("preview-overdue");
        list.appendChild(row);
    });
}


function calculateAge(dobString,onDate){
    const dob = new Date(dobString+"T00:00:00");
    const d = onDate || new Date();

    let age = d.getFullYear()-dob.getFullYear();

    if(
        d.getMonth() < dob.getMonth() ||
        (d.getMonth() === dob.getMonth() && d.getDate() < dob.getDate())
    ){
        age--;
    }

    return age;
}

function getNextBirthday(dobString,fromDate){
    const dob = new Date(dobString+"T00:00:00");
    const from = fromDate ? new Date(fromDate) : new Date();

    from.setHours(0,0,0,0);

    let year = from.getFullYear();
    const month = dob.getMonth();

    function makeDate(y){
        let day = dob.getDate();

        if(month === 1 && day === 29){
            const leap = (y%4===0 && y%100!==0) || y%400===0;
            if(!leap) day = 28;
        }

        return new Date(y,month,day);
    }

    let next = makeDate(year);
    next.setHours(0,0,0,0);

    if(next < from){
        next = makeDate(year+1);
        next.setHours(0,0,0,0);
    }

    return next;
}

function saveBirthdays(){
    localStorage.setItem("sharedRotaBirthdays",JSON.stringify(birthdays));

    if(firebaseReady && database){
        database.ref("birthdays").set(birthdays)
        .then(function(){showSyncStatus("Synced","synced");})
        .catch(function(error){console.error(error);showSyncStatus("Sync error","error");});
    }
}

function loadBirthdays(){
    const local = localStorage.getItem("sharedRotaBirthdays");

    if(local){
        try{birthdays = JSON.parse(local) || {};}
        catch(e){birthdays = {};}
    }

    if(firebaseReady && database){
        database.ref("birthdays").on("value",function(snapshot){
            birthdays = snapshot.val() || {};
            localStorage.setItem("sharedRotaBirthdays",JSON.stringify(birthdays));
            renderBirthdays();
            renderRotaBirthdayPreview();
            renderCalendar();
        });
    }

    renderBirthdays();
    renderRotaBirthdayPreview();
    renderCalendar();
}

function renderBirthdays(){
    const list = document.getElementById("birthdayList");
    if(!list) return;

    list.innerHTML = "";

    const entries = birthdayEntries();

    if(!entries.length){
        list.innerHTML =
            '<div class="empty-state"><div class="empty-icon">🎂</div><strong>No birthdays added yet</strong><span>Tap Add Birthday to create your list.</span></div>';
        return;
    }

    entries.forEach(function(person){
        const row = document.createElement("div");
        row.className = "list-row";

        const date = document.createElement("div");
        date.className = "list-date";
        date.textContent = person.next.toLocaleDateString("en-GB",{day:"numeric",month:"short"});

        const main = document.createElement("div");
        main.className = "list-main";

        const name = document.createElement("div");
        name.className = "birthday-name";
        name.textContent = person.name;

        const age = document.createElement("div");
        age.className = "birthday-age";
        age.textContent = person.age+" years old";

        const chevron = document.createElement("div");
        chevron.className = "list-chevron";
        chevron.textContent = "›";

        main.appendChild(name);
        main.appendChild(age);
        row.appendChild(date);
        row.appendChild(main);
        row.appendChild(chevron);

        /* Tapping a birthday currently offers deletion. */
        row.addEventListener("click",function(){
            if(confirm("Delete "+person.name+"'s birthday?")){
                delete birthdays[person.id];
                saveBirthdays();
                renderBirthdays();
                renderRotaBirthdayPreview();
                renderCalendar();
            }
        });

        list.appendChild(row);
    });
}

function openModal(key){
    selectedDate = key;
    const data = getDayData(key);
    editingData = JSON.parse(JSON.stringify(data));

    document.getElementById("modalHeader").textContent = getDisplayDate(key);

    ["mine","yours"].forEach(function(person){
        const info = editingData[person];

        document.querySelectorAll('.toggle-btn[data-person="'+person+'"]').forEach(function(b){
            b.classList.toggle("active",b.dataset.status === info.status);
        });

        document.getElementById(person+"ShiftContainer").classList.toggle("show",info.status === "working");
        document.getElementById(person+"Shift").value = info.shift || "";
        document.getElementById(person+"Todo").value = info.todo || "";
    });

    document.getElementById("modal").classList.add("show");
}

function closeModal(){
    document.getElementById("modal").classList.remove("show");
    selectedDate = null;
}

function saveDay(){
    if(!selectedDate) return;

    rotaOverrides[selectedDate] = {
        mine:{
            status:editingData.mine.status,
            shift:editingData.mine.shift,
            todo:editingData.mine.todo
        },
        yours:{
            status:editingData.yours.status,
            shift:editingData.yours.shift,
            todo:editingData.yours.todo
        }
    };

    saveData();
    renderCalendar();
    renderAllTodoList();
    renderRotaTodoPreview();
    renderRotaBirthdayPreview();
    closeModal();
}

function showPage(pageId){
    currentPage = pageId;

    document.querySelectorAll(".app-page").forEach(function(page){
        page.classList.toggle("active",page.id === pageId);
    });

    document.querySelectorAll(".bottom-btn").forEach(function(button){
        button.classList.toggle("active",button.dataset.page === pageId);
    });

    if(pageId === "todoPage") renderAllTodoList();
    if(pageId === "birthdaysPage") renderBirthdays();
    renderRotaTodoPreview();
    renderRotaBirthdayPreview();

    window.scrollTo({top:0,behavior:"smooth"});
}

function changeMonth(delta){
    currentDate.setDate(1);
    currentDate.setMonth(currentDate.getMonth()+delta);
    renderCalendar();
    renderRotaTodoPreview();
    renderRotaBirthdayPreview();
}

function setupEventListeners(){
    document.getElementById("prevMonth").addEventListener("click",function(){
        changeMonth(-1);
    });

    document.getElementById("nextMonth").addEventListener("click",function(){
        changeMonth(1);
    });

    document.querySelectorAll(".view-btn").forEach(function(button){
        button.addEventListener("click",function(){
            document.querySelectorAll(".view-btn").forEach(function(b){b.classList.remove("active");});
            button.classList.add("active");
            currentView = button.dataset.view;
            renderCalendar();
        });
    });

    document.querySelectorAll(".toggle-btn").forEach(function(button){
        button.addEventListener("click",function(){
            const person = button.dataset.person;
            const status = button.dataset.status;

            editingData[person].status = status;

            if(status !== "working"){
                editingData[person].shift = "";
            }

            document.querySelectorAll('.toggle-btn[data-person="'+person+'"]').forEach(function(b){
                b.classList.toggle("active",b === button);
            });

            document.getElementById(person+"ShiftContainer").classList.toggle("show",status === "working");
        });
    });

    document.getElementById("mineShift").addEventListener("input",function(e){
        editingData.mine.shift = e.target.value;
    });

    document.getElementById("yoursShift").addEventListener("input",function(e){
        editingData.yours.shift = e.target.value;
    });

    document.getElementById("mineTodo").addEventListener("input",function(e){
        editingData.mine.todo = e.target.value;
    });

    document.getElementById("yoursTodo").addEventListener("input",function(e){
        editingData.yours.todo = e.target.value;
    });

    document.getElementById("cancelBtn").addEventListener("click",closeModal);
    document.getElementById("saveBtn").addEventListener("click",saveDay);

    document.getElementById("addTaskBtn").addEventListener("click",function(){
        const today = new Date();
        const sameMonth =
            today.getFullYear() === currentDate.getFullYear() &&
            today.getMonth() === currentDate.getMonth();

        /* Keep the new task inside the month the rota is showing. */
        const target = sameMonth ? today : new Date(currentDate.getFullYear(),currentDate.getMonth(),1);

        openModal(dateKey(target));
        document.getElementById("mineTodo").focus();
    });

    document.getElementById("modal").addEventListener("click",function(e){
        if(e.target.id === "modal") closeModal();
    });

    document.querySelectorAll(".bottom-btn").forEach(function(button){
        button.addEventListener("click",function(){
            showPage(button.dataset.page);
        });
    });

    document.getElementById("addBirthdayBtn").addEventListener("click",function(){
        document.getElementById("birthdayName").value = "";
        document.getElementById("birthdayDob").value = "";
        document.getElementById("birthdayModal").classList.add("show");
    });

    document.getElementById("birthdayCancelBtn").addEventListener("click",function(){
        document.getElementById("birthdayModal").classList.remove("show");
    });

    document.getElementById("birthdaySaveBtn").addEventListener("click",function(){
        const name = document.getElementById("birthdayName").value.trim();
        const dob = document.getElementById("birthdayDob").value;

        if(!name || !dob){
            alert("Please enter a name and date of birth.");
            return;
        }

        birthdays["birthday_"+Date.now()] = {name:name,dob:dob};
        saveBirthdays();
        renderBirthdays();
        renderRotaBirthdayPreview();
        renderCalendar();
        document.getElementById("birthdayModal").classList.remove("show");
    });

    document.getElementById("birthdayModal").addEventListener("click",function(e){
        if(e.target.id === "birthdayModal"){
            document.getElementById("birthdayModal").classList.remove("show");
        }
    });

    const calendar = document.getElementById("calendarSwipe");

    calendar.addEventListener("touchstart",function(e){
        touchStartX = e.changedTouches[0].screenX;
    },{passive:true});

    calendar.addEventListener("touchend",function(e){
        const difference = touchStartX - e.changedTouches[0].screenX;

        if(Math.abs(difference) > 50){
            changeMonth(difference > 0 ? 1 : -1);
        }
    },{passive:true});
}

let listenersStarted = false;

function showAuthError(error){
    const messages = {
        "auth/invalid-credential":"Email or password is incorrect.",
        "auth/wrong-password":"Email or password is incorrect.",
        "auth/user-not-found":"Email or password is incorrect.",
        "auth/invalid-email":"Please enter a valid email address.",
        "auth/too-many-requests":"Too many attempts. Please wait a minute and try again.",
        "auth/network-request-failed":"No connection. Check your internet and try again."
    };
    document.getElementById("authError").textContent =
        messages[error.code] || "Could not sign in. Please try again.";
}

/* =========================================================
   PHONE ALERTS (push notifications, sent at 9am by a GitHub job)
   ========================================================= */
function isIOSDevice(){
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function isHomeScreenApp(){
    return window.navigator.standalone === true ||
        (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
}

function alertsSupported(){
    try{
        return "serviceWorker" in navigator && "Notification" in window && "PushManager" in window &&
            typeof firebase !== "undefined" && typeof firebase.messaging === "function" &&
            firebase.messaging.isSupported();
    }catch(e){
        return false;
    }
}

let alertsJobStatus = null;
let alertsPhoneCount = null;

function storedAlertToken(){
    try{ return localStorage.getItem("alertsToken") || ""; }catch(e){ return ""; }
}

function storeAlertToken(token){
    try{ localStorage.setItem("alertsToken",token); }catch(e){}
}

function alertErrorText(error){
    return (error && (error.code || error.name || error.message)) || "unknown error";
}

function renderAlertsInfo(){
    const el = document.getElementById("alertsInfo");
    if(!el) return;

    const lines = [];

    if(alertsPhoneCount !== null){
        lines.push("Phones signed up: "+alertsPhoneCount);
    }

    const st = alertsJobStatus;
    if(st && st.at){
        const when = new Date(st.at).toLocaleString("en-GB",{
            weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"
        });
        const plural = function(n,word){ return n+" "+word+(n === 1 ? "" : "s"); };
        let what = "";

        if(st.kind === "sent") what = "sent "+plural(st.alerts||0,"alert")+" to "+plural(st.phones||0,"phone");
        else if(st.kind === "test") what = "test alert sent to "+plural(st.phones||0,"phone");
        else if(st.kind === "nothing") what = "nothing due that day";
        else if(st.kind === "no-phones") what = "no phones signed up";
        else if(st.kind === "failed") what = "couldn't send";
        else what = st.kind || "ran";

        if(st.failed && st.failed.length) what += " ("+st.failed.join(", ")+")";
        lines.push("Last 9am check: "+when+" · "+what);
    }else if(alertsPhoneCount !== null){
        lines.push("Last 9am check: hasn't run yet");
    }

    el.textContent = "";
    lines.forEach(function(line,i){
        if(i) el.appendChild(document.createElement("br"));
        el.appendChild(document.createTextNode(line));
    });
}

function watchAlertsInfo(){
    if(!database) return;

    database.ref("pushStatus").on("value",function(snapshot){
        alertsJobStatus = snapshot.val();
        renderAlertsInfo();
    },function(e){ console.warn("Alert status:",e); });

    database.ref("pushTokens").on("value",function(snapshot){
        alertsPhoneCount = Object.keys(snapshot.val() || {}).length;
        renderAlertsInfo();
    },function(e){ console.warn("Alert phones:",e); });
}

function setAlertsStatus(text){
    const el = document.getElementById("alertsStatus");
    if(el) el.textContent = text;
}

function updateAlertsUI(){
    const btn = document.getElementById("alertsBtn");
    if(!btn) return;

    if(isIOSDevice() && !isHomeScreenApp()){
        btn.textContent = "🔔 Turn on phone alerts";
        setAlertsStatus("To get alerts on iPhone: tap Share → Add to Home Screen, then open the app from that icon and tap this button.");
    }else if(!alertsSupported()){
        btn.style.display = "none";
        setAlertsStatus("Phone alerts aren't supported in this browser.");
    }else if(Notification.permission === "granted" && storedAlertToken()){
        btn.textContent = "🔔 Alerts are on";
        setAlertsStatus("This phone gets your to-dos and birthdays at 9am.");
    }else if(Notification.permission === "granted"){
        btn.textContent = "🔔 Finish setting up alerts";
        setAlertsStatus("Alerts aren't linked to this phone yet. Tap the button to try again.");
    }else if(Notification.permission === "denied"){
        btn.textContent = "🔔 Alerts are blocked";
        setAlertsStatus("Alerts are switched off for this app. Turn them on in Settings → Notifications.");
    }else{
        btn.textContent = "🔔 Turn on phone alerts";
        setAlertsStatus("");
    }
}

async function registerForAlerts(){
    if(!database || !firebaseReady) throw new Error("Not signed in yet");
    const reg = await navigator.serviceWorker.register("firebase-messaging-sw.js");
    await navigator.serviceWorker.ready;
    const token = await firebase.messaging().getToken({serviceWorkerRegistration:reg});
    if(!token) throw new Error("No alert token");
    await database.ref("pushTokens/"+token).set({
        added:Date.now(),
        device:navigator.userAgent.slice(0,120)
    });

    /* This phone's link has changed: drop the old one so it doesn't linger. */
    const old = storedAlertToken();
    if(old && old !== token){
        database.ref("pushTokens/"+old).remove().catch(function(){});
    }
    storeAlertToken(token);
    return token;
}

function setupAlerts(){
    const btn = document.getElementById("alertsBtn");
    if(!btn) return;
    updateAlertsUI();

    btn.addEventListener("click",async function(){
        if(isIOSDevice() && !isHomeScreenApp()){
            updateAlertsUI();
            return;
        }
        if(!alertsSupported()) return;

        try{
            const result = await Notification.requestPermission();
            if(result === "granted"){
                setAlertsStatus("Setting up…");
                await registerForAlerts();
            }
        }catch(error){
            console.error("Alerts error:",error);
            setAlertsStatus("Couldn't turn on alerts ("+alertErrorText(error)+"). Check you're signed in and try again.");
            return;
        }
        updateAlertsUI();
    });
}

/* Re-register quietly each time the app opens, so the phone's alert token stays current. */
function refreshAlerts(){
    if(alertsSupported() && Notification.permission === "granted"){
        registerForAlerts().then(updateAlertsUI).catch(function(e){
            console.warn("Alert refresh:",e);
            if(!storedAlertToken()){
                setAlertsStatus("Couldn't link alerts to this phone ("+alertErrorText(e)+"). Tap the button to try again.");
            }
        });
    }
}

function setupAuth(){
    const overlay = document.getElementById("authOverlay");
    const submit = document.getElementById("authSubmit");

    document.getElementById("authForm").addEventListener("submit",function(e){
        e.preventDefault();
        document.getElementById("authError").textContent = "";
        submit.disabled = true;

        firebase.auth().signInWithEmailAndPassword(
            document.getElementById("authEmail").value.trim(),
            document.getElementById("authPassword").value
        ).catch(showAuthError).then(function(){
            submit.disabled = false;
        });
    });

    document.getElementById("signOutBtn").addEventListener("click",function(){
        firebase.auth().signOut().then(function(){ location.reload(); });
    });

    firebase.auth().onAuthStateChanged(function(user){
        if(user){
            overlay.classList.remove("show");
            document.getElementById("authPassword").value = "";
            firebaseReady = true;
            refreshAlerts();

            if(!listenersStarted){
                listenersStarted = true;
                watchAlertsInfo();
                loadData();
                loadBirthdays();
            }
        }else{
            firebaseReady = false;
            overlay.classList.remove("checking");
            overlay.classList.add("show");
        }
    });
}

window.addEventListener("load",function(){
    setupEventListeners();
    setupAlerts();

    let authEnabled = false;

    try{
        if(typeof firebase !== "undefined"){
            firebase.initializeApp(firebaseConfig);
            database = firebase.database();
            authEnabled = true;
        }
    }catch(error){
        console.error("Firebase initialization error:",error);
        database = null;
    }

    /* Local-only mode if Firebase could not load: nothing to protect or sync. */
    if(!authEnabled){
        document.getElementById("authOverlay").classList.remove("show");
        loadData();
        loadBirthdays();
    }else{
        setupAuth();
    }

    renderCalendar();
    renderRotaTodoPreview();
    renderRotaBirthdayPreview();
    showPage("rotaPage");
});
</script>
</body>
</html>
