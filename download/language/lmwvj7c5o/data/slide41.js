(function(){var loadHandler=window['sl_{409D9206-0AFA-4618-95E7-26DA6AAB3601}'];loadHandler&&loadHandler(40, '<div id="spr0_19b3e0da"><div id="spr1_19b3e0da" class="kern slide"><img id="img4_19b3e0da" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_19b3e0da"><img id="img0_19b3e0da" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_19b3e0da" style="left:0px;top:67.075px;"><img id="img1_19b3e0da" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_19b3e0da" style="left:0.477px;top:722.568px;"><img id="img2_19b3e0da" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_19b3e0da" class="kern slide"><div id="svg0_19b3e0da" style="left:15.759px;top:76.383px;"><svg width="1254" height="611" viewBox="-1.5 -1.5 1254 611"><path fill="#ffffff" stroke="#2f5597" stroke-width="3" stroke-linecap="butt" stroke-linejoin="round" stroke-dasharray="12,9" d="M1.5,1.5 h1248 v604.244 h-1248 Z"/></svg></div><div id="spr6_19b3e0da" style="left:28.5px;top:86.25px;"><img id="img3_19b3e0da" src="data/img52.png" width="1218" height="590.25" alt="	若对于每组数据 (a, b)，枚举 x 从 0 到 b，令 y = b - x。判断是否满足 𝑥  &amp;  𝑦 = 𝑎。由于 𝑏&lt; 2 60 ，这个范围高达  10 18 。单组测试用例的时间复杂度为 𝑂 𝑏 ，总复杂度 𝑂 𝑇⋅𝑏 。暴力必然会超时 TLE。\
	满分思路：\
	我们需要寻找 x, y 使得：\
		𝑥  &amp;  𝑦 = 𝑎\
		𝑥 + 𝑦 = 𝑏\
	在二进制运算中，有一个非常核心的恒等式：\
𝒙+𝒚= 𝒙 ⊕ 𝒚 +𝟐× 𝒙 &amp; 𝒚 \
	因为 𝑥  &amp;  𝑦 代表的是所有“进位”的位。\
	在加法中，每一位进位都会向左移一位，所以是 2× 𝑥 &amp; 𝑦 。而 𝑥  ⊕ 𝑦 代表的是所有“不进位加法”的结果。\
	我们将题目给定的条件代入公式：\
𝑏= 𝑥 ⊕ 𝑦 +2𝑎\
	由此推导出：\
 𝑥 ⊕ 𝑦 =𝑏−2𝑎\
	令 𝑑 = 𝑏 − 2𝑎。根据上面的推导，如果存在解，那么 d 必须等于 𝑥 ⊕ 𝑦。\
	此时必须满足以下两个充要条件：\
	条件一： 𝑑 ≥0 		\
		因为 x, y 是非负整数，它们的异或结果 𝑥 ⊕ 𝑦 也必须是非负整数。\
	条件二：由于 𝑥⊕𝑦=𝑑 且 𝑥 &amp; 𝑦=𝑎 必然有 𝑑 &amp; 𝑎=0\
		根据题意 𝑎 = 𝑥  &amp;  𝑦。若 a 的某一位是 1，说明 x 和 y 在这一位都是 1。若 d（即 𝑥 ⊕ 𝑦 ）的某一位也是 1，说明 x 和 y 在这一位中有一个是 1，另一个是 0。出现矛盾，同一位不能既满足“都是 1”又满足“只有一个是 1”。因此，d 和 a 的二进制表示中，不能有任何一个共同的 1。\
	故只要满足 𝑏 ≥2𝑎 且   𝑏−2𝑎  &amp; 𝑎 =0，则输出 Yes，否则输出 No。\
"/></div><div id="spr7_19b3e0da" style="left:38.644px;top:11.527px;"><div style="width:0px;"><span id="txt0_19b3e0da" class="nokern" data-width="254.400009" style="left:11.336px;top:-19.612px;">[ABC238D] </span></div><div style="width:0px;"><span id="txt1_19b3e0da" class="nokern" data-width="240.000000" style="left:279.003px;top:-19.612px;">位与与求和</span></div><div style="width:0px;"><span id="txt2_19b3e0da" class="nokern" data-width="254.400009" style="left:9.6px;top:-21.348px;">[ABC238D] </span></div><div style="width:0px;"><span id="txt3_19b3e0da" class="nokern" data-width="240.000000" style="left:277.267px;top:-21.348px;">位与与求和</span></div></div></div></div>', '{"s":[]}');})();