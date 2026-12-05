(function(){var loadHandler=window['sl_{1C6DBA84-B020-4728-8325-C768CE9DAABC}'];loadHandler&&loadHandler(42, '<div id="spr0_e1a63c"><div id="spr1_e1a63c" class="kern slide"><img id="img4_e1a63c" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_e1a63c"><img id="img0_e1a63c" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_e1a63c" style="left:0px;top:67.075px;"><img id="img1_e1a63c" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_e1a63c" style="left:0.477px;top:722.568px;"><img id="img2_e1a63c" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_e1a63c" class="kern slide"><div id="spr6_e1a63c" style="left:34.355px;top:15.944px;"><div style="width:0px;"><span id="txt0_e1a63c" class="nokern" data-width="341.333344" style="left:11.197px;top:-16.846px;">标记永久化线段树</span></div><div style="width:0px;"><span id="txt1_e1a63c" class="nokern" data-width="341.333344" style="left:9.6px;top:-18.443px;">标记永久化线段树</span></div></div><div id="spr7_e1a63c" style="left:33px;top:97.5px;"><img id="img3_e1a63c" src="data/img166.png" width="1230" height="570.75" alt="	标记永久化是线段树实现的一种技巧。普通线段树在处理区间修改时，通常依赖 pushdown 下传操作，将懒标记（Lazy Tag）一层层推给子节点。而标记永久化则反其道而行之：标记一旦打在被完全覆盖的节点上，就永久保留在该节点，绝对不再下放。在查询时，只需在递归路径上自顶向下携带并累加沿途所有祖先节点的标记，即可算出正确的最终结果。\
	这一技巧不仅能减小程序的常数更是解决复杂数据结构中区间修改问题的核心方案。在可持久化数据结构（如主席树）和多维数据结构（如树套树）中，如果强行使用 pushdown 下传标记，会导致每次下放都新建大量的子节点，从而引发空间复杂度爆炸（MLE），或者严重破坏内层树的结构。标记永久化完美规避了这一痛点，将空间增量严格控制在 𝑂  log 𝑁  。\
	标记永久化线段树的应用场景要求修改操作必须满足可交换性和结合律（例如区间加法或区间乘法，操作的先后顺序不影响最终结果）。\
	标记永久化线段树的经典应用场景为： \
		1. 基础区间维护： 在一维线段树的区间加法或求最值中，追求极致的运行速度和极简的代码实现。 \
		2. 可持久化数据结构： 主席树的区间修改（这是必须使用标记永久化的核心场景，否则会内存溢出）。 	\
		3. 多维数据结构： 树套树（二维线段树）的区间修改，避免外层结构下传标记导致内层树的变动与重构。\
	标记永久化对依赖“操作顺序”的修改极其乏力。当修改操作不满足可交换性时，极难甚至无法使用。\
	标记永久化线段树典型的不适用场景为： \
		1. 区间赋值（区间覆盖）： 例如“先将区间全变成 5，再全变成 3”。由于标记不下传，父子节点的赋值标记会产生时间戳冲突，无法直接判断谁覆盖了谁。 \
		2. 混合复杂操作： 只要遇到多个会互相影响、且操作之间不满足交换律的标记（如：区间加 + 区间乘、区间加 + 区间赋值等）都不能使用标记永久化。\
"/></div></div></div>', '{"s":[]}');})();