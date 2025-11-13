import express from 'express';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

app.post('/api/webhook', (req, res) => {
  console.log('Received webhook:', req.body);

  // ここでGoogleスプレッドシートに送信する処理を追加可能
  // 例: fetch()でApps Script WebアプリURLにPOST

  res.status(200).send('OK'); // LINEに必ず200を返す
});

export default app;
