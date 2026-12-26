(function(){
  var root = document.getElementById('progress');
  if (!root || root.dataset.bound === '1') return;
  root.dataset.bound = '1';
var BASE = document.documentElement.getAttribute("data-base") || "";
function withBase(url){
  return typeof url === "string" && url.indexOf("/images/") === 0 ? BASE + url : url;
}
var MARK_SVG = '<img class="empty-logo" src="' + withBase("/images/asset-29-1441cbdf194d.webp") + '" alt="">';
var PRODUCTS = [
  { id:"driver", family:"club", familyLabel:"VOID CLAW", name:"VOID CLAW VX-01 ドライバー",
    desc:"ブラックヘッドのVX-01（ロフト10.5°）と、ホワイトヘッドの高弾道モデルVX-01 HL（ロフト12°）の2モデル。460ccヘッドに可変ウェイトを搭載し、フェース中央の肉球シリコン™がインパクト時の衝撃と振動を吸収。芯を外した際のボール初速の低下を抑え、方向性の安定を目指しました。専用ヘッドカバー付属。",
    price:79800, img:"/images/asset-10-ab2ac6c44888.webp", alt:"VOID CLAW VX-01 ドライバー ブラック×レッド",
    stars:"★★★★★", reviews:"レビュー 2,222件", swatches:["#111114","#ffffff","#e60023"],
    colorKey:"driver", colorLabel:"モデル",
    colors:[
      { name:"VX-01 ブラック×レッド", en:"VX-01 BLACK × RED", hex:"#111114", img:"/images/asset-10-ab2ac6c44888.webp",
        alt:"VOID CLAW VX-01 ブラック×レッド：ソールにポニャンコマークと赤いクローマーク、可変ウェイト、肉球パネルの黒いドライバーヘッド、ロフト10.5°" },
      { name:"VX-01 HL ホワイト×レッド", en:"VX-01 HL WHITE × RED", hex:"#ffffff", img:"/images/asset-11-db3ffd114580.webp",
        alt:"VOID CLAW VX-01 HL ホワイト×レッド：高弾道モデルの白いヘッド、ポニャンコマークと赤いクローマーク、可変ウェイト、ロフト12°" }
    ],
    options:["シャフト SR","シャフト R","シャフト S"] },
  { id:"putter", family:"club", familyLabel:"VOID CLAW", name:"ネコノテパター",
    desc:"フェースの肉球インサートがインパクトの衝撃を和らげ、距離感を合わせやすくしたマレット型パター。猫耳をモチーフにしたアライメントが目標方向を示し、ストレートなストロークをサポートします。",
    price:54800, img:"/images/asset-30-cc5c9cb30f5f.webp", alt:"ネコノテパター",
    stars:"★★★★★", reviews:"レビュー 888件", swatches:["#23201d","#e60023"],
    options:["34 inch","33 inch"] },
  { id:"tee", family:"tee", familyLabel:"NYAN-NYAN TEE", name:"にゃんにゃんティー（3本セット）",
    desc:"サンバイザーをかぶった猫が両手でボールを支える、ブランドを象徴するフィギュアティー。耐久性のある樹脂製で、ティーアップ高は35mm・40mm・45mmに対応。カラーはブラック×レッド、ホワイト×レッド、レッド×ブラックの3色展開です。",
    price:2980, img:"/images/asset-25-121f2d93033f.webp", alt:"ブラック×レッドのにゃんにゃんティー：肉球バイザーの黒猫がボールを持ち上げる", pos:"center 42%",
    stars:"★★★★★", reviews:"レビュー 4,444件", swatches:["#111114","#ffffff","#e60023"],
    colorKey:"tee", colorLabel:"カラー",
    colors:[
      { name:"ブラック×レッド", en:"BLACK × RED", hex:"#111114", img:"/images/asset-25-121f2d93033f.webp",
        alt:"ブラック×レッドのにゃんにゃんティー：黒いバイザーの黒猫、赤い肉球と赤いティースパイクでボールを持ち上げる" },
      { name:"ホワイト×レッド", en:"WHITE × RED", hex:"#ffffff", img:"/images/asset-31-b54892fae52a.webp",
        alt:"ホワイト×レッドのにゃんにゃんティー：赤いバイザーの白猫、黒い胸元に赤い肉球、赤いティースパイクでボールを持ち上げる" },
      { name:"レッド×ブラック", en:"RED × BLACK", hex:"#e60023", img:"/images/asset-32-ee618e6e0d02.webp",
        alt:"レッド×ブラックのにゃんにゃんティー：黒いバイザーの赤猫、黒い胸元と黒いティースパイクでボールを持ち上げる" }
    ],
    options:["ティーアップ 40mm","ティーアップ 35mm","ティーアップ 45mm"] },
  { id:"cover", family:"acc", familyLabel:"PO-NYAN.CO MARK", name:"ポニャンコマーク ヘッドカバー",
    desc:"ブラックのレザー調ボディに、赤いスラッシュとポニャンコマークを配したヘッドカバー。内側は起毛素材でヘッドを傷から守り、キャディバッグの意匠を統一します。",
    price:12800, img:"/images/asset-09-841919d7608d.webp", alt:"黒×赤のポニャンコマーク ヘッドカバー",
    stars:"★★★★★", reviews:"レビュー 777件", swatches:["#111114","#e60023"],
    options:["ドライバー用","FW・UT用"] },
  { id:"ball", family:"tee", familyLabel:"PAW BALL", name:"ニクキューボール（1ダース）",
    desc:"ポニャンコマーク入りの2ピースディスタンスボール。柔らかいカバー素材で打感にこだわり、アプローチでのスピンコントロールにも配慮しました。ホワイトとレッドの2色展開です。",
    price:6480, img:"/images/asset-08-e3542579e838.webp", alt:"白と赤のポニャンコマーク入りゴルフボール",
    stars:"★★★★☆", reviews:"レビュー 1,111件", swatches:["#ffffff","#e60023"],
    options:["ホワイト","レッド"] },
  { id:"fullset", family:"set", familyLabel:"PO-NYAN.CO FULL SET", name:"ポニャンコ フルセット 8本＋キャディバッグ",
    desc:"ドライバーからパターまでの8本に、キャディバッグと専用ヘッドカバーを組み合わせたパッケージセット。ブラック×レッドのスタンダードモデルと、ピンク×ホワイトのレディースモデルをご用意しています。",
    price:168000, img:"/images/asset-26-44925b083bf3.webp", alt:"ポニャンコ フルセット ブラック×レッド",
    stars:"★★★★★", reviews:"レビュー 3,333件", swatches:["#111114","#f4a7bc"],
    colorKey:"fullset", colorLabel:"モデル",
    colors:[
      { name:"ブラック×レッド", en:"BLACK × RED", hex:"#111114", img:"/images/asset-26-44925b083bf3.webp",
        alt:"ポニャンコ フルセット ブラック×レッド：ポニャンコマーク入りの黒×赤キャディバッグとクラブ一式、ヘッドカバー" },
      { name:"レディース ピンク×ホワイト", en:"LADIES PINK × WHITE", hex:"#f4a7bc", img:"/images/asset-27-28b2cec42ebe.webp",
        alt:"ポニャンコ レディース フルセット ピンク×ホワイト：パールホワイトにブラッシュピンクを配したキャディバッグと、白×ピンクのクラブ8本、専用ヘッドカバー" }
    ],
    options:["右用","左用（受注生産）"] },
  { id:"set", family:"set", familyLabel:"PO-NYAN.CO SET", name:"ポニャンコセット（ドライバー＋ティー＋ボール）",
    desc:"VOID CLAW VX-01ドライバーに、にゃんにゃんティーとニクキューボールを組み合わせたスターターセット。初めての1本として必要なアイテムを揃えました。",
    price:82800, img:"/images/asset-28-d76338a5e642.webp", alt:"VOID CLAW VX-01と専用ヘッドカバー、黒猫のにゃんにゃんティー、白と赤のボール", pos:"center 40%",
    stars:"★★★★★", reviews:"レビュー 222件", swatches:["#23201d","#e60023","#ffffff"],
    options:["通常包装","ギフト包装"] },
  { id:"polo", family:"wear", familyLabel:"PO-NYAN.CO APPAREL", name:"ポニャンコマーク ポロシャツ",
    desc:"左胸にポニャンコマーク、裾に赤いスラッシュを配したポロシャツ。吸汗速乾素材を使用し、スイング時の動きやすさに配慮しました。ブラックとホワイトの2色、サイズはM〜XLです。",
    price:14800, img:"/images/asset-24-0a4851809321.webp", alt:"黒と白のポニャンコマーク ポロシャツとキャップ",
    stars:"★★★★★", reviews:"レビュー 999件", swatches:["#111114","#ffffff"],
    options:["ブラック","ホワイト"] },
  { id:"cap", family:"wear", familyLabel:"PO-NYAN.CO APPAREL", name:"ポニャンコマーク キャップ",
    desc:"正面にポニャンコマーク、サイドに肉球刺繍、つばに赤いラインを配したキャップ。後部のアジャスターでサイズ調整が可能です。",
    price:5980, img:"/images/asset-07-c72c5477b4b8.webp", alt:"黒×赤のポニャンコマーク キャップ",
    stars:"★★★★☆", reviews:"レビュー 666件", swatches:["#111114","#e60023"],
    options:["フリーサイズ"] }
];
PRODUCTS.forEach(function(p){
  p.img = withBase(p.img);
  if(p.colors) p.colors.forEach(function(c){ c.img = withBase(c.img); });
});

var cart = {};
var selected = {};
var activeFilter = "all";
var searchQuery = "";
PRODUCTS.forEach(function(p){ selected[p.id] = p.options[0]; });
var colorState = { driver:0, fullset:0, tee:0 }; /* driver: 0=VX-01黒/1=VX-01 HL白, fullset: 0=黒/1=白, tee: 0=黒/1=白/2=赤 */

function yen(n){ return "¥" + n.toLocaleString("ja-JP"); }
function $(id){ return document.getElementById(id); }
function productById(id){ return PRODUCTS.filter(function(x){ return x.id === id; })[0]; }
function colorIdxFor(id){
  var p = productById(id);
  return p && p.colorKey ? colorState[p.colorKey] : 0;
}

/* color sliders: hero / driver lineup / full set / product cards stay in sync per key */
var COLOR_SETS = {
  driver: [
    { name:"VX-01 ブラック×レッド", en:"VX-01 BLACK × RED", hex:"#111114" },
    { name:"VX-01 HL ホワイト×レッド", en:"VX-01 HL WHITE × RED", hex:"#ffffff" }
  ],
  tee: [
    { name:"ブラック×レッド", en:"BLACK × RED", hex:"#111114" },
    { name:"ホワイト×レッド", en:"WHITE × RED", hex:"#ffffff" },
    { name:"レッド×ブラック", en:"RED × BLACK", hex:"#e60023" }
  ],
  fullset: [
    { name:"ブラック×レッド", en:"BLACK × RED", hex:"#111114" },
    { name:"レディース ピンク×ホワイト", en:"LADIES PINK × WHITE", hex:"#f4a7bc" }
  ]
};
/* full set models: 0=standard black (unchanged) / 1=ladies pink x white */
var FULLSET_MODELS = [
  { badge:"STANDARD / BLACK × RED", kicker:"PO-NYAN.CO FULL SET",
    title:"必要な8本を、ひとつのバッグに。",
    lead:"ドライバーからパターまでの8本に、キャディバッグと専用ヘッドカバーを組み合わせたパッケージセット。番手構成と重量バランスを統一設計しているため、初めてのセットでも迷わずコースへ出られます。",
    desc:'ブラック×レッドのスタンダードモデル。ドライバーには<strong>VOID CLAW VX-01（ロフト10.5°）</strong>を採用し、全番手のシャフト調子とグリップ径を統一。構えたときの見た目と振り心地に一貫性を持たせ、番手ごとの違和感を抑えました。キャディバッグは9.5型、ポケット配置はラウンド中の出し入れを想定して設計しています。',
    points:["8本セット","キャディバッグ付属","専用ヘッドカバー付属","フレックス R / SR"],
    contents:'<li><b>クラブ 8本</b><span>1W（VOID CLAW VX-01）・4W・4U・7I・9I・PW・SW・ネコノテパター</span></li>' +
      '<li><b>キャディバッグ</b><span>9.5型／ブラック×レッド、ポニャンコマーク刺繍</span></li>' +
      '<li><b>ヘッドカバー</b><span>専用カバー × 3（1W・4W・4U用）</span></li>' +
      '<li><b>付属品</b><span>にゃんにゃんティー3本、ニクキューボール1ダース</span></li>' +
      '<li><b>シャフト</b><span>VC-TR Red（フレックス R / SR）</span></li>',
    priceNote:"キャディバッグ・専用ヘッドカバー付属",
    add:"フルセット（ブラック×レッド）をカートに入れる" },
  { badge:"LADIES / PINK × WHITE", kicker:"PO-NYAN.CO LADIES FULL SET",
    title:"ピンク×ホワイトで、軽やかに始める。",
    lead:"女性ゴルファーのために設計したレディースモデル。軽量・短尺で振りやすく、ボールが上がりやすい番手構成の8本セットに、丸みのある専用キャディバッグを組み合わせました。",
    desc:'パールホワイトにブラッシュピンクを配した、やさしい色合いのレディースセット。ドライバーは<strong>ロフト12°の高弾道設計</strong>で、軽量カーボンシャフトと細めのグリップを採用し、ヘッドスピードが速くない方でも振り抜きやすく仕上げました。アイアンは低重心設計でボールが上がりやすく、キャディバッグは約2.4kgの軽量仕様。ポケットは小物の出し入れを考えて配置しています。',
    points:["軽量設計","8本セット","キャディバッグ付属","フレックス L / A"],
    contents:'<li><b>クラブ 8本</b><span>1W（12°・高弾道）・5W・6U・7I・9I・PW・SW・パター</span></li>' +
      '<li><b>キャディバッグ</b><span>8.5型／ピンク×ホワイト、約2.4kg、ポニャンコマーク刺繍</span></li>' +
      '<li><b>ヘッドカバー</b><span>専用カバー × 3（1W・5W・6U用、ピンク×ホワイト）</span></li>' +
      '<li><b>付属品</b><span>にゃんにゃんティー3本、ニクキューボール1ダース</span></li>' +
      '<li><b>シャフト</b><span>軽量カーボン（フレックス L / A、ドライバー44 inch）</span></li>',
    priceNote:"キャディバッグ・専用ヘッドカバー付属",
    add:"レディース フルセット（ピンク×ホワイト）をカートに入れる" }
];
function syncFullset(i){
  var m = FULLSET_MODELS[i];
  var sec = $("fullset");
  if(sec) sec.classList.toggle("is-ladies", i === 1);
  function set(id, html){ var el = $(id); if(el) el.innerHTML = html; }
  set("fsBadge", m.badge);
  set("fsKicker", m.kicker);
  set("fsTitle", m.title);
  set("fsLead", m.lead);
  set("fsDesc", m.desc);
  set("fsContents", m.contents);
  set("fsPriceNote", m.priceNote);
  set("fsAdd", m.add);
  var pts = $("fsPoints");
  if(pts) pts.innerHTML = m.points.map(function(t){ return "<span>" + t + "</span>"; }).join("");
}
function setColor(key, idx){
  var n = COLOR_SETS[key].length;
  colorState[key] = ((idx % n) + n) % n;
  var i = colorState[key];
  var c = COLOR_SETS[key][i];
  document.querySelectorAll('[data-slider="' + key + '"] .slide-track').forEach(function(t){
    t.style.transform = "translateX(-" + (i * 100) + "%)";
  });
  document.querySelectorAll('[data-slide-name="' + key + '"]').forEach(function(el){
    el.textContent = c.name + " / " + c.en;
    var chipDot = el.parentNode.querySelector("i");
    if(chipDot) chipDot.style.background = c.hex;
  });
  document.querySelectorAll('[data-slide-dot][data-key="' + key + '"]').forEach(function(b){
    b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-slide-dot"), 10) === i ? "true" : "false");
  });
  document.querySelectorAll('[data-color][data-key="' + key + '"]').forEach(function(b){
    b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-color"), 10) === i ? "true" : "false");
  });
  if(key === "driver"){
    var track = $("heroTrack");
    if(track) track.style.transform = "translateX(-" + (i * 100) + "%)";
    if($("heroColorName")) $("heroColorName").textContent = c.en;
    if($("heroCount")) $("heroCount").textContent = "0" + (i + 1) + " / 02";
    document.querySelectorAll("[data-hero-dot]").forEach(function(b){
      b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-hero-dot"), 10) === i ? "true" : "false");
    });
    if($("drvCount")) $("drvCount").textContent = "0" + (i + 1) + " / 02";
    if($("drvProgress")) $("drvProgress").style.transform = "translateX(" + (i * 100) + "%)";
    syncDriverSheet(i);
  }
  if(key === "fullset"){
    var fsTrack = $("fsTrack");
    if(fsTrack) fsTrack.style.transform = "translateX(-" + (i * 100) + "%)";
    if($("fsColorName")) $("fsColorName").textContent = c.name;
    if($("fsColorEn")) $("fsColorEn").textContent = c.en;
    if($("fsCount")) $("fsCount").textContent = "0" + (i + 1) + " / 02";
    document.querySelectorAll("[data-fs-dot]").forEach(function(b){
      b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-fs-dot"), 10) === i ? "true" : "false");
    });
    syncFullset(i);
  }
}
function setDriverColor(idx){ setColor("driver", idx); }

/* driver sheet + detail page follow the selected model (0=VX-01 black / 1=VX-01 HL white) */
var DRIVER_MODELS = [
  { badge:"VOID CLAW VX-01", title:"VOID CLAW VX-01",
    sub:"飛距離より、正確性。肉球は、反発を超える。",
    lead:'ブラックヘッドの<strong>VX-01</strong>は、ソールにポニャンコマークと赤いクローマークを配した460cc。フェース中央の肉球シリコン™が衝撃を吸収し、芯を外した際の方向のばらつきを抑えます。各部の詳細はクリックでご覧いただけます。',
    dpLead:'VOID CLAW VX-01は、フェース中央に<strong>肉球シリコン™</strong>を搭載し、インパクトの衝撃と振動を吸収しながらボールをつかまえる設計です。ソールにはポニャンコマークと赤いクローマーク、弾道調整用の可変ウェイトを配置。ヘッド体積は<strong>460cc</strong>、ロフトは9.5°・10.5°・11.5°からお選びいただけます。',
    loft:"9.5° / 10.5° / 11.5°", weight:"約195g（10.5°）",
    specModel:"VOID CLAW VX-01（ヴォイド・クロー）ブラック×レッド",
    numLoft:'10.5<em>°</em>', numLoftLabel:"標準ロフト（VX-01）" },
  { badge:"VOID CLAW VX-01 HL", title:"VOID CLAW VX-01 HL",
    sub:"高弾道モデル。HL＝ハイローンチ。",
    lead:'ホワイトヘッドの<strong>VX-01 HL</strong>は、ロフト12°の高弾道モデルです。ヘッドを軽量化して振りやすさを高め、ボールが上がりにくい方にも扱いやすく設計しました。各部の詳細はクリックでご覧いただけます。',
    dpLead:'VOID CLAW VX-01 HLは、ロフト<strong>12°</strong>、ヘッド重量約190gの高弾道モデルです。フェース中央の<strong>肉球シリコン™</strong>、ソールのポニャンコマークとクローマーク、可変ウェイトはVX-01と共通仕様。ホワイトヘッドはアドレス時に大きく見え、安心感のある構えをサポートします。HLはハイローンチ（高打ち出し）を意味します。',
    loft:"12°（HL＝ハイローンチ）", weight:"約190g（12°・軽量）",
    specModel:"VOID CLAW VX-01 HL（ヴォイド・クロー HL）ホワイト×レッド・高弾道モデル",
    numLoft:'12<em>°</em>', numLoftLabel:"ロフト（VX-01 HL・高弾道）" }
];
function syncDriverSheet(i){
  var m = DRIVER_MODELS[i];
  ["drivers","driverPage"].forEach(function(id){
    var el = $(id); if(el) el.setAttribute("data-model", i);
  });
  document.querySelectorAll("[data-model-btn]").forEach(function(b){
    b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-model-btn"), 10) === i ? "true" : "false");
  });
  function set(id, html){ var el = $(id); if(el) el.innerHTML = html; }
  set("sheetBadge", m.badge);
  set("sheetSpecModel", "DRIVER " + m.badge);
  set("sheetLead", m.lead);
  set("sheetLoft", m.loft);
  set("sheetWeight", m.weight);
  set("dpBadge", m.badge);
  set("dpTitle", m.title);
  set("dpSub", m.sub);
  set("dpLead", m.dpLead);
  set("dpBarModel", "DRIVER / " + m.badge);
  set("dpSpecTitle", m.title + " 諸元");
  set("dpSpecModel", m.specModel);
  set("dpLoft", m.loft);
  set("dpWeight", m.weight);
  set("dpNumLoft", m.numLoft);
  set("dpNumLoftLabel", m.numLoftLabel);
}

function renderProducts(animate){
  var list = PRODUCTS.filter(function(p){
    var okFilter = activeFilter === "all" || p.family === activeFilter;
    var okSearch = !searchQuery || (p.name + p.familyLabel + p.desc).toLowerCase().indexOf(searchQuery.toLowerCase()) !== -1;
    return okFilter && okSearch;
  });
  if(!list.length){
    $("products").innerHTML = '<p class="empty-msg">該当する製品が見つかりませんでした。キーワードを変更してお試しください。</p>';
    return;
  }
  $("products").innerHTML = list.map(function(p, idx){
    var opts = p.options.map(function(o){
      return '<button data-opt="' + p.id + '" data-val="' + o + '" aria-pressed="' + (selected[p.id]===o) + '">' + o + "</button>";
    }).join("");
    var sw = p.swatches.map(function(c){ return '<i style="background:' + c + '"></i>'; }).join("");
    var ph;
    if(p.colors){
      var ci0 = colorState[p.colorKey];
      var slides = p.colors.map(function(c){
        return '<div class="slide"><img src="' + c.img + '" alt="' + c.alt + '" loading="lazy"></div>';
      }).join("");
      var dots = p.colors.map(function(c, ci){
        return '<button style="background:' + c.hex + '" data-slide-dot="' + ci + '" data-key="' + p.colorKey +
          '" aria-pressed="' + (ci0 === ci) + '" aria-label="' + c.name + 'を表示"></button>';
      }).join("");
      ph = '<div class="ph" data-slider="' + p.colorKey + '"' + (p.id === "driver" ? ' data-open-detail="" style="cursor:pointer" title="製品詳細へ"' : "") + '><span class="newtag">NEW</span>' +
        '<div class="slide-track" style="transform:translateX(-' + (ci0 * 100) + '%)">' + slides + "</div>" +
        '<button class="card-arrow prev" data-slide-prev data-key="' + p.colorKey + '" aria-label="前のカラーへ">‹</button>' +
        '<button class="card-arrow next" data-slide-next data-key="' + p.colorKey + '" aria-label="次のカラーへ">›</button>' +
        '<span class="slide-chip"><i style="background:' + p.colors[ci0].hex + '"></i>' +
          '<span data-slide-name="' + p.colorKey + '">' + p.colors[ci0].name + " / " + p.colors[ci0].en + "</span></span>" +
        '<span class="slide-dots">' + dots + "</span></div>";
    } else {
      ph = '<div class="ph"><span class="newtag">NEW</span>' +
        '<img src="' + p.img + '" alt="' + p.alt + '" loading="lazy"' + (p.pos ? ' style="object-position:' + p.pos + '"' : "") + '></div>';
    }
    var colorOpts = "";
    if(p.colors){
      colorOpts = '<div class="coloropts" role="group" aria-label="' + (p.colorLabel || "カラー") + '（' + p.colors.length + '種）"><span class="co-label">' + (p.colorLabel || "カラー") + '</span>' +
        p.colors.map(function(c, ci){
          return '<button data-color="' + ci + '" data-key="' + p.colorKey + '" aria-pressed="' + (colorState[p.colorKey] === ci) + '">' +
            '<i style="background:' + c.hex + '"></i>' + c.name + "</button>";
        }).join("") + "</div>";
    }
    return '<article class="card' + (animate ? " card-in" : " rv rv-zoom") + '"' +
      ' style="' + (animate ? "animation" : "transition") + "-delay:" + (idx * 0.08) + 's">' +
      ph +
      '<div class="body"><div class="family">' + p.familyLabel + '</div><h3>' + p.name + "</h3>" +
      "<p>" + p.desc + '</p>' +
      '<div class="stars">' + p.stars + ' <span>' + p.reviews + "</span></div>" +
      '<span class="pricetag">参考価格</span>' +
      '<div class="price"><span class="yen">¥</span>' + p.price.toLocaleString("ja-JP") + "<small>tax in</small></div>" +
      '<div class="swatches" aria-hidden="true">' + sw + "</div>" +
      colorOpts +
      '<div class="opts">' + opts + "</div>" +
      '<button class="addbtn" data-add="' + p.id + '">カートに入れる</button></div></article>';
  }).join("");

  document.querySelectorAll("[data-opt]").forEach(function(b){
    b.addEventListener("click", function(){
      var id = b.getAttribute("data-opt");
      selected[id] = b.getAttribute("data-val");
      document.querySelectorAll('[data-opt="' + id + '"]').forEach(function(x){
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
    });
  });
  document.querySelectorAll("[data-color]").forEach(function(b){
    b.addEventListener("click", function(){ setColor(b.getAttribute("data-key"), parseInt(b.getAttribute("data-color"), 10)); });
  });
  document.querySelectorAll("[data-slide-dot]").forEach(function(b){
    b.addEventListener("click", function(){ setColor(b.getAttribute("data-key"), parseInt(b.getAttribute("data-slide-dot"), 10)); });
  });
  document.querySelectorAll("[data-slide-prev]").forEach(function(b){
    b.addEventListener("click", function(){
      var k = b.getAttribute("data-key");
      setColor(k, colorState[k] - 1);
    });
  });
  document.querySelectorAll("[data-slide-next]").forEach(function(b){
    b.addEventListener("click", function(){
      var k = b.getAttribute("data-key");
      setColor(k, colorState[k] + 1);
    });
  });
  document.querySelectorAll("[data-slider]").forEach(function(ph){
    var startX = null;
    var key = ph.getAttribute("data-slider");
    ph.addEventListener("touchstart", function(e){ startX = e.touches[0].clientX; }, { passive:true });
    ph.addEventListener("touchend", function(e){
      if(startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if(Math.abs(dx) > 42) setColor(key, colorState[key] + (dx < 0 ? 1 : -1));
    }, { passive:true });
  });
  document.querySelectorAll("[data-add]").forEach(function(b){
    b.addEventListener("click", function(){ addToCart(b.getAttribute("data-add"), b); });
  });
  if(typeof observeReveals === "function") observeReveals($("products"));
}

function setFilter(f){
  activeFilter = f;
  document.querySelectorAll("#tabs button").forEach(function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-filter") === f ? "true" : "false");
  });
  renderProducts(true);
}
document.querySelectorAll("#tabs button").forEach(function(b){
  b.addEventListener("click", function(){ setFilter(b.getAttribute("data-filter")); });
});
document.querySelectorAll("[data-cat]").forEach(function(b){
  b.addEventListener("click", function(){
    setFilter(b.getAttribute("data-cat"));
    $("shop").scrollIntoView({ behavior:"smooth" });
  });
});

/* search */
$("searchBtn").addEventListener("click", function(){
  var bar = $("searchbar");
  bar.classList.toggle("open");
  if(bar.classList.contains("open")) $("searchInput").focus();
});
$("searchInput").addEventListener("input", function(e){
  searchQuery = e.target.value.trim();
  renderProducts();
  if(searchQuery) $("shop").scrollIntoView({ behavior:"smooth" });
});

/* mobile menu */
$("burger").addEventListener("click", function(){
  var m = $("mobilemenu");
  var open = m.classList.toggle("open");
  $("burger").setAttribute("aria-expanded", open ? "true" : "false");
  $("burger").setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
});
document.querySelectorAll("#mobilemenu a").forEach(function(a){
  a.addEventListener("click", function(){
    $("mobilemenu").classList.remove("open");
    $("burger").setAttribute("aria-expanded", "false");
    $("burger").setAttribute("aria-label", "メニューを開く");
  });
});

/* cart */
function cartEntries(){
  return Object.keys(cart).map(function(key){
    var parts = key.split("|");
    var p = PRODUCTS.filter(function(x){ return x.id === parts[0]; })[0];
    return { key:key, product:p, option:parts[1], qty:cart[key] };
  }).filter(function(e){ return e.qty > 0; });
}
function renderCart(){
  var entries = cartEntries();
  var totalQty = entries.reduce(function(s,e){ return s + e.qty; }, 0);
  var total = entries.reduce(function(s,e){ return s + e.qty * e.product.price; }, 0);
  $("cartCount").textContent = totalQty;
  $("drawerCount").textContent = totalQty ? "(" + totalQty + "点)" : "";
  $("subTotal").textContent = yen(total);
  $("grandTotal").textContent = yen(total);
  $("checkoutBtn").disabled = totalQty === 0;
  if(!entries.length){
    $("cartItems").innerHTML = '<div class="empty">' +
      MARK_SVG +
      'カートに商品が入っていません。</div>';
    return;
  }
  $("cartItems").innerHTML = entries.map(function(e){
    var img = e.product.img;
    if(e.product.colors){
      e.product.colors.forEach(function(c){ if(e.option.indexOf(c.name) === 0) img = c.img; });
    }
    return '<div class="ci"><img src="' + img + '" alt="">' +
      '<div class="info"><b>' + e.product.name + '</b>' +
      '<span class="variant">' + e.option + " ・ " + yen(e.product.price) + "</span>" +
      '<div class="row"><div class="qty">' +
      '<button data-dec="' + e.key + '" aria-label="数量を減らす">−</button><span>' + e.qty + "</span>" +
      '<button data-inc="' + e.key + '" aria-label="数量を増やす">＋</button></div>' +
      "<b>" + yen(e.qty * e.product.price) + "</b></div>" +
      '<button class="remove" data-del="' + e.key + '">削除する</button></div></div>';
  }).join("");
  document.querySelectorAll("[data-inc]").forEach(function(b){
    b.addEventListener("click", function(){ cart[b.getAttribute("data-inc")]++; renderCart(); });
  });
  document.querySelectorAll("[data-dec]").forEach(function(b){
    b.addEventListener("click", function(){
      var k = b.getAttribute("data-dec");
      cart[k]--; if(cart[k] <= 0) delete cart[k];
      renderCart();
    });
  });
  document.querySelectorAll("[data-del]").forEach(function(b){
    b.addEventListener("click", function(){ delete cart[b.getAttribute("data-del")]; renderCart(); });
  });
}
var toastTimer;
function toast(msg){
  var t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2400);
}
function addToCart(id, btn){
  var p = PRODUCTS.filter(function(x){ return x.id === id; })[0];
  var variant = (p.colors ? p.colors[colorIdxFor(id)].name + " / " : "") + selected[id];
  var key = id + "|" + variant;
  cart[key] = (cart[key] || 0) + 1;
  renderCart();
  toast(p.name + "（" + variant + "）をカートに入れました");
  if(btn && typeof flyToCart === "function") flyToCart(btn);
  else popBadge();
}
function openDrawer(){ $("drawer").classList.add("open"); $("scrim").classList.add("open"); }
function closeDrawer(){ $("drawer").classList.remove("open"); $("scrim").classList.remove("open"); }
$("openCart").addEventListener("click", openDrawer);
$("closeCart").addEventListener("click", closeDrawer);
$("scrim").addEventListener("click", closeDrawer);
document.addEventListener("keydown", function(e){
  if(e.key === "Escape"){ closeDrawer(); $("modal").classList.remove("open"); }
});
$("checkoutBtn").addEventListener("click", function(){
  var total = cartEntries().reduce(function(s,e){ return s + e.qty * e.product.price; }, 0);
  $("modalBody").textContent = "参考合計 " + yen(total) + " の商品を選択いただいています。現在、発売に向けて最終調整を行っているため、注文の確定とお支払いは発生しません。発売時期・販売方法が決定次第、本サイトでご案内いたします。";
  closeDrawer();
  $("modal").classList.add("open");
});
$("modalClose").addEventListener("click", function(){
  $("modal").classList.remove("open");
});

/* puni simulator */
var puni = 0;
var puniMsgs = [
  [1, "沈み込みが、衝撃を吸収するイメージです。"],
  [5, "柔らかさの中にも、反発の手応えがあります。"],
  [10, "10回体験。打感のイメージが掴めてきました。"],
  [20, "振動を抑える設計が、方向性の安定につながります。"],
  [30, "芯を外した際も、初速の低下を抑える設計です。"],
  [50, "50回体験。肉球シリコン™の柔らかさを実感いただけました。"],
  [100, "100回体験。ありがとうございます。"]
];
$("puniBtn").addEventListener("click", function(){
  puni++;
  $("puniCount").textContent = puni;
  var msg = "肉球シリコン™の柔らかさをご体験ください。";
  puniMsgs.forEach(function(m){ if(puni >= m[0]) msg = m[1]; });
  $("puniMsg").textContent = msg;
  var pop = document.createElement("span");
  pop.className = "puni-pop";
  pop.textContent = "SOFT";
  pop.style.left = (38 + Math.random() * 24) + "%";
  pop.style.top = "16%";
  $("puniStage").appendChild(pop);
  setTimeout(function(){ pop.remove(); }, 950);
  puniRipple();
  if([10,20,30,50,100].indexOf(puni) !== -1) pawBurst();
});

/* ===== JS animation layer ===== */
var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var FINE = window.matchMedia("(pointer: fine)").matches;
var PAW = '<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">' +
  '<ellipse cx="50" cy="66" rx="21" ry="16"/>' +
  '<ellipse cx="24" cy="44" rx="9" ry="12" transform="rotate(-18 24 44)"/>' +
  '<ellipse cx="42" cy="33" rx="9.5" ry="13" transform="rotate(-6 42 33)"/>' +
  '<ellipse cx="60" cy="33" rx="9.5" ry="13" transform="rotate(6 60 33)"/>' +
  '<ellipse cx="77" cy="44" rx="9" ry="12" transform="rotate(18 77 44)"/></svg>';

/* hero slogan: letter-by-letter */
(function(){
  var h1 = document.querySelector("h1.slogan");
  if(!h1 || RM) return;
  h1.setAttribute("aria-label", "STAY SOFT.");
  var delay = 0.05;
  function split(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType === 3){
        var frag = document.createDocumentFragment();
        n.textContent.split("").forEach(function(c){
          var s = document.createElement("span");
          s.className = "ch"; s.setAttribute("aria-hidden", "true");
          s.textContent = c;
          s.style.animationDelay = delay + "s";
          delay += 0.055;
          frag.appendChild(s);
        });
        node.replaceChild(frag, n);
      } else if(n.nodeType === 1 && n.tagName !== "BR"){ split(n); }
    });
  }
  split(h1);
})();

