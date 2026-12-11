// Luca 卡盒的 AI 助手：用学过的词编句子和小故事（共用组件见 ai.js）
(function () {
  function learned() { try { return window.LUCA ? window.LUCA.learned() : []; } catch (e) { return []; } }
  window.AI_APP = {
    app: 'phonics', title: 'Luca 的故事小助手', placeholder: '比如：用 -at 的词编一个故事',
    chips: [
      { label: '用学过的词编小故事', q: '用 Luca 已经学过的词编一个 4–6 句的小故事，让他自己读。最后给家长一句中文带读提示。' },
      { label: '出 5 个句子练读', q: '用学过的词出 5 个短句子让 Luca 读，从容易到难。' },
      { label: '今天该练什么', q: '根据学过的词，下一步练什么发音最合适？给家长 2–3 条中文建议。' }
    ],
    context: function () { var w = learned(); return w.length ? 'Luca 已经学过的词（' + w.length + ' 个）：' + w.slice(0, 300).join(', ') : 'Luca 还没有标记学过的词，请只用最简单的 CVC 词（cat, sat, mat, dog, sun 等）。'; }
  };
})();
