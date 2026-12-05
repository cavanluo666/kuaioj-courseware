(function(){var loadHandler=window['sl_{9D17C32A-9F3F-4F1D-B410-27E24F3740D4}'];loadHandler&&loadHandler(25, '<div id="spr0_e95594"><div id="spr1_e95594" class="kern slide"><img id="img4_e95594" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_e95594"><img id="img0_e95594" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_e95594" style="left:0px;top:52.624px;"><img id="img1_e95594" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_e95594" style="left:0.477px;top:722.568px;"><img id="img2_e95594" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_e95594" class="kern slide"><div id="spr6_e95594" style="left:30.404px;top:6.868px;"><div style="width:0px;"><span id="txt0_e95594" class="nokern" data-width="190.847992" style="left:11.058px;top:-14.079px;">[NOI2001] </span></div><div style="width:0px;"><span id="txt1_e95594" class="nokern" data-width="373.333313" style="left:212.225px;top:-14.079px;">食物链（带权并查集）</span></div><div style="width:0px;"><span id="txt2_e95594" class="nokern" data-width="190.847992" style="left:9.6px;top:-15.538px;">[NOI2001] </span></div><div style="width:0px;"><span id="txt3_e95594" class="nokern" data-width="373.333313" style="left:210.767px;top:-15.538px;">食物链（带权并查集）</span></div></div><div id="spr7_e95594" style="left:21px;top:57px;"><img id="img3_e95594" src="data/img186.png" width="1253.25" height="657.75" alt="	题目中指出动物种类构成一个环：𝐴 →𝐵 →𝐶 →𝐴（箭头表示“吃”）。\
	这种环形关系非常契合取模运算的性质。我们可以用 0, 1, 2 这三个数字来表示两个节点之间的相对关系。\
	对于任意节点 x 和它的父节点（或根节点）root，我们定义数组 dep[x] 为 x 相对于 root 的关系：\
		dep[x] = 0：x 与 root 是同类。\
		dep[x] = 1：x 吃 root。\
		dep[x] = 2：x 被 root 吃（或者说 root 吃 x）。\
	我们可以把关系想象成向量，沿着有向边“累加”关系，并在最后对 3 取模。\
	在并查集寻找根节点的过程中，我们会进行路径压缩，将树变平。此时，节点 x 的父节点直接变成了根节点，因此 x 的权值 dep[x] 也必须更新为“相对于根节点的关系”。利用“向量加法”原理： 𝑥 到根节点的关系= 𝑥 到原来父节点的关系+原来父节点到根节点的关系  % 3\
	对应代码：dep[x] = (dep[x] + dep[fa[x]]) % 3;\
	然后读取每一句话 op x y 后，首先过滤掉明显的假话（题目中的条件 2 和 3）：\
		1. 编号越界：x &gt; n || y &gt; n	\
		2. 自己吃自己：op == 2 &amp;&amp; x == y\
	接下来，将题目给出的输入操作 op 转换为两者的关系权值 rel：\
		当 op = 1（同类）时，两者的相对关系为 0，所以 rel = op - 1 = 0。\
		当 op = 2（x 吃 y）时，两者的相对关系为 1，所以 rel = op - 1 = 1。\
	然后找到 x 和 y 的根节点 rx 和 ry，分两种情况讨论：\
	情况 A：rx = ry（在同一个集合中）\
	既然已经在同一个集合中，说明它们之间的关系已经是确定的。我们需要验证当前的话是否与已知事实冲突。\
	由向量关系可知：x 相对于 y 的关系 = (x 到根的关系 - y 到根的关系)。判断条件：((dep[x] - dep[y] + 3) % 3 != rel) \
	如果计算出来的实际关系不等于当前话语所宣称的 rel，这就是一句假话，ans++。\
	情况 B：rx ≠ ry（不在同一个集合中）\
	这说明 x 和 y 之前的关系是未知的，那么当前的话就是真话。我们需要将它们所在的两个集合合并。\
	假设我们将 rx 连接到 ry 上（即 fa[rx] = ry），此时我们需要计算出 rx 相对于 ry 的新权值 dep[rx]。\
	已知 x 相对于 y 的关系是 rel，即 𝑥 →𝑦 = 𝑟𝑒𝑙。\
	我们要找的是 𝑟𝑥 →𝑟𝑦 的关系，路径是：𝑟𝑥 ←𝑥 →𝑦 →𝑟𝑦。\
	反向走 x 到 rx：-dep[x]，正向走 x 到 y： +rel，正向走 y 到 ry：+dep[y]\
	因此实际关系的计算公式为：dep[rx] = (rel + dep[y] - dep[x] + 3) % 3;\
"/></div></div></div>', '{"s":[]}');})();