// 无限循环滚动效果
const container = document.getElementById("scroll-container");

// 复制一份图片列表用于循环滚动
container.innerHTML += container.innerHTML;

let scrollY = 0;

function loopScroll() {
  scrollY += 1; // 调整速度
  container.style.transform = `translateY(${-scrollY}px)`;

  // 重置循环
  if (scrollY >= container.scrollHeight / 2) {
    scrollY = 0;
  }
  requestAnimationFrame(loopScroll);
}

// 启动动画
loopScroll();