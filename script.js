const photos = document.querySelectorAll(".gallery img");  // 找到所有图片和信息区
const info = document.getElementById("info");  // 找到信息显示区域

// 给每张图片绑定点击事件
photos.forEach(function (photo) {
  photo.addEventListener("click", function () {
    const place = this.dataset.place;
    info.textContent = "位于：" + place;
  });
});
