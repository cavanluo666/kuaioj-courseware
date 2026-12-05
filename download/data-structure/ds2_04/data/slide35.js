(function(){var loadHandler=window['sl_{C7C6C2B7-2250-4710-9D86-E2B0D04FE6B8}'];loadHandler&&loadHandler(34, '<div id="spr0_dcb20c"><div id="spr1_dcb20c" class="kern slide"><img id="img4_dcb20c" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_dcb20c"><img id="img0_dcb20c" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_dcb20c" style="left:0px;top:67.075px;"><img id="img1_dcb20c" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_dcb20c" style="left:0.477px;top:722.568px;"><img id="img2_dcb20c" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_dcb20c" class="kern slide"><div id="spr6_dcb20c" style="left:24px;top:75.75px;"><img id="img3_dcb20c" src="data/img72.png" width="1237.5" height="610.5" alt="	考虑枚举所有区间  𝑙,𝑟 ，枚举每一个 l 再枚举每一个 r，计算区间最大值 max 与区间位或和 sor。若 𝑠𝑜𝑟 &gt; max⁡，则答案加一。时间复杂度为 𝑂  𝑛 2  ，在 n 最大值为 2× 10 5  的数据范围下会超时。\
	满分思路：\
	我们利用位或运算（OR）的性质：对于任何非负整数，位或的结果一定大于或等于参与运算的任何一个数。即：𝑠𝑜𝑟 𝑙,𝑟 ≥ 𝑚𝑎𝑥  𝑙,𝑟   始终成立。因此，题目要求的 𝑠𝑜𝑟 &gt; 𝑚𝑎𝑥，等价于用总区间个数减去满足 𝑠𝑜𝑟 = 𝑚𝑎𝑥⁡ 的区间个数。总区间数为  𝑛× 𝑛+1  2 （含长度为 1 的区间，此类区间必有 𝑠𝑜𝑟 = 𝑚𝑎𝑥）。\
	考虑优化枚举。我们可以枚举每一个  𝑎 𝑖 ，将其作为区间的最大值，统计有多少个以  𝑎 𝑖  为最大值的区间满足 𝑠𝑜𝑟 =  𝑎 𝑖 。\
	(1)首先确定最大值贡献范围，对于每个  𝑎 𝑖 ，可以用单调栈或二分 + ST 表，找到左侧第一个大于它的位置 L 和右侧第一个大于等于它的位置 R（此处通过“左开右闭”原则防止重复统计最大值相同的区间）。则以  𝑎 𝑖  为最大值的区间范围必须在  𝐿,𝑅  内。\
	(2)其次确定位或限制范围，在满足上述条件范围内，要求区间位或和等于  𝑎 𝑖 。这意味着区间内的所有数  𝑎 𝑗  必须满足： 𝑎 𝑗  的二进制位中，凡是  𝑎 𝑖  为 0 的位， 𝑎 𝑗  也必须为 0（即  𝑎 𝑗  |  𝑎 𝑖 = 𝑎 𝑖 ）。\
计算不合法区间：\
找到左侧最远的位置 lm，使得区间 [lm, i] 的位或和仍为 a_i。\
找到右侧最远的位置 rm，使得区间 [i, rm] 的位或和仍为 a_i。\
最终，以 a_i 为最大值且满足 sor = max 的区间左端点范围是 [\\max(L+1, lm), i]，右端点范围是 [i, \\min(R-1, rm)]。\
因此，通过组合计数，减去这些不合法的区间数量即可得到答案。\
\
该性质维护：使用 ST 表 分别维护区间的 最大值 和 位或和。\
\
查找边界：使用 二分查找 配合 ST 表在 O(\\log n) 时间内确定每个 a_i 的四个边界值 (L, R, lm, rm)。\
时间复杂度：ST 表预处理 O(n \\log n)，主逻辑 n 次二分 O(n \\log n)。总复杂度 O(n \\log n)，能够通过本题。\
"/></div><div id="spr7_dcb20c" style="left:25.628px;top:11.58px;"><div style="width:0px;"><span id="txt0_dcb20c" class="nokern" data-width="183.850693" style="left:11.197px;top:-16.846px;">[CF875D]</span></div><div style="width:0px;"><span id="txt1_dcb20c" class="nokern" data-width="170.666672" style="left:204.197px;top:-16.846px;">高声呐喊</span></div><div style="width:0px;"><span id="txt2_dcb20c" class="nokern" data-width="183.850693" style="left:9.6px;top:-18.443px;">[CF875D]</span></div><div style="width:0px;"><span id="txt3_dcb20c" class="nokern" data-width="170.666672" style="left:202.6px;top:-18.443px;">高声呐喊</span></div></div></div></div>', '{"s":[]}');})();