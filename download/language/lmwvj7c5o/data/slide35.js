(function(){var loadHandler=window['sl_{409D9206-0AFA-4618-95E7-26DA6AAB3601}'];loadHandler&&loadHandler(34, '<div id="spr0_19b3c023"><div id="spr1_19b3c023" class="kern slide"><img id="img4_19b3c023" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_19b3c023"><img id="img0_19b3c023" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_19b3c023" style="left:0px;top:67.075px;"><img id="img1_19b3c023" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_19b3c023" style="left:0.477px;top:722.568px;"><img id="img2_19b3c023" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_19b3c023" class="kern slide"><div id="svg0_19b3c023" style="left:40.034px;top:106.23px;"><svg width="1185" height="533" viewBox="-1.5 -1.5 1185 533"><path fill="#ffffff" stroke="#2f5597" stroke-width="3" stroke-linecap="butt" stroke-linejoin="round" stroke-dasharray="12,9" d="M1.5,1.5 h1178.483 v526.694 h-1178.483 Z"/></svg></div><div id="spr6_19b3c023" style="left:55.5px;top:116.25px;"><img id="img3_19b3c023" src="data/img45.png" width="1144.5" height="506.25" alt="	将所有筷子按长度排序。成双的筷子会排在一起。我们只需要按照每两个元素一组去判断，如果发现 𝑎 𝑖 ≠𝑎 𝑖+1 ，那么 𝑎 𝑖  就是落单的。\
	在 𝑛= 10 7  的规模下排序的时间复杂度为 𝑂 𝑛 log 𝑛  ，会超时 TLE。\
	由于异或运算存在以下 3 个性质：\
		1. 自反性： 𝑥 ⊕𝑥 = 0。  \
		2. 单位元： 𝑥 ⊕0 = 𝑥。  \
		3. 交换律： 𝑥 ⊕ 𝑦 = 𝑦 ⊕ 𝑥\
		4. 结合律：  𝑥⊕𝑦 ⊕𝑧=𝑥⊕ 𝑦⊕𝑧 \
	由于题目保证“只有一只筷子落单，其余全部成双”：\
	当我们把所有筷子的长度全部异或在一起时：\
𝑟𝑒𝑠= 𝑎 1 ⊕ 𝑎 2 ⊕ 𝑎 3 ⊕…⊕ 𝑎 𝑛 \
	根据交换律，我们可以把相同的数字放在一起：\
𝑟𝑒𝑠= 𝑥⊕𝑥 ⊕ 𝑦⊕𝑦 ⊕…⊕𝑧\
	成对的数字异或结果均为 0，最后变成：\
𝑟𝑒𝑠 = 0 ⊕0 ⊕…⊕𝑧 = 𝑧\
	最终的结果 res 就是那个落单的长度 z。\
"/></div><div id="spr7_19b3c023" style="left:38.644px;top:11.527px;"><div style="width:0px;"><span id="txt0_19b3c023" class="nokern" data-width="144.000000" style="left:11.336px;top:-19.612px;">找筷子</span></div><div style="width:0px;"><span id="txt1_19b3c023" class="nokern" data-width="144.000000" style="left:9.6px;top:-21.348px;">找筷子</span></div></div></div></div>', '{"s":[]}');})();