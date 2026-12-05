(function(){var loadHandler=window['sl_{FC8B6975-4942-42DE-8114-3AFEE64C6624}'];loadHandler&&loadHandler(13, '<div id="spr0_e7275a"><div id="spr1_e7275a" class="kern slide"><img id="img4_e7275a" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_e7275a"><img id="img0_e7275a" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_e7275a" style="left:0px;top:52.107px;"><img id="img1_e7275a" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_e7275a" style="left:0.477px;top:722.568px;"><img id="img2_e7275a" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_e7275a" class="kern slide"><div id="spr6_e7275a" style="left:34.33px;"><div style="width:0px;"><span id="txt0_e7275a" class="nokern" data-width="246.869324" style="left:11.197px;top:-16.846px;">[HAOI2015] </span></div><div style="width:0px;"><span id="txt1_e7275a" class="nokern" data-width="170.666672" style="left:270.697px;top:-16.846px;">树上操作</span></div><div style="width:0px;"><span id="txt2_e7275a" class="nokern" data-width="246.869324" style="left:9.6px;top:-18.443px;">[HAOI2015] </span></div><div style="width:0px;"><span id="txt3_e7275a" class="nokern" data-width="170.666672" style="left:269.1px;top:-18.443px;">树上操作</span></div></div><div id="spr7_e7275a" style="left:17.25px;top:66px;"><img id="img3_e7275a" src="data/img26.png" width="1252.5" height="627.75" alt="	本题包含三个操作：\
	1. 单点修改：节点 x 的权值增加 a。\
	2. 子树修改：以 x 为根的子树内所有节点的权值增加 a。\
	3. 前缀路径查询：查询节点 x 到根节点（节点 1）的路径权值和。\
	由于树上的操作不方便直接用线段树或树状数组维护，我们首先需要利用 DFS 序，将树转化为一维数组，把“子树”转化为连续的“区间”。令 in[x] 为节点进入的时间戳，out[x] 为节点离开的时间戳，那么以 x 为根的子树刚好对应区间 [in[x], out[x]]。\
	设 getSum(x) 表示从根节点到节点 x 的路径权值和。初始的路径和可以通过一遍 DFS 预处理得到，保存在 sum[x] 中。\
	接下来的核心在于：修改操作会给 getSum(x) 带来多少增量？\
	1. 处理操作 1（节点 x 增加 k）\
	如果节点 x 增加了 k，那么对于 x 子树内的任意节点 y，其到根节点的路径上一定会经过 x。所以，x 子树内的所有节点的 getSum 都会增加 k。利用差分思想，我们在区间 [in[x], out[x]] 加上 k。可以用树状数组 bit1 来维护这个常数增量。\
	2. 处理操作 2（子树 x 整体增加 k）\
	如果是子树 x 内的所有节点都增加了 k。对于子树内的一个目标节点 y，从 x 到 y 路径上的所有节点（共有 dep[y] - dep[x] + 1 个）都被增加了 k。\
	因此，该操作对 getSum(y) 的增量为：\
Δ=𝑘× 𝑑𝑒𝑝 𝑦 −𝑑𝑒𝑝 𝑥 +1 \
\
	展开合并得到：\
Δ=𝑘×𝑑𝑒𝑝 𝑦 −𝑘× 𝑑𝑒𝑝 𝑥 −1 \
	为了分别维护这两部分，我们使用两个树状数组：\
	- bit2 维护深度系数：在区间 [in[x], out[x]] 加上 k。查询时，用 bit2.ask(in[y]) * dep[y] 还原这部分增量。\
	- bit1 维护常数项：在区间 [in[x], out[x]] 加上 −𝑘× 𝑑𝑒𝑝 𝑥 −1 。查询时直接加上 bit1.ask(in[y])。\
	3. 处理操作 3（查询节点 x 到根节点的路径和）\
	结合预处理的初始和与两个树状数组的动态增量：\
	最终答案 = sum[x] + bit1.ask(in[x]) + bit2.ask(in[x]) * dep[x]。\
"/></div></div></div>', '{"s":[]}');})();