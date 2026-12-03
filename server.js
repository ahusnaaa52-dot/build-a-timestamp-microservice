
import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors({
  origin: true,
  optionsSuccessStatus: 200
}));
app.use(express.static('public'));
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

function handleTimestamp(req, res) {
  const dateParam = req.params.date;
  let date;

  if (dateParam === undefined) {
    date = new Date();
  } else if (/^\d+$/.test(dateParam)) {
    date = new Date(Number(dateParam));
  } else {
    date = new Date(dateParam);
  }

  if (isNaN(date.getTime())) {
    return res.json({ error: 'Invalid Date' });
  }

  return res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
}

app.get('/api', handleTimestamp);
app.get('/api/:date', handleTimestamp);

const PORT = process.env.PORT || 8000;

const listener = app.listen(PORT, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
