// Adds an "Open IDE" button that shows PseudoLab beside the page.
// Default is pseudocode mode; add data-mode="python" to the script tag for Python.
// The editor is loaded on first open and kept alive when the panel is closed.
(function(){
  var COLOR={pseudo:'#4471B8',python:'#3C8A5A'};
  var NAME={pseudo:'📝 Pseudocode IDE',python:'🐍 Python IDE'};
  var MODE=document.currentScript.getAttribute('data-mode')==='python'?'python':'pseudo';
  var SRC='ide.html?mode='+MODE;
  var style=document.createElement('style');
  style.textContent=
    '.ide-open{position:fixed;right:18px;bottom:18px;z-index:60;font:800 .9rem Arial,Helvetica,sans-serif;background:var(--ide);color:#fff;border:none;border-radius:999px;padding:12px 20px;cursor:pointer;box-shadow:0 6px 18px rgba(15,23,42,.3)}'+
    '.ide-panel{position:fixed;top:0;right:0;bottom:0;width:50vw;z-index:1000;display:none;flex-direction:column;background:#fff;border-left:4px solid var(--ide);box-shadow:-8px 0 24px rgba(15,23,42,.18)}'+
    '.ide-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 12px;background:var(--ide);color:#fff;font:800 .85rem Arial,Helvetica,sans-serif}'+
    '.ide-bar a,.ide-bar button{font:800 .78rem Arial,Helvetica,sans-serif;color:#111827;background:#fff;border:none;border-radius:999px;padding:5px 12px;cursor:pointer;text-decoration:none;margin-left:6px}'+
    '.ide-panel iframe{flex:1;width:100%;border:0}'+
    'body.ide-on .ide-panel{display:flex}body.ide-on{padding-right:50vw}body.ide-on .ide-open{display:none}'+
    '@media (max-width:900px){.ide-panel{width:100vw;border-left:0}body.ide-on{padding-right:0;overflow:hidden}}'+
    '@media print{.ide-open,.ide-panel{display:none!important}body.ide-on{padding-right:0}}';
  document.head.appendChild(style);

  var open=document.createElement('button');
  open.type='button'; open.className='ide-open'; open.textContent='💻 Open IDE';
  var panel=document.createElement('aside');
  panel.className='ide-panel'; panel.setAttribute('aria-label','Code editor');
  panel.innerHTML='<div class="ide-bar"><span class="ide-name"></span><span><a href="'+SRC+'" target="_blank" rel="noopener">New tab ↗</a><button type="button">✕ Close</button></span></div><iframe title="PseudoLab IDE"></iframe>';
  document.body.appendChild(open); document.body.appendChild(panel);

  var frame=panel.querySelector('iframe');
  // The panel colour and name follow whichever language the editor is showing.
  function paint(mode){
    open.style.setProperty('--ide',COLOR[mode]); panel.style.setProperty('--ide',COLOR[mode]);
    panel.querySelector('.ide-name').textContent=NAME[mode];
    panel.querySelector('a').href='ide.html?mode='+mode;
  }
  paint(MODE);
  frame.addEventListener('load',function(){
    try{var m=frame.contentWindow._mode; if(COLOR[m])paint(m);}catch(e){}
  });
  function set(v){
    if(v&&!frame.getAttribute('src'))frame.src=SRC;
    document.body.classList.toggle('ide-on',v);
  }
  open.addEventListener('click',function(){set(true);});
  panel.querySelector('button').addEventListener('click',function(){set(false);});
})();