/* floating paws over hero photo */
(function(){
  if(RM) return;
  var photo = document.querySelector(".hero-photo");
  if(!photo) return;
  for(var i = 0; i < 9; i++){
    var p = document.createElement("span");
    p.className = "float-paw";
    p.innerHTML = PAW;
    var size = 20 + Math.random() * 30;
    p.style.width = size + "px"; p.style.height = size + "px";
    p.style.left = (4 + Math.random() * 90) + "%";
    p.style.bottom = (6 + Math.random() * 55) + "%";
    p.style.color = Math.random() > 0.45 ? "#ffffff" : "#e60023";
    p.style.animationDuration = (5.5 + Math.random() * 5) + "s";
    p.style.animationDelay = (Math.random() * 6) + "s";
    photo.appendChild(p);
  }
})();

/* marquee ticker */
(function(){
  var track = $("marqueeTrack");
  if(!track) return;
  var words = ["STAY SOFT.", "VOID CLAW VX-01 / VX-01 HL", "肉球シリコン™", "飛距離より、正確性。",
               "NYAN-NYAN TEE", "LADIES FULL SET", "PINK × WHITE", "軽量設計", "やさしい打感"];
  var half = words.map(function(w){ return "<span>" + w + PAW + "</span>"; }).join("");
  track.innerHTML = half + half;
})();

