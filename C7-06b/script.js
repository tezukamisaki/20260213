const headings = document.querySelectorAll(".heading");

// スクロール時に呼び出す関数
const onScroll = () => {
  // ビューポートの高さ
  const windowHeight = window.innerHeight;

  headings.forEach((heading) => {
    // heading の位置情報を取得
    const rect = heading.getBoundingClientRect();

    // 要素がまったく見えていない場合は何もしない
    if (rect.bottom < 0 || rect.top > windowHeight) {
      return;
    }

    // 要素がビューポート内を移動する間 (上端がビューポート下端に触れてから
    // 下端がビューポート上端に触れるまで) を 0〜1 として進捗を計算する
    //   - 要素が画面に入り始めるとき: rect.top === windowHeight → progress = 0
    //   - 要素が画面から出る直前: rect.bottom === 0 → progress = 1
    //
    // 進捗 = 今どのくらいスクロールしたか / 全体スクロール量
    // 全体スクロール量 = 要素の高さ + 画面の高さ
    const totalScroll = rect.height + windowHeight;
    // 上端からの進捗 = 「ビューポート下端 - 要素の上端」
    const scrolled = windowHeight - rect.top;
    // 0~1に正規化
    let progress = scrolled / totalScroll;
    // 範囲外を補正
    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;

    // progress(0~1) を 0~100 に変換
    const offset = progress * 100;

    // グラデーションの位置を更新
    heading.style.backgroundImage = `
          linear-gradient(
            45deg,
            rgb(37, 47, 255) ${0 - offset}%,
            rgb(124, 192, 226) ${50 - offset}%,
            rgb(242, 233, 102) ${120 - offset}%
          )
        `;
  });
}

// ページ読み込み時にも初回実行
onScroll();
// スクロールイベントを監視
window.addEventListener("scroll", onScroll);