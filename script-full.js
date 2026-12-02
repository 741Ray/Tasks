// 找到所有图片和信息区
const photos = document.querySelectorAll(".gallery img");
const info = document.getElementById("info");

// 给每张图片绑定点击事件
photos.forEach(function (photo) {
  photo.addEventListener("click", function () {
    // this = 被点的那张图，dataset.place 读出它自带的地点
    const place = this.dataset.place;
    // 把地点写进信息区显示出来
    info.textContent = "位于：" + place;
  });
});
