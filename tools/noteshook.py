# ===== UWAGI GŁOSOWE (2.21) =====
sub("if(paired)drawPair();else drawWorld(now);adapt(now);","if(paired)drawPair();else drawWorld(now);uwFrame();adapt(now);")
sub("function tcIdx(E){",rd('tools/notes.js')+"\nfunction tcIdx(E){")
sub('<div id="keysh" hidden></div>','<div id="keysh" hidden></div>\n<div id="uw" hidden><i></i><span></span></div>')
sub("#keysh{position:fixed;","#uw{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:12px;padding:8px 16px;background:rgba(18,20,19,.86);color:#ecebe4;font-size:15px;pointer-events:none;border-radius:4px;max-width:80vw}#uw[hidden]{display:none}#uw i{display:none;width:11px;height:11px;border-radius:50%;background:#e2483d}#uw.rec i{display:block}#uw.bad{color:#ffb3a8}\n#keysh{position:fixed;")

# głośność silników wyrównana do E60 (pomiar przy pełnym gazie)
sub("const SLV={e36:.30,w1:.36,e92:.32,f36:.32,cop:.32,e60:.32}","const SLV={e36:.32,w1:.84,e92:1.2,f36:.62,cop:.46,e60:.32}")
