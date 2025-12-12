require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// EJS 템플릿 엔진 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// static 파일(css, img 등)
app.use(express.static(path.join(__dirname, 'public')));

// 메인 페이지 라우터
app.get('/', (req, res) => {
  res.render('index', { message: "202445095" });
});

// 서버 시작
app.listen(PORT, () => {
  console.log("서버 실행됨 → http://localhost:" + PORT);
});
