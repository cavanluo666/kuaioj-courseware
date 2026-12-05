(function(){var loadHandler=window['sl_{409D9206-0AFA-4618-95E7-26DA6AAB3601}'];loadHandler&&loadHandler(43, '<div id="spr0_19b3f126"><div id="spr1_19b3f126" class="kern slide"><img id="img4_19b3f126" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_19b3f126"><img id="img0_19b3f126" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_19b3f126" style="left:0px;top:53.568px;"><img id="img1_19b3f126" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_19b3f126" style="left:0.477px;top:722.568px;"><img id="img2_19b3f126" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_19b3f126" class="kern slide"><div id="svg0_19b3f126" style="left:21.176px;top:83.845px;"><svg width="1238" height="585" viewBox="-1.5 -1.5 1238 585"><path fill="#ffffff" stroke="#2f5597" stroke-width="3" stroke-linecap="butt" stroke-linejoin="round" stroke-dasharray="12,9" d="M1.5,1.5 h1231.648 v578.306 h-1231.648 Z"/></svg></div><div id="spr6_19b3f126" style="left:34.5px;top:99.75px;"><img id="img3_19b3f126" src="data/img55.png" width="1194.75" height="552" alt="	由于 1≤𝑁≤ 10 18 ，若使用循环直接去计算异或和，时间复杂度为 𝒪 𝑁 ，必然会超时（TLE）。因此需要寻找时间复杂度更优的规律。\
	异或运算有个核心性质：相同的二进制位异或结果为 0。\
	观察任意从 4k 开始的四个连续整数：4k, 4k+1, 4k+2, 4k+3。在二进制下，这四个数有一个特征：除了最后两位，它们高位完全相同。\
	● 高位处理： 由于这组内共有 4 个数（偶数个），相同的高位在异或时会两两抵消，结果为 0。\
	● 低位处理： 它们的最后两位固定为 00, 01, 10, 11。我们将这四种状态进行异或：   𝟎𝟎  𝟐 ⊕  𝟎𝟏  𝟐 ⊕  𝟏𝟎  𝟐 ⊕  𝟏𝟏  𝟐 =  𝟎𝟎  𝟐 →𝟎。\
	得出结论： 任意满足 4𝑘⊕ 4𝑘+1 ⊕ 4𝑘+2 ⊕ 4𝑘+3  的组合，其结果恒为 0。\
	考虑从 0 到 N 一共 N+1 个数，每 4 个数分一组，会有 4 种情况。\
	情况 1：r = 0 （从 0 开始分组，剩余 0 个）\
	此时序列为：    0⊕1⊕2⊕3   0 ⊕…⊕   𝑁−3⊕…⊕𝑁   0  刚好 4 个一组没有剩余，全部抵消。 答案：0。\
	情况 2：r = 1 （从 0 开始分组，剩余 1 个）\
	此时序列为：    0⊕1⊕2⊕3   0 ⊕…⊕   𝑁−4⊕…⊕𝑁−1   0 ⊕𝑁 前面的组全部抵消为 0，最后一组剩 1 个就是 N。 答案：N。\
	情况 3：r = 2 （从 0 开始分组，剩余 2 个）\
	此时序列为：    0⊕1⊕2⊕3   0 ⊕…⊕   𝑁−5⊕…⊕𝑁−2   0 ⊕ 𝑁−1 ⊕𝑁 前面的组全部抵消，最后一组剩 2 个 N 与 N-1 且后两位 N-1 为   00  2  N 为   01  2  其他位相同，异或抵消。 答案：1。\
	情况 4：r = 3 （从 0 开始分组，剩余 3 个）\
	此时序列为：    0⊕1⊕2⊕3   0 ⊕…⊕   𝑁−6⊕…⊕𝑁−3   0 ⊕ 𝑁−2 ⊕ 𝑁−1 ⊕𝑁 前面的组全部抵消，最后一组剩 3 个，前两个数异或结果为 1，相当于 1 与 N 取异或。 答案：𝑁 ⊕1。\
"/></div><div id="spr7_19b3f126" style="left:34.782px;"><div style="width:0px;"><span id="txt0_19b3f126" class="nokern" data-width="240.000000" style="left:11.336px;top:-19.612px;">数列之异或</span></div><div style="width:0px;"><span id="txt1_19b3f126" class="nokern" data-width="240.000000" style="left:9.6px;top:-21.348px;">数列之异或</span></div></div></div></div>', '{"s":[]}');})();