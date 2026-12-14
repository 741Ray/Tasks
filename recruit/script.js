// ========== 1. 问答折叠部分 ==========
const questions = document.querySelectorAll(".faq-q");

questions.forEach(function (question) {
  question.addEventListener("click", function () {
    const item = question.parentElement;   // 当前被点的这一条问答

    // 可以理解为一个"开关"：本来开着就关掉，本来关着就打开
    if (item.classList.contains("open")) {
      item.classList.remove("open");
    } else {
      item.classList.add("open");
    }
  });
});


// ========== 2. 复制邮箱链接 ==========
const copyBtn = document.getElementById("copy-btn");
const emailText = document.getElementById("email-text");

copyBtn.addEventListener("click", function () {
  const email = emailText.textContent;           // 读出邮箱地址
  navigator.clipboard.writeText(email);          // 放进剪贴板
  alert("邮箱已复制：" + email);                  // 出现弹窗
});


