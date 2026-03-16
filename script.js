// --- 预设数据中心 ---
const advancedPresets = {
    ticket: {
        css: `.page-content { padding-bottom: 140px !important; padding-left: 20px !important; padding-right: 20px !important; } .text-flow { text-align-last: left !important; text-justify: auto !important; color: var(--ink-color) !important; font-family: "Courier New", "Courier", monospace; } .text-flow p { margin-bottom: 0; padding-bottom: 0.8em; } .art-page { background-color: transparent !important; background-image: radial-gradient(circle, transparent 0%, transparent 6px, var(--paper-bg) 7px, var(--paper-bg) 100%) !important; background-size: 20px 20px !important; background-position: -10px -10px !important; box-shadow: inset 0 0 0 1000px var(--paper-bg) !important; border-top: 2px dashed rgba(128,128,128,0.3) !important; border-bottom: 2px dashed rgba(128,128,128,0.3) !important; border-left: none !important; border-right: none !important; border-radius: 0 !important; padding: 15px 0 !important; margin: 20px auto !important; filter: none !important; } .header-section { border-bottom: 2px dashed var(--ink-color) !important; padding-bottom: 20px; margin-bottom: 25px; text-align: center; } .main-title { color: var(--ink-color) !important; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; font-size: 22px; margin-top: 5px; } .chapter-mark { border: 3px double var(--ink-color) !important; border-radius: 50px; width: auto !important; height: auto !important; display: inline-block; padding: 4px 24px !important; margin: 0 auto 10px auto; color: var(--ink-color) !important; background: transparent; font-family: "Courier New", monospace; font-weight: bold; font-size: 13px; letter-spacing: 3px; text-transform: uppercase; transform: rotate(-2deg); opacity: 0.8; } .footer-section { color: var(--ink-color) !important; border-top: none !important; opacity: 0.85 !important; display: flex !important; flex-direction: column !important; justify-content: flex-end !important; align-items: center !important; bottom: 20px !important; height: auto !important; padding: 0 !important; } .footer-section::before { content: ""; display: block; width: 80%; height: 40px; background: repeating-linear-gradient( 90deg, var(--ink-color), var(--ink-color) 2px, transparent 2px, transparent 5px, var(--ink-color) 7px ) !important; opacity: 0.6; margin-bottom: 8px; } .separator { display: none !important; } .running-header { display: none !important; }`,
        js: `reRenderPages(); setTimeout(() => { const footers = document.querySelectorAll('.footer-section'); const style = getComputedStyle(document.documentElement); const inkColor = style.getPropertyValue('--ink-color').trim(); footers.forEach(el => { const randomNo = Math.floor(Math.random() * 900000) + 100000; el.innerHTML = \`<span style="font-family: 'Courier New', monospace; font-size: 14px; font-weight: bold; letter-spacing: 4px; color: \${inkColor};">NO. \${randomNo}</span>\`; }); document.querySelector('.btn-run').innerHTML = "✅ 银票存根 (双线胶囊版)"; }, 200);`
    },
    social: {
        css: `.text-flow { text-align-last: left !important; text-justify: auto !important; } .text-flow p { margin-bottom: 1.2em; padding-bottom: 0.5em; } .art-page { border-radius: 24px; box-shadow: 0 20px 60px -10px rgba(0,0,0,0.15); border: 1px solid rgba(0,0,0,0.05); overflow: visible; } .page-content::before { content: "“"; position: absolute; top: 40px; left: 30px; font-size: 120px; font-family: serif; color: var(--ink-color); opacity: 0.1; line-height: 1; pointer-events: none; } .header-section { text-align: left; margin-bottom: 40px; padding-left: 10px; border-left: 4px solid var(--ink-color); } .main-title { font-size: 28px; font-weight: bold; opacity: 0.9; } .chapter-mark { font-size: 11px; opacity: 0.5; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 1px; } .separator { display: none; } .running-header { display: none; } .footer-section { border-top: 1px solid rgba(0,0,0,0.05); padding-top: 15px; opacity: 0.5; }`,
        js: `reRenderPages(); setTimeout(() => { const footers = document.querySelectorAll('.footer-section'); const color = getComputedStyle(document.documentElement).getPropertyValue('--ink-color').trim(); footers.forEach(footer => { const icons = document.createElement('div'); icons.innerHTML = \`<span style="font-family: Arial, sans-serif;">♥ &nbsp; ● &nbsp; ➤</span>\`; icons.style.cssText = \`font-size: 16px; letter-spacing: 2px; opacity: 0.8; color: \${color}; flex: 1; text-align: center; cursor: default;\`; if(footer.children.length >= 2) { footer.insertBefore(icons, footer.children[1]); } else { footer.appendChild(icons); } }); document.querySelector('.btn-run').innerHTML = "✅ 社交名片已应用"; }, 100);`
    },
    letter: {
        css: `.text-flow { text-align-last: auto !important; text-justify: auto !important; } .art-page { border: 1px solid var(--ink-color); outline: 2px solid var(--ink-color); outline-offset: -12px; border-radius: 4px; } .header-section { padding-top: 20px; border-bottom: 1px solid rgba(128,128,128, 0.2); padding-bottom: 30px; margin-bottom: 30px; } .main-title { font-weight: normal; letter-spacing: 5px; } .author-name { font-style: italic; opacity: 0.6; } .separator { width: auto; height: auto; background: none; } .separator::after { content: "✦"; font-size: 20px; color: var(--ink-color); opacity: 0.4; } .page-content { padding: 100px 45px 90px 45px !important; }`,
        js: `reRenderPages(); setTimeout(() => { document.querySelectorAll('.footer-section span:last-child').forEach(el => { if(!el.innerText.includes('[')) { el.innerText = \`[ \${el.innerText} ]\`; } el.style.fontFamily = "Courier New, monospace"; el.style.opacity = "0.8"; }); document.querySelector('.btn-run').innerHTML = "✅ 见信如晤已应用"; }, 200);`
    },
    data: {
        css: `.text-flow { text-align-last: left !important; text-justify: auto !important; line-height: 1.9 !important; } .text-flow p { padding-bottom: 0.6em; margin-bottom: 0.8em; } .art-page { background-color: var(--paper-bg) !important; border-top: 6px solid var(--ink-color) !important; border-left: none !important; border-right: none !important; border-bottom: 1px solid rgba(0,0,0,0.05) !important; box-shadow: 0 10px 40px -10px rgba(0,0,0,0.1) !important; border-radius: 0 !important; margin: 20px; overflow: hidden !important; } .header-section { text-align: left; margin-top: 40px; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 1px solid var(--ink-color); } .main-title { font-size: 26px; font-weight: 800; letter-spacing: -1px; line-height: 1.2; } .chapter-mark { background: var(--ink-color); color: var(--paper-bg); display: inline-block; padding: 3px 8px; font-size: 11px; font-weight: bold; border-radius: 2px; margin-bottom: 10px; } .footer-section { border: none !important; font-family: sans-serif; font-weight: bold; font-size: 11px; bottom: 25px !important; opacity: 0.8 !important; } .separator { display: none !important; } .running-header { display: none !important; }`,
        js: `reRenderPages(); setTimeout(() => { const pages = document.querySelectorAll('.art-page'); const style = getComputedStyle(document.documentElement); const inkColor = style.getPropertyValue('--ink-color').trim(); const rawText = document.getElementById('inputText').value; const charCount = rawText.replace(/\\s+/g, '').length; const readTime = Math.ceil(charCount / 400); pages.forEach((page, index) => { const progress = ((index + 1) / pages.length) * 100; const progressBar = document.createElement('div'); progressBar.style.cssText = \`position: absolute; bottom: 0; left: 0; height: 6px; width: \${progress}%; background-color: \${inkColor}; opacity: 0.3; z-index: 10;\`; page.appendChild(progressBar); if (index === 0) { const infoCard = document.createElement('div'); infoCard.innerHTML = \`<div style="display:flex; align-items:center; gap:15px;"><div><div style="font-size:10px; opacity:0.6; text-transform:uppercase;">Words</div><div style="font-size:16px; font-weight:bold;">\${charCount.toLocaleString()}</div></div><div style="width:1px; height:20px; background:\${inkColor}; opacity:0.2;"></div><div><div style="font-size:10px; opacity:0.6; text-transform:uppercase;">Time</div><div style="font-size:16px; font-weight:bold;">\${readTime} <span style="font-size:10px">MIN</span></div></div></div>\`; infoCard.style.cssText = \`position: absolute; top: 25px; right: 25px; padding: 10px 15px; border: 1px solid \${inkColor}; border-radius: 6px; color: \${inkColor}; font-family: Arial, sans-serif; background-color: rgba(255,255,255,0.05); backdrop-filter: blur(2px);\`; page.appendChild(infoCard); } if (index === pages.length - 1) { const endMark = document.createElement('div'); endMark.innerHTML = "✔ READ COMPLETE"; endMark.style.cssText = \`position: absolute; bottom: 80px; left: 50%; transform: translateX(-50%); font-size: 12px; font-weight: bold; letter-spacing: 2px; color: \${inkColor}; border: 1px solid \${inkColor}; padding: 5px 15px; border-radius: 20px; opacity: 0.6;\`; page.appendChild(endMark); } }); document.querySelector('.btn-run').innerHTML = "✅ 核心看板已生成"; }, 200);`
    },
    tech: {
        css: `.text-flow { text-align-last: left !important; text-justify: auto !important; } .text-flow p { padding-bottom: 1em; } .art-page { border: 1px solid rgba(255,255,255,0.1); box-shadow: none !important; background-color: var(--paper-bg) !important; position: relative; } .art-page::before, .art-page::after { content: ''; position: absolute; width: 40px; height: 40px; border: 3px solid var(--ink-color); transition: all 0.3s; } .art-page::before { top: 20px; left: 20px; border-right: none; border-bottom: none; } .page-content::before, .page-content::after { content: ''; position: absolute; width: 40px; height: 40px; border: 3px solid var(--ink-color); bottom: 20px; } .page-content::before { left: 20px; border-right: none; border-top: none; } .page-content::after { right: 20px; border-left: none; border-top: none; } .art-page::after { top: 20px; right: 20px; border-left: none; border-bottom: none; } .header-section { border-bottom: 1px solid var(--ink-color); position: relative; } .header-section::after { content: ''; position: absolute; bottom: -3px; right: 0; width: 30%; height: 5px; background: var(--ink-color); } .main-title { font-weight: lighter; letter-spacing: 2px; } .running-header { display: none; }`,
        js: `reRenderPages(); setTimeout(() => { const pages = document.querySelectorAll('.art-page'); const color = getComputedStyle(document.documentElement).getPropertyValue('--ink-color').trim(); pages.forEach(page => { const decor = document.createElement('div'); decor.innerHTML = \`SYS.OPT<br>V.9.0<br>---<br>X:\${Math.floor(Math.random()*99)}<br>Y:\${Math.floor(Math.random()*99)}\`; decor.style.cssText = \`position: absolute; top: 150px; right: 15px; font-size: 8px; line-height: 1.5; color: \${color}; opacity: 0.6; text-align: right; font-family: monospace; border-right: 1px solid \${color}; padding-right: 5px; pointer-events: none;\`; page.appendChild(decor); }); document.querySelector('.btn-run').innerHTML = "✅ 未来视界已应用"; }, 100);`
    },
    journal: {
        css: `.text-flow { text-align-last: left !important; text-justify: auto !important; line-height: 2.0 !important; line-break: strict; word-break: normal; } .text-flow p { padding-bottom: 0.8em; text-indent: 0 !important; margin-bottom: 1.5em; } #pagesContainer .art-page:first-child .text-flow p:first-child::first-letter { font-size: 1em; float: none; font-weight: bold; color: var(--ink-color); } .art-page { border-radius: 15px; background-color: var(--paper-bg) !important; box-shadow: 5px 5px 15px rgba(0,0,0,0.08), 1px 1px 0px rgba(0,0,0,0.05) inset; border-right: 1px solid rgba(0,0,0,0.05); border-bottom: 1px solid rgba(0,0,0,0.05); margin: 20px; } .page-content { border-left: 2px dashed var(--ink-color); margin-left: 20px; padding-left: 25px !important; padding-bottom: 90px !important; opacity: 0.9; } .main-title { font-size: 22px; text-align: left; background: var(--ink-color); color: var(--paper-bg); padding: 8px 15px; border-radius: 20px 8px 20px 8px; display: inline-block; box-decoration-break: clone; margin-bottom: 20px; } .header-section { text-align: left; border: none; } .chapter-mark { opacity: 0.5; font-style: italic; margin-bottom: 5px; } .running-header { display: flex !important; border-bottom: 1px dashed var(--ink-color) !important; opacity: 0.5 !important; font-family: sans-serif; left: 47px !important; } .separator { display: none !important; } .footer-section { display: none !important; }`,
        js: `reRenderPages(); setTimeout(() => { const pages = document.querySelectorAll('.art-page'); pages.forEach((page, index) => { const footer = document.createElement('div'); let pageInfo = index === 0 ? "Cover" : \`Page \${index + 1}\`; footer.innerHTML = \`<div style="display:flex; align-items:center; gap:8px; opacity:0.8;"><i class="ri-quill-pen-line" style="font-size:24px;"></i><span style="font-family:serif; font-style:italic; font-size:14px; margin-top:4px;">\${pageInfo}</span></div><div style="width: 100%; height: 1px; background: var(--ink-color); margin-top: 5px; opacity: 0.3; border-radius: 1px;"></div>\`; footer.style.cssText = \`position: absolute; bottom: 40px; right: 40px; color: var(--ink-color); display: flex; flex-direction: column; align-items: flex-end; z-index: 10; pointer-events: none;\`; page.appendChild(footer); }); document.querySelector('.btn-run').innerHTML = "✅ 浮生手记已应用"; }, 200);`
    },
    magazine: {
        css: `.text-flow { text-align-last: left !important; text-justify: auto !important; } .text-flow p { margin-bottom: 0.8em; padding-bottom: 0.5em; } .art-page { box-shadow: none !important; filter: drop-shadow(5px 5px 0px rgba(0,0,0,0.1)); } .page-content { border-left: 6px solid var(--ink-color); padding-left: 30px !important; } .header-section { text-align: left !important; margin-bottom: 50px; position: relative; } .main-title { font-size: 42px; font-weight: 900; line-height: 1.1; letter-spacing: -1px; opacity: 0.9; } .chapter-mark { font-size: 12px; font-weight: bold; letter-spacing: 2px; opacity: 0.4; display: block; margin-bottom: 5px; } .separator { width: 15px; height: 15px; background-color: var(--ink-color); margin: 20px 0; opacity: 1; } .running-header { border-bottom: 2px solid var(--ink-color); opacity: 1; } .footer-section { opacity: 0.6; font-weight: bold; }`,
        js: `setTimeout(() => { reRenderPages(); document.querySelector('.btn-run').innerHTML = "✅ 先锋周刊已应用"; }, 200);`
    },
    stamp: {
        css: `.text-flow { text-align-last: left !important; text-justify: auto !important; line-height: 1.8 !important; } .text-flow p { padding-bottom: 0.5em; margin-bottom: 0.5em; } .art-page { background-color: var(--paper-bg) !important; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='0.05' filter='url(%23noise)'/%3E%3C/svg%3E"); -webkit-mask-image: linear-gradient(#000, #000), radial-gradient(circle, transparent 7px, #000 7.5px); -webkit-mask-size: calc(100% - 16px) calc(100% - 16px), 20px 20px; -webkit-mask-position: center, -10px -10px; -webkit-mask-repeat: no-repeat, round; -webkit-mask-composite: source-over; mask-composite: add; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.25)); border: none !important; box-shadow: none !important; margin: 25px; overflow: visible !important; } .art-page::before { content: ''; position: absolute; top: 12px; left: 12px; right: 12px; bottom: 12px; border: 1px solid var(--ink-color); opacity: 0.15; pointer-events: none; z-index: 0; } .page-content { padding: 35px !important; padding-bottom: 70px !important; } .header-section { text-align: center; border-bottom: 1px dotted var(--ink-color); padding-bottom: 10px; margin-bottom: 15px; opacity: 0.9; } .main-title { font-size: 20px; font-weight: bold; text-transform: uppercase; } .chapter-mark { font-size: 10px; opacity: 0.5; } .separator { display: none !important; } .running-header { display: none !important; } .footer-section { display: none !important; }`,
        js: `reRenderPages(); setTimeout(() => { const pages = document.querySelectorAll('.art-page'); const style = getComputedStyle(document.documentElement); const inkColor = style.getPropertyValue('--ink-color').trim(); const currentYear = new Date().getFullYear(); pages.forEach((page, index) => { const price = document.createElement('div'); price.innerHTML = \`1.20 <span style="font-size:12px">YUAN</span>\`; price.style.cssText = \`position: absolute; bottom: 30px; right: 35px; font-size: 24px; font-weight: 900; color: \${inkColor}; line-height: 1; font-family: Arial, sans-serif; letter-spacing: -1px;\`; page.appendChild(price); const postName = document.createElement('div'); postName.innerHTML = \`POST <span style="margin-left:8px; font-weight:normal; opacity:0.6">\${currentYear}-\${index+1}</span>\`; postName.style.cssText = \`position: absolute; bottom: 35px; left: 35px; font-size: 9px; font-weight: bold; color: \${inkColor}; font-family: Arial, sans-serif;\`; page.appendChild(postName); if (index === pages.length - 1) { const stamp = document.createElement('div'); stamp.innerHTML = \`<div style="width:90px; height:90px; border:2px solid \${inkColor}; border-radius:50%; display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0.8;"><span style="font-size:9px; font-weight:bold; margin-bottom:5px;">SHANGHAI</span><span style="font-size:12px; font-family:monospace;">\${new Date().toLocaleDateString()}</span></div><div style="position:absolute; top:35px; left:-50px; width:200px; height:30px; background-image: radial-gradient(circle, \${inkColor} 2px, transparent 2.5px); background-size: 12px 12px; opacity: 0.3; transform: rotate(-5deg);"></div>\`; stamp.style.cssText = \`position: absolute; bottom: 80px; right: 30px; color: \${inkColor}; transform: rotate(-20deg); mix-blend-mode: multiply; pointer-events: none; z-index: 10;\`; page.appendChild(stamp); } }); document.querySelector('.btn-run').innerHTML = "✅ 岁月邮戳已应用"; }, 200);`
    },
    rpg: {
        css: `.text-flow { text-align-last: left !important; text-justify: auto !important; font-family: "Press Start 2P", "Consolas", monospace; line-height: 1.8 !important; } .page-content { padding-bottom: 80px !important; } .art-page { box-shadow: none !important; border-radius: 4px; border: 4px solid var(--ink-color) !important; outline: 4px solid var(--paper-bg) !important; box-shadow: 0 0 0 8px var(--ink-color) !important; margin: 25px; background-color: var(--paper-bg) !important; } .header-section { border-bottom: 4px solid var(--ink-color); padding-bottom: 10px; margin-bottom: 20px; } .main-title { font-weight: bold; letter-spacing: 2px; } .chapter-mark { background: var(--ink-color); color: var(--paper-bg); display: inline-block; padding: 4px 8px; font-size: 12px; font-weight: bold; } .separator { display: none !important; } .running-header { display: none !important; } .footer-section { display: none !important; }`,
        js: `reRenderPages(); setTimeout(() => { const pages = document.querySelectorAll('.art-page'); const style = getComputedStyle(document.documentElement); const inkColor = style.getPropertyValue('--ink-color').trim(); pages.forEach((page, index) => { const arrow = document.createElement('div'); arrow.innerHTML = "▼"; arrow.style.cssText = \`position: absolute; bottom: 30px; right: 30px; font-size: 24px; color: \${inkColor}; animation: bounce 0.8s infinite;\`; page.appendChild(arrow); const pageNum = document.createElement('div'); pageNum.innerHTML = \`LV.\${index + 1} / MAX.\${pages.length}\`; pageNum.style.cssText = \`position: absolute; bottom: 35px; left: 30px; font-family: monospace; font-weight: bold; font-size: 14px; color: \${inkColor};\`; page.appendChild(pageNum); }); const styleTag = document.createElement('style'); styleTag.innerHTML = \`@keyframes bounce { 0%, 100% {transform: translateY(0);} 50% {transform: translateY(5px);} }\`; document.head.appendChild(styleTag); document.querySelector('.btn-run').innerHTML = "✅ 像素冒险已应用"; }, 200);`
    },
    movie: {
        css: `.text-flow { text-align-last: left !important; text-justify: auto !important; line-height: 2.4 !important; word-break: break-all !important; } .page-content { padding-left: 90px !important; padding-right: 90px !important; padding-top: 140px !important; } .header-section { text-align: center; margin-bottom: 60px; } .chapter-mark { border-top: 1px solid var(--ink-color); border-bottom: 1px solid var(--ink-color); display: inline-block; padding: 4px 0; width: 100%; opacity: 0.3; } .main-title { margin-top: 20px; font-weight: 300; font-size: 28px; } .running-header { display: none; } .footer-section { justify-content: center; bottom: 25px; } .footer-section span:first-child { display: none; }`,
        js: `setTimeout(() => { document.documentElement.style.setProperty('--margin-x', '90px'); document.documentElement.style.setProperty('--margin-top', '140px'); reRenderPages(); const btn = document.querySelector('.btn-run'); btn.innerHTML = "✅ 电影宽屏版已应用"; }, 200);`
    },
    ancient: {
        css: `.text-flow { font-family: "FangSong", "仿宋", "KaiTi", "楷体", "STKaiti", serif; text-align-last: auto !important; text-justify: auto !important; } .text-flow p { margin-bottom: 0; padding-bottom: 1.2em; } .art-page { filter: none !important; background-color: var(--paper-bg) !important; box-shadow: inset 0 0 40px rgba(0,0,0,0.05); } .page-content { border-right: 2px dashed var(--ink-color); margin-right: 15px; -webkit-mask-image: linear-gradient(to bottom, black 90%, transparent 100%); } .page-content::after { content: ''; position: absolute; top: 0; right: -2px; bottom: 0; width: 2px; background: var(--paper-bg); opacity: 0.5; } .chapter-mark { border: 1px solid var(--ink-color); color: var(--ink-color); display: inline-block; padding: 3px 10px; border-radius: 4px; font-weight: bold; opacity: 0.7; } .main-title { border-bottom: 3px double var(--ink-color); padding-bottom: 12px; margin-bottom: 25px; color: var(--ink-color); opacity: 0.9; } .running-header { border-bottom: none; font-family: "KaiTi", "楷体", serif; color: var(--ink-color); opacity: 0.5; } .footer-section { color: var(--ink-color); opacity: 0.4; }`,
        js: `reRenderPages(); setTimeout(() => { const allPages = document.querySelectorAll('.art-page'); if (allPages.length > 0) { const lastPage = allPages[allPages.length - 1]; const oldSeal = lastPage.querySelector('.custom-seal'); if (oldSeal) oldSeal.remove(); const seal = document.createElement('div'); seal.className = 'custom-seal'; seal.innerHTML = "完<br>稿"; seal.style.cssText = \`width: 50px; height: 80px; border: 3px solid #b22222; color: #b22222; border-radius: 4px; display: flex; justify-content: center; align-items: center; font-size: 24px; line-height: 1.2; font-weight: bold; font-family: "LiSu", "隶书", serif; position: absolute; bottom: 90px; right: 70px; opacity: 0.8; transform: rotate(-3deg); mix-blend-mode: multiply; pointer-events: none; z-index: 20;\`; lastPage.appendChild(seal); } const btn = document.querySelector('.btn-run'); btn.innerHTML = "✅ 古籍印章已修复"; }, 200);`
    }
};

