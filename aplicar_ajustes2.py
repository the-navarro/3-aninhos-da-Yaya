#!/usr/bin/env python3
"""Ajustes: 1) som do mar mais baixo  2) bolhas da fita mais espalhadas
Uso: python3 aplicar_ajustes2.py js/convite.js   (faz backup em js/convite.bak2.js)
Precisa ser rodado DEPOIS do aplicar_bolhas.py."""
import sys,shutil
p=sys.argv[1] if len(sys.argv)>1 else "index.html"
s=open(p,encoding="utf-8").read()
b,x=p.rsplit(".",1);shutil.copy(p,b+".bak2."+x)
def troca(a,b):
    global s
    assert s.count(a)==1,"trecho nao encontrado: "+a[:50]
    s=s.replace(a,b)
# 1) mar mais baixo (era .28 na tela da garrafa e .2 na do envelope)
troca("const NIV1=.28,NIV2=.2;","const NIV1=.13,NIV2=.09;")
# 2) bolhas espalhadas: cada uma ganha um desvio lateral e um desvio ao longo do caminho próprios
troca("off=Math.sin(j*1.9+now/210)*(7+9*((j*13)%7)/6)*Math.min(1,age*2.5)",
      "off=(((j*53)%97)/48.5-1)*30*Math.min(1,age*3)+Math.sin(j*1.9+now/230)*7*Math.min(1,age*2.5),jt=(((j*79)%89)/44.5-1)*16")
troca("translate(${(p.x-ty*off).toFixed(1)},${(p.y+tx*off-age*10).toFixed(1)})",
      "translate(${(p.x-ty*off+tx*jt).toFixed(1)},${(p.y+tx*off+ty*jt-age*16).toFixed(1)})")
open(p,"w",encoding="utf-8").write(s)
print("ok")
