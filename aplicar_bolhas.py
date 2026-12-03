#!/usr/bin/env python3
"""Aplica 2 mudanças no convite (index.html):
1) fita de pétalas -> fita de bolhas
2) toque em qualquer lugar não solta mais Stitchs (só o Stitch do coração)
Uso: python3 aplicar_bolhas.py js/convite.js   (faz backup em js/convite.bak.js)"""
import sys,re,shutil
p=sys.argv[1] if len(sys.argv)>1 else "index.html"
s=open(p,encoding="utf-8").read()
b,x=p.rsplit(".",1);shutil.copy(p,b+".bak."+x)

def troca(ini,fim,novo):
    global s
    i=s.index(ini); j=s.index(fim,i)
    s=s[:i]+novo+s[j:]

# 1a) criaRastro: fita translúcida azul-água + 96 bolhas (círculo com brilho)
troca('  const fita=mk("path"','  return {svg,fita,fita2,pets,hist:[]};',
'''  const fita=mk("path",{fill:"#8fdcff",opacity:".15",stroke:"none"});
  const fita2=mk("path",{fill:"#e6f9ff",opacity:".14",stroke:"none"});
  const pets=[];for(let j=0;j<96;j++){
    const r=3+((j*37)%10)/10*6.5;
    const e=mk("circle",{cx:0,cy:0,r:r.toFixed(1),fill:"rgba(200,240,255,.34)",stroke:"rgba(90,185,235,.85)","stroke-width":"1"});
    e._v=mk("circle",{cx:(-r*.35).toFixed(1),cy:(-r*.35).toFixed(1),r:(r*.26).toFixed(1),fill:"rgba(255,255,255,.95)",stroke:"none"});
    pets.push(e)}
''')

# 1b) atualizaRastro: bolha só translada e escala (sem girar nem achatar)
a=s.index('const tr=`translate(${(p.x-ty*off)')
b=s.index('`;',a)+2
s=s[:a]+'const tr=`translate(${(p.x-ty*off).toFixed(1)},${(p.y+tx*off-age*10).toFixed(1)}) scale(${esc.toFixed(2)})`;'+s[b:]

# 2) toque em qualquer lugar: sem explosão de Stitchs (mantém só o som)
old='burst((e.clientX-r.left)*DPR,(e.clientY-r.top)*DPR,18);if(ac)pop(ac.currentTime)});'
assert s.count(old)==1
s=s.replace(old,'if(ac)pop(ac.currentTime)});')
open(p,"w",encoding="utf-8").write(s)
print("ok")
