<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>АвтоДВ</title>
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#99092C">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="АвтоДВ">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f0f1f3; color: #1a1a1a; overflow-x: hidden; }

  /* Чистая белая шапка с легкой рубиновой тенью */
  .header { 
    position: sticky; 
    top: 0; 
    z-index: 100; 
    background: #fff; 
    padding: 10px 12px 8px; 
    box-shadow: 0 1px 0 rgba(0,0,0,.05), 0 3px 12px rgba(153, 9, 44, 0.08); 
  }
  
  .header-top { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  .logo-img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
  .logo-fallback { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #99092C, #50041a); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 10px; text-align: center; line-height: 1; flex-shrink: 0; }
  
  .search-wrap { flex: 1; position: relative; }
  .search-clear {
    position: absolute; right: 10px; top: 50%;
    transform: translateY(-50%);
    width: 22px; height: 22px;
    border-radius: 50%;
    background: #ccc; color: #fff;
    border: none; font-size: 14px; font-weight: 700;
    line-height: 1; cursor: pointer;
    display: none; align-items: center; justify-content: center;
    padding: 0;
  }
  .search-clear.show { display: flex; }
  .search-clear:active { background: #99092C; }
  .search-wrap input { width: 100%; height: 40px; border: 1.5px solid #e5e6e8; border-radius: 20px; background: #f5f6f8; padding: 0 16px 0 38px; font-size: 14px; outline: none; color: #1a1a1a; }
  .search-wrap input:focus { border-color: #99092C; background: #fff; }
  .search-wrap::before { content: '🔍'; position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-size: 14px; opacity: .5; }

  .filter-bar { display: flex; gap: 6px; overflow-x: auto; padding: 2px 0; scrollbar-width: none; }
  .filter-bar::-webkit-scrollbar { display: none; }
  .fbtn { flex-shrink: 0; padding: 8px 14px; border-radius: 18px; background: #f5f6f8; font-size: 13px; color: #333; cursor: pointer; border: 1.5px solid transparent; user-select: none; display: flex; align-items: center; gap: 4px; font-weight: 500; }
  .fbtn::after { content: '▾'; font-size: 9px; color: #888; margin-left: 2px; }
  .fbtn.active { background: #fce8ee; color: #99092C; border-color: #99092C; font-weight: 600; }
  .fbtn.active::after { color: #99092C; }

  .count { padding: 10px 14px 6px; font-size: 12px; color: #888; }

  .list { padding: 0 8px 20px; display: flex; flex-direction: column; gap: 8px; }
  .row { background: #fff; border-radius: 12px; overflow: hidden; display: flex; gap: 10px; padding: 10px; cursor: pointer; box-shadow: 0 1px 2px rgba(0,0,0,.04); }
  .row:hover { box-shadow: 0 3px 12px rgba(0,0,0,.08); }
  .row-img { width: 130px; height: 100px; flex-shrink: 0; border-radius: 8px; overflow: hidden; background: #eee; }
  .row-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .row-body { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; }
  .row-title { font-size: 15px; font-weight: 600; line-height: 1.35; margin-bottom: 4px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
  .row-sub { font-size: 13px; color: #777; margin-bottom: 6px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .row-price-label { font-size: 10px; color: #888; text-transform: uppercase; letter-spacing: .4px; margin-bottom: 2px; font-weight: 600; }
  .row-price { font-size: 18px; font-weight: 700; color: #99092C; }

  .sheet-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.45); display: none; z-index: 900; }
  .sheet-overlay.open { display: block; }
  .sheet { position: fixed; left: 0; right: 0; bottom: 0; background: #fff; border-radius: 18px 18px 0 0; max-height: 78vh; overflow-y: auto; transform: translateY(100%); transition: transform .25s ease-out; z-index: 901; }
  .sheet.open { transform: none; }
  .sheet-head { position: sticky; top: 0; background: #fff; padding: 14px 18px 10px; border-bottom: 1px solid #f0f1f3; display: flex; justify-content: space-between; align-items: center; z-index: 2; }
  .sheet-head h3 { font-size: 17px; font-weight: 700; }
  .sheet-head .close { background: none; border: none; font-size: 22px; color: #888; cursor: pointer; padding: 0 4px; }
  .sheet-body { padding: 12px 18px 24px; }
   .brand-search-input {
    width: 100%; height: 42px;
    padding: 0 14px; font-size: 14px;
    border: 1.5px solid #e5e6e8; border-radius: 10px;
    background: #fafbfc; outline: none;
    margin-bottom: 10px;
  }
  .brand-search-input:focus { border-color: #99092C; background: #fff; }
  .brand-count { color: #999; font-weight: 400; font-size: 13px; margin-left: 6px; }

  .radio-row { display: flex; align-items: center; gap: 10px; padding: 12px 0; border-bottom: 1px solid #f5f6f8; cursor: pointer; font-size: 14px; }
  .radio-row:last-child { border-bottom: none; }
  .radio-row input[type="radio"] { width: 18px; height: 18px; accent-color: #99092C; cursor: pointer; }
  .radio-row.selected { color: #99092C; font-weight: 600; }

  .year-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 4px 0; }
  .year-cell { padding: 12px 4px; text-align: center; background: #f5f6f8; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; border: 1.5px solid transparent; user-select: none; }
  .year-cell.active { background: #fce8ee; color: #99092C; border-color: #99092C; }

  .slider-row { margin-bottom: 14px; }
  .slider-row .lbl { display: flex; justify-content: space-between; font-size: 13px; color: #666; margin-bottom: 8px; }
  .slider-row .val { color: #99092C; font-weight: 700; }
  .slider-row input[type=range] { width: 100%; accent-color: #99092C; height: 28px; }

  .chips-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
  .chip-toggle { padding: 9px 14px; border-radius: 16px; background: #f5f6f8; font-size: 13px; color: #444; cursor: pointer; border: 1.5px solid transparent; user-select: none; }
  .chip-toggle.active { background: #fce8ee; color: #99092C; border-color: #99092C; font-weight: 600; }

  .sheet-actions { display: flex; gap: 8px; padding: 12px 18px 16px; background: #fff; position: sticky; bottom: 0; border-top: 1px solid #f0f1f3; }
  .btn-reset { flex: 1; padding: 13px; background: #f5f6f8; border: none; border-radius: 12px; font-weight: 600; font-size: 14px; cursor: pointer; color: #555; }
  .btn-apply { flex: 2; padding: 13px; background: #99092C; border: none; border-radius: 12px; font-weight: 700; font-size: 14px; cursor: pointer; color: #fff; }

  .ext-modal { position: fixed; inset: 0; background: #fff; display: none; z-index: 1100; overflow-y: auto; }
  .ext-modal.open { display: block; }
  .ext-head { position: sticky; top: 0; background: #fff; padding: 14px 18px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f0f1f3; z-index: 10; }
  .ext-head h3 { font-size: 16px; font-weight: 700; flex: 1; }
  .ext-head .back { width: 34px; height: 34px; border-radius: 50%; background: #f5f6f8; border: none; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .ext-body { padding: 14px 18px 100px; }
  .ext-section { margin-bottom: 22px; }
  .ext-section h4 { font-size: 13px; color: #888; text-transform: uppercase; letter-spacing: .4px; margin-bottom: 10px; font-weight: 600; }
  .ext-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .ext-input, .ext-select { width: 100%; padding: 11px 14px; font-size: 14px; border: 1.5px solid #e5e6e8; border-radius: 10px; outline: none; background: #fafbfc; color: #1a1a1a; }
  .ext-input:focus, .ext-select:focus { border-color: #99092C; background: #fff; }
  .ext-select { margin-bottom: 8px; }
  .ext-actions { position: fixed; bottom: 0; left: 0; right: 0; display: flex; gap: 8px; padding: 12px 18px; background: #fff; border-top: 1px solid #f0f1f3; z-index: 11; }

  .modal { position: fixed; inset: 0; background: #fff; display: none; z-index: 1200; overflow-y: auto; }
  .modal.open { display: block; }
  .modal-top { position: sticky; top: 0; background: #fff; padding: 12px 16px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #f0f1f3; z-index: 10; }
  .back-btn { width: 36px; height: 36px; border-radius: 50%; background: #f5f6f8; border: none; font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
  .modal-top-title { font-size: 15px; font-weight: 600; }

  .gallery-main { width: 100%; aspect-ratio: 4/3; background: #eee; position: relative; overflow: hidden; touch-action: pan-y; }
  .gallery-track { display: flex; height: 100%; transition: transform .25s ease-out; will-change: transform; }
  .gallery-track img { min-width: 100%; height: 100%; object-fit: cover; display: block; user-select: none; -webkit-user-drag: none; }
  .gallery-counter { position: absolute; right: 12px; bottom: 12px; background: rgba(0,0,0,.55); color: #fff; padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: 600; }
  .gallery-thumbs { display: flex; gap: 6px; overflow-x: auto; padding: 8px 12px; scrollbar-width: none; background: #fafafa; }
  .gallery-thumbs::-webkit-scrollbar { display: none; }
  .gallery-thumbs img { width: 64px; height: 48px; object-fit: cover; border-radius: 6px; cursor: pointer; border: 2px solid transparent; flex-shrink: 0; }
  .gallery-thumbs img.active { border-color: #99092C; }

  .modal-body { padding: 16px; }
  .modal-title { font-size: 20px; font-weight: 700; line-height: 1.3; margin-bottom: 10px; }
  .modal-meta { font-size: 15px; color: #555; margin-bottom: 16px; }
  .modal-price-label { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: .5px; margin-bottom: 4px; font-weight: 600; }
  .modal-price { font-size: 30px; font-weight: 800; color: #99092C; margin-bottom: 22px; }

  .specs-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 22px; }
  .spec-box { background: #f7f8fa; border-radius: 10px; padding: 11px 13px; }
  .spec-box .lbl { font-size: 12px; color: #888; margin-bottom: 3px; }
  .spec-box .val { font-size: 15px; font-weight: 600; }

  .section-h { font-size: 16px; font-weight: 700; margin: 22px 0 10px; display: flex; align-items: center; gap: 8px; }
  .section-h::before { content: ''; width: 3px; height: 17px; background: #99092C; border-radius: 2px; }
  .desc-text { font-size: 15px; line-height: 1.65; color: #3a3a3a; white-space: pre-wrap; }

  /* --- Аккордеон для описания --- */
  .car-description summary {
    list-style: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    user-select: none;
  }
  .car-description summary::-webkit-details-marker {
    display: none;
  }
  .car-description summary .section-h {
    margin: 22px 0 10px;
    width: 100%;
  }
  .car-description summary .section-h::after {
    content: '▸';
    margin-left: auto;
    color: #99092C;
    font-size: 18px;
    transition: transform 0.2s;
  }
  .car-description[open] summary .section-h::after {
    transform: rotate(90deg);
  }

  .cta-wa, .cta-max { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; padding: 16px; color: #fff; text-decoration: none; border-radius: 14px; font-weight: 700; font-size: 16px; cursor: pointer; }
  .cta-wa { background: #25D366; box-shadow: 0 4px 14px rgba(37,211,102,.35); margin-top: 26px; }
  .cta-max { background: linear-gradient(135deg, #7B2FF7, #5B18C9); box-shadow: 0 4px 14px rgba(123,47,247,.35); margin-top: 10px; }
  .cta-svg { width: 22px; height: 22px; flex-shrink: 0; }
  .cta-max-icon { width: 24px; height: 24px; flex-shrink: 0; }
  .cta-original { display: block; text-align: center; font-size: 12px; color: #aaa; text-decoration: none; margin-top: 14px; }
  .cta-original:hover { color: #888; }
   .share-btn {
    display: inline-flex; align-items: center; gap: 6px;
    background: none; border: none; padding: 8px 0;
    color: #99092C; font-size: 13px; font-weight: 600;
    cursor: pointer; margin-top: 12px;
  }
  .share-btn svg { width: 16px; height: 16px; }

  .toast { position: fixed; left: 50%; bottom: 30px; transform: translateX(-50%) translateY(20px); background: rgba(30,30,30,.95); color: #fff; padding: 12px 20px; border-radius: 12px; font-size: 14px; font-weight: 500; z-index: 2000; opacity: 0; pointer-events: none; transition: opacity .25s, transform .25s; max-width: 90%; text-align: center; }
  .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
  /* ─── О компании ─── */
  .about-body { padding: 24px 20px 40px; }
  .about-logo-wrap { text-align: center; margin-bottom: 24px; }
  .about-logo-img { width: 84px; height: 84px; border-radius: 50%; object-fit: cover; display: inline-block; }
  .about-logo-fallback {
    width: 84px; height: 84px; border-radius: 50%;
    background: linear-gradient(135deg, #99092C, #50041a);
    display: inline-flex; align-items: center; justify-content: center;
    color: #fff; font-weight: 800; font-size: 16px; line-height: 1; text-align: center;
  }
  .about-title { font-size: 24px; font-weight: 800; text-align: center; margin-bottom: 8px; }
  .about-lead { font-size: 15px; color: #666; text-align: center; margin-bottom: 28px; line-height: 1.55; }
  .about-block {
    background: #f7f8fa; border-radius: 12px;
    padding: 14px 16px; margin-bottom: 10px;
    display: flex; gap: 12px; align-items: flex-start;
  }
  .about-block .ico { font-size: 20px; flex-shrink: 0; line-height: 1.4; }
  .about-block .txt { font-size: 14px; line-height: 1.55; color: #333; }
  .about-cta {
    display: block; text-align: center;
    background: #99092C; color: #fff; text-decoration: none;
    padding: 16px; border-radius: 14px;
    font-weight: 700; font-size: 16px;
    margin-top: 26px;
    box-shadow: 0 4px 14px rgba(153,9,44,.35);
  }
  .about-cta:active { background: #50041a; }
  .about-cta-icon { margin-left: 6px; }
  .about-footer { text-align: center; font-size: 12px; color: #aaa; margin-top: 22px; line-height: 1.6; }
   /* ─── Попап установки PWA ─── */
  .pwa-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,.55);
    display: none; z-index: 3000;
    align-items: center; justify-content: center;
    padding: 20px;
  }
  .pwa-overlay.show { display: flex; }
  .pwa-card {
    background: #fff; border-radius: 20px;
    padding: 24px 22px 20px;
    max-width: 400px; width: 100%;
    box-shadow: 0 20px 60px rgba(0,0,0,.4);
    animation: pwaFadeIn .3s ease-out;
  }
  @keyframes pwaFadeIn {
    from { opacity: 0; transform: translateY(20px) scale(.95); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  .pwa-icon-wrap { text-align: center; margin-bottom: 14px; }
  .pwa-icon { width: 72px; height: 72px; border-radius: 16px; object-fit: cover; }
  .pwa-title { font-size: 20px; font-weight: 800; text-align: center; margin-bottom: 8px; }
  .pwa-sub { font-size: 14px; color: #666; text-align: center; line-height: 1.5; margin-bottom: 20px; }

  .pwa-steps { background: #f7f8fa; border-radius: 12px; padding: 14px 16px; margin-bottom: 16px; }
  .pwa-steps ol { margin: 0; padding-left: 20px; }
  .pwa-steps li { font-size: 14px; line-height: 1.6; margin-bottom: 8px; color: #333; }
  .pwa-steps li:last-child { margin-bottom: 0; }
  .pwa-steps .ico-inline { font-size: 16px; vertical-align: middle; }

  .pwa-btn {
    display: block; width: 100%;
    background: #99092C; color: #fff;
    border: none; border-radius: 14px;
    padding: 15px; font-size: 16px; font-weight: 700;
    cursor: pointer; text-align: center;
  }
  .pwa-btn:active { background: #50041a; }
  .pwa-skip {
    display: block; text-align: center;
    font-size: 13px; color: #999;
    background: none; border: none;
    cursor: pointer; padding: 12px 0 0;
    width: 100%; text-decoration: underline;
  }
 .loading, .empty { text-align: center; padding: 60px 20px; color: #888; font-size: 14px; }
</style>
</head>
<body>

<div class="header">
  <div class="header-top">
   <img src="logo.png" alt="" class="logo-img" onclick="openAbout()" style="cursor:pointer" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
    <div class="logo-fallback" onclick="openAbout()" style="display:none; cursor:pointer">АВТО<br>ДВ</div>
        <div class="search-wrap">
      <input type="text" id="search" placeholder="Марка, модель...">
      <button type="button" class="search-clear" id="search-clear" onclick="clearSearch()">×</button>
    </div>
  </div>
  <div class="filter-bar">
    <div class="fbtn" id="btn-sort" onclick="openSort()">Параметры</div>
    <div class="fbtn" id="btn-brand" onclick="openBrands()">Марка</div>
    <div class="fbtn" id="btn-price" onclick="openPrice()">Цена</div>
    <div class="fbtn" id="btn-ext" onclick="openExtended()">Расширенный</div>
  </div>
</div>

<div class="count" id="count">Загрузка...</div>
<div class="list" id="app"></div>

<div class="sheet-overlay" id="sheet-overlay" onclick="closeSheet()"></div>
<div class="sheet" id="sheet">
  <div class="sheet-head"><h3 id="sheet-title"></h3><button class="close" onclick="closeSheet()">×</button></div>
  <div class="sheet-body" id="sheet-body"></div>
  <div class="sheet-actions">
    <button class="btn-reset" onclick="resetSheet()">Сбросить</button>
    <button class="btn-apply" onclick="applySheet()">Применить</button>
  </div>
</div>

<div class="ext-modal" id="ext-modal">
  <div class="ext-head"><button class="back" onclick="closeExtended()">←</button><h3>Расширенный поиск</h3></div>
  <div class="ext-body">
    <div class="ext-section">
      <h4>Марка и модель</h4>
      <select class="ext-select" id="ext-brand" onchange="onExtBrandChange()"><option value="">Все марки</option></select>
      <select class="ext-select" id="ext-model"><option value="">Все модели</option></select>
    </div>
    <div class="ext-section"><h4>Год выпуска</h4><div class="year-grid" id="ext-year-grid"></div></div>
    <div class="ext-section">
      <h4>Цена</h4>
      <div class="slider-row">
        <div class="lbl"><span>Показывать до:</span><span class="val" id="ext-price-label">без ограничений</span></div>
        <input type="range" id="ext-price" min="0" max="10000000" step="50000" oninput="onExtPriceChange(this.value)">
      </div>
    </div>
    <div class="ext-section">
      <h4>Пробег</h4>
      <div class="slider-row">
        <div class="lbl"><span>Показывать до:</span><span class="val" id="ext-km-label">без ограничений</span></div>
        <input type="range" id="ext-km" min="0" max="350000" step="5000" oninput="onExtKmChange(this.value)">
      </div>
    </div>
    <div class="ext-section"><h4>Мощность, л.с.</h4>
      <div class="ext-grid">
        <input class="ext-input" id="ext-power-min" type="number" placeholder="от">
        <input class="ext-input" id="ext-power-max" type="number" placeholder="до">
      </div>
    </div>
    <div class="ext-section"><h4>Объём, л</h4><div class="chips-wrap" id="ext-volume-chips"></div></div>
    <div class="ext-section"><h4>Топливо</h4><div class="chips-wrap" id="ext-fuel-chips"></div></div>
    <div class="ext-section"><h4>Коробка</h4><div class="chips-wrap" id="ext-gearbox-chips"></div></div>
    <div class="ext-section"><h4>Привод</h4><div class="chips-wrap" id="ext-drive-chips"></div></div>
    <div class="ext-section"><h4>Тип кузова</h4><div class="chips-wrap" id="ext-body-chips"></div></div>
    <div class="ext-section"><h4>Цвет</h4><div class="chips-wrap" id="ext-color-chips"></div></div>
  </div>
  <div class="ext-actions">
    <button class="btn-reset" onclick="resetExtended()">Сбросить</button>
    <button class="btn-apply" onclick="applyExtended()">Показать</button>
  </div>
</div>

<div id="modal" class="modal">
  <div class="modal-top">
    <button class="back-btn" onclick="closeModal()">←</button>
    <div class="modal-top-title" id="m-top-title"></div>
  </div>
  <div class="gallery-main" id="gallery-main">
    <div class="gallery-track" id="m-track"></div>
    <div class="gallery-counter" id="m-counter"></div>
  </div>
  <div class="gallery-thumbs" id="m-thumbs"></div>
  <div class="modal-body">
    <div class="modal-title" id="m-title"></div>
    <div class="modal-price-label">Цена в Китае</div>
    <div class="modal-price" id="m-price"></div>
    <div class="specs-grid" id="m-specs"></div>
    
    <!-- Аккордеон для описания -->
    <details class="car-description">
        <summary>
            <div class="section-h">Описание и комплектация</div>
        </summary>
        <div class="desc-text" id="m-desc" style="margin-top: 0; padding-bottom: 20px;"></div>
    </details>

    <button class="share-btn" id="m-share" type="button" onclick="shareCard()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="18" cy="5" r="3"/>
        <circle cx="6" cy="12" r="3"/>
        <circle cx="18" cy="19" r="3"/>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
      </svg>
      Поделиться
    </button>
    <a class="cta-wa" id="m-wa" href="#" target="_blank" rel="noopener">
      <svg class="cta-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L0 24l6.33-1.66a11.87 11.87 0 0 0 5.71 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.42-8.42zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c-.01 5.45-4.44 9.9-9.88 9.9zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/>
      </svg>
      <span>Связаться в WhatsApp</span>
    </a>

    <a class="cta-max" id="m-max" href="#" target="_blank" rel="noopener">
      <img src="https://upload.wikimedia.org/wikipedia/commons/1/12/%D0%9B%D0%BE%D0%B3%D0%BE%D1%82%D0%B8%D0%BF_MAX.svg" alt="MAX" class="cta-max-icon">
      <span>Связаться в MAX</span>
    </a>

    <a class="cta-original" id="m-original" href="#" target="_blank" rel="noopener">Оригинал объявления</a>
  </div>
</div>
<div id="about-modal" class="modal">
  <div class="modal-top">
    <button class="back-btn" onclick="closeAbout()">←</button>
    <div class="modal-top-title">О компании</div>
  </div>
  <div class="about-body">
    <div class="about-logo-wrap">
      <img src="logo.png" alt="" class="about-logo-img"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';">
      <div class="about-logo-fallback" style="display:none">АВТО<br>ДВ</div>
    </div>

    <div class="about-title">ООО «АвтоДВ»</div>
    <div class="about-lead">Компания по импорту автомобилей из Азии в Россию.</div>

    <div class="about-block">
      <div class="ico">🔍</div>
      <div class="txt">
        В приложении вы можете самостоятельно выбирать актуальные автомобили, выставленные
        на продажу в Китае, сравнивать модели, характеристики и цены и находить вариант под свои
        требования и бюджет.
      </div>
    </div>

    <div class="about-block">
      <div class="ico">🛡️</div>
      <div class="txt">
        Вы выбираете автомобиль — мы организуем его проверку,
        бронирование и выкуп, логистику, таможенное оформление, подготовку  документов и доставку в Россию.
      </div>
    </div>

    <div class="about-block">
      <div class="ico">🤝</div>
      <div class="txt">
        Вы контролируете выбор — а мы берём на себя всё остальное: <b>от покупки и логистики до официального таможенного оформления в Уссурийске.</b>
      </div>
    </div>

    <a class="about-cta" href="https://avtodvofficial.ru/" target="_blank" rel="noopener">
      Перейти на сайт компании<span class="about-cta-icon">→</span>
    </a>

    <div class="about-footer">
      © АвтоДВ · Импорт автомобилей из Китая<br>
      avtodvofficial.ru
    </div>
  </div>
</div>
 <div class="pwa-overlay" id="pwa-overlay">
  <div class="pwa-card">
    <div class="pwa-icon-wrap">
      <img src="icon-192.png" alt="" class="pwa-icon" onerror="this.style.display='none'">
    </div>
    <div class="pwa-title">Установить АвтоДВ</div>

    <div id="pwa-android-content" style="display:none">
      <div class="pwa-sub">Установите приложение — оно всегда будет под рукой, откроется в один тап.</div>
      <button class="pwa-btn" id="pwa-install-btn" type="button">Установить</button>
      <button class="pwa-skip" id="pwa-later" type="button">Позже</button>
    </div>

    <div id="pwa-ios-content" style="display:none">
      <div class="pwa-sub">Установите на iPhone за 3 шага:</div>
      <div class="pwa-steps">
        <ol>
          <li>Нажмите кнопку <b>«Поделиться»</b> <span class="ico-inline">⎋</span> внизу экрана</li>
          <li>Пролистайте и выберите <b>«На экран «Домой»»</b></li>
          <li>Нажмите <b>«Добавить»</b> в правом верхнем углу</li>
        </ol>
      </div>
      <button class="pwa-skip" id="pwa-continue" type="button">Продолжить в браузере</button>
    </div>
  </div>
</div>
<div class="toast" id="toast"></div>

<script>
  const CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQN1-3b6Tcjq5bzQkyGzoROXeLX9u-9Jr8_HT1K86HNA773B_xbbuRxzTLJ5OXENOOgUQHC2n0IHf2f/pub?gid=0&single=true&output=csv';

  const MANAGER_WA  = '79841567357';
  const MANAGER_MAX = 'https://max.ru/u/f9LHodD0cOIFGRAobCxYyU-v1ySuTJ0WChnGfdrFrueEk2XtwWseE2j9BSA';

  const VOLUME_RANGES = [
    { label: '1,0–1,5', min: 1.0, max: 1.5 },
    { label: '1,5–2,0', min: 1.5, max: 2.0 },
    { label: '2,0–3,0', min: 2.0, max: 3.0 },
    { label: '3,0–4,0', min: 3.0, max: 4.0 }
  ];

  const BODY_LABELS = {
    'SUV': 'Внедорожник', 'sedan': 'Седан', 'hatchback': 'Хэтчбек',
    'MPV': 'Минивэн', 'pickup': 'Пикап', 'wagon': 'Универсал',
    'coupe': 'Купе', 'convertible': 'Кабриолет'
  };

  let CARS = [];
  let FILTERED = [];
  let SORT = 'default';
  let SHEET_TYPE = null;
  let TMP = {};
  
  // Переменные для плавной загрузки
  let VISIBLE_COUNT = 30;
  const LOAD_STEP = 30;

  const F = {
    search: '', brand: '', model: '',
    priceMax: null, kmMax: null,
    powerMin: null, powerMax: null,
    years: new Set(), volumes: new Set(),
    fuels: new Set(), gearboxes: new Set(),
    drives: new Set(), bodies: new Set(), colors: new Set()
  };

  const fmtPrice = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽';
  const fmtKm = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' км';

  function parseCSV(text) {
    const rows = []; let row = [], cell = '', inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i], next = text[i+1];
      if (inQuotes) {
        if (ch === '"' && next === '"') { cell += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else cell += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === ',') { row.push(cell); cell = ''; }
        else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
        else if (ch !== '\r') cell += ch;
      }
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  const esc = s => String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const num = v => parseFloat(String(v||'').replace(/\s/g,'').replace(',','.')) || 0;

  function parseDate(s) {
    if (!s) return 0;
    s = String(s).trim();
    const lower = s.toLowerCase();
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (lower === 'сегодня') return todayStart;
    if (lower === 'вчера') return todayStart - 86400000;
    const daysAgo = lower.match(/^(\d+)\s*дн/);
    if (daysAgo) return todayStart - Number(daysAgo[1]) * 86400000;
    const m1 = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (m1) return new Date(m1[3], m1[2]-1, m1[1]).getTime();
    const m2 = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m2) return new Date(m2[1], m2[2]-1, m2[3]).getTime();
    return 0;
  }

  function fields(car) {
    const priceRaw = num(car[3]);
    return {
      brand: car[0]||'', model: car[1]||'', trim: car[2]||'',
      priceRaw,
      price: priceRaw,
      img: car[17]||car[4]||'',
      year: car[5]||'', km: num(car[6]), url: car[7]||'',
      color: car[8]||'', volume: num(car[9]), volumeStr: car[9]||'',
      power: num(car[10]),
      powerKw: num(car[62]) > 0 ? Math.round(num(car[62])) : Math.round(num(car[10]) * 0.7355),
      gearbox: car[11]||'', fuel: car[12]||'',
      city: car[14]||'', allPhotos: car[55]||'', engine: car[56]||'',
      drive: car[57]||'', desc: car[58]||'', datePub: car[59]||'',
      regDate: car[18]||'',
      body: car[63]||car[64]||''
    };
  }

  function inVolumeRange(vol, idx) {
    const r = VOLUME_RANGES[idx];
    return vol >= r.min && vol < r.max + 0.0001;
  }

  function applyFilters() {
    VISIBLE_COUNT = LOAD_STEP;

    FILTERED = CARS.filter(car => {
      const f = fields(car);
      if (F.search) {
        const h = (f.brand+' '+f.model+' '+f.trim).toLowerCase();
        if (!h.includes(F.search.toLowerCase())) return false;
      }
      if (F.brand && f.brand !== F.brand) return false;
      if (F.model && f.model !== F.model) return false;
      if (F.priceMax != null && f.price > F.priceMax) return false;
      if (F.kmMax != null && f.km > F.kmMax) return false;
      
      if (F.powerMin != null && f.power < F.powerMin) return false;
      if (F.powerMax != null && f.power > F.powerMax) return false;
      
      if (F.years.size && !F.years.has(String(f.year).replace('.0',''))) return false;
      
      if (F.volumes.size) {
        let ok = false;
        for (const idx of F.volumes) if (inVolumeRange(f.volume, idx)) { ok = true; break; }
        if (!ok) return false;
      }
      
      if (F.fuels.size) {
        let fuelStr = String(f.fuel).toLowerCase();
        let ok = false;
        for (const fType of F.fuels) {
            if (fuelStr.includes(fType)) { ok = true; break; }
            if (fType === 'гибрид' && (fuelStr.includes('гибрид') || fuelStr.includes('phev') || fuelStr.includes('hev') || fuelStr.includes('erev'))) { ok = true; break; }
            if (fType === 'электро' && (fuelStr.includes('электро') || fuelStr.includes('ev'))) { ok = true; break; }
        }
        if (!ok) return false;
      }

      if (F.gearboxes.size) {
        let gearStr = String(f.gearbox).toUpperCase();
        let ok = false;
        for (const gType of F.gearboxes) {
            let gUpper = String(gType).toUpperCase();
            if (gUpper === gearStr) { ok = true; break; }
            if (gUpper === 'АТ' && gearStr === 'AT') { ok = true; break; }
            if (gUpper === 'МТ' && gearStr === 'MT') { ok = true; break; }
        }
        if (!ok) return false;
      }

      if (F.drives.size && !F.drives.has(f.drive)) return false;

      if (F.bodies.size) {
        let bodyStr = String(f.body);
        let ok = false;
        for (const bType of F.bodies) {
            if (bType === bodyStr || BODY_LABELS[bType] === bodyStr) { ok = true; break; }
        }
        if (!ok) return false;
      }

      if (F.colors.size && !F.colors.has(f.color)) return false;
      return true;
    });

    if (SORT === 'date-desc') FILTERED.sort((a,b) => parseDate(fields(b).datePub) - parseDate(fields(a).datePub));
    else if (SORT === 'year-desc') FILTERED.sort((a,b) => Number(fields(b).year) - Number(fields(a).year));
    else if (SORT === 'km-asc') FILTERED.sort((a,b) => fields(a).km - fields(b).km);
    else if (SORT === 'price-asc') FILTERED.sort((a,b) => fields(a).price - fields(b).price);
    else if (SORT === 'price-desc') FILTERED.sort((a,b) => fields(b).price - fields(a).price);

    renderList(true);
    updateButtons();
  }

  function renderList(isNew = false) {
    const app = document.getElementById('app');
    document.getElementById('count').textContent = 'Найдено: ' + FILTERED.length;
    
    if (!FILTERED.length) { 
        app.innerHTML = '<div class="empty">Ничего не найдено</div>'; 
        return; 
    }

    if (isNew) {
        app.innerHTML = '';
    }

    const toRender = FILTERED.slice(VISIBLE_COUNT - LOAD_STEP, VISIBLE_COUNT);
    
    if (toRender.length === 0) return;

    const html = toRender.map(car => {
      const f = fields(car);
      const idx = CARS.indexOf(car);
      
      const regYear = f.regDate ? String(f.regDate).split('-')[0] : f.year;

      return `
        <div class="row" onclick="openModal(${idx})">
          <div class="row-img"><img src="${esc(f.img)}" alt="" loading="lazy" onerror="this.style.display='none'"></div>
          <div class="row-body">
            <div>
              <div class="row-title">${esc(f.brand)} ${esc(f.model)} ${esc(f.trim)}</div>
              <div class="row-sub">${esc(regYear)} г. / ${fmtKm(f.km)} / ${esc(f.city)}</div>
            </div>
            <div>
              <div class="row-price-label">Цена в Китае</div>
              <div class="row-price">${fmtPrice(f.price)}</div>
            </div>
          </div>
        </div>`;
    }).join('');

    app.insertAdjacentHTML('beforeend', html);
  }

  function updateButtons() {
    document.getElementById('btn-brand').classList.toggle('active', !!F.brand);
    document.getElementById('btn-price').classList.toggle('active', F.priceMax != null);
    document.getElementById('btn-sort').classList.toggle('active', SORT !== 'default');
    document.getElementById('btn-ext').classList.toggle('active', isExtActive());
  }
  function isExtActive() {
    return F.model || F.years.size || F.volumes.size || F.fuels.size ||
           F.gearboxes.size || F.drives.size || F.bodies.size || F.colors.size ||
           F.powerMin != null || F.powerMax != null || F.kmMax != null;
  }

  function openSheet(title, html) {
    SHEET_TYPE = title;
    document.getElementById('sheet-title').textContent = title;
    document.getElementById('sheet-body').innerHTML = html;
    document.getElementById('sheet').classList.add('open');
    document.getElementById('sheet-overlay').classList.add('open');
  }
  function closeSheet() {
    document.getElementById('sheet').classList.remove('open');
    document.getElementById('sheet-overlay').classList.remove('open');
    SHEET_TYPE = null;
  }

  function openSort() {
    TMP.sort = SORT;
    const opts = [
      ['date-desc','Последние публикации'],
      ['year-desc','Наименьший возраст автомобиля'],
      ['km-asc','Наименьший пробег'],
      ['price-asc','Цена: по возрастанию'],
      ['price-desc','Цена: по убыванию'],
      ['default','По умолчанию']
    ];
    const html = opts.map(([v,l]) => `
      <label class="radio-row ${SORT===v?'selected':''}">
        <input type="radio" name="sort" value="${v}" ${SORT===v?'checked':''} onchange="TMP.sort='${v}'">
        ${l}
      </label>`).join('');
    openSheet('Параметры сортировки', html);
  }

   function openBrands() {
    const counts = {};
    CARS.forEach(c => {
      const b = c[0];
      if (b) counts[b] = (counts[b] || 0) + 1;
    });
    const brands = Object.keys(counts).sort();
    const totalAll = CARS.length;

    const html = `
      <input type="text" id="brand-search" class="brand-search-input"
             placeholder="Поиск марки..." oninput="filterBrandList(this.value)"
             autocomplete="off">
      <div id="brand-list">
        <label class="radio-row ${!F.brand?'selected':''}" data-brand="">
          <input type="radio" name="brand" value="" ${!F.brand?'checked':''}>
          Все марки<span class="brand-count">(${totalAll})</span>
        </label>
        ${brands.map(b => `
          <label class="radio-row ${F.brand===b?'selected':''}" data-brand="${esc(b.toLowerCase())}">
            <input type="radio" name="brand" value="${esc(b)}" ${F.brand===b?'checked':''}>
            ${esc(b)}<span class="brand-count">(${counts[b]})</span>
          </label>`).join('')}
      </div>`;
    openSheet('Марка', html);

    setTimeout(() => {
      const inp = document.getElementById('brand-search');
      if (inp) inp.focus();
    }, 300);
  }

  function filterBrandList(q) {
    q = String(q || '').toLowerCase().trim();
    document.querySelectorAll('#brand-list .radio-row').forEach(row => {
      const name = row.dataset.brand || ''; 
      row.style.display = (!q || name.includes(q)) ? '' : 'none';
    });
  }

  function openPrice() {
    const maxPrice = Math.max(...CARS.map(c => fields(c).price), 1000000);
    const max = Math.ceil(maxPrice / 100000) * 100000;
    const cur = F.priceMax || max;
    const html = `
      <div class="slider-row">
        <div class="lbl"><span>Показывать до:</span><span class="val" id="price-label">${F.priceMax ? fmtPrice(F.priceMax) : 'без ограничений'}</span></div>
        <input type="range" id="price-slider" min="0" max="${max}" step="50000" value="${cur}" oninput="onPriceInput(this.value)">
      </div>`;
    TMP.priceMax = F.priceMax;
    openSheet('Цена', html);
  }
  function onPriceInput(val) {
    val = Number(val);
    const max = Number(document.getElementById('price-slider').max);
    if (val >= max) { TMP.priceMax = null; document.getElementById('price-label').textContent = 'без ограничений'; }
    else { TMP.priceMax = val; document.getElementById('price-label').textContent = fmtPrice(val); }
  }

  function resetSheet() {
    if (SHEET_TYPE === 'Параметры сортировки') { SORT = 'default'; closeSheet(); applyFilters(); }
    else if (SHEET_TYPE === 'Марка') { F.brand = ''; closeSheet(); applyFilters(); }
    else if (SHEET_TYPE === 'Цена') { F.priceMax = null; closeSheet(); applyFilters(); }
  }
  function applySheet() {
    if (SHEET_TYPE === 'Параметры сортировки') SORT = TMP.sort;
    else if (SHEET_TYPE === 'Марка') {
      const sel = document.querySelector('#sheet-body input[name="brand"]:checked');
      F.brand = sel ? sel.value : '';
    }
    else if (SHEET_TYPE === 'Цена') F.priceMax = TMP.priceMax;
    closeSheet();
    applyFilters();
  }

  function openExtended() {
    const brandSel = document.getElementById('ext-brand');
    const brands = [...new Set(CARS.map(c => c[0]).filter(Boolean))].sort();
    brandSel.innerHTML = '<option value="">Все марки</option>' +
      brands.map(b => `<option value="${esc(b)}" ${F.brand===b?'selected':''}>${esc(b)}</option>`).join('');
    onExtBrandChange();

    const years = [...new Set(CARS.map(c => String(fields(c).year).replace('.0','')).filter(Boolean))].sort((a,b)=>b-a);
    document.getElementById('ext-year-grid').innerHTML = years.map(y => `
      <div class="year-cell ${F.years.has(y)?'active':''}" onclick="toggleYear(this,'${y}')">${y}</div>
    `).join('');

    const maxPrice = Math.max(...CARS.map(c => fields(c).price), 1000000);
    const max = Math.ceil(maxPrice / 100000) * 100000;
    document.getElementById('ext-price').max = max;
    document.getElementById('ext-price').value = F.priceMax || max;
    document.getElementById('ext-price-label').textContent = F.priceMax ? fmtPrice(F.priceMax) : 'без ограничений';

    document.getElementById('ext-km').value = F.kmMax || 350000;
    document.getElementById('ext-km-label').textContent = F.kmMax ? fmtKm(F.kmMax) : 'без ограничений';

    document.getElementById('ext-power-min').value = F.powerMin || '';
    document.getElementById('ext-power-max').value = F.powerMax || '';

    renderChips('ext-volume-chips', 'volumes', VOLUME_RANGES.map((r,i)=>({v:i,l:r.label})));
    renderChips('ext-fuel-chips', 'fuels', ['бензин','дизель','электро','гибрид'].map(v=>({v,l:v})));
    renderChips('ext-gearbox-chips', 'gearboxes', ['AT','MT','CVT','DCT'].map(v=>({v,l:v})));
    
    const PRESET_DRIVES = ['Передний привод','Задний привод','Полный привод'];
    const drivesSet = new Set([...PRESET_DRIVES, ...CARS.map(c=>fields(c).drive).filter(Boolean)]);
    renderChips('ext-drive-chips', 'drives', [...drivesSet].map(v=>({v,l:v})));

    const PRESET_BODIES = ['SUV','sedan','hatchback','MPV','pickup','wagon','coupe','convertible'];
    const uniqueBodiesMap = new Map();
    PRESET_BODIES.forEach(b => uniqueBodiesMap.set(BODY_LABELS[b] || b, b));
    CARS.forEach(c => {
        let b = fields(c).body;
        if (!b) return;
        let label = BODY_LABELS[b] || b;
        if (!uniqueBodiesMap.has(label)) {
            uniqueBodiesMap.set(label, b);
        }
    });
    renderChips('ext-body-chips', 'bodies', [...uniqueBodiesMap.entries()].map(([label, value]) => ({ v: value, l: label })));

    const PRESET_COLORS = ['Белый','Черный','Серый','Серебристый','Синий','Красный','Оранжевый','Зелёный','Коричневый','Голубой','Желтый','Бежевый'];
    const colorsSet = new Set([...PRESET_COLORS, ...CARS.map(c=>fields(c).color).filter(Boolean)]);
    renderChips('ext-color-chips', 'colors', [...colorsSet].sort().slice(0,25).map(v=>({v,l:v})));

    document.getElementById('ext-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function renderChips(containerId, key, items) {
    const cont = document.getElementById(containerId);
    if (!cont) return;
    cont.innerHTML = items.map(({v,l}) => `
      <div class="chip-toggle ${F[key].has(v)?'active':''}" onclick="toggleChip(this,'${key}','${typeof v==='string'?esc(v):v}')">${esc(l)}</div>
    `).join('');
  }

  function toggleChip(el, key, value) {
    const v = (key === 'volumes') ? Number(value) : value;
    if (F[key].has(v)) { F[key].delete(v); el.classList.remove('active'); }
    else { F[key].add(v); el.classList.add('active'); }
  }

  function toggleYear(el, y) {
    if (F.years.has(y)) { F.years.delete(y); el.classList.remove('active'); }
    else { F.years.add(y); el.classList.add('active'); }
  }

  function onExtBrandChange() {
    const brand = document.getElementById('ext-brand').value;
    const modelSel = document.getElementById('ext-model');
    if (!brand) { modelSel.innerHTML = '<option value="">Все модели</option>'; return; }
    const models = [...new Set(CARS.filter(c => c[0] === brand).map(c => c[1]).filter(Boolean))].sort();
    modelSel.innerHTML = '<option value="">Все модели</option>' +
      models.map(m => `<option value="${esc(m)}" ${F.model===m?'selected':''}>${esc(m)}</option>`).join('');
  }

  function onExtPriceChange(v) {
    v = Number(v); const max = Number(document.getElementById('ext-price').max);
    F.priceMax = (v >= max) ? null : v;
    document.getElementById('ext-price-label').textContent = F.priceMax ? fmtPrice(v) : 'без ограничений';
  }
  function onExtKmChange(v) {
    v = Number(v);
    F.kmMax = (v >= 350000) ? null : v;
    document.getElementById('ext-km-label').textContent = F.kmMax ? fmtKm(v) : 'без ограничений';
  }

  function resetExtended() {
    F.brand = ''; F.model = '';
    F.years.clear(); F.volumes.clear(); F.fuels.clear();
    F.gearboxes.clear(); F.drives.clear(); F.bodies.clear(); F.colors.clear();
    F.priceMax = null; F.kmMax = null; F.powerMin = null; F.powerMax = null;
    document.querySelectorAll('#ext-modal .year-cell').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('#ext-modal .chip-toggle').forEach(c => c.classList.remove('active'));
    document.getElementById('ext-brand').value = '';
    document.getElementById('ext-model').innerHTML = '<option value="">Все модели</option>';
    document.getElementById('ext-power-min').value = '';
    document.getElementById('ext-power-max').value = '';
    document.getElementById('ext-price').value = document.getElementById('ext-price').max;
    document.getElementById('ext-price-label').textContent = 'без ограничений';
    document.getElementById('ext-km').value = 350000;
    document.getElementById('ext-km-label').textContent = 'без ограничений';
  }

  function applyExtended() {
    F.brand = document.getElementById('ext-brand').value;
    F.model = document.getElementById('ext-model').value;
    F.powerMin = document.getElementById('ext-power-min').value ? Number(document.getElementById('ext-power-min').value) : null;
    F.powerMax = document.getElementById('ext-power-max').value ? Number(document.getElementById('ext-power-max').value) : null;
    closeExtended();
    applyFilters();
  }

  function closeExtended() {
    document.getElementById('ext-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  function resetGalleryZoom() {
    document.querySelectorAll('#m-track img').forEach(img => {
      img.style.transition = 'none';
      img.style.transform = '';
      img.style.transformOrigin = '';
      img.dataset.scale = '1';
      img.dataset.tx = '0';
      img.dataset.ty = '0';
    });
  }

  function goToPhoto(idx) {
    const track = document.getElementById('m-track');
    const photos = window.__galleryPhotos || [];
    if (!track || idx < 0 || idx >= photos.length) return;
    resetGalleryZoom();
    window.__galleryIdx = idx;
    track.style.transform = `translateX(-${idx * 100}%)`;
    document.querySelectorAll('#m-thumbs img').forEach((i, k) => {
      i.classList.toggle('active', k === idx);
    });
    const counter = document.getElementById('m-counter');
    if (counter) counter.textContent = photos.length > 1 ? `${idx+1} / ${photos.length}` : '';
    const activeThumb = document.querySelector('#m-thumbs img.active');
    if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function initGalleryTouch() {
    const el = document.getElementById('gallery-main');
    if (!el || el.dataset.touchInit) return;
    el.dataset.touchInit = '1';

    let startX = 0, startY = 0;
    let isDragging = false, isHorizontal = null;
    let pinchMode = false, startDist = 0, startScale = 1;
    let panMode = false, panStartX = 0, panStartY = 0, panTx = 0, panTy = 0;
    let lastTapTime = 0;

    const getImg = () => {
      const idx = window.__galleryIdx || 0;
      return document.querySelector(`#m-track img[data-idx="${idx}"]`);
    };
    const getScale = img => parseFloat(img?.dataset.scale || '1');
    const getTx = img => parseFloat(img?.dataset.tx || '0');
    const getTy = img => parseFloat(img?.dataset.ty || '0');
    const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);

    const setTransform = (img, scale, tx, ty, animate) => {
      img.style.transition = animate ? 'transform .2s ease-out' : 'none';
      if (scale === 1 && tx === 0 && ty === 0) img.style.transform = '';
      else img.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      img.dataset.scale = String(scale);
      img.dataset.tx = String(tx);
      img.dataset.ty = String(ty);
    };

    el.addEventListener('touchstart', e => {
      if (e.touches.length === 2) {
        pinchMode = true; isDragging = false; panMode = false;
        const img = getImg(); if (!img) return;
        startDist = dist(e.touches[0], e.touches[1]);
        startScale = getScale(img);
        const rect = el.getBoundingClientRect();
        const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
        const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
        img.style.transformOrigin = `${cx}px ${cy}px`;
        img.style.transition = 'none';
        return;
      }
      if (e.touches.length === 1) {
        const img = getImg();
        const scale = getScale(img);
        if (scale > 1) {
          panMode = true;
          panStartX = e.touches[0].clientX;
          panStartY = e.touches[0].clientY;
          panTx = getTx(img); panTy = getTy(img);
          return;
        }
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = true; isHorizontal = null;
      }
    }, { passive: true });

    el.addEventListener('touchmove', e => {
      if (pinchMode && e.touches.length === 2) {
        e.preventDefault();
        const img = getImg(); if (!img) return;
        const d = dist(e.touches[0], e.touches[1]);
        let ns = startScale * (d / startDist);
        // Ограничили максимальный зум до 2.5 вместо 5, чтобы спасти память
        ns = Math.max(1, Math.min(2.5, ns));
        setTransform(img, ns, getTx(img), getTy(img), false);
        return;
      }
      if (panMode && e.touches.length === 1) {
        e.preventDefault();
        const img = getImg(); if (!img) return;
        const dx = e.touches[0].clientX - panStartX;
        const dy = e.touches[0].clientY - panStartY;
        setTransform(img, getScale(img), panTx + dx, panTy + dy, false);
        return;
      }
      if (isDragging && e.touches.length === 1) {
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (isHorizontal === null) isHorizontal = Math.abs(dx) > Math.abs(dy);
        if (isHorizontal) e.preventDefault();
      }
    }, { passive: false });

    const finish = e => {
      if (pinchMode) {
        if (e.touches.length >= 2) return;
        pinchMode = false;
        const img = getImg(); if (!img) return;
        const scale = getScale(img);
        if (scale < 1.05) setTransform(img, 1, 0, 0, true);
        else if (e.touches.length === 1) {
          panMode = true;
          panStartX = e.touches[0].clientX;
          panStartY = e.touches[0].clientY;
          panTx = getTx(img); panTy = getTy(img);
        }
        return;
      }
      if (panMode) { if (e.touches.length > 0) return; panMode = false; return; }
      if (!isDragging) return;
      if (e.touches.length > 0) return;
      isDragging = false;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
        const now = Date.now();
        if (now - lastTapTime < 300) {
          const img = getImg();
          if (img) {
            const rect = el.getBoundingClientRect();
            const cx = touch.clientX - rect.left;
            const cy = touch.clientY - rect.top;
            img.style.transformOrigin = `${cx}px ${cy}px`;
            setTransform(img, 2.5, 0, 0, true);
          }
          lastTapTime = 0;
          return;
        }
        lastTapTime = now;
        return;
      }
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      const idx = window.__galleryIdx || 0;
      if (dx < 0) goToPhoto(idx + 1); else goToPhoto(idx - 1);
    };

    el.addEventListener('touchend', finish, { passive: true });
    el.addEventListener('touchcancel', finish, { passive: true });
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function buildInquiryText(f) {
    return `Здравствуйте! Интересует ${f.brand} ${f.model} ${f.year} г., ${f.trim}.\n` +
           `Цена (в Китае): ${fmtPrice(f.price)}\nГород: ${f.city}\nСсылка: ${f.url}`;
  }

  function openModal(idx) {
    window.__currentCarIdx = idx;
    const f = fields(CARS[idx]);
    
    const regYear = f.regDate ? String(f.regDate).split('-')[0] : f.year;

    const descBlock = document.querySelector('.car-description');
    if (descBlock) descBlock.removeAttribute('open');

    document.getElementById('m-top-title').textContent = f.brand + ' ' + f.model;
    document.getElementById('m-title').textContent = f.brand + ' ' + f.model + (f.trim ? ' ' + f.trim : '');
    
    document.getElementById('m-price').textContent = fmtPrice(f.price);
    document.getElementById('m-desc').textContent = f.desc || '—';
    document.getElementById('m-original').href = f.url || '#';

    const inquiryText = buildInquiryText(f);

    document.getElementById('m-wa').href =
      `https://wa.me/${MANAGER_WA}?text=${encodeURIComponent(inquiryText)}`;

    const maxLink = document.getElementById('m-max');
    maxLink.href = MANAGER_MAX;
    maxLink.onclick = () => {
      const write = navigator.clipboard && navigator.clipboard.writeText
        ? navigator.clipboard.writeText(inquiryText)
        : Promise.reject();
      write.then(() => showToast('Текст скопирован — вставьте в чат MAX'))
           .catch(() => showToast('Открываем MAX…'));
    };

    const specs = [
      ['Год', regYear], 
      ['Пробег', f.km ? fmtKm(f.km) : '—'],
      ['Объём', f.volumeStr ? f.volumeStr + ' л' : '—'],
      ['Мощность', f.power ? `${f.power} л.с. / ${f.powerKw} кВт` : '—'],
      ['Коробка', f.gearbox || '—'],
      ['Привод', f.drive || '—'],
      ['Топливо', f.fuel || '—'],
      ['Кузов', BODY_LABELS[f.body] || f.body || '—'],
      ['Цвет', f.color || '—'],
      ['Город', f.city || '—']
    ];
    document.getElementById('m-specs').innerHTML = specs.map(([l,v]) =>
      `<div class="spec-box"><div class="lbl">${esc(l)}</div><div class="val">${esc(v)}</div></div>`
    ).join('');

    const rawPhotos = (f.allPhotos || '').split(',').map(s => s.trim()).filter(Boolean);
    
    // Основные фото - 1000px для галереи
    const photos = rawPhotos.map(url => {
      if (url.includes('autoimg.cn') && !url.includes('wsrv.nl')) {
        return 'https://wsrv.nl/?url=' + encodeURIComponent(url) + '&w=1000&output=webp';
      }
      if (url.includes('wsrv.nl')) {
        return url + '&w=1000&output=webp';
      }
      return url;
    });
    
    if (photos.length === 0 && f.img) photos.push(f.img);

    // ИЗМЕНЕНИЕ: Миниатюры - 150px. Это в 40 раз меньше веса!
    const thumbPhotos = rawPhotos.map(url => {
      if (url.includes('autoimg.cn') && !url.includes('wsrv.nl')) {
        return 'https://wsrv.nl/?url=' + encodeURIComponent(url) + '&w=150&output=webp';
      }
      if (url.includes('wsrv.nl')) {
        return url + '&w=150&output=webp';
      }
      return url;
    });
    if (thumbPhotos.length === 0 && f.img) thumbPhotos.push(f.img);

    const track = document.getElementById('m-track');
    track.innerHTML = photos.map((p,i) =>
      `<img src="${esc(p)}" data-idx="${i}" data-scale="1" data-tx="0" data-ty="0" loading="lazy" decoding="async" onerror="this.style.display='none'">`
    ).join('');
    track.style.transform = 'translateX(0)';
    window.__galleryIdx = 0;
    window.__galleryPhotos = photos;

    const counter = document.getElementById('m-counter');
    counter.textContent = photos.length > 1 ? `1 / ${photos.length}` : '';

    document.getElementById('m-thumbs').innerHTML = thumbPhotos.map((p,i) =>
      `<img src="${esc(p)}" class="${i===0?'active':''}" data-idx="${i}" loading="lazy" decoding="async" onerror="this.style.display='none'">`
    ).join('');

    document.querySelectorAll('#m-thumbs img').forEach(img => {
      img.addEventListener('click', () => goToPhoto(Number(img.dataset.idx)));
    });

    initGalleryTouch();

    document.getElementById('modal').classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('modal').scrollTop = 0;
  }

  function closeModal() {
    document.getElementById('modal').classList.remove('open');
    document.body.style.overflow = '';
    const track = document.getElementById('m-track');
    if (track) track.innerHTML = '';
    const thumbs = document.getElementById('m-thumbs');
    if (thumbs) thumbs.innerHTML = '';
    window.__galleryPhotos = null;
  }
   function openAbout() {
    const m = document.getElementById('about-modal');
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
    m.scrollTop = 0;
  }
  function closeAbout() {
    document.getElementById('about-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

    document.getElementById('search').addEventListener('input', e => {
    F.search = e.target.value;
    document.getElementById('search-clear').classList.toggle('show', !!F.search);
    applyFilters();
  });

  function clearSearch() {
    const inp = document.getElementById('search');
    inp.value = '';
    F.search = '';
    document.getElementById('search-clear').classList.remove('show');
    applyFilters();
  }

  function shareCard() {
    const f = fields(CARS[window.__currentCarIdx]);
    
    const pwaUrl = window.location.origin + window.location.pathname + '?car=' + encodeURIComponent(f.url);
    
    const text = `Смотрите какое авто нашел: ${f.brand} ${f.model} ${f.year} г., ${f.trim}\n` +
                 `${fmtKm(f.km)}, ${f.city}\n` +
                 `Цена: ${fmtPrice(f.price)}\n\n` +
                 `Открыть в приложении АвтоДВ: ${pwaUrl}`;

    if (navigator.share) {
      navigator.share({
        title: `${f.brand} ${f.model} ${f.year}`,
        text: text,
        url: pwaUrl
      }).catch(() => { });
      return;
    }

    const write = navigator.clipboard && navigator.clipboard.writeText
      ? navigator.clipboard.writeText(text)
      : Promise.reject();
    write.then(() => showToast('Скопировано — вставьте в чат'))
         .catch(() => showToast('Не удалось скопировать'));
  }

  let deferredInstall = null;

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
           window.navigator.standalone === true;
  }

  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  }

  function showPwaPopup() {
    if (isStandalone()) return;                       
    
    const overlay = document.getElementById('pwa-overlay');
    const androidBlock = document.getElementById('pwa-android-content');
    const iosBlock = document.getElementById('pwa-ios-content');

    if (deferredInstall) {
      androidBlock.style.display = '';
      iosBlock.style.display = 'none';
      overlay.classList.add('show');
    } else if (isIOS()) {
      androidBlock.style.display = 'none';
      iosBlock.style.display = '';
      overlay.classList.add('show');
    } else {
      return;
    }
  }

  function closePwaPopup(dismissForSession) {
    document.getElementById('pwa-overlay').classList.remove('show');
    if (dismissForSession) {
      setTimeout(showPwaPopup, 30000);
    }
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstall = e;
  });

  window.addEventListener('appinstalled', () => {
    closePwaPopup(false);
  });

  window.addEventListener('load', () => {
    const installBtn = document.getElementById('pwa-install-btn');
    if (installBtn) installBtn.addEventListener('click', async () => {
      if (!deferredInstall) return;
      deferredInstall.prompt();
      const { outcome } = await deferredInstall.userChoice;
      deferredInstall = null;
      if (outcome === 'accepted') {
        closePwaPopup(false);
      }
    });

    const laterBtn = document.getElementById('pwa-later');
    if (laterBtn) laterBtn.addEventListener('click', () => closePwaPopup(true));

    const contBtn = document.getElementById('pwa-continue');
    if (contBtn) contBtn.addEventListener('click', () => closePwaPopup(true));

    setTimeout(showPwaPopup, 30000);
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        // Убрали принудительную перезагрузку при обновлении, чтобы не было "прыжков"
        reg.onupdatefound = () => {
          console.log('Service Worker: обнаружено обновление');
        };
      }).catch(err => {
        console.warn('SW не зарегистрирован:', err);
      });
    });
  }

  (async () => {
    document.getElementById('count').textContent = 'Загрузка данных...';
    try {
      const res = await fetch(CSV_URL);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const text = await res.text();
      CARS = parseCSV(text).slice(1).filter(r => r[0] && r[1]);
      applyFilters();

      const urlParams = new URLSearchParams(window.location.search);
      const sharedCarUrl = urlParams.get('car');
      
      if (sharedCarUrl) {
        const idx = CARS.findIndex(c => fields(c).url === sharedCarUrl);
        if (idx !== -1) {
          setTimeout(() => openModal(idx), 500); 
        }
      }
    } catch (e) {
      document.getElementById('app').innerHTML = '<div class="empty">Ошибка загрузки: ' + esc(e.message) + '</div>';
    }
  })();

  // ─── БЕСКОНЕЧНЫЙ СКРОЛЛ (БЕЗ ОГРАНИЧЕНИЙ, ЛИСТАЙТЕ СКОЛЬКО УГОДНО) ──────────────────────────
  window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 400) {
        if (VISIBLE_COUNT < FILTERED.length) {
          VISIBLE_COUNT += LOAD_STEP;
          renderList(false);
        }
      }
    }
  });

  let touchStartY = 0;
  let touchEndY = 0;

  document.addEventListener('touchstart', e => {
      if (window.scrollY <= 0) {
          touchStartY = e.changedTouches[0].screenY;
      } else {
          touchStartY = -1; 
      }
  }, { passive: true });

  document.addEventListener('touchend', e => {
      if (touchStartY === -1) return;
      touchEndY = e.changedTouches[0].screenY;
      
      if (touchEndY - touchStartY > 120 && window.scrollY <= 0) {
          refreshData();
      }
  }, { passive: true });

  async function refreshData() {
      showToast('Обновление данных...');
      try {
          const res = await fetch(CSV_URL + '&t=' + Date.now());
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const text = await res.text();
          CARS = parseCSV(text).slice(1).filter(r => r[0] && r[1]);
          applyFilters();
          showToast('Данные обновлены');
      } catch (e) {
          showToast('Ошибка обновления');
      }
  }

</script>
</body>
</html>
