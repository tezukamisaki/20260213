// セクションIDに対応する背景色をまとめたオブジェクト
const sectionColors = {
  section1: "#fff9c4", // 薄い黄色
  section2: "#fad296", // 薄いオレンジ
  section3: "#f8bbd0" // 薄いピンク
};

// 監視対象となる全てのセクション要素を取得
const sections = document.querySelectorAll("section");

// IntersectionObserver のオプション
const options = {
  threshold: 0.5 // 画面に50%見えたら交差とみなす
};

// IntersectionObserverのコールバック関数
const callback = (entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // 交差したセクションのIDをキーにして色を取得
      const color = sectionColors[entry.target.id];
      // bodyの背景色を切り替える
      document.body.style.backgroundColor = color;
    }
  });
};

// IntersectionObserverを作成し、各セクションを監視
const observer = new IntersectionObserver(callback, options);
sections.forEach((section) => observer.observe(section));