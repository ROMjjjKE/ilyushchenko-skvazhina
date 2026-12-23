
(function(){
  'use strict';
  /* меню */
  var dr=document.querySelector('[data-drawer]'),op=document.querySelector('[data-open-drawer]'),cl=document.querySelector('[data-close-drawer]'),last=null;
  function open(){if(!dr)return;last=document.activeElement;dr.setAttribute('data-open','');document.body.classList.add('lock');if(op)op.setAttribute('aria-expanded','true');var f=dr.querySelector('a,button');if(f)f.focus();}
  function close(){if(!dr)return;dr.removeAttribute('data-open');document.body.classList.remove('lock');if(op)op.setAttribute('aria-expanded','false');if(last&&last.focus)last.focus();}
  if(op)op.addEventListener('click',open);
  if(cl)cl.addEventListener('click',close);
  if(dr){
    dr.addEventListener('click',function(e){if(e.target===dr)close();});
    document.addEventListener('keydown',function(e){
      if(!dr.hasAttribute('data-open'))return;
      if(e.key==='Escape'){close();return;}
      if(e.key==='Tab'){
        var it=dr.querySelectorAll('a,button');if(!it.length)return;
        var f=it[0],l=it[it.length-1];
        if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus();}
        else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus();}
      }
    });
  }

  /* калькулятор глубины */
  var box=document.querySelector('[data-well]');
  if(box){
    var PKG={
      1:{add:0,   name:'Пакет 1',inc:['Труба ПНД 32 мм','Фильтр ПЭВД','Прокачка до чистой воды','Рекомендации по насосу']},
      2:{add:650, name:'Пакет 2',inc:['Всё из пакета 1','Насос и фитинги','Подключение насоса','«Кнопку нажали — вода пошла»']},
      3:{add:950, name:'Пакет 3',inc:['Всё из пакета 2','Автоматика','Гидроаккумулятор','«Кран закрыли — насос выключился»']}
    };
    var rng=box.querySelector('[data-well-range]');
    var outD=box.querySelector('[data-well-depth]');
    var outP=box.querySelector('[data-well-price]');
    var outT=box.querySelector('[data-well-total]');
    var outN=box.querySelector('[data-well-pkg]');
    var outL=box.querySelector('[data-well-list]');
    var outE=box.querySelector('[data-well-extras]');
    var fill=box.querySelector('[data-well-fill]');
    var line=box.querySelector('[data-well-line]');
    var cur=1;

    function money(n){return n.toLocaleString('ru-RU').replace(/,/g,' ')+' р.';}
    function calc(){
      var d=Number(rng.value);
      var base=d<=12?1000:1000+(d-12)*50;
      var pk=base+PKG[cur].add;
      var ex=0;
      box.querySelectorAll('[data-ex]').forEach(function(i){if(i.checked)ex+=Number(i.getAttribute('data-ex'));});
      var total=pk+ex;
      if(outD)outD.textContent=d+' м';
      if(outP)outP.textContent='от '+money(pk);
      if(outT)outT.textContent='от '+money(total);
      if(outN)outN.textContent=PKG[cur].name+' · до 12 м включено';
      if(outE)outE.textContent=ex?('доп. услуги: '+money(ex)):'доп. услуги не выбраны';
      if(outL)outL.innerHTML=PKG[cur].inc.map(function(x){return '<li>'+x+'</li>';}).join('');
      if(fill)fill.style.height=(d/25*100)+'%';
      if(line)line.style.bottom='calc('+(d/25*100)+'% - 1px)';
    }
    rng.addEventListener('input',calc);
    box.querySelectorAll('[data-pk]').forEach(function(b){
      b.addEventListener('click',function(){
        cur=Number(b.getAttribute('data-pk'));
        box.querySelectorAll('[data-pk]').forEach(function(x){x.classList.remove('is-on');x.setAttribute('aria-pressed','false');});
        b.classList.add('is-on');b.setAttribute('aria-pressed','true');
        calc();
      });
    });
    box.querySelectorAll('[data-ex]').forEach(function(i){i.addEventListener('change',calc);});
    var cp=box.querySelector('[data-well-copy]');
    if(cp){
      cp.addEventListener('click',function(e){
        var txt='Заявка: скважина '+rng.value+' м, '+PKG[cur].name+', расчёт '+outT.textContent.replace('от ','')+'.';
        var go=function(){window.location.href='kontakty.html';};
        if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(go,go);}else{go();}
      });
    }
    calc();
  }
})();