const defaultText = `出发，向东去。

这里的城市分为两种：一种是经历岁月沧桑，而继续让欲望决定自己形态的城市；另一种是或者被欲望抹杀，或者抹杀欲望的城市。

记忆中的形象一旦被词语固定住，就从现实中被抹掉了。也许，我不愿意全部讲述威尼斯，就是怕一下子失去她。或者，在我讲述其他城市的时候，我已经在一点点失去她。

马可波罗说：“每到一个新城市，旅行者就会发现一段自己未曾经历的过去：已经不复存在的故我和不再拥有的事物的陌生感，在你所不属于的异地门外守候着你。”

城市就像一块海绵，吸汲着这些不断涌流的记忆的潮水，并且随之膨胀着。然而，城市不会泄露自己的过去，只会把它像手纹一样藏起来，它被写在街巷的角落、窗格的护栏、楼梯的扶手、避雷针的天线和旗杆上。`;

document.getElementById('inputText').value = defaultText;

// --- 弹窗相关 ---
function showToast(msg, type = 'info') {
    const toast = document.getElementById('customToast');
    const msgSpan = document.getElementById('toastMsg');
    const icon = toast.querySelector('i');
    msgSpan.innerText = msg;
    toast.className = 'toast-box'; icon.className = '';
    if(type === 'success') icon.className = 'ri-checkbox-circle-fill';
    else if(type === 'error') icon.className = 'ri-close-circle-fill';
    else icon.className = 'ri-information-fill';
    toast.classList.add('toast-' + type); toast.classList.add('show');
    setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

function closeModal() { document.getElementById('customModal').classList.remove('active'); }

function showConfirm(title, text, onConfirm, isDanger = true) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalBody').innerText = text;
    const confirmBtn = document.getElementById('modalConfirmBtn');
    const newBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newBtn, confirmBtn);
    newBtn.className = isDanger ? 'modal-btn confirm' : 'modal-btn confirm primary';
    newBtn.onclick = () => { onConfirm(); closeModal(); };
    document.getElementById('customModal').classList.add('active');
}

