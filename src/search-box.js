/* ============================================================
   Search Box Component  搜索框交互逻辑
   ------------------------------------------------------------
   负责：点击清除按钮 → 清空输入框、保持焦点、并派发 input 事件，
         方便外部监听内容变化。
   清除按钮的“显示 / 隐藏”由 CSS 的 :placeholder-shown 处理，
   这里不需要手动控制。
   ============================================================ */
(function () {
  'use strict';

  function initSearchBox(box) {
    var input = box.querySelector('.search-box__input');
    var clear = box.querySelector('.search-box__clear');
    if (!input || !clear) return;

    clear.addEventListener('click', function () {
      input.value = '';
      input.focus(); // 清空后保持聚焦，方便继续输入
      // 派发 input 事件，让外部监听者（如搜索建议）感知到变化
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }

  function initAll() {
    var boxes = document.querySelectorAll('.search-box');
    Array.prototype.forEach.call(boxes, initSearchBox);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  // 同时挂到全局，便于按需对动态插入的搜索框单独初始化
  window.initSearchBox = initSearchBox;
})();
