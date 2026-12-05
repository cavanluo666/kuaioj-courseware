(function(){var loadHandler=window['sl_{409D9206-0AFA-4618-95E7-26DA6AAB3601}'];loadHandler&&loadHandler(46, '<div id="spr0_19b40366"><div id="spr1_19b40366" class="kern slide"><img id="img4_19b40366" src="data/img3.png" width="1280px" height="720px" alt="" style="left:0px;top:0px;"/><div id="spr3_19b40366"><img id="img0_19b40366" src="data/img0.png" width="1280.25" height="720" alt="" style="left:-0.094px;"/></div><div id="spr4_19b40366" style="left:0px;top:53.568px;"><img id="img1_19b40366" src="data/img4.jpg" width="42" height="34.5" alt="" style="left:-0.097px;top:-0.094px;"/></div><div id="spr5_19b40366" style="left:0.477px;top:722.568px;"><img id="img2_19b40366" src="data/img5.png" width="24.75" height="1279.5" alt="" style="left:0.082px;top:0.009px;"/></div></div><div id="spr2_19b40366" class="kern slide"><div id="svg0_19b40366" style="left:15.207px;top:74.618px;"><svg width="1241" height="610" viewBox="-1.5 -1.5 1241 610"><path fill="#ffffff" stroke="#2f5597" stroke-width="3" stroke-linecap="butt" stroke-linejoin="round" stroke-dasharray="12,9" d="M1.5,1.5 h1234.759 v603.934 h-1234.759 Z"/></svg></div><div id="spr6_19b40366" style="left:27.75px;top:84.75px;"><img id="img3_19b40366" src="data/img59.png" width="1209.75" height="585" alt="	本题初始攻击力范围 𝑚≤ 10 9 ，如果从 0 到 m 暴力枚举每个数并模拟 n 次防御门操作，时间复杂度将达到 𝑂 𝑛⋅𝑚 ，必然会超时 TLE。\
	突破口在于位运算的独立性：无论是 AND、OR 还是 XOR，二进制数每一位的运算结果只受这一位的初始状态和操作数影响，与其他位互不干扰。因此，我们可以将初始攻击力拆解成 30 个二进制位（ 10 9 &lt; 2 30 ），分别讨论每一位填 0 或填 1 的最终结果。\
	由于在二进制中，较高位的一个 1 严格大于其后面所有位的 1 之和，即  2 𝑖 &gt; 𝑗=0 𝑖−1  2 𝑗  。因此，在保证初始攻击力不超过 m 的前提下，我们应该从高位到低位优先保证高位的运算结果能变成 1。\
	为了避免对每一位进行重复计算，我们可以利用两个变量进行整体并行模拟：\
	a：初始值的二进制位全为 0。用来模拟初始攻击力的每一位全是 0 时，经过所有防御门后的结果。\
	b：初始值的二进制位（前 30 位）全为 1。用来模拟初始攻击力的每一位全是 1 时，经过所有防御门后的结果。\
	我们让 a 和 b 顺次与每个防御门的参数进行对应的位运算。由于位运算是按位独立的，当所有的门都处理完毕后，我们可以得出以下结论：\
	如果最终结果的第 i 位中 a[i] = 1，意味着：初始攻击力的第 i 位如果填 0，经过所有门后该位会变成 1。\
	如果最终结果的第 i 位中 b[i] = 1，意味着：初始攻击力的第 i 位如果填 1，经过所有门后该位会变成 1。\
	知道了每一位填 0 和填 1 的结果后，我们需要一个变量 ans 来记录最终能造成的最大伤害，以及一个变量 cost 来记录我们拼凑初始攻击力时消耗的额度（必须时刻保证 𝑐𝑜𝑠𝑡 ≤𝑚）。\
	我们从最高位（第 29 位）开始，向下倒序枚举每一位 i，进行如下决策：\
	1. 首选零成本置位： 如果 a[i] = 1。\
	这意味着我们在这一位初始填 0，最终就能产生 1 的伤害。这不仅增加了最终伤害，而且完全不需要消耗初始攻击力额度（即 cost 不增加）。因此，我们无条件在这一位填 0，并将 ans 的第 i 位置为 1。\
	2. 次选消耗额度置位： 如果 a[i] = 0，但 b[i] = 1。\
	这意味着只有在初始位置填 1，最终才能产生伤害。此时我们需要评估当前额度：判断当前已经消耗的 cost 加上在这一位填 1 的代价（即  2 𝑖 ），是否仍然不超过上限 m。\
	如果 𝑐𝑜𝑠𝑡+ 1≪𝑖 ≤𝑚：说明额度足够，我们果断在初始位置填 1，将 cost 累加上  2 𝑖 ，并将 ans 的第 i 位置为 1。\
	如果额度超限：由于剩余攻击力不足以支撑该位填 1，只能放弃该位，在初始位置填 0，最终该位伤害维持为 0。\
	3. 默认放弃置位： 如果 a[i] = 0 且 b[i] = 0。\
	说明无论初始填 0 还是 1，最终都会变成 0。为了给更低位节省宝贵的攻击力额度，我们一律选择填 0。此时 ans 的第 i 位保持为 0，cost 不增加。另外，如果 a[i] = 1 且 b[i] = 1，根据逻辑原则我们已经在第一步优先处理过了。\
	时间复杂度 O(n)。我们只需要遍历一遍所有的防御门（n 次操作）完成状态模拟，随后再通过 30 次常数级循环。\
"/></div><div id="spr7_19b40366" style="left:34.782px;"><div style="width:0px;"><span id="txt0_19b40366" class="nokern" data-width="245.376007" style="left:11.336px;top:-19.612px;">[NOI2014] </span></div><div style="width:0px;"><span id="txt1_19b40366" class="nokern" data-width="336.000000" style="left:270.003px;top:-19.612px;">起床困难综合症</span></div><div style="width:0px;"><span id="txt2_19b40366" class="nokern" data-width="245.376007" style="left:9.6px;top:-21.348px;">[NOI2014] </span></div><div style="width:0px;"><span id="txt3_19b40366" class="nokern" data-width="336.000000" style="left:268.267px;top:-21.348px;">起床困难综合症</span></div></div></div></div>', '{"s":[]}');})();