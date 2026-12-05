(function(){var loadHandler=window['sl_{C7C6C2B7-2250-4710-9D86-E2B0D04FE6B8}'];loadHandler&&loadHandler(13, '<div id="spr0_dc2dd8"><div id="spr1_dc2dd8" class="kern slide"><img id="img4_dc2dd8" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_dc2dd8"><img id="img0_dc2dd8" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_dc2dd8" style="left:0px;top:67.075px;"><img id="img1_dc2dd8" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_dc2dd8" style="left:0.477px;top:722.568px;"><img id="img2_dc2dd8" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_dc2dd8" class="kern slide"><div id="spr6_dc2dd8" style="left:24px;top:97.5px;"><img id="img3_dc2dd8" src="data/img27.png" width="1244.25" height="560.25" alt=" 	考虑 st 表能够处理重叠区间的核心原因在于：\
	对于运算 op，如果满足 𝑥 op 𝑥=𝑥（幂等性）且满足结合律，则可以将大区间  𝐿,𝑅  拆分为两个重叠的子区间 A 和 B（𝐴∪𝐵= 𝐿,𝑅 ），并且：op 全区间 =op op 𝐴 ,op 𝐵   即使 𝐴 ∩𝐵 ≠∅（即有重叠部分），结果依然正确。\
	下面我们从数论的角度严格的说明区间 GCD 问题可以用 st 表维护。 \
	根据唯一分解定理，任意大于 1 的正整数 n 都可以唯一地表示为素数的乘积。\
	𝑛= 𝑝 1  𝑒 1  ⋅ 𝑝 2  𝑒 2  ⋅ 𝑝 3  𝑒 3  ⋯\
	求  GCD A,B  本质上就是对它们的指数数组对应位置求最小值。\
\
𝐺𝐶𝐷 𝐴,𝐵 = 𝑖   𝑝 𝑖  𝑚𝑖𝑛   𝑎 𝑖 , 𝑏 𝑖     \
\
	区间 GCD 问题的本质，是将整数序列分解为若干个相互独立的质数指数序列。\
\
	由于求 GCD 等价于对这些指数序列进行区间最小值 (RMQ) 查询，而最小值运算满足可重复贡献（幂等性），因此 GCD 运算同样满足该性质，可以使用 st 表进行维护。\
"/></div><div id="spr7_dc2dd8" style="left:25.628px;top:13.146px;"><div style="width:0px;"><span id="txt0_dc2dd8" class="nokern" data-width="96.000000" style="left:11.336px;top:-19.612px;">区间</span></div><div style="width:0px;"><span id="txt1_dc2dd8" class="nokern" data-width="93.360001" style="left:110.003px;top:-19.612px;">GCD</span></div><div style="width:0px;"><span id="txt2_dc2dd8" class="nokern" data-width="96.000000" style="left:9.6px;top:-21.348px;">区间</span></div><div style="width:0px;"><span id="txt3_dc2dd8" class="nokern" data-width="93.360001" style="left:108.267px;top:-21.348px;">GCD</span></div></div></div></div>', '{"s":[]}');})();