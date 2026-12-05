(function(){var loadHandler=window['sl_{9D17C32A-9F3F-4F1D-B410-27E24F3740D4}'];loadHandler&&loadHandler(28, '<div id="spr0_e966fa"><div id="spr1_e966fa" class="kern slide"><img id="img4_e966fa" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_e966fa"><img id="img0_e966fa" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_e966fa" style="left:0px;top:52.624px;"><img id="img1_e966fa" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_e966fa" style="left:0.477px;top:722.568px;"><img id="img2_e966fa" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_e966fa" class="kern slide"><div id="spr6_e966fa" style="left:30.926px;"><div style="width:0px;"><span id="txt0_e966fa" class="nokern" data-width="190.847992" style="left:11.058px;top:-14.079px;">[NOI2002] </span></div><div style="width:0px;"><span id="txt1_e966fa" class="nokern" data-width="485.333313" style="left:212.225px;top:-14.079px;">银河英雄传说（带权并查集）</span></div><div style="width:0px;"><span id="txt2_e966fa" class="nokern" data-width="190.847992" style="left:9.6px;top:-15.538px;">[NOI2002] </span></div><div style="width:0px;"><span id="txt3_e966fa" class="nokern" data-width="485.333313" style="left:210.767px;top:-15.538px;">银河英雄传说（带权并查集）</span></div></div><div id="spr7_e966fa" style="left:48px;top:81.75px;"><img id="img3_e966fa" src="data/img190.png" width="1191.75" height="564" alt="	因为战舰是以队列（头在前尾在后）的形式整体进行前后拼接合并，我们需要动态维护每艘战舰在当前队列中的相对位置以及当前队列的总长度。\
	我们可以给每一个战舰 i 只开辟一个并查集节点，通过维护节点到其当前父节点（或路径压缩后的根节点）的相对权重（边权）来动态表达它们的位置：\
	d[x]：代表战舰 x 前面有多少艘战舰（即 x 到当前父节点的距离）。\
	sz[x]：代表以 x 为根节点的当前队列的战舰总数。\
	在 find(x) 进行路径压缩时，当前节点直接指向根节点（队首），其权值更新为连通路径上所有父节点权值的累加值：\
d[x] += d[fa[x]]\
因此，我们需要初始化一个大小为 N 的并查集。开始时每艘战舰自成一列：	\
	fa[i] = i：自身作为独立的根。d[i] = 0：自身作为排头，前面有 0 艘战舰。sz[i] = 1：当前队列的大小为 1。\
	在处理每一条指令时，我们根据指令的类型进行分类讨论和处理：\
	情况一：指令是 M x y（x 所在队列接至 y 所在队列尾部）\
	首先通过 find(x) 和 find(y) 寻找各自队列的队首 rx 和 ry。如果 rx != ry（即两战舰当前不在同一列），则执行合并操作。\
	既然 X 所在队列作为一个整体接至 Y 所在队列的尾部，那么 X 队列的排头战舰 rx 前面，增加的战舰数恰好就是当前整个 Y 队列的战舰总数：\
	fa[rx] = ry：将 X 树的根节点挂到 Y 树的根节点上，完成集合合并。\
	d[rx] = sz[ry]：更新 rx 到新根节点 ry 的距离，即 rx 前面多了整个 Y 队列的长度。	\
	sz[ry] += sz[rx]：Y 队列吸收了 X 队列，累加更新新队列的总战舰长度。\
	情况二：指令是 C x y（询问 x 和 y 是否在同一列及其中间的战舰数）\
	首先利用 find(x) 和 find(y) 找出两者的根节点 rx 和 ry，借此判断它们当前是否在同一个集合（同一队列）内：\
	如果 𝑟𝑥 ≠𝑟𝑦：说明当前不在同一列中，直接输出 -1。\
	如果 𝑟𝑥 = 𝑟𝑦：说明在同一列中。由于刚刚执行完 find 操作，x 和 y 的路径已经过压缩，它们的 d 数组都已经更新为当前战舰到队首（根节点）的精确距离。此时，它们之间布置的战舰数目即为两者到队首距离差的绝对值再减去 1：\
	计算公式：𝑎𝑏𝑠 𝑑 𝑥 −𝑑 𝑦  −1\
"/></div></div></div>', '{"s":[]}');})();