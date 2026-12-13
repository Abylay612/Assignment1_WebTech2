const express = require('express');
const app = express();
const PORT = 3000;

// Middleware для чтения данных из HTML-форм (POST)
app.use(express.urlencoded({ extended: true }));

function renderPage({ weight = '', height = '', bmi = null, category = '', colorClass = '', error = '' }) {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BMI Calculator</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: Arial, sans-serif;
      background: #f4f6f9;
      margin: 0;
      padding: 24px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .card {
      background: #ffffff;
      width: 100%;
      max-width: 440px;
      padding: 28px;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    }
    h1 {
      margin-top: 0;
      margin-bottom: 8px;
      font-size: 24px;
      color: #1f2937;
    }
    p.subtitle {
      margin-top: 0;
      margin-bottom: 20px;
      color: #6b7280;
      font-size: 14px;
    }
    .form-group {
      margin-bottom: 16px;
    }
    label {
      display: block;
      margin-bottom: 6px;
      font-weight: bold;
      font-size: 14px;
      color: #374151;
    }
    input {
      width: 100%;
      padding: 10px 12px;
      font-size: 15px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
    }
    input:focus {
      outline: none;
      border-color: #2563eb;
    }
    button {
      width: 100%;
      padding: 12px;
      font-size: 16px;
      font-weight: bold;
      color: #ffffff;
      background: #2563eb;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }
    button:hover {
      background: #1d4ed8;
    }
    .box {
      margin-top: 20px;
      padding: 14px;
      border-radius: 8px;
      font-size: 15px;
    }
    .error {
      background: #fee2e2;
      color: #991b1b;
      border: 1px solid #fca5a5;
    }
    .underweight {
      background: #e0f2fe;
      color: #075985;
      border: 1px solid #7dd3fc;
    }
    .normal {
      background: #dcfce7;
      color: #166534;
      border: 1px solid #86efac;
    }
    .overweight {
      background: #fef9c3;
      color: #854d0e;
      border: 1px solid #fde047;
    }
    .obese {
      background: #fee2e2;
      color: #991b1b;
      border: 1px solid #fca5a5;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>BMI Calculator</h1>
    <p class="subtitle">Введите вес в килограммах (kg) и рост в метрах (m)</p>

    <form id="bmiForm" action="/calculate-bmi" method="POST" novalidate>
      <div class="form-group">
        <label for="weight">Вес (kg)</label>
        <input
          type="number"
          step="any"
          min="0.01"
          id="weight"
          name="weight"
          value="${weight}"
          placeholder="Например, 70"
          required
        />
      </div>

      <div class="form-group">
        <label for="height">Рост (m)</label>
        <input
          type="number"
          step="any"
          min="0.01"
          id="height"
          name="height"
          value="${height}"
          placeholder="Например, 1.75"
          required
        />
      </div>

      <button type="submit">Рассчитать ИМТ</button>
    </form>

    ${error ? `<div class="box error">${error}</div>` : ''}

    ${bmi !== null ? `
      <div class="box ${colorClass}">
        <div><strong>Ваш ИМТ:</strong> ${bmi}</div>
        <div><strong>Категория:</strong> ${category}</div>
      </div>
    ` : ''}
  </div>

  <script>
    const form = document.getElementById('bmiForm');
    form.addEventListener('submit', function (event) {
      const weightVal = Number(document.getElementById('weight').value);
      const heightVal = Number(document.getElementById('height').value);

      if (!Number.isFinite(weightVal) || weightVal <= 0 || !Number.isFinite(heightVal) || heightVal <= 0) {
        event.preventDefault();
        alert('Пожалуйста, введите корректные положительные числа для веса и роста.');
      }
    });
  </script>
</body>
</html>`;
}

// GET / — отображение формы
app.get('/', (req, res) => {
  res.send(renderPage({}));
});

// POST /calculate-bmi — расчёт ИМТ
app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  // Серверная валидация: оба значения присутствуют, конечные числа и > 0
  if (
    req.body.weight === undefined ||
    req.body.height === undefined ||
    String(req.body.weight).trim() === '' ||
    String(req.body.height).trim() === '' ||
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
  ) {
    return res.status(400).send(
      renderPage({
        weight: req.body.weight ?? '',
        height: req.body.height ?? '',
        error: 'Ошибка: вес и рост должны быть положительными числами больше 0.'
      })
    );
  }

  const bmiRaw = weight / (height * height);
  const bmi = Number(bmiRaw.toFixed(2));

  let category = '';
  let colorClass = '';

  if (bmiRaw < 18.5) {
    category = 'Underweight';
    colorClass = 'underweight';
  } else if (bmiRaw < 24.9) {
    category = 'Normal weight';
    colorClass = 'normal';
  } else if (bmiRaw < 29.9) {
    category = 'Overweight';
    colorClass = 'overweight';
  } else {
    category = 'Obese';
    colorClass = 'obese';
  }

  return res.send(
    renderPage({
      weight: req.body.weight,
      height: req.body.height,
      bmi,
      category,
      colorClass
    })
  );
});

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});