/* scroll reveal */
var revealIO = null;
function observeReveals(root){
  if(RM || !revealIO) return;
  (root || document).querySelectorAll(".rv:not(.in)").forEach(function(el){ revealIO.observe(el); });
}
(function(){
  if(RM || !("IntersectionObserver" in window)) return;
  var groups = [
    [".sec-head", "rv"], [".cat", "rv rv-zoom"], [".tech article", "rv"],
    [".compare", "rv"], [".squish", "rv rv-zoom"], [".voice", "rv"],
    [".special", "rv"], [".story > img", "rv rv-l"], [".story > div", "rv rv-r"],
    [".two > div", "rv"], [".banner-copy", "rv rv-l"], [".banner-img", "rv rv-r"],
    [".tabs", "rv"], [".drivers-head", "rv"], [".sheet", "rv rv-zoom"],
    [".fs-stage", "rv rv-l"], [".fs-copy", "rv rv-r"]
  ];
  groups.forEach(function(g){
    document.querySelectorAll(g[0]).forEach(function(el, i){
      g[1].split(" ").forEach(function(c){ el.classList.add(c); });
      el.style.transitionDelay = (Math.min(i, 3) * 0.1) + "s";
    });
  });
  revealIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add("in");
        revealIO.unobserve(e.target);
        setTimeout(function(){ e.target.style.transitionDelay = ""; }, 1100);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px 60px 0px" });
  observeReveals(document);
  window.addEventListener("beforeprint", function(){
    document.querySelectorAll(".rv").forEach(function(el){ el.classList.add("in"); });
  });
})();

