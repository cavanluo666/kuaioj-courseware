(function(){var loadHandler=window['sl_{9D17C32A-9F3F-4F1D-B410-27E24F3740D4}'];loadHandler&&loadHandler(23, '<div id="spr0_e94885"><div id="spr1_e94885" class="kern slide"><img id="img4_e94885" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_e94885"><img id="img0_e94885" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_e94885" style="left:0px;top:52.624px;"><img id="img1_e94885" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_e94885" style="left:0.477px;top:722.568px;"><img id="img2_e94885" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_e94885" class="kern slide"><div id="spr6_e94885" style="left:30.404px;top:6.868px;"><div style="width:0px;"><span id="txt0_e94885" class="nokern" data-width="190.847992" style="left:11.058px;top:-14.079px;">[NOI2001] </span></div><div style="width:0px;"><span id="txt1_e94885" class="nokern" data-width="410.666656" style="left:212.225px;top:-14.079px;">食物链（扩展域并查集）</span></div><div style="width:0px;"><span id="txt2_e94885" class="nokern" data-width="190.847992" style="left:9.6px;top:-15.538px;">[NOI2001] </span></div><div style="width:0px;"><span id="txt3_e94885" class="nokern" data-width="410.666656" style="left:210.767px;top:-15.538px;">食物链（扩展域并查集）</span></div></div><div id="spr7_e94885" style="left:18.75px;top:75px;"><img id="img3_e94885" src="data/img184.png" width="1249.5" height="609.75" alt="	因为动物有 𝐴,𝐵,𝐶 三种，且构成了 𝐴 →𝐵 →𝐶 →𝐴 的环形食物链，任意两个动物之间的关系只有三种：同类、吃、被吃。\
我们可以给每一个动物 i 开辟三个“域”（即三个并查集节点），分别代表它的三种相对身份：\
		1. x：代表 x 的同类域。\
		2. x + N：代表 x 的猎物域（被 x 吃的物种）。\
		3. x + 2N：代表 x 的天敌域（吃 x 的物种）。\
	因此，我们需要初始化一个大小为 3N 的并查集数组。如果两个节点在并查集中被合并到一个集合，就意味着“这两个节点的身份描述是同时成立的”。\
在处理每一句话时，我们首先要排除最简单的假话情况：\
	• 越界：如果 X &gt; N 或 Y &gt; N，这句话必然是假话。\
	• 自吃：如果是第二种说法（X 吃 Y），且 X 等于 Y，这句话必然是假话。\
	排除上述情况后，我们需要利用已有的并查集信息来验证当前说法是否与历史真话冲突。如果不冲突，则将这句话包含的新关系合并到并查集中。\
	情况一： 1 X Y（X 和 Y 是同类）\
	• 判定冲突（假话）：\
		· 如果 X 吃 Y（即 Y 在 X 的猎物域中：find(x) 等于 find(y + n)），冲突。\
		· 如果 Y 吃 X（即 X 在 Y 的猎物域中：find(x) 等于 find(y + 2n) 或者说 find(x + n) 等于 find(y)），冲突。\
	• 如果不冲突，合并关系（真话）：\
	既然 X 和 Y 是同类，那么它们的同类、猎物、天敌都应该分别一致：\
		· unite(x, y)：X 的同类就是 Y 的同类。\
		· unite(x + n, y + n)：X 的猎物就是 Y 的猎物。\
		· unite(x + 2n, y + 2n)：X 的天敌就是 Y 的天敌。\
	情况二： 2 X Y（X 吃 Y）\
	• 判定冲突（假话）：\
		· 如果 X 和 Y 是同类（即 find(x) 等于 find(y)），冲突。\
		· 如果 Y 吃 X（即 X 在 Y 的猎物域中：find(x) 等于 find(y + n)），冲突。\
	• 如果不冲突，合并关系（真话）：\
	由于食物链是环形的（𝑋→𝑌→𝑍→𝑋），X 吃 Y 会产生连锁反应：\
		· unite(x + n, y)：Y 是 X 的猎物（合并 X 的猎物域与 Y 的同类域）。\
		· unite(x + 2n, y + n)：Y 的猎物，就是 X 的天敌（因为环形，吃猎物的人的猎物，必定能吃自己）。\
		· unite(x, y + 2n)：X 是 Y 的天敌（合并 X 的同类域与 Y 的天敌域）。\
"/></div></div></div>', '{"s":[]}');})();