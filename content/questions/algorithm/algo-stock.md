---
id: algo-stock
title: 买卖股票的最佳时机怎么做？
category: 算法
hot: true
difficulty: easy
tags:
  - 数组
  - 贪心
  - 动态规划
question: 给定每天股价，只允许买卖一次，求最大利润。请说明思路，并对比可以买卖多次的变体。
answerFocus: 只买卖一次时，扫描过程中记录历史最低价，并用当天价格减去最低价更新最大利润。时间复杂度 O(n)，空间复杂度 O(1)。可以买卖多次且不能同时持有多笔时，把所有上涨差价累加即可。价格一直下跌时利润是 0，不能返回负数。面试时要能说明最多交易两次的状态机，以及为什么一次遍历就够。
followUps:
  - question: 如果最多交易两次怎么做？
    answer: 用状态机维护第一次买、第一次卖、第二次买、第二次卖的最优值。每天按这四个状态转移即可。也可以理解成把数组分成两段，分别做一次交易。
  - question: 为什么一次遍历就够？
    answer: 卖出当天的最大利润只取决于此前出现过的最低买入价。边走边更新最低价和最大利润，不必回头比较所有天。
  - question: 如果必须隔一天才能再买，也就是有冷冻期呢？
    answer: 还是状态机，只是卖出后不能立刻买。多一个冷冻状态，或在买入转移时跳过刚卖出的那天。关键仍是把“持有、不持有、冷冻”定义清楚。
---

只允许买卖一次时，卖出日一定在买入日之后。一遍扫描即可：

```js
function maxProfit(prices) {
  let minPrice = Infinity
  let best = 0
  for (const price of prices) {
    minPrice = Math.min(minPrice, price)
    best = Math.max(best, price - minPrice)
  }
  return best
}
```

可以买卖多次：

```js
function maxProfitMany(prices) {
  let best = 0
  for (let i = 1; i < prices.length; i += 1) {
    if (prices[i] > prices[i - 1]) best += prices[i] - prices[i - 1]
  }
  return best
}
```

边界：

- 空数组或只有一天，利润为 0
- 价格单调下降，利润为 0
- 买入必须发生在卖出之前，不能先卖后买

复杂度：都是一遍扫描，时间 `O(n)`，额外空间 `O(1)`。

面试收束：一次交易记最低买入价，多次交易吃掉所有上涨段。先问清能交易几次，再选贪心或状态机。