// --- 核心逻辑 ---
let stickers = []; 
let selectedStickerId = null;
let currentDragElement = null;
let dragOffsetX = 0; let dragOffsetY = 0;
let isDraggingSticker = false;

function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('active');
    document.querySelector('.sidebar-overlay').classList.toggle('active');
}

function setTitleAlign(align) {
    document.documentElement.style.setProperty('--title-align', align);
    const btns = document.querySelectorAll('.align-btn');
    btns.forEach(btn => btn.classList.remove('active'));
    if(align === 'left') btns[0].classList.add('active');
    if(align === 'center') btns[1].classList.add('active');
    if(align === 'right') btns[2].classList.add('active');
    reRenderPages();
}

// --- 加载预设逻辑 ---
function loadPreset(key) {
    if (!key || !advancedPresets[key]) return;
    
    const preset = advancedPresets[key];
    document.getElementById('customCssInput').value = preset.css;
    document.getElementById('customJsInput').value = preset.js;
    
    // 重置按钮文字
    document.querySelector('.btn-run').innerHTML = '<i class="ri-flashlight-line"></i> 立即应用代码';
    
    showToast('已加载预设代码，请点击“立即应用”', 'info');
}

function applyCustomCode() {
    try {
        document.getElementById('user-custom-css').innerHTML = document.getElementById('customCssInput').value;
        const jsCode = document.getElementById('customJsInput').value;
        if (jsCode.trim() !== "") {
            // 使用 setTimeout 确保 CSS 渲染后再执行 JS
            setTimeout(() => { eval(jsCode); }, 50);
        }
        showToast('代码已应用', 'success');
    } catch (e) { showToast('JS 执行出错: ' + e.message, 'error'); }
}

function clearCustomCode() {
    document.getElementById('customCssInput').value = '';
    document.getElementById('customJsInput').value = '';
    document.getElementById('user-custom-css').innerHTML = '';
    document.getElementById('presetSelect').value = '';
    document.querySelector('.btn-run').innerHTML = '<i class="ri-flashlight-line"></i> 立即应用代码';
    reRenderPages(); // 恢复默认渲染
    showToast('代码已重置', 'info');
}

function clearTextContent() {
    if(!document.getElementById('inputText').value) return;
    showConfirm('清空确认', '确定要清空所有正文内容吗？此操作不可恢复。', () => {
        document.getElementById('inputText').value = '';
        reRenderPages();
        showToast('正文已清空', 'success');
    });
}

// --- 序言样式逻辑 ---
function updatePrefaceStyle() {
    const enabled = document.getElementById('prefaceEnable').checked;
    const controls = document.getElementById('prefaceControls');
    controls.style.opacity = enabled ? '1' : '0.5';
    controls.style.pointerEvents = enabled ? 'auto' : 'none';

    if (!enabled) return;

    const root = document.documentElement;
    root.style.setProperty('--preface-font', document.getElementById('prefaceFontSelect').value);
    root.style.setProperty('--preface-color', document.getElementById('prefaceColor').value);
    root.style.setProperty('--preface-size', document.getElementById('prefaceSize').value + 'px');
    root.style.setProperty('--preface-opacity', document.getElementById('prefaceOpacity').value);
    
    const customCss = document.getElementById('prefaceCss').value;
    document.getElementById('preface-custom-css').innerText = `.preface-section { ${customCss} }`;
}

function applyPrefaceCss() { updatePrefaceStyle(); showToast('序言CSS已应用', 'success'); }
function clearPrefaceCss() { document.getElementById('prefaceCss').value = ''; updatePrefaceStyle(); showToast('序言CSS已清除', 'info'); }
function applyPrefaceJs() { 
    try { 
        const jsCode = document.getElementById('prefaceJs').value; 
        if (jsCode.trim() !== "") { eval(jsCode); showToast('序言JS已执行', 'success'); } 
        else { showToast('JS内容为空', 'info'); } 
    } catch (e) { showToast('JS错误: ' + e.message, 'error'); } 
}
function clearPrefaceJs() { document.getElementById('prefaceJs').value = ''; showToast('序言JS已清空', 'info'); }

function handleCustomPrefaceFont(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const fontName = 'PrefaceFont_' + Math.random().toString(36).substr(2, 9);
        const newFont = new FontFace(fontName, `url(${e.target.result})`);
        newFont.load().then(function(loaded) {
            document.fonts.add(loaded);
            document.documentElement.style.setProperty('--preface-font', fontName);
            
            const select = document.getElementById('prefaceFontSelect');
            const option = document.createElement('option');
            option.value = fontName;
            option.text = "自定义: " + file.name;
            select.add(option);
            select.value = fontName;
            
            showToast('序言字体已加载', 'success');
            reRenderPages(); 
        });
    };
    reader.readAsDataURL(file);
}

// --- 贴纸逻辑 ---
function handleAddSticker(input) { 
    const file = input.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const newSticker = {
            id: Date.now() + Math.random(), src: e.target.result,
            x: 100, y: 100, scale: 1, rotate: 0, opacity: 1,
            scope: 'all', isSolid: false, color: '#bd2828', zIndex: 10,
            // 新增阴影属性
            shadowEnable: false, shadowX: 5, shadowY: 5, shadowBlur: 5, shadowColor: '#000000', shadowOpacity: 0.6
        };
        stickers.push(newSticker); selectedStickerId = newSticker.id;
        renderStickers(); updateStickerPanelUI(); input.value = ''; showToast('贴纸已添加', 'success');
    };
    reader.readAsDataURL(file);
}

// --- 核心渲染逻辑 ---
function renderStickers() { 
    document.querySelectorAll('.sticker-wrapper').forEach(el => el.remove());
    const pages = document.querySelectorAll('.art-page');
    const totalPages = pages.length;
    pages.forEach((page, pageIdx) => {
        const pageNum = pageIdx + 1;
        stickers.forEach(sticker => {
            let shouldRender = false;
            if (sticker.scope === 'all') shouldRender = true;
            if (sticker.scope === 'first' && pageNum === 1) shouldRender = true;
            if (sticker.scope === 'last' && pageNum === totalPages) shouldRender = true;
            if (sticker.scope === 'first-last' && (pageNum === 1 || pageNum === totalPages)) shouldRender = true;
            
            if (shouldRender) {
                const div = document.createElement('div'); 
                div.className = 'sticker-wrapper';
                if (sticker.id === selectedStickerId) div.classList.add('selected');
                
                div.dataset.id = sticker.id; 
                div.style.left = sticker.x + 'px'; 
                div.style.top = sticker.y + 'px';
                div.style.transform = `rotate(${sticker.rotate}deg) scale(${sticker.scale})`;
                div.style.opacity = sticker.opacity; 
                div.style.zIndex = sticker.zIndex;
                
                // 1. 阴影渲染逻辑：应用在 wrapper 上 (用于预览)
                if (sticker.shadowEnable) {
                    const r = parseInt(sticker.shadowColor.slice(1, 3), 16);
                    const g = parseInt(sticker.shadowColor.slice(3, 5), 16);
                    const b = parseInt(sticker.shadowColor.slice(5, 7), 16);
                    div.style.filter = `drop-shadow(${sticker.shadowX}px ${sticker.shadowY}px ${sticker.shadowBlur}px rgba(${r},${g},${b},${sticker.shadowOpacity}))`;
                } else {
                    div.style.filter = 'none';
                }
                
                // 2. 纯色填充逻辑：应用在内部元素上
                if (sticker.isSolid) {
                    const hiddenImg = document.createElement('img');
                    hiddenImg.src = sticker.src;
                    hiddenImg.style.opacity = '0';
                    hiddenImg.style.pointerEvents = 'none';
                    div.appendChild(hiddenImg);

                    const solidLayer = document.createElement('div');
                    solidLayer.className = 'solid-mask-layer'; // 标记类名，用于导出识别
                    solidLayer.style.backgroundColor = sticker.color;
                    solidLayer.style.webkitMaskImage = `url(${sticker.src})`;
                    solidLayer.style.maskImage = `url(${sticker.src})`;
                    div.appendChild(solidLayer);
                } else {
                    // 普通模式
                    const img = document.createElement('img'); 
                    img.src = sticker.src; 
                    img.draggable = false; 
                    div.appendChild(img);
                }
                
                page.querySelector('.texture-overlay').after(div);
            }
        });
    });
}

function selectSticker(id) { selectedStickerId = id; renderStickers(); updateStickerPanelUI(); const details = document.querySelector('details:nth-of-type(3)'); if(!details.open) details.open = true; }
function updateStickerPanelUI() { 
    const panel = document.getElementById('stickerControls'); const emptyTip = document.getElementById('noStickerTip');
    const sticker = stickers.find(s => s.id === selectedStickerId);
    if (!sticker) { panel.style.display = 'none'; emptyTip.style.display = 'block'; return; }
    panel.style.display = 'block'; emptyTip.style.display = 'none';
    document.getElementById('stickerScope').value = sticker.scope;
    document.getElementById('stickerScale').value = sticker.scale;
    document.getElementById('stickerRotate').value = sticker.rotate;
    document.getElementById('stickerOpacity').value = sticker.opacity;
    document.getElementById('stickerColorEnable').checked = sticker.isSolid;
    document.getElementById('stickerColorGroup').style.display = sticker.isSolid ? 'block' : 'none';
    document.getElementById('stickerColor').value = sticker.color;

    // 更新阴影面板UI
    document.getElementById('stickerShadowEnable').checked = sticker.shadowEnable || false;
    document.getElementById('stickerShadowGroup').style.display = sticker.shadowEnable ? 'block' : 'none';
    document.getElementById('stickerShadowX').value = sticker.shadowX || 5;
    document.getElementById('stickerShadowY').value = sticker.shadowY || 5;
    document.getElementById('stickerShadowBlur').value = sticker.shadowBlur || 5;
    document.getElementById('stickerShadowColor').value = sticker.shadowColor || '#000000';
    document.getElementById('stickerShadowOpacity').value = sticker.shadowOpacity || 0.6;
}
function updateSelectedSticker(prop, value) { 
    const sticker = stickers.find(s => s.id === selectedStickerId); if (!sticker) return;
    if (prop === 'scale' || prop === 'opacity' || prop === 'shadowOpacity') sticker[prop] = parseFloat(value);
    else if (prop === 'rotate' || prop === 'shadowX' || prop === 'shadowY' || prop === 'shadowBlur') sticker[prop] = parseInt(value);
    else sticker[prop] = value;
    if (prop === 'isSolid' || prop === 'shadowEnable') updateStickerPanelUI(); renderStickers();
}
function changeLayer(action) { 
    const sticker = stickers.find(s => s.id === selectedStickerId); if (!sticker) return;
    if (action === 'up') sticker.zIndex++; if (action === 'down') sticker.zIndex--;
    if (action === 'top') sticker.zIndex = 100; if (action === 'bottom') sticker.zIndex = 1; renderStickers();
}
function duplicateSticker() { 
    const source = stickers.find(s => s.id === selectedStickerId); if (!source) return;
    const newSticker = JSON.parse(JSON.stringify(source)); newSticker.id = Date.now() + Math.random();
    newSticker.x += 20; newSticker.y += 20; stickers.push(newSticker); selectedStickerId = newSticker.id;
    renderStickers(); updateStickerPanelUI(); showToast('贴纸已复制', 'success');
}
function deleteSticker() { 
    if (!selectedStickerId) return;
    showConfirm('删除贴纸', '确定要删除当前选中的贴纸吗？', () => {
        stickers = stickers.filter(s => s.id !== selectedStickerId); selectedStickerId = null;
        renderStickers(); updateStickerPanelUI(); showToast('贴纸已删除', 'success');
    });
}

// 拖拽事件
document.addEventListener('mousedown', function(e) {
    const stickerEl = e.target.closest('.sticker-wrapper');
    if (stickerEl) {
        const id = parseFloat(stickerEl.dataset.id); if (selectedStickerId !== id) selectSticker(id);
        currentDragElement = stickerEl; const rect = stickerEl.getBoundingClientRect();
        dragOffsetX = e.clientX - rect.left; dragOffsetY = e.clientY - rect.top; isDraggingSticker = true; e.preventDefault();
    }
});
document.addEventListener('mousemove', function(e) {
    if (isDraggingSticker && currentDragElement) {
        const page = currentDragElement.parentElement; const pageRect = page.getBoundingClientRect();
        let newLeft = e.clientX - pageRect.left - dragOffsetX; let newTop = e.clientY - pageRect.top - dragOffsetY;
        currentDragElement.style.left = newLeft + 'px'; currentDragElement.style.top = newTop + 'px';
        currentDragElement.dataset.tempX = newLeft; currentDragElement.dataset.tempY = newTop;
    }
});
document.addEventListener('mouseup', function() {
    if (isDraggingSticker && currentDragElement) {
        const finalX = parseFloat(currentDragElement.dataset.tempX); const finalY = parseFloat(currentDragElement.dataset.tempY);
        if (!isNaN(finalX) && !isNaN(finalY)) {
            const sticker = stickers.find(s => s.id === selectedStickerId); if (sticker) { sticker.x = finalX; sticker.y = finalY; renderStickers(); }
        }
    }
    isDraggingSticker = false; currentDragElement = null;
});

// 监听器
let debounceTimer;
const inputs = ['inputChapter', 'inputTitle', 'inputAuthor', 'inputText', 'inputFooterLeft', 'inputFooterRight', 'cardWidth', 'fontSize', 'lineHeight', 'indentCheck', 'prefaceText'];
inputs.forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
        clearTimeout(debounceTimer); debounceTimer = setTimeout(reRenderPages, 300);
    });
});

window.onload = () => {
    applyPresetTheme(); updateShadow(); updatePrefaceStyle(); reRenderPages();
};