/* count-up: user voice numbers */
(function(){
  if(RM || !("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting) return;
      io.unobserve(e.target);
      var m = e.target.textContent.match(/^(\d+)(.*)$/);
      if(!m) return;
      var target = parseInt(m[1], 10), suffix = m[2], t0 = null;
      function step(ts){
        if(!t0) t0 = ts;
        var k = Math.min((ts - t0) / 1300, 1);
        var eased = 1 - Math.pow(1 - k, 3);
        e.target.textContent = Math.round(target * eased) + suffix;
        if(k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll(".voice .nums .from, .voice .nums .to").forEach(function(el){ io.observe(el); });
})();

/* scroll: progress ball, header shadow, hero parallax */
(function(){
  var bar = $("progress"), header = document.querySelector("header.site");
  var heroImgs = document.querySelectorAll(".hero-photo .hero-slide img");
  var ticking = false;
  function update(){
    ticking = false;
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    header.classList.toggle("scrolled", y > 12);
    if(heroImgs.length && !RM && y < window.innerHeight * 1.2){
      heroImgs.forEach(function(im){
        im.style.transform = "scale(1.12) translateY(" + (y * 0.14) + "px)";
      });
    }
  }
  window.addEventListener("scroll", function(){
    if(!ticking){ ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();

/* 3D tilt on product / category tiles (mouse only) */
(function(){
  if(RM || !FINE) return;
  document.addEventListener("pointermove", function(e){
    var tile = e.target.closest ? e.target.closest(".card, .cat") : null;
    document.querySelectorAll(".card.tilting, .cat.tilting").forEach(function(el){
      if(el !== tile){ el.classList.remove("tilting"); el.style.transform = ""; }
    });
    if(!tile) return;
    var r = tile.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width - 0.5;
    var py = (e.clientY - r.top) / r.height - 0.5;
    tile.classList.add("tilting");
    tile.style.transition = "transform .12s ease-out";
    tile.style.transform = "perspective(900px) rotateY(" + (px * 7) + "deg) rotateX(" +
      (-py * 7) + "deg) translateY(-4px)";
  }, { passive: true });
})();

/* fly thumbnail to cart + badge pop */
function popBadge(){
  var badge = $("cartCount"), cartBtn = $("openCart");
  badge.classList.remove("pop"); cartBtn.classList.remove("shake");
  void badge.offsetWidth;
  badge.classList.add("pop"); cartBtn.classList.add("shake");
}
function flyToCart(btn){
  if(RM){ popBadge(); return; }
  var card = btn.closest(".card");
  var fsBox = btn.closest(".fullset");
  var img = null;
  if(card){
    var ph = card.querySelector("[data-slider]");
    var slideImgs = card.querySelectorAll(".ph .slide img");
    img = slideImgs.length && ph ? slideImgs[colorState[ph.getAttribute("data-slider")]]
      : card.querySelector(".ph img");
  } else if(fsBox){
    img = fsBox.querySelectorAll(".fs-slide img")[colorState.fullset];
  }
  if(!img){ popBadge(); return; }
  var from = img.getBoundingClientRect();
  var to = $("openCart").getBoundingClientRect();
  var clone = img.cloneNode();
  clone.className = "fly-clone";
  clone.style.left = from.left + "px"; clone.style.top = from.top + "px";
  clone.style.width = from.width + "px"; clone.style.height = from.height + "px";
  document.body.appendChild(clone);
  var dx = (to.left + to.width / 2) - (from.left + from.width / 2);
  var dy = (to.top + to.height / 2) - (from.top + from.height / 2);
  var anim = clone.animate([
    { transform: "translate(0,0) scale(1) rotate(0deg)", borderRadius: "0%", opacity: 1 },
    { transform: "translate(" + (dx * 0.55) + "px," + (dy - 130) + "px) scale(.42) rotate(-9deg)",
      borderRadius: "50%", opacity: 0.95, offset: 0.55 },
    { transform: "translate(" + dx + "px," + dy + "px) scale(.06) rotate(14deg)",
      borderRadius: "50%", opacity: 0.6 }
  ], { duration: 780, easing: "cubic-bezier(.3,.7,.3,1)" });
  anim.onfinish = function(){ clone.remove(); popBadge(); };
}

/* puni ripple + paw burst */
function puniRipple(){
  if(RM) return;
  var stage = $("puniStage");
  var ring = document.createElement("span");
  ring.className = "puni-ripple";
  stage.appendChild(ring);
  var anim = ring.animate([
    { transform: "translate(-50%,-50%) scale(.82)", opacity: 0.75 },
    { transform: "translate(-50%,-50%) scale(1.55)", opacity: 0 }
  ], { duration: 620, easing: "ease-out" });
  anim.onfinish = function(){ ring.remove(); };
}
function pawBurst(){
  if(RM) return;
  var stage = $("puniStage");
  for(var i = 0; i < 14; i++){
    var p = document.createElement("span");
    p.className = "burst-paw";
    p.innerHTML = PAW;
    var size = 16 + Math.random() * 22;
    p.style.width = size + "px"; p.style.height = size + "px";
    p.style.left = "50%"; p.style.top = "50%";
    p.style.color = ["#d90429", "#e60023", "#8f021c"][i % 3];
    stage.appendChild(p);
    var ang = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
    var dist = 120 + Math.random() * 110;
    var anim = p.animate([
      { transform: "translate(-50%,-50%) scale(.4) rotate(0deg)", opacity: 1 },
      { transform: "translate(calc(-50% + " + Math.cos(ang) * dist + "px), calc(-50% + " +
          (Math.sin(ang) * dist - 46) + "px)) scale(1) rotate(" + (Math.random() * 160 - 80) + "deg)",
        opacity: 0 }
    ], { duration: 950 + Math.random() * 350, easing: "cubic-bezier(.15,.8,.35,1)" });
    (function(el, a){ a.onfinish = function(){ el.remove(); }; })(p, anim);
  }
}

/* cursor paw trail (mouse only, throttled) */
(function(){
  if(RM || !FINE) return;
  var last = 0, side = 1, alive = 0;
  document.addEventListener("pointermove", function(e){
    var now = performance.now();
    if(now - last < 110 || alive > 14) return;
    if(e.target.closest && e.target.closest(".drawer, .modal, header.site")) return;
    last = now; side = -side; alive++;
    var p = document.createElement("span");
    p.className = "trail-paw";
    p.innerHTML = PAW;
    var size = 15 + Math.random() * 7;
    p.style.width = size + "px"; p.style.height = size + "px";
    p.style.left = (e.clientX + side * 13 - size / 2) + "px";
    p.style.top = (e.clientY + 14) + "px";
    p.style.opacity = "0.4";
    document.body.appendChild(p);
    var anim = p.animate([
      { transform: "rotate(" + (side * 16) + "deg) scale(.7)", opacity: 0.42 },
      { transform: "rotate(" + (side * 16) + "deg) scale(1) translateY(7px)", opacity: 0 }
    ], { duration: 780, easing: "ease-out" });
    anim.onfinish = function(){ p.remove(); alive--; };
  }, { passive: true });
})();

/* hero color slider: arrows / dots / swipe / gentle autoplay */
(function(){
  var slider = $("heroSlider");
  if(!slider) return;
  var timer = null;
  function stop(){ if(timer){ clearInterval(timer); timer = null; } }
  function start(){
    stop();
    if(RM) return;
    timer = setInterval(function(){
      if(document.hidden) return;
      setDriverColor(colorState.driver === 0 ? 1 : 0);
    }, 6000);
  }
  function go(idx){ setDriverColor(idx); start(); }
  $("heroPrev").addEventListener("click", function(){ go(colorState.driver === 0 ? 1 : 0); });
  $("heroNext").addEventListener("click", function(){ go(colorState.driver === 0 ? 1 : 0); });
  document.querySelectorAll("[data-hero-dot]").forEach(function(b){
    b.addEventListener("click", function(){ go(parseInt(b.getAttribute("data-hero-dot"), 10)); });
  });
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", start);
  var startX = null;
  slider.addEventListener("touchstart", function(e){ startX = e.touches[0].clientX; stop(); }, { passive:true });
  slider.addEventListener("touchend", function(e){
    if(startX !== null){
      var dx = e.changedTouches[0].clientX - startX;
      if(Math.abs(dx) > 48) setDriverColor(dx < 0 ? 1 : 0);
      startX = null;
    }
    start();
  }, { passive:true });
  start();
})();

/* driver sheet + detail page */
(function(){
  function toggleModel(){ setDriverColor(colorState.driver === 0 ? 1 : 0); }
  if($("drvPrev")) $("drvPrev").addEventListener("click", toggleModel);
  if($("drvNext")) $("drvNext").addEventListener("click", toggleModel);
  document.querySelectorAll("[data-model-btn]").forEach(function(b){
    b.addEventListener("click", function(){ setDriverColor(parseInt(b.getAttribute("data-model-btn"), 10)); });
  });

  var page = $("driverPage"), scroller = $("dpageScroll"), lastFocus = null, closeTimer = null;
  function openDriverPage(anchor){
    if(!page) return;
    lastFocus = document.activeElement;
    clearTimeout(closeTimer);
    page.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function(){
      page.classList.add("open");
      var target = anchor ? $("dp-" + anchor) : null;
      if(target && scroller){
        scroller.scrollTop = Math.max(0, target.offsetTop - 12);
      } else if(scroller){
        scroller.scrollTop = 0;
      }
      var back = $("dpageBack"); if(back) back.focus({ preventScroll:true });
    });
  }
  function closeDriverPage(){
    if(!page || page.hidden) return;
    page.classList.remove("open");
    document.body.style.overflow = "";
    closeTimer = setTimeout(function(){ page.hidden = true; }, 400);
    if(lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll:true });
  }
  window.openDriverPage = openDriverPage;
  window.closeDriverPage = closeDriverPage;
  if($("dpageBack")) $("dpageBack").addEventListener("click", closeDriverPage);
  if($("dpageBack2")) $("dpageBack2").addEventListener("click", closeDriverPage);
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape") closeDriverPage();
    if((e.key === "Enter" || e.key === " ") && document.activeElement &&
       document.activeElement.hasAttribute && document.activeElement.hasAttribute("data-open-detail")){
      e.preventDefault();
      openDriverPage(document.activeElement.getAttribute("data-open-detail"));
    }
  });

  /* click sheet parts / driver card -> detail page (buttons inside keep their own job) */
  var suppressClick = false;
  document.addEventListener("click", function(e){
    var el = e.target.closest ? e.target.closest("[data-open-detail]") : null;
    if(!el) return;
    if(e.target.closest("button") && !el.contains(e.target.closest("button"))) return;
    if(e.target.closest("button")) return;
    if(suppressClick) return;
    openDriverPage(el.getAttribute("data-open-detail"));
  });

  /* swipe on the big head switches VX-01 <-> VX-01 HL without opening the page */
  var main = $("sheetMain"), startX = null;
  if(main){
    main.addEventListener("pointerdown", function(e){ startX = e.clientX; });
    main.addEventListener("pointerup", function(e){
      if(startX === null) return;
      var dx = e.clientX - startX; startX = null;
      if(Math.abs(dx) > 56){
        suppressClick = true;
        setDriverColor(dx < 0 ? 1 : 0);
        setTimeout(function(){ suppressClick = false; }, 80);
      }
    });
    main.addEventListener("pointercancel", function(){ startX = null; });
  }

  /* detail page: flex + add to cart + weight slider */
  document.querySelectorAll("[data-flex]").forEach(function(b){
    b.addEventListener("click", function(){
      selected.driver = b.getAttribute("data-flex");
      document.querySelectorAll("[data-flex]").forEach(function(x){
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      renderProducts(false);
    });
  });
  ["dpAdd","dpAdd2"].forEach(function(id){
    if($(id)) $(id).addEventListener("click", function(){ addToCart("driver", this); });
  });
  var range = $("dpWsRange");
  if(range){
    range.addEventListener("input", function(){
      var v = parseInt(range.value, 10), label, msg;
      if(v <= -4){ label = "ドロー設定（最大）"; msg = "ウェイトをヒール寄りに配置し、つかまりを最も強めた設定です。右へのミスが多い方に適しています。"; }
      else if(v < 0){ label = "ドロー寄り"; msg = "つかまりをやや強め、スライスを抑える設定です。"; }
      else if(v === 0){ label = "ニュートラル"; msg = "ソールのウェイト位置を変えると重心が移動し、弾道のつかまりやすさが変化します。"; }
      else if(v < 4){ label = "フェード寄り"; msg = "つかまりをやや抑え、左へのミスを軽減する設定です。"; }
      else { label = "フェード設定（最大）"; msg = "ウェイトをトウ寄りに配置し、つかまりを最も抑えた設定です。左へのミスが多い方に適しています。"; }
      $("dpWsLabel").textContent = label;
      $("dpWsMsg").textContent = msg;
    });
  }
})();

/* full set slider + add to cart */
(function(){
  var vp = $("fsViewport");
  if(!vp) return;
  function go(i){ setColor("fullset", i); }
  $("fsPrev").addEventListener("click", function(){ go(colorState.fullset === 0 ? 1 : 0); });
  $("fsNext").addEventListener("click", function(){ go(colorState.fullset === 0 ? 1 : 0); });
  document.querySelectorAll("[data-fs-dot]").forEach(function(b){
    b.addEventListener("click", function(){ go(parseInt(b.getAttribute("data-fs-dot"), 10)); });
  });
  var startX = null;
  vp.addEventListener("touchstart", function(e){ startX = e.touches[0].clientX; }, { passive:true });
  vp.addEventListener("touchend", function(e){
    if(startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if(Math.abs(dx) > 48) go(dx < 0 ? 1 : 0);
  }, { passive:true });
  $("fsAdd").addEventListener("click", function(){ addToCart("fullset", this); });
})();

/* paw slider-weight */
(function(){
  var range = $("wsRange");
  if(!range) return;
  function update(){
    var v = parseInt(range.value, 10);
    var label, msg;
    if(v <= -4){ label = "ドロー設定（最大）"; msg = "ウェイトをヒール寄りに配置し、つかまりを最も強めた設定です。右へのミスが多い方に適しています。"; }
    else if(v < 0){ label = "ドロー寄り"; msg = "つかまりをやや強め、スライスを抑える設定です。"; }
    else if(v === 0){ label = "ニュートラル"; msg = "ソールのウェイト位置を変えると重心が移動し、弾道のつかまりやすさが変化します。"; }
    else if(v < 4){ label = "フェード寄り"; msg = "つかまりをやや抑え、左へのミスを軽減する設定です。"; }
    else { label = "フェード設定（最大）"; msg = "ウェイトをトウ寄りに配置し、つかまりを最も抑えた設定です。左へのミスが多い方に適しています。"; }
    $("wsLabel").textContent = label;
    $("wsMsg").textContent = msg;
  }
  range.addEventListener("input", update);
  update();
})();

renderProducts();
renderCart();

})();
