(function(){var loadHandler=window['sl_{E55217BF-F50E-4850-B706-E6F83BF95902}'];loadHandler&&loadHandler(7, '<div id="spr0_b60b64"><div id="spr1_b60b64" class="kern slide"><img id="img7_b60b64" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_b60b64"><img id="img0_b60b64" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_b60b64" style="left:0px;top:67.075px;"><img id="img1_b60b64" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_b60b64" style="left:0.477px;top:722.568px;"><img id="img2_b60b64" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_b60b64" class="kern slide"><div id="spr6_b60b64" style="left:29.252px;top:12.86px;"><div style="width:0px;"><span id="txt0_b60b64" class="nokern" data-width="240.000000" style="left:11.336px;top:-19.612px;">前缀和扩展</span></div><div style="width:0px;"><span id="txt1_b60b64" class="nokern" data-width="240.000000" style="left:9.6px;top:-21.348px;">前缀和扩展</span></div></div><div id="spr7_b60b64" style="left:27.75px;top:78px;"><img id="img3_b60b64" src="data/img21.png" width="1232.25" height="214.5" alt="	与前缀和类似的操作还有 前缀异或和、前缀积 和 前缀最值 等。\
	1. 前缀异或和根据 (a ^ b) ^ b = a 的性质，使得前缀异或和与前缀和的操作完全类似。\
	2. 前缀积计算时容易超过整型数据范围，通常会用高精度算法或模意义下的乘法逆元处理。 \
	3. 前缀最值通过与前缀和相同的预处理方式记录区间  1,𝑖  的最值。但因为最值操作不存在逆运算（加法逆运算为减法，乘法逆运算为除法）故无法用区间  1,𝑙  最值与  1,𝑟  最值计算区间  𝑙,𝑟  最值。\
	维护后缀和、后缀异或和、后缀积 或 后缀最值 等与前缀操作逻辑类似，预处理时从后往前即可。\
"/></div><div id="spr8_b60b64" style="left:440.25px;top:339.75px;"><img id="img4_b60b64" src="data/img22.png" width="388.5" height="336.75" alt="前缀积\
 𝑠 0 =1	\
 𝑠 1 = 𝑎 1 \
 𝑠 2 = 𝑎 1 ×  𝑎 2 \
 𝑠 3 = 𝑎 1 × 𝑎 2 × 𝑎 3   \
…  \
 𝑠 𝑖 = 𝑎 1 × 𝑎 2 × 𝑎 3 ×…× 𝑎 𝑖   \
"/></div><div id="spr9_b60b64" style="left:19.5px;top:339.75px;"><img id="img5_b60b64" src="data/img23.png" width="387.75" height="336.75" alt="前缀异或和\
 𝑠 0 =0	\
 𝑠 1 = 𝑎 1 \
 𝑠 2 = 𝑎 1  ^  𝑎 2 \
 𝑠 3 = 𝑎 1  ^  𝑎 2  ^  𝑎 3   \
…  \
 𝑠 𝑖 = 𝑎 1  ^  𝑎 2  ^  𝑎 3  ^ … ^  𝑎 𝑖   \
"/></div><div id="spr10_b60b64" style="left:843px;top:339.75px;"><img id="img6_b60b64" src="data/img24.png" width="418.5" height="336.75" alt="前缀最值\
 𝑚 0 =−𝑖𝑛𝑓	\
 𝑚 1 = 𝑎 1 \
 𝑚 2 =𝑚𝑎𝑥( 𝑎 1 ,  𝑎 2 )\
 𝑚 3 =𝑚𝑎𝑥( 𝑎 1 ,  𝑎 2 , 𝑎 3 ) \
…  \
 𝑚 𝑖 = 𝑚𝑎𝑥( 𝑎 1 , 𝑎 2 , 𝑎 3 ,…, 𝑎 𝑖−1 , 𝑎 𝑖 ) \
"/></div></div></div>', '{"s":[]}');})();