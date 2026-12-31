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
answerFocus: 只买卖一次时，扫描过程中记录历史最低价，并用当天价格减去最低价更新最大利润。可以买卖多次且不能同时持有多笔时，把所有上涨差价累加即可。
followUps:
  - question: 如果最多交易两次怎么做？
    answer: 用状态机维护第一次买、第一次卖、第二次买、第二次卖的最优值。每天按这四个状态转移即可。
  - question: 为什么一次遍历就够？
    answer: 卖出当天的最大利润只取决于此前出现过的最低买入价。边走边更新最低价和最大利润，不必回头比较所有天。
---

只允许买卖一次时，卖出日一定在买入日之后。一遍扫描即可：

```js
function maxProfit(prices) {
  let minPrice = Infinity
  let profit = 0
  for (const price of prices) {
    minPrice = Math.min(minPrice, price)
    profit = Math.max(profit, price - minPrice)
  }
  return profit
}
```

走到每一天，都假设今天卖出，买入价取此前最低价。时间 `O(n)`，空间 `O(1)`。

如果可以买卖多次，但不能同时持有多笔，就把所有相邻上涨段的利润加起来。最多交易两次、有冷冻期这些变体，通常改用动态规划，按“当天持有/不持有”记状态。
