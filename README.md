<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>大連精工図面スタジオ | RC造施工図・設備図・BIMモデリング</title>
<style>
/* ============ 配色变量（改这里全站换肤） ============ */
:root{
  --deep:    #0f2e28;   /* 主深色 */
  --main:    #1f6f5c;   /* 主色 */
  --light:   #e8f3ee;   /* 浅色底 */
  --accent:  #d4a04a;   /* 强调金 */
  --paper:   #fbfaf6;   /* 页面底 */
  --card:    #ffffff;   /* 卡片 */
  --text:    #3d4a47;   /* 正文 */
  --muted:   #7d8a86;   /* 弱化文字 */
  --line:    #e2e0d6;   /* 分割线 */
}

*{margin:0;padding:0;box-sizing:border-box;}

body{
  font-family:'Hiragino Kaku Gothic ProN','Yu Gothic',Meiryo,sans-serif;
  line-height:1.9;
  color:var(--text);
  background-color:var(--paper);
}

/* ============ 滚动进度条 ============ */
.progress-wrap{
  position:fixed;top:0;left:0;width:100%;height:4px;
  background-color:rgba(0,0,0,0.08);z-index:2000;
}
.progress-bar{
  height:4px;width:0%;background-color:var(--accent);
}

/* ============ 导航 ============ */
.navbar{
  position:fixed;top:4px;width:100%;z-index:1500;
  background-color:rgba(15,46,40,0.96);
  padding:14px 40px;
  display:flex;justify-content:space-between;align-items:center;
}
.nav-logo{color:#fff;font-size:19px;font-weight:bold;letter-spacing:1px;}
.nav-links{display:flex;gap:26px;flex-wrap:wrap;}
.nav-links a{color:#c8e6db;text-decoration:none;font-size:13px;}
.nav-links a:hover{color:var(--accent);}
.nav-btn{
  background-color:var(--accent);color:#fff;
  padding:8px 20px;border-radius:3px;
  text-decoration:none;font-size:13px;font-weight:bold;
}

/* ============ 首屏 ============ */
.hero{
  background-color:var(--main);
  padding:120px 40px 90px;
  text-align:center;
}
.hero-tag{
  display:inline-block;
  background-color:rgba(255,255,255,0.14);
  color:#e8f3ee;font-size:12px;
  padding:5px 16px;border-radius:20px;margin-bottom:22px;
}
.hero-title{
  color:#fff;font-size:36px;font-weight:bold;
  line-height:1.5;margin-bottom:22px;
}
.hero-text{
  color:#d6ece3;font-size:15px;line-height:2.1;margin-bottom:34px;
}
.hero-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-bottom:44px;}
.hero-btn-main{
  background-color:var(--accent);color:#fff;
  padding:14px 38px;border-radius:3px;
  text-decoration:none;font-size:15px;font-weight:bold;
}
.hero-btn-sub{
  background-color:transparent;color:#fff;
  padding:14px 38px;border-radius:3px;
  text-decoration:none;font-size:15px;
  border:1px solid rgba(255,255,255,0.45);
}
.hero-badges{
  display:flex;gap:12px;justify-content:center;flex-wrap:wrap;
  padding-top:26px;border-top:1px solid rgba(255,255,255,0.16);
}
.hero-badge{color:#cfe8dd;font-size:13px;}

/* ============ 数字条 ============ */
.numbar{
  background-color:var(--deep);
  padding:38px 40px;
  display:flex;gap:20px;flex-wrap:wrap;justify-content:center;
}
.nb-item{text-align:center;min-width:140px;}
.nb-num{color:var(--accent);font-size:30px;font-weight:bold;}
.nb-label{color:#a8c4ba;font-size:12px;margin-top:4px;}

/* ============ 通用区块 ============ */
.section{padding:74px 40px;max-width:1120px;margin:0 auto;}
.section-wide{padding:74px 40px;background-color:var(--light);}
.section-inner{max-width:1120px;margin:0 auto;}
.sec-head{text-align:center;margin-bottom:44px;}
.sec-num{color:var(--accent);font-size:12px;font-weight:bold;letter-spacing:2px;}
.sec-title{font-size:27px;font-weight:bold;color:var(--deep);margin-top:6px;}
.sec-lead{font-size:14px;color:var(--muted);margin-top:10px;}

/* ============ 卡片 ============ */
.cards{display:flex;gap:22px;flex-wrap:wrap;}
.card{
  background-color:var(--card);border-radius:5px;
  padding:28px;flex:1;min-width:250px;
  border-top:3px solid var(--accent);
}
.card-title{font-size:17px;font-weight:bold;color:var(--deep);margin-bottom:12px;}
.card-text{font-size:14px;color:var(--text);line-height:1.95;}
.card-list{margin-top:12px;padding-left:18px;}
.card-list li{font-size:13px;color:var(--muted);margin-bottom:5px;}

/* 无边框卡片 */
.card-plain{
  background-color:var(--card);border-radius:5px;
  padding:26px;flex:1;min-width:230px;
}

/* ============ 视频区 ============ */
.video-box{
  background-color:var(--deep);border-radius:5px;
  padding:44px;text-align:center;
}
.video-title{color:#fff;font-size:20px;font-weight:bold;margin-bottom:10px;}
.video-desc{color:#a8c4ba;font-size:13px;margin-bottom:26px;}
.video-frame{
  background-color:#000;color:#667;
  padding:80px 20px;border-radius:4px;
  font-size:13px;
}

/* ============ 图面样本网格 ============ */
.grid3{display:flex;gap:20px;flex-wrap:wrap;}
.grid-item{
  background-color:var(--card);border-radius:5px;
  padding:22px;width:calc(33.3% - 14px);min-width:230px;
}
.grid-thumb{
  background-color:var(--light);border-radius:3px;
  padding:34px 12px;text-align:center;
  color:var(--muted);font-size:12px;margin-bottom:14px;
}
.grid-tag{
  display:inline-block;background-color:var(--main);color:#fff;
  font-size:11px;padding:2px 9px;border-radius:2px;margin-bottom:8px;
}
.grid-title{font-size:15px;font-weight:bold;color:var(--deep);margin-bottom:7px;}
.grid-text{font-size:13px;color:var(--muted);line-height:1.85;}

/* ============ 実績列表 ============ */
.works{display:flex;flex-direction:column;gap:12px;}
.work-row{
  background-color:var(--card);border-radius:5px;
  padding:18px 24px;display:flex;gap:20px;align-items:center;flex-wrap:wrap;
  border-left:3px solid var(--main);
}
.work-city{
  background-color:var(--deep);color:#fff;
  font-size:12px;padding:4px 12px;border-radius:2px;white-space:nowrap;
}
-work-type{font-size:13px;color:var(--accent);white-space:nowrap;}
.work-name{font-size:15px;font-weight:bold;color:var(--deep);}
.work-desc{font-size:13px;color:var(--muted);}

/* ============ 软件栈 ============ */
.tools{display:flex;gap:16px;flex-wrap:wrap;}
.tool{
  background-color:var(--card);border-radius:5px;
  padding:20px;flex:1;min-width:150px;text-align:center;
}
.tool-name{font-size:15px;font-weight:bold;color:var(--deep);margin-bottom:8px;}
.tool-level{font-size:12px;color:var(--main);font-weight:bold;}
.tool-note{font-size:12px;color:var(--muted);margin-top:6px;}

/* ============ 流程 ============ */
.steps{display:flex;flex-direction:column;gap:14px;}
.step{
  background-color:var(--card);border-radius:5px;
  padding:20px 26px;display:flex;gap:20px;align-items:flex-start;
}
.step-num{
  background-color:var(--main);color:#fff;
  width:36px;height:36px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  font-weight:bold;font-size:14px;flex-shrink:0;
}
.step-body{flex:1;}
.step-title{font-size:16px;font-weight:bold;color:var(--deep);margin-bottom:5px;}
.step-text{font-size:14px;color:var(--text);}

/* ============ 价格表 ============ */
.ptable{width:100%;border-collapse:collapse;background-color:var(--card);border-radius:5px;overflow:hidden;}
.ptable th{background-color:var(--deep);color:#fff;padding:15px 18px;text-align:left;font-size:13px;}
.ptable td{padding:15px 18px;border-bottom:1px solid var(--line);font-size:14px;color:var(--text);}
.ptable td.price{color:var(--main);font-weight:bold;white-space:nowrap;}
.pnote{font-size:12px;color:var(--muted);margin-top:16px;line-height:1.9;}

/* ============ FAQ ============ */
.faq{
  background-color:var(--card);border-radius:5px;
  padding:22px 26px;margin-bottom:12px;
}
.faq-q{font-size:15px;font-weight:bold;color:var(--deep);margin-bottom:9px;}
.faq-a{font-size:14px;color:var(--text);}

/* ============ コラム ============ */
.col-grid{display:flex;gap:20px;flex-wrap:wrap;}
.col-item{
  background-color:var(--card);border-radius:5px;
  padding:22px;width:calc(33.3% - 14px);min-width:230px;
}
.col-cat{
  display:inline-block;background-color:var(--light);color:var(--main);
  font-size:11px;padding:2px 9px;border-radius:2px;margin-bottom:10px;font-weight:bold;
}
.col-title{font-size:15px;font-weight:bold;color:var(--deep);margin-bottom:8px;line-height:1.6;}
.col-date{font-size:12px;color:var(--muted);margin-top:10px;}

/* ============ 联系 ============ */
.contact{background-color:var(--deep);padding:76px 40px;text-align:center;}
.contact-title{color:#fff;font-size:27px;font-weight:bold;margin-bottom:14px;}
.contact-text{color:#a8c4ba;font-size:15px;line-height:2.1;margin-bottom:30px;}
.contact-btn{
  display:inline-block;background-color:var(--accent);color:#fff;
  padding:15px 46px;border-radius:3px;
  text-decoration:none;font-size:16px;font-weight:bold;margin-bottom:26px;
}
.contact-info{
  color:#cfe8dd;font-size:13px;line-height:2;
  padding-top:22px;border-top:1px solid rgba(255,255,255,0.14);
}

/* ============ 页脚 ============ */
.footer{background-color:#08201b;padding:34px 40px;}
.foot-inner{max-width:1120px;margin:0 auto;display:flex;gap:24px;flex-wrap:wrap;justify-content:space-between;}
.foot-col{min-width:180px;}
.foot-h{color:#fff;font-size:14px;font-weight:bold;margin-bottom:10px;}
.foot-a{color:#8fa89f;font-size:12px;text-decoration:none;display:block;margin-bottom:6px;}
.foot-copy{color:#5f776e;font-size:12px;text-align:center;margin-top:26px;padding-top:18px;border-top:1px solid rgba(255,255,255,0.08);}

/* ============ 返回顶部 ============ */
.top-btn{
  position:fixed;right:26px;bottom:90px;z-index:1400;
  background-color:var(--main);color:#fff;
  width:42px;height:42px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  text-decoration:none;font-size:18px;
}

/* ============ 侧边咨询条 ============ */
.side-bar{
  position:fixed;right:0;top:45%;z-index:1300;
  background-color:var(--accent);color:#fff;
  padding:16px 10px;border-radius:4px 0 0 4px;
  text-decoration:none;font-size:12px;font-weight:bold;
  writing-mode:vertical-rl;letter-spacing:2px;
}

@media(max-width:900px){
  .grid-item,.col-item{width:100%;}
}
@media(max-width:760px){
  .navbar{flex-direction:column;gap:10px;padding:12px 18px;}
  .nav-links{gap:14px;}
  .hero{padding:96px 22px 60px;}
  .hero-title{font-size:25px;}
  .section,.section-wide{padding:50px 20px;}
  .side-bar{display:none;}
  .video-box{padding:28px 16px;}
}
</style>
</head>
<body>

<!-- ===== 滚动进度条 ===== -->
<div class="progress-wrap"><div class="progress-bar" id="pbar"></div></div>

<!-- ===== 导航 ===== -->
<div class="navbar">
  <div class="nav-logo">大連精工図面スタジオ</div>
  <div class="nav-links">
    <a href="#about">概要</a>
    <a href="#service">業務</a>
    <a href="#works">実績</a>
    <a href="#price">料金</a>
    <a href="#column">コラム</a>
    <a href="#faq">FAQ</a>
  </div>
  <a href="#contact" class="nav-btn">お問合せ</a>
</div>

<!-- ===== 首屏 ===== -->
<div class="hero">
  <div class="hero-tag">初回テスト作図 無料 ／ 日本語メール完全対応</div>
  <div class="hero-title">図面一枚に、12名の技術力を。<br>大連発・RC造施工図の専門チーム</div>
  <div class="hero-text">
    基礎伏図・床伏図・見上図などの躯体施工図から、意匠仕上図、設備施工図、<br>
    BIMモデリングまで。日本の設計事務所・ゼネコン様の図面制作を支えています。
  </div>
  <div class="hero-btns">
    <a href="#contact" class="hero-btn-main">無料お見積りを依頼する</a>
    <a href="#service" class="hero-btn-sub">対応業務を見る</a>
  </div>
  <div class="hero-badges">
    <div class="hero-badge">✓ 初回テスト作図無料</div>
    <div class="hero-badge">✓ SWIFT日本円送金</div>
    <div class="hero-badge">✓ NDA締結可能</div>
    <div class="hero-badge">✓ 納期遵守率98%</div>
  </div>
</div>

<!-- ===== 数字条 ===== -->
<div class="numbar">
  <div class="nb-item"><div class="nb-num">12名</div><div class="nb-label">作図スタッフ体制</div></div>
  <div class="nb-item"><div class="nb-num">15年</div><div class="nb-label">対日図面制作実績</div></div>
  <div class="nb-item"><div class="nb-num">3,200件</div><div class="nb-label">累計納品図面数</div></div>
  <div class="nb-item"><div class="nb-num">98%</div><div class="nb-label">納期遵守率</div></div>
</div>

<!-- ===== 01 概要 ===== -->
<div class="section" id="about">
  <div class="sec-head">
    <div class="sec-num">01 / ABOUT</div>
    <div class="sec-title">私たちについて</div>
    <div class="sec-lead">大連を拠点に、日本向け図面制作を専門に行うCADチームです</div>
  </div>
  <div class="cards">
    <div class="card">
      <div class="card-title">チーム体制</div>
      <div class="card-text">
        中国・大連市に拠点を置く建築CAD制作チームです。RC造建築物の躯体施工図を主力業務とし、意匠仕上図・設備施工図・BIMモデリングまで一貫して対応いたします。作図担当11名に加え、品質管理専任1名が最終確認を担います。
      </div>
    </div>
    <div class="card">
      <div class="card-title">対応姿勢</div>
      <div class="card-text">
        原図の不整合を発見した場合は、速やかに質疑リストを作成してご提出します。手戻りを最小限に抑えるため、着手前の確認を重視しています。時差のないメール対応で、原則として当日中にご返信いたします。
      </div>
    </div>
  </div>
  <div class="cards" style="margin-top:22px;">
    <div class="card-plain">
      <div class="card-title">主な対応分野</div>
      <ul class="card-list">
        <li>RC造躯体施工図（基礎・床・屋根伏図、見上図、階段躯体図）</li>
        <li>意匠仕上施工図（平面詳細図、展開図、天井伏図、矩計図）</li>
        <li>設備施工図（空調・換気・衛生配管）</li>
        <li>BIMモデリング（Revit／干渉チェック・納まり検討）</li>
      </ul>
    </div>
    <div class="card-plain">
      <div class="card-title">実績のある建物用途</div>
      <ul class="card-list">
        <li>ホテル・旅館施設／複合商業施設</li>
        <li>空港ターミナル・交通施設</li>
        <li>工場・物流倉庫・研究施設</li>
        <li>集合住宅・オフィスビル・学校・医療施設</li>
      </ul>
    </div>
  </div>
</div>

<!-- ===== 视频区 ===== -->
<div class="section-wide">
  <div class="section-inner">
    <div class="sec-head">
      <div class="sec-num">COMPANY FILM</div>
      <div class="sec-title">会社案内動画</div>
      <div class="sec-lead">チームの概要と対応業務を、58秒の動画でご紹介します</div>
    </div>
    <div class="video-box">
      <div class="video-title">一枚の図面に、15年の経験を。</div>
      <div class="video-desc">音声あり（BGM）／字幕なし</div>
      <div class="video-frame">▶ 動画エリア（YouTube等の埋め込みコードをここに貼り付け）</div>
    </div>
  </div>
</div>

<!-- ===== 02 業務内容 ===== -->
<div class="section" id="service">
  <div class="sec-head">
    <div class="sec-num">02 / SERVICES</div>
    <div class="sec-title">対応業務</div>
    <div class="sec-lead">建築図面からBIMまで、幅広く対応いたします</div>
  </div>
  <div class="cards">
    <div class="card">
      <div class="card-title">RC造躯体施工図</div>
      <div class="card-text">基礎伏図・各階床伏図・屋根伏図・見上図・階段躯体図・断面詳細図を作成します。通り芯・寸法・レベル・配筋情報を正確に整理し、施工者が現場で迷わない図面をお作りします。</div>
      <ul class="card-list"><li>躯体施工図経験 15年</li><li>対応ソフト：AutoCAD／Jw_CAD</li></ul>
    </div>
    <div class="card">
      <div class="card-title">意匠仕上施工図</div>
      <div class="card-text">平面詳細図・展開図・天井伏図・矩計図・建具表などの詳細図を作成します。納まり検討が必要な箇所は、事前にご相談のうえ方針を確定させます。</div>
      <ul class="card-list"><li>設計図専任 2名（経験10年以上）</li><li>タイル割付・天井割付にも対応</li></ul>
    </div>
    <div class="card">
      <div class="card-title">設備施工図</div>
      <div class="card-text">空調・換気・衛生配管の施工図および竣工図を作成します。AutoCAD・Tfas・Rebroの各データでのやり取りが可能です。</div>
      <ul class="card-list"><li>設備専任 3名／チェック経験20年</li><li>※電気設備の専門業務は承っておりません</li></ul>
    </div>
  </div>
  <div class="cards" style="margin-top:22px;">
    <div class="card">
      <div class="card-title">BIMモデリング</div>
      <div class="card-text">Autodesk Revitを用いた3次元モデリング、干渉チェック、納まり検討に対応します。意匠図・構造施工図を基に高精度なモデルを作成します。</div>
      <ul class="card-list"><li>BIM専任 1名（施工図経験10年＋BIM実務9年）</li><li>LOD200〜350に対応</li></ul>
    </div>
    <div class="card">
      <div class="card-title">CADトレース・修正</div>
      <div class="card-text">PDF・紙図面・画像データからのCAD化作業に対応します。既存図面の一部修正や、レイヤー整理のみのご依頼も承ります。</div>
      <ul class="card-list"><li>縮尺・レイヤー指定に対応</li><li>大量案件は別途お見積り</li></ul>
    </div>
    <div class="card">
      <div class="card-title">竣工図・報告書作成</div>
      <div class="card-text">施工中の変更を反映した竣工図の作成、および関連書類の整理に対応します。長期案件のスポット対応も可能です。</div>
      <ul class="card-list"><li>変更履歴の整理にも対応</li><li>DWG／PDFでの納品</li></ul>
    </div>
  </div>
</div>

<!-- ===== 対応ソフト ===== -->
<div class="section-wide">
  <div class="section-inner">
    <div class="sec-head">
      <div class="sec-num">03 / TOOLS</div>
      <div class="sec-title">対応ソフト・ツール</div>
      <div class="sec-lead">案件に応じて最適なツールを使い分けます</div>
    </div>
    <div class="tools">
      <div class="tool"><div class="tool-name">AutoCAD</div><div class="tool-level">作図・対応可</div><div class="tool-note">DWG 納品</div></div>
      <div class="tool"><div class="tool-name">Jw_CAD</div><div class="tool-level">作図・対応可</div><div class="tool-note">JWW 納品</div></div>
      <div class="tool"><div class="tool-name">Tfas</div><div class="tool-level">主力</div><div class="tool-note">設備用</div></div>
      <div class="tool"><div class="tool-name">Rebro</div><div class="tool-level">基本操作</div><div class="tool-note">設備用</div></div>
      <div class="tool"><div class="tool-name">Revit</div><div class="tool-level">BIM専任</div><div class="tool-note">3Dモデル</div></div>
      <div class="tool"><div class="tool-name">Excel</div><div class="tool-level">対応可</div><div class="tool-note">集計表</div></div>
    </div>
  </div>
</div>

<!-- ===== 04 品質管理 ===== -->
<div class="section">
  <div class="sec-head">
    <div class="sec-num">04 / QUALITY</div>
    <div class="sec-title">品質管理体制</div>
    <div class="sec-lead">三重のチェックで、納品後の手戻りを防ぎます</div>
  </div>
  <div class="cards">
    <div class="card">
      <div class="card-title">1. 着手前の疑点整理</div>
      <div class="card-text">原図を確認した段階で、寸法の不整合や情報の欠落を洗い出します。質疑リストにまとめてご提出し、方針を確定してから作図に入ります。</div>
    </div>
    <div class="card">
      <div class="card-title">2. 作図者の自己確認</div>
      <div class="card-text">作図完了後、担当者自身が通り芯・寸法・レベル・符号の整合性をチェックリストに沿って確認し、確認漏れを防ぎます。</div>
    </div>
    <div class="card">
      <div class="card-title">3. 責任者の最終確認</div>
      <div class="card-text">自己確認を終えた図面を責任者が全文チェックします。問題がないことを確認したうえで、ご指定フォーマットで納品します。</div>
    </div>
  </div>
</div>

<!-- ===== 05 図面例 ===== -->
<div class="section-wide">
  <div class="section-inner">
    <div class="sec-head">
      <div class="sec-num">05 / DRAWINGS</div>
      <div class="sec-title">対応図面の例</div>
      <div class="sec-lead">ご依頼内容や支給資料に応じて、各種図面の作成に対応します</div>
    </div>
    <div class="grid3">
      <div class="grid-item">
        <div class="grid-thumb">図面サンプル</div>
        <div class="grid-tag">躯体施工図</div>
        <div class="grid-title">基礎伏図</div>
        <div class="grid-text">基礎・柱位置、通り芯、寸法などを整理した図面です。</div>
      </div>
      <div class="grid-item">
        <div class="grid-thumb">図面サンプル</div>
        <div class="grid-tag">躯体施工図</div>
        <div class="grid-title">床伏図</div>
        <div class="grid-text">各階の床・梁などの配置や寸法を示す図面です。</div>
      </div>
      <div class="grid-item">
        <div class="grid-thumb">図面サンプル</div>
        <div class="grid-tag">躯体施工図</div>
        <div class="grid-title">見上図</div>
        <div class="grid-text">躯体形状や梁・スラブなどを確認するための図面です。</div>
      </div>
      <div class="grid-item">
        <div class="grid-thumb">図面サンプル</div>
        <div class="grid-tag">意匠施工図</div>
        <div class="grid-title">平面詳細図</div>
        <div class="grid-text">室内の納まりや仕上げ、寸法などを示す図面です。</div>
      </div>
      <div class="grid-item">
        <div class="grid-thumb">図面サンプル</div>
        <div class="grid-tag">躯体施工図</div>
        <div class="grid-title">階段躯体図</div>
        <div class="grid-text">階段の躯体形状や寸法を示す図面です。</div>
      </div>
      <div class="grid-item">
        <div class="grid-thumb">図面サンプル</div>
        <div class="grid-tag">意匠施工図</div>
        <div class="grid-title">天井伏図</div>
        <div class="grid-text">天井レベル・割付・設備取合いを示す図面です。</div>
      </div>
      <div class="grid-item">
        <div class="grid-thumb">図面サンプル</div>
        <div class="grid-tag">躯体施工図</div>
        <div class="grid-title">屋根伏図</div>
        <div class="grid-text">屋根の形状・勾配・レベルを示す図面です。</div>
      </div>
      <div class="grid-item">
        <div class="grid-thumb">図面サンプル</div>
        <div class="grid-tag">意匠施工図</div>
        <div class="grid-title">展開図</div>
        <div class="grid-text">壁面の仕上げ・納まりを立面で示す図面です。</div>
      </div>
      <div class="grid-item">
        <div class="grid-thumb">図面サンプル</div>
        <div class="grid-tag">BIM</div>
        <div class="grid-title">3Dモデル</div>
        <div class="grid-text">Revitによる3次元モデルと干渉チェック結果です。</div>
      </div>
    </div>
  </div>
</div>

<!-- ===== 06 実績 ===== -->
<div class="section" id="works">
  <div class="sec-head">
    <div class="sec-num">06 / WORKS</div>
    <div class="sec-title">対応実績の例</div>
    <div class="sec-lead">建物用途別の対応事例です（詳細はお問合せ時にご案内します）</div>
  </div>
  <div class="works">
    <div class="work-row">
      <div class="work-city">東京都</div>
      <div class="work-name">複合商業施設 新築</div>
      <div class="work-desc">躯体施工図（基礎・床・見上図）／RC造 地上8階</div>
    </div>
    <div class="work-row">
      <div class="work-city">愛知県</div>
      <div class="work-name">物流倉庫 新築</div>
      <div class="work-desc">躯体施工図・意匠仕上図／延床約22,000㎡</div>
    </div>
    <div class="work-row">
      <div class="work-city">大阪府</div>
      <div class="work-name">ホテル リノベーション</div>
      <div class="work-desc">意匠仕上施工図（平面詳細・展開・天井伏図）</div>
    </div>
    <div class="work-row">
      <div class="work-city">福岡県</div>
      <div class="work-name">的集合住宅 新築</div>
      <div class="work-desc">躯体施工図・CADトレース／総戸数約140戸</div>
    </div>
    <div class="work-row">
      <div class="work-city">神奈川県</div>
      <div class="work-name">研究施設 新築</div>
      <div class="work-desc">設備施工図（空調・換気・衛生配管）／竣工図作成</div>
    </div>
  </div>
</div>

<!-- ===== 07 流れ ===== -->
<div class="section-wide">
  <div class="section-inner">
    <div class="sec-head">
      <div class="sec-num">07 / WORKFLOW</div>
      <div class="sec-title">ご依頼の流れ</div>
      <div class="sec-lead">お問合せから納品まで、6ステップで対応します</div>
    </div>
    <div class="steps">
      <div class="step"><div class="step-num">1</div><div class="step-body"><div class="step-title">ご相談</div><div class="step-text">図面内容・枚数・納期をご連絡ください。初回はテスト作図を無料で承ります。</div></div></div>
      <div class="step"><div class="step-num">2</div><div class="step-body"><div class="step-title">お見積り</div><div class="step-text">難易度と作業量に基づき、正式なお見積りをご提示します。</div></div></div>
      <div class="step"><div class="step-num">3</div><div class="step-body"><div class="step-title">ご発注・着手</div><div class="step-text">メールにて指示書・資料を受領し、原図の確認を行います。</div></div></div>
      <div class="step"><div class="step-num">4</div><div class="step-body"><div class="step-title">作図・疑点整理</div><div class="step-text">不整合を発見した場合は、速やかに質疑リストを提出します。</div></div></div>
      <div class="step"><div class="step-num">5</div><div class="step-body"><div class="step-title">社内確認</div><div class="step-text">責任者による最終ダブルチェックを実施します。</div></div></div>
      <div class="step"><div class="step-num">6</div><div class="step-body"><div class="step-title">納品</div><div class="step-text">DWG・PDF等の指定フォーマットで納品します。軽微な修正は無償対応。</div></div></div>
    </div>
  </div>
</div>

<!-- ===== 08 料金 ===== -->
<div class="section" id="price">
  <div class="sec-head">
    <div class="sec-num">08 / PRICE</div>
    <div class="sec-title">料金の目安</div>
    <div class="sec-lead">図面の難易度により変動します。詳細はお見積りにてご案内します</div>
  </div>
  <table class="ptable">
    <tr><th>業務内容</th><th>料金目安（税別）</th><th>備考</th></tr>
    <tr><td>RC造躯体施工図作成</td><td class="price">12,500円／枚〜</td><td>A1・A2・A3共通</td></tr>
    <tr><td>意匠仕上施工図作成</td><td class="price">11,500円／枚〜</td><td>詳細図・展開図含む</td></tr>
    <tr><td>CADトレース（PDF→CAD）</td><td class="price">9,500円／枚〜</td><td>50枚以上は8,500円</td></tr>
    <tr><td>竣工図作成・図面修正</td><td class="price">1,900円／時間〜</td><td>範囲確認後お見積り</td></tr>
    <tr><td>設備施工図作成</td><td class="price">3,200〜3,500円／時間</td><td>難易度により変動</td></tr>
    <tr><td>BIM・Revitモデリング</td><td class="price">3,600〜3,900円／時間</td><td>LOD・規模により変動</td></tr>
  </table>
  <div class="pnote">
    ※上記は料金の目安です。特殊図面・大規模案件・作業量の多い案件は別途お見積りいたします。<br>
    ※税金の取扱いについては、お見積り時にご案内いたします。<br>
    ※お支払いはSWIFTによる海外銀行送金（日本円）に対応しております。
  </div>
</div>

<!-- ===== 09 協業 ===== -->
<div class="section-wide">
  <div class="section-inner">
    <div class="sec-head">
      <div class="sec-num">09 / SUPPORT</div>
      <div class="sec-title">スムーズな協業のために</div>
      <div class="sec-lead">日本のお客様との業務委託を、メールベースで円滑に進めます</div>
    </div>
    <div class="cards">
      <div class="card-plain">
        <div class="card-title">✉ コミュニケーション</div>
        <div class="card-text">時差のないメールベースでのやり取りを徹底しています（電話・オンライン会議は行っておりません）。原則として当日中にご返信いたします。</div>
      </div>
      <div class="card-plain">
        <div class="card-title">¥ お支払い</div>
        <div class="card-text">SWIFTによる海外銀行送金（日本円）に対応可能です。請求書の発行や、節目ごとの分割精算にも対応いたします。</div>
      </div>
      <div class="card-plain">
        <div class="card-title">✓ テスト作図</div>
        <div class="card-text">実力をご確認いただくため、初回のテスト作図（無料）を承ります。図面の種類・範囲をご指定ください。</div>
      </div>
      <div class="card-plain">
        <div class="card-title">🔒 秘密保持</div>
        <div class="card-text">NDAの締結に対応しております。ご指定の書式がある場合はそちらに準じ、弊社書式での締結も可能です。</div>
      </div>
    </div>
  </div>
</div>

<!-- ===== 10 FAQ ===== -->
<div class="section" id="faq">
  <div class="sec-head">
    <div class="sec-num">10 / FAQ</div>
    <div class="sec-title">よくあるご質問</div>
    <div class="sec-lead">お問合せの多い内容をまとめました</div>
  </div>
  <div class="faq">
    <div class="faq-q">Q. RC造の躯体施工図だけを外注することは可能ですか？</div>
    <div class="faq-a">A. はい、可能です。躯体図のみのご依頼も多く承っております。意匠図や設備図とセットでのご依頼も対応いたします。</div>
  </div>
  <div class="faq">
    <div class="faq-q">Q. 日本語でのやり取りは問題ありませんか？</div>
    <div class="faq-a">A. はい、日本語でのメールによるご連絡・確認に完全対応しております。時差がないため、当日中の返信を心がけております。</div>
  </div>
  <div class="faq">
    <div class="faq-q">Q. 初回のテスト作図は本当に無料ですか？</div>
    <div class="faq-a">A. はい、無料で承っております。A3サイズ1枚程度の範囲で、弊社の作図品質をご確認いただけます。</div>
  </div>
  <div class="faq">
    <div class="faq-q">Q. PDFや画像からのCADトレースも依頼できますか？</div>
    <div class="faq-a">A. はい、対応しております。料金は9,500円／枚〜（50枚以上は8,500円／枚）です。解像度・縮尺・レイヤー指定にも対応します。</div>
  </div>
  <div class="faq">
    <div class="faq-q">Q. 設備施工図にも対応していますか？</div>
    <div class="faq-a">A. はい、機械設備（空調・換気・衛生配管）の施工図・竣工図に対応しています。なお、電気設備の専門業務は現在お受けしておりません。</div>
  </div>
  <div class="faq">
    <div class="faq-q">Q. BIM（Revit）のモデリングは可能ですか？</div>
    <div class="faq-a">A. はい、可能です。意匠図・構造施工図を基にした3次元モデリング、干渉チェック、納まり検討に対応しています。</div>
  </div>
  <div class="faq">
    <div class="faq-q">Q. 秘密保持契約（NDA）の締結は可能ですか？</div>
    <div class="faq-a">A. はい、可能です。ご指定の書式がある場合はそちらに準じます。弊社書式での締結も対応いたします。</div>
  </div>
  <div class="faq">
    <div class="faq-q">Q. 急ぎの案件にも対応できますか？</div>
    <div class="faq-a">A. 内容とボリュームによりますが、可能な限り対応いたします。まずはご相談ください。</div>
  </div>
</div>

<!-- ===== 11 コラム ===== -->
<div class="section-wide">
  <div class="section-inner">
    <div class="sec-head">
      <div class="sec-num">11 / COLUMN</div>
      <div class="sec-title">コラム</div>
      <div class="sec-lead">外注前に役立つ情報をまとめています</div>
    </div>
    <div class="col-grid">
      <div class="col-item">
        <div class="col-cat">外注のポイント</div>
        <div class="col-title">施工図外注で失敗しないための確認ポイント</div>
        <div class="col-text">よくあるトラブルと、着手前に押さえておくべき確認事項を整理しました。</div>
        <div class="col-date">2026.12.10</div>
      </div>
      <div class="col-item">
        <div class="col-cat">料金・見積り</div>
        <div class="col-title">建築施工図の外注料金はいくら？</div>
        <div class="col-text">枚数単価と時間単価の考え方、数量割引の目安について解説します。</div>
        <div class="col-date">2026.11.28</div>
      </div>
      <div class="col-item">
        <div class="col-cat">納期・進行</div>
        <div class="col-title">RC造施工図の作成期間はどれくらい？</div>
        <div class="col-text">期間を左右する要素と、手戻りを減らす進め方をご紹介します。</div>
        <div class="col-date">2026.11.15</div>
      </div>
      <div class="col-item">
        <div class="col-cat">CADトレース</div>
        <div class="col-title">PDF→CADの料金と発注の注意点</div>
        <div class="col-text">解像度・縮尺・レイヤーなど、トレース精度を左右する確認点をまとめました。</div>
        <div class="col-date">2026.10.30</div>
      </div>
      <div class="col-item">
        <div class="col-cat">BIM</div>
        <div class="col-title">BIM（Revit）モデリングの外注ガイド</div>
        <div class="col-text">干渉チェック・納まり検討の進め方と、LODごとの料金目安を解説します。</div>
        <div class="col-date">2026.10.12</div>
      </div>
      <div class="col-item">
        <div class="col-cat">設備施工図</div>
        <div class="col-title">設備施工図の外注ガイド</div>
        <div class="col-text">空調・換気・衛生配管の施工図・竣工図作成を外注する際のポイントです。</div>
        <div class="col-date">2026.09.25</div>
      </div>
    </div>
  </div>
</div>

<!-- ===== 12 お問合せ ===== -->
<div class="contact" id="contact">
  <div class="contact-title">お問い合わせ</div>
  <div class="contact-text">
    建築施工図・設計図・設備施工図・BIMモデリングに関するご相談をお待ちしております。<br>
    初回のテスト作図は無料で承っております。
  </div>
  <a href="mailto:info@example.com" class="contact-btn">メールで相談する</a>
  <div class="contact-info">
    チーム：大連精工図面スタジオ<br>
    担当：王（オウ）／拠点：中国・大連<br>
    対応業務：建築施工図・設計図／設備施工図／BIMモデリング／図面修正・CADトレース
  </div>
</div>

<!-- ===== 页脚 ===== -->
<div class="footer">
  <div class="foot-inner">
    <div class="foot-col">
      <div class="foot-h">大連精工図面スタジオ</div>
      <a class="foot-a" href="#about">会社概要</a>
      <a class="foot-a" href="#service">対応業務</a>
      <a class="foot-a" href="#works">実績</a>
    </div>
    <div class="foot-col">
      <div class="foot-h">サービス</div>
      <a class="foot-a" href="#price">料金の目安</a>
      <a class="foot-a" href="#faq">よくあるご質問</a>
      <a class="foot-a" href="#column">コラム</a>
    </div>
    <div class="foot-col">
      <div class="foot-h">お問合せ</div>
      <a class="foot-a" href="mailto:info@example.com">メールで相談する</a>
      <a class="foot-a" href="#contact">連絡先を見る</a>
    </div>
  </div>
  <div class="foot-copy">© 2026 大連精工図面スタジオ All Rights Reserved. / DALIAN SEIKO CAD STUDIO · CHINA</div>
</div>

<!-- ===== 返回顶部 & 侧边咨询 ===== -->
<a href="#" class="top-btn">↑</a>
<a href="#contact" class="side-bar">お問合せ</a>

<script>
/* 滚动进度条 */
var pbar=document.getElementById('pbar');
window.addEventListener('scroll',function(){
  var h=document.documentElement.scrollHeight-window.innerHeight;
  var s=window.scrollY;
  pbar.style.width=(h>0?(s/h*100):0)+'%';
});
</script>

</body>
</html>