// 样式更新相关函数
function updateShadow() {
    const enabled = document.getElementById('shadowEnable').checked;
    document.getElementById('shadowControls').style.display = enabled ? 'block' : 'none';
    if (!enabled) { document.documentElement.style.setProperty('--text-shadow', 'none'); return; }
    const x = document.getElementById('shadowX').value; const y = document.getElementById('shadowY').value;
    const blur = document.getElementById('shadowBlur').value; const colorHex = document.getElementById('shadowColor').value;
    const opacity = document.getElementById('shadowOpacity').value;
    const r = parseInt(colorHex.slice(1, 3), 16); const g = parseInt(colorHex.slice(3, 5), 16); const b = parseInt(colorHex.slice(5, 7), 16);
    document.documentElement.style.setProperty('--text-shadow', `${x}px ${y}px ${blur}px rgba(${r}, ${g}, ${b}, ${opacity})`);
}
function applyPresetTheme() {
    const themes = { warm: { bg: '#f7f7f5', text: '#2b2b2b' }, clean: { bg: '#ffffff', text: '#111111' }, vintage: { bg: '#e8e4d9', text: '#3e3832' }, dark: { bg: '#1a1a1a', text: '#cccccc' } };
    const type = document.getElementById('themeSelect').value;
    updateColors(themes[type].bg, themes[type].text);
    document.getElementById('customBgColor').value = themes[type].bg; document.getElementById('customTextColor').value = themes[type].text;
}
function applyCustomColor() { updateColors(document.getElementById('customBgColor').value, document.getElementById('customTextColor').value); }
function updateColors(bg, text) { const root = document.documentElement; root.style.setProperty('--paper-bg', bg); root.style.setProperty('--ink-color', text); }

function updateFont(target) {
    const selectId = target === 'title' ? 'titleFontSelect' : 'bodyFontSelect';
    const varName = target === 'title' ? '--title-font' : '--art-font';
    document.documentElement.style.setProperty(varName, document.getElementById(selectId).value);
    document.getElementById(target + 'FontStatus').innerText = "";
    setTimeout(reRenderPages, 100); 
}
function handleCustomFont(input, target) {
    const file = input.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        const fontName = 'Custom_' + target + '_' + Math.random().toString(36).substr(2, 9);
        const newFont = new FontFace(fontName, `url(${e.target.result})`);
        newFont.load().then(function(loaded) {
            document.fonts.add(loaded);
            const varName = target === 'title' ? '--title-font' : '--art-font';
            document.documentElement.style.setProperty(varName, fontName);
            document.getElementById(target + 'FontStatus').innerText = `✅ ${file.name}`;
            showToast('字体加载成功', 'success'); reRenderPages();
        });
    };
    reader.readAsDataURL(file);
}

function handleBackground(input) {
    const file = input.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) { document.documentElement.style.setProperty('--bg-image', `url(${e.target.result})`); };
    reader.readAsDataURL(file);
}
function clearBackground() { document.documentElement.style.setProperty('--bg-image', 'none'); document.getElementById('bgUpload').value = ''; }
function handleFile(input) {
    const file = input.files[0]; if (!file) return;
    const encoding = document.getElementById('encodingSelect').value;
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('inputText').value = e.target.result;
        document.getElementById('inputTitle').value = file.name.replace('.txt','');
        reRenderPages(); showToast('文件已导入', 'success');
    };
    reader.readAsText(file, encoding);
}

// --- 核心渲染逻辑 ---
function reRenderPages() {
    updatePrefaceStyle();

    const container = document.getElementById('pagesContainer'); container.innerHTML = ''; 
    const text = document.getElementById('inputText').value;
    const rawParagraphs = text.replace(/\r\n/g, '\n').split('\n').filter(p => p.trim() !== '');
    
    const pageWidth = document.getElementById('cardWidth').value + 'px';
    const fontSize = document.getElementById('fontSize').value + 'px';
    const lineHeight = document.getElementById('lineHeight').value;
    const isIndent = document.getElementById('indentCheck').checked;
    const root = document.documentElement;
    root.style.setProperty('--page-width', pageWidth);
    root.style.setProperty('--font-size', fontSize);
    root.style.setProperty('--line-height', lineHeight);

    let paragraphQueue = rawParagraphs.map(txt => ({ text: txt.trim(), shouldIndent: isIndent })); 
    let pageIndex = 1;
    let currentPage = createNewPage(pageIndex); 
    container.appendChild(currentPage);
    let contentFlow = currentPage.querySelector('.text-flow');

    // 构建 Header
    const chapterTxt = document.getElementById('inputChapter').value;
    const titleTxt = document.getElementById('inputTitle').value;
    const authorTxt = document.getElementById('inputAuthor').value;
    
    const prefaceEnabled = document.getElementById('prefaceEnable').checked;
    const prefaceContent = document.getElementById('prefaceText').value;
    let prefaceHTML = '';
    if (prefaceEnabled && prefaceContent.trim() !== '') {
        prefaceHTML = `<div class="preface-section active">${prefaceContent}</div>`;
    }

    const headerHTML = `
        <div class="header-section">
            <span class="chapter-mark">${chapterTxt}</span>
            <h1 class="main-title">${titleTxt}</h1>
            <div class="separator"></div>
            <div class="author-name">${authorTxt}</div>
            ${prefaceHTML}
        </div>
    `;
    contentFlow.insertAdjacentHTML('beforeend', headerHTML);

    // 填充正文 (优化版分页算法)
    while (paragraphQueue.length > 0) {
        const currentItem = paragraphQueue.shift(); 
        const p = document.createElement('p');
        p.innerText = currentItem.text;
        p.style.textIndent = currentItem.shouldIndent ? '2em' : '0';
        contentFlow.appendChild(p);

        if (contentFlow.scrollHeight > contentFlow.clientHeight + 1) {
            contentFlow.removeChild(p); 
            let low = 0; let high = currentItem.text.length - 1; let bestSplitIndex = 0;
            const measureP = document.createElement('p');
            measureP.style.paddingBottom = '0'; measureP.style.marginBottom = '0';
            measureP.style.textIndent = currentItem.shouldIndent ? '2em' : '0';
            contentFlow.appendChild(measureP);

            while (low <= high) {
                const mid = Math.floor((low + high) / 2);
                measureP.innerText = currentItem.text.substring(0, mid);
                if (contentFlow.scrollHeight <= contentFlow.clientHeight + 1) {
                    bestSplitIndex = mid; low = mid + 1;
                } else { high = mid - 1; }
            }
            
            measureP.innerText = currentItem.text.substring(0, bestSplitIndex);
            
            const remainderText = currentItem.text.substring(bestSplitIndex);
            if (remainderText.length > 0) {
                paragraphQueue.unshift({ text: remainderText, shouldIndent: false });
            }
            
            pageIndex++;
            currentPage = createNewPage(pageIndex);
            container.appendChild(currentPage);
            contentFlow = currentPage.querySelector('.text-flow');
        }
    }
    renderStickers();
}

function createNewPage(index) {
    const div = document.createElement('div'); div.className = 'art-page';
    const footerLeft = document.getElementById('inputFooterLeft').value;
    const footerRightPrefix = document.getElementById('inputFooterRight').value;
    const pageNum = String(index).padStart(2, '0');
    const chapterTxt = document.getElementById('inputChapter').value;
    let titleTxt = document.getElementById('inputTitle').value.replace(/\n/g, ' ');
    let runningHeaderHTML = '';
    if (index > 1) {
        runningHeaderHTML = `<div class="running-header"><span>${chapterTxt}</span><span>${titleTxt}</span></div>`;
    }
    div.innerHTML = `
        <div class="texture-overlay"></div>
        ${runningHeaderHTML}
        <div class="page-content"><div class="text-flow"></div></div>
        <div class="footer-section"><span>${footerLeft}</span><span>${footerRightPrefix} ${pageNum}</span></div>
    `;
    return div;
}

// --- 核心修复：导出逻辑 (阴影烘焙 + 缓冲区) ---
async function exportZip() {
    const pages = document.querySelectorAll('.art-page');
    if (pages.length === 0) return;
    
    // 1. 移除选中状态
    document.querySelectorAll('.sticker-wrapper.selected').forEach(el => el.classList.remove('selected'));
    
    const btn = document.querySelector('.btn-main'); 
    const originalText = btn.innerHTML;
    btn.innerHTML = `<i class="ri-loader-4-line ri-spin"></i> 正在准备...`;

    // 2. 纯色贴纸修复 (Canvas转换 + 阴影烘焙 + 缓冲区)
    const solidLayers = document.querySelectorAll('.solid-mask-layer');
    const restoreList = [];
    const shadowPadding = 80; // 核心修复：预留足够的阴影空间 (80px)

    for (let layer of solidLayers) {
        const wrapper = layer.parentElement;
        const hiddenImg = wrapper.querySelector('img'); 
        const color = layer.style.backgroundColor; 
        
        const stickerId = parseFloat(wrapper.dataset.id);
        const sticker = stickers.find(s => s.id === stickerId);

        // 1. 创建形状画布 (Buffer)
        const shapeCanvas = document.createElement('canvas');
        shapeCanvas.width = wrapper.offsetWidth * 2; 
        shapeCanvas.height = wrapper.offsetHeight * 2;
        const shapeCtx = shapeCanvas.getContext('2d');
        shapeCtx.scale(2, 2);

        try {
            await new Promise((resolve) => {
                const tempImg = new Image();
                tempImg.crossOrigin = "Anonymous";
                const urlMatch = layer.style.maskImage.match(/url\((.*?)\)/);
                const src = urlMatch ? urlMatch[1].replace(/['"]/g, '') : hiddenImg.src;
                
                tempImg.src = src;
                tempImg.onload = () => {
                    shapeCtx.drawImage(tempImg, 0, 0, wrapper.offsetWidth, wrapper.offsetHeight);
                    shapeCtx.globalCompositeOperation = 'source-in';
                    shapeCtx.fillStyle = color;
                    shapeCtx.fillRect(0, 0, wrapper.offsetWidth, wrapper.offsetHeight);
                    resolve();
                };
                tempImg.onerror = resolve; 
            });
            
            // 2. 创建最终渲染画布 (Render Canvas) - 包含缓冲区
            const renderCanvas = document.createElement('canvas');
            // 核心修复：画布尺寸需要包含阴影缓冲区
            renderCanvas.width = (wrapper.offsetWidth + shadowPadding * 2) * 2;
            renderCanvas.height = (wrapper.offsetHeight + shadowPadding * 2) * 2;
            // 样式尺寸也要对应扩大
            renderCanvas.style.width = (wrapper.offsetWidth + shadowPadding * 2) + 'px';
            renderCanvas.style.height = (wrapper.offsetHeight + shadowPadding * 2) + 'px';
            // 通过负定位将中心对齐
            renderCanvas.style.position = 'absolute';
            renderCanvas.style.top = -shadowPadding + 'px';
            renderCanvas.style.left = -shadowPadding + 'px';
            renderCanvas.style.pointerEvents = 'none';

            const renderCtx = renderCanvas.getContext('2d');
            
            // 3. 阴影烘焙
            if (sticker && sticker.shadowEnable) {
                const r = parseInt(sticker.shadowColor.slice(1, 3), 16);
                const g = parseInt(sticker.shadowColor.slice(3, 5), 16);
                const b = parseInt(sticker.shadowColor.slice(5, 7), 16);
                
                renderCtx.shadowColor = `rgba(${r},${g},${b},${sticker.shadowOpacity})`;
                renderCtx.shadowBlur = sticker.shadowBlur * 2; 
                renderCtx.shadowOffsetX = sticker.shadowX * 2;
                renderCtx.shadowOffsetY = sticker.shadowY * 2;
            }

            // 核心修复：绘制起始点偏移，留出左上的阴影空间
            renderCtx.translate(shadowPadding * 2, shadowPadding * 2);
            renderCtx.drawImage(shapeCanvas, 0, 0);

            // 4. DOM 操作
            layer.style.display = 'none'; 
            const oldFilter = wrapper.style.filter;
            wrapper.style.filter = 'none'; 
            wrapper.appendChild(renderCanvas);
            
            restoreList.push({ 
                layer: layer, 
                canvas: renderCanvas, 
                wrapper: wrapper,
                oldFilter: oldFilter 
            });

        } catch (e) { console.error("Sticker error", e); }
    }

    // 3. 开始导出
    const zip = new JSZip();
    
    async function processPage(index) {
        if (index >= pages.length) {
            restoreList.forEach(item => { 
                item.canvas.remove(); 
                item.layer.style.display = ''; 
                item.wrapper.style.filter = item.oldFilter;
            });
            btn.innerHTML = `<i class="ri-loader-4-line ri-spin"></i> 正在压缩...`;
            zip.generateAsync({type:"blob"}).then(function(content) {
                saveAs(content, "Book_Export_" + Date.now() + ".zip");
                btn.innerHTML = originalText; showToast('导出成功！', 'success');
            });
            return;
        }
        
        btn.innerHTML = `正在渲染第 ${index + 1} / ${pages.length} 页...`;
        const computedStyle = getComputedStyle(pages[index]);
        const actualBg = computedStyle.backgroundColor;

        try {
            const canvas = await html2canvas(pages[index], { 
                scale: 2, 
                useCORS: true, 
                allowTaint: true,
                backgroundColor: actualBg !== 'rgba(0, 0, 0, 0)' ? actualBg : '#ffffff',
                onclone: (clonedDoc) => {
                    const textureOverlay = clonedDoc.querySelector('.texture-overlay');
                    if (textureOverlay) {
                        textureOverlay.style.mixBlendMode = 'normal';
                        textureOverlay.style.opacity = '0.04'; 
                    }
                }
            });
            
            canvas.toBlob(function(blob) {
                const fileName = `Page_${String(index+1).padStart(2,'0')}.jpg`;
                zip.file(fileName, blob); 
                processPage(index + 1);
            }, 'image/jpeg', 0.9);
        } catch (e) {
            console.error(e);
            showToast('渲染第 ' + (index+1) + ' 页失败', 'error');
            processPage(index + 1); 
        }
    }
    
    window.scrollTo(0,0); 
    setTimeout(() => processPage(0), 200);
}