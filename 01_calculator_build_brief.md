# ТЗ на сборку: Калькулятор стоимости совещаний DION

**Задача:** Собрать интерактивную HTML-страницу — калькулятор стоимости совещаний с тремя слоями расчёта.
**Формат:** Один HTML-файл (HTML + CSS + JS inline), без внешних зависимостей кроме Google Fonts.
**Дизайн-референс:** `03 dion/strategy/landing/prototype_01.html`
**Логика расчётов:** `03 dion/strategy/content-planning/lead_magnets/01_calculator_brief.md`

---

## 1. Дизайн-система (берём из prototype_01.html)

### CSS-переменные

```css
:root {
  --bg: #F4F2F0;
  --text: #1a1a2e;
  --muted: #8a8a9a;
  --border: #dddde5;
  --card: #ffffff;
  --accent: #8b5cf6;
  --accent-light: rgba(139, 92, 246, 0.08);
  --dark: #1a1a2e;
  --radius: 12px;
}
```

### Шрифт
- Google Fonts: `Onest`, weights: 300, 400, 500, 600, 700
- Body: 17px, line-height 1.6, weight 400

### Базовые компоненты (копируем стили из prototype_01)
- `.container` — max-width: 960px, margin: 0 auto, padding: 0 24px
- `.card` — background: var(--card), border: 1px solid var(--border), border-radius: var(--radius), padding: 28px
- `.btn` — background: var(--accent), color: #fff, font-size: 16px, font-weight: 600, padding: 14px 32px, border-radius: 8px
- `.site-header` — fixed top, backdrop-filter: blur(12px), height: 64px
- `.calc-box` — white card, border, radius, padding: 36px
- `.calc-field input` — font-size: 24px, font-weight: 600, background: var(--bg), border-radius: 8px, padding: 12px 16px
- `.calc-result .total` — font-size: 32px, font-weight: 700

---

## 2. Структура страницы

### Header (fixed)
```
[DION logo]                    [Заказать демо →]
```

### Hero секция
- **H1:** «Узнайте реальную стоимость совещаний в вашей компании»
- **Subtitle (--muted):** «Три слоя потерь: прямые расходы, упущенная выручка, текучка от выгорания. Введите данные — увидите цифры.»
- **Mini-proof (italic, --muted, 14px):** «78% сотрудников не могут работать из-за совещаний — Atlassian 2024»

### Слой 1: Прямая стоимость
### Слой 2: Упущенная выгода
### Слой 3: Текучка от выгорания
### Итоговый блок
### CTA секция

---

## 3. Детальная спецификация блоков

### СЛОЙ 1: «Сколько вы платите за совещания»

**Контейнер:** `<section class="calc-layer">` внутри `.container`

**Заголовок:**
- H2: «Сколько вы платите за совещания»
- Subtitle (17px, --muted): «Базовый расчёт: участники × время × ставка. Результат обычно удивляет.»

**Карточка ввода** (`.calc-box`):

**Поля ввода** — grid 3 колонки (`.calc-fields` с `grid-template-columns: 1fr 1fr 1fr`):

| # | Label | id | type | default | unit (подпись) |
|---|-------|----|------|---------|---------------|
| 1 | Сотрудники на совещаниях | `s1-people` | number | 100 | человек |
| 2 | Средняя зарплата | `s1-salary` | number | 150000 | ₽ / мес |
| 3 | Часов в неделю на встречи | `s1-hours` | number | 11 | часов / нед. |

**Пресеты зарплаты** — ряд кнопок-чипов под полем зарплаты:

```html
<div class="preset-row">
  <button class="preset" data-value="180000">Москва</button>
  <button class="preset" data-value="100000">Регионы</button>
  <button class="preset" data-value="250000">IT</button>
</div>
```

**Стили пресетов:**
```css
.preset-row {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}
.preset {
  font-family: 'Onest', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 6px 14px;
  cursor: pointer;
  transition: all 0.2s;
}
.preset:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.preset.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}
```

**Подсказка под полем часов:**
```html
<div class="hint">среднее по рынку — 11 ч/нед (Atlassian 2024)</div>
```
Стиль: font-size: 12px, color: var(--muted), font-style: italic, margin-top: 4px

**Блок результата** (`.calc-result`):

```
┌─────────────────────────────────────────────┐
│                                             │
│     Стоимость совещаний:                    │
│     ██ 12 400 000 ₽/мес ██                 │  ← .total (32px, 700)
│     148 800 000 ₽/год                       │  ← .total-sub (20px, 600)
│                                             │
│     Из них впустую (50%):                   │  ← .total-label (14px, --muted)
│     ██ 6 200 000 ₽/мес ██                  │  ← .savings (24px, 700, --accent)
│     Это 8.5% от вашего ФОТ                  │  ← .savings-label (14px, --muted)
│                                             │
└─────────────────────────────────────────────┘
```

**Факт-подкрепление** под карточкой:
```html
<p class="calc-fact">63% совещаний начинаются без повестки, 75% сотрудников считают их бесполезными — Atlassian 2024</p>
```
Стиль: font-size: 15px, color: var(--muted), line-height: 1.6

**Формулы (JS):**

```javascript
function calcLayer1() {
  var people = parseFloat(el('s1-people').value) || 0;
  var salary = parseFloat(el('s1-salary').value) || 0;
  var hours  = parseFloat(el('s1-hours').value) || 0;

  // Часовая ставка с учётом взносов 30.2%
  var hourlyRate = (salary * 1.302) / 168;

  // Стоимость всех встреч в месяц
  var totalMonthly = people * hourlyRate * hours * 4.33;
  var totalYearly  = totalMonthly * 12;

  // 50% — впустую (консервативно)
  var wasteMonthly = totalMonthly * 0.50;

  // % от ФОТ
  var fotPercent = (totalMonthly / (people * salary)) * 100;

  return { totalMonthly, totalYearly, wasteMonthly, fotPercent, hourlyRate, people, salary, hours };
}
```

---

### СЛОЙ 2: «Сколько компания могла бы заработать»

**Отступ от Слоя 1:** section padding: 80px 0

**Заголовок:**
- H2: «Сколько компания могла бы заработать на этом времени»
- Subtitle: «Если ФОТ — 20% от выручки, каждый рубль зарплаты генерирует 5 рублей дохода. Время на пустых совещаниях — это пропорциональная упущенная выручка.»

**Карточка ввода** (`.calc-box`):

**Поле ввода** — одно поле + пресеты:

| # | Label | id | type | default | unit |
|---|-------|----|------|---------|------|
| 1 | Доля ФОТ в выручке | `s2-fot` | number | 20 | % |

**Пресеты отрасли** — ряд кнопок-чипов (`.preset-row`):

```html
<div class="preset-row">
  <button class="preset" data-value="10">Производство (10%)</button>
  <button class="preset active" data-value="20">Торговля (20%)</button>
  <button class="preset" data-value="30">IT / услуги (30%)</button>
  <button class="preset" data-value="40">Консалтинг (40%)</button>
</div>
```

Клик по пресету → обновляет значение input `s2-fot` + пересчёт.

**Блок результата:**

```
┌─────────────────────────────────────────────┐
│     Множитель: ×5                           │  ← .multiplier-badge
│                                             │
│     Упущенная выручка:                      │
│     ██ 31 000 000 ₽/мес ██                 │  ← .total (32px, 700)
│     372 000 000 ₽/год                       │  ← .total-sub (20px, 600)
│                                             │
│     ┌─────────┐┌──────────────────────────┐ │
│     │ Тратите  ││ Могли бы заработать      │ │  ← горизонтальный stacked bar
│     │ 6.2M     ││ 31M                      │ │
│     └─────────┘└──────────────────────────┘ │
│                                             │
└─────────────────────────────────────────────┘
```

**Визуализация — stacked bar:**
```css
.bar-visual {
  display: flex;
  height: 48px;
  border-radius: 8px;
  overflow: hidden;
  margin-top: 16px;
}
.bar-waste {
  background: var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
  padding: 0 12px;
  white-space: nowrap;
}
.bar-opportunity {
  background: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: #fff;
  padding: 0 12px;
  flex: 1;
  white-space: nowrap;
}
```

Ширина `.bar-waste` рассчитывается как процент от суммы (waste / (waste + opportunity) * 100%). Minimum width: 80px для читаемости текста.

**Множитель-бейдж:**
```css
.multiplier-badge {
  display: inline-block;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-light);
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 12px;
}
```

**Факт-подкрепление:**
«55% совещаний можно было заменить сообщением в чате — Atlassian 2024»

**Формулы (JS):**

```javascript
function calcLayer2(layer1) {
  var fotPercent = parseFloat(el('s2-fot').value) || 20;
  var multiplier = 1 / (fotPercent / 100); // например 1/0.2 = 5

  var opportunityMonthly = layer1.wasteMonthly * multiplier;
  var opportunityYearly  = opportunityMonthly * 12;

  return { multiplier, opportunityMonthly, opportunityYearly, fotPercent };
}
```

---

### СЛОЙ 3: «Сколько стоят уволившиеся»

**Заголовок:**
- H2: «Сколько стоят уволившиеся из-за бесконечных звонков»
- Subtitle: «Выгорание от совещаний → увольнение → затраты на замену. Скрытый, но измеримый слой потерь.»

**Карточка ввода** (`.calc-box`):

**Поля ввода** — grid 3 колонки:

| # | Label | id | type | default | unit |
|---|-------|----|------|---------|------|
| 1 | Текучка за год | `s3-turnover` | number | 25 | % |
| 2 | Доля увольнений из-за выгорания | `s3-burnout` | number | 30 | % |
| 3 | Уровень сотрудников | — | preset buttons | Специалисты | — |

**Подсказки:**
- Под полем текучки: «среднее по РФ — 25%»
- Под полем выгорания: «по данным HR-исследований — 25-35%»

**Пресеты уровня** (кнопки-чипы):
```html
<div class="preset-row">
  <button class="preset" data-value="0.5">Линейные (×0.5)</button>
  <button class="preset active" data-value="1.0">Специалисты (×1.0)</button>
  <button class="preset" data-value="1.5">Менеджеры (×1.5)</button>
</div>
```

Скрытый input: `<input type="hidden" id="s3-replacement" value="1.0">`

**Блок результата:**

```
┌─────────────────────────────────────────────┐
│                                             │
│     Стоимость текучки от meeting overload:   │
│     ██ 13 500 000 ₽/год ██                 │  ← .total (32px, 700)
│                                             │
│     ~8 сотрудников в год уходят             │  ← .total-label (14px, --muted)
│     из-за выгорания от совещаний            │
│                                             │
└─────────────────────────────────────────────┘
```

**Факт-подкрепление:**
«Риск выгорания ×2.6 при совещаниях подряд без перерывов — Microsoft 2023»

**Формулы (JS):**

```javascript
function calcLayer3(layer1) {
  var turnover     = parseFloat(el('s3-turnover').value) || 25;
  var burnout      = parseFloat(el('s3-burnout').value) || 30;
  var replacement  = parseFloat(el('s3-replacement').value) || 1.0;

  var annualSalary = layer1.salary * 12;
  var burnoutFirings = layer1.people * (turnover / 100) * (burnout / 100);
  var turnoverCost = burnoutFirings * annualSalary * replacement;

  return { turnoverCost, burnoutFirings };
}
```

---

### ИТОГОВЫЙ БЛОК

**Контейнер:** Отдельная секция с акцентным фоном — НЕ тёмная (как CTA), а `var(--accent-light)` для мягкого выделения.

```css
.total-section {
  background: var(--accent-light);
  padding: 60px 0;
}
```

**Структура:**

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  Реальная стоимость неэффективных совещаний:        │  ← H2 (32px)
│                                                     │
│  ████  462 300 000 ₽/год  ████                     │  ← .grand-total (48px, 700)
│                                                     │
│  ┌───────────────────────────────────────────┐      │
│  │  💰 Прямые потери:        74 400 000 ₽   │      │  ← breakdown row
│  │  📈 Упущенная выручка:   372 000 000 ₽   │      │
│  │  👥 Текучка:              13 500 000 ₽   │      │
│  └───────────────────────────────────────────┘      │
│                                                     │
│  С учётом контекстного переключения (~23 мин       │  ← .footnote (13px, --muted)
│  на возврат к работе после каждой встречи) и        │
│  каскадного эффекта (77% совещаний порождают        │
│  новые) реальная стоимость ещё выше:                │
│  ~580 000 000 ₽/год                                │  ← .footnote-number (15px, 600, --muted)
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Стили:**

```css
.grand-total {
  font-size: 48px;
  font-weight: 700;
  color: var(--text);
  text-align: center;
  margin-bottom: 24px;
}

.breakdown {
  max-width: 480px;
  margin: 0 auto 24px;
}
.breakdown-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
  font-size: 15px;
}
.breakdown-row:last-child {
  border-bottom: none;
}
.breakdown-label {
  color: var(--muted);
}
.breakdown-value {
  font-weight: 600;
  color: var(--text);
}

.footnote {
  text-align: center;
  font-size: 13px;
  color: var(--muted);
  max-width: 560px;
  margin: 0 auto;
  line-height: 1.6;
}
.footnote-number {
  font-size: 15px;
  font-weight: 600;
  color: var(--muted);
}
```

**Формулы (JS):**

```javascript
function calcTotal(layer1, layer2, layer3) {
  var wasteYearly = layer1.wasteMonthly * 12;
  var grandTotal = wasteYearly + layer2.opportunityYearly + layer3.turnoverCost;

  // Расширенная оценка (×1.5 за контекстное переключение)
  var extendedTotal = (layer1.wasteMonthly * 1.5 * 12 * layer2.multiplier) + layer3.turnoverCost;

  return { grandTotal, extendedTotal };
}
```

---

### CTA СЕКЦИЯ

**Фон:** var(--dark) (#1a1a2e), как в prototype_01.

```
┌─────────────────────────────────────────────┐
│                                             │
│  Сократите стоимость совещаний на 30%       │  ← H2, white
│                                             │
│  Методология ДИОН — 4 принципа:             │  ← .cta-sub (rgba white 60%)
│  20-минутные встречи, чёткий исход,         │
│  только нужные люди, не звони — пиши.       │
│                                             │
│  [ Узнать, как DION решает проблему ]       │  ← .btn (accent)
│                                             │
└─────────────────────────────────────────────┘
```

---

## 4. Логика JS

### Общая архитектура

```javascript
// Утилиты
function el(id) { return document.getElementById(id); }
function fmt(n) { return Math.round(n).toLocaleString('ru-RU'); }
function fmtShort(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1).replace('.0', '') + ' млрд';
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace('.0', '') + ' млн';
  if (n >= 1e3) return (n / 1e3).toFixed(0) + ' тыс';
  return fmt(n);
}

// Главный расчёт — вызывается при любом изменении
function recalculate() {
  var r1 = calcLayer1();
  var r2 = calcLayer2(r1);
  var r3 = calcLayer3(r1);
  var total = calcTotal(r1, r2, r3);

  // Обновить DOM слоя 1
  updateLayer1DOM(r1);
  // Обновить DOM слоя 2
  updateLayer2DOM(r2, r1);
  // Обновить DOM слоя 3
  updateLayer3DOM(r3);
  // Обновить итог
  updateTotalDOM(total, r1, r2, r3);
}

// Навешиваем listener на все input
document.querySelectorAll('.calc-field input').forEach(function(input) {
  input.addEventListener('input', recalculate);
});

// Пресеты
document.querySelectorAll('.preset').forEach(function(btn) {
  btn.addEventListener('click', function() {
    // Найти родительский preset-row, снять active со всех
    var row = this.parentElement;
    row.querySelectorAll('.preset').forEach(function(b) { b.classList.remove('active'); });
    this.classList.add('active');

    // Найти целевой input (предыдущий sibling .calc-field input или data-target)
    var targetId = this.parentElement.dataset.target;
    if (targetId) {
      el(targetId).value = this.dataset.value;
    }
    recalculate();
  });
});

// Начальный расчёт
recalculate();
```

### Пресеты: связь с input

Каждый `.preset-row` имеет `data-target="input-id"`:
```html
<div class="preset-row" data-target="s1-salary">
  <button class="preset" data-value="180000">Москва</button>
  ...
</div>
```

---

## 5. Responsive

### Desktop (>768px)
- `.calc-fields` — grid 3 колонки
- `.grand-total` — 48px
- `.container` — max-width: 960px

### Mobile (≤768px)
```css
@media (max-width: 768px) {
  h1 { font-size: 32px; }
  h2 { font-size: 26px; }
  section { padding: 56px 0; }

  .calc-fields {
    grid-template-columns: 1fr;
  }
  .calc-result .total {
    font-size: 24px;
  }
  .grand-total {
    font-size: 32px;
  }
  .bar-visual {
    flex-direction: column;
    height: auto;
  }
  .bar-waste, .bar-opportunity {
    height: 40px;
  }
}
```

---

## 6. Анимации и UX-детали

### Обновление цифр
- Числа обновляются мгновенно при каждом `input` event (без debounce)
- Опционально: CSS transition на opacity при смене значения (fade 0.15s)

### Scroll-hint
- Между слоями — визуальный разделитель «↓» или стрелка, показывающая что ниже есть ещё
- Можно через CSS pseudo-element

### Focus state
- Input при фокусе: border-color: var(--accent) (уже есть в prototype_01)

### Валидация
- Минимум: `min="1"` на всех числовых полях
- Если значение 0 или пустое — показывать «—» вместо 0 ₽

---

## 7. Что НЕ включать в первую версию

- Lead capture (email-форма) — добавим позже
- PDF-генерация отчёта — отдельная задача
- A/B тестирование — после запуска
- Backend — всё на клиенте

---

## 8. Чеклист для проверки готовой страницы

- [ ] Три слоя отображаются последовательно (scroll)
- [ ] Данные слоя 1 (зарплата, кол-во) наследуются в слои 2 и 3
- [ ] Пресеты работают: клик → обновляет input → пересчёт
- [ ] Active-состояние пресетов переключается корректно
- [ ] Итоговый блок суммирует все три слоя
- [ ] Серая сноска с расширенной оценкой отображается под итогом
- [ ] Mobile: одна колонка, читаемые размеры шрифтов
- [ ] Числа форматируются с пробелами (русская локаль)
- [ ] При нулевых/пустых значениях — отображается «—»
- [ ] Факты-подкрепления под каждым слоем на месте
- [ ] CTA-секция с тёмным фоном в конце
- [ ] Header фиксирован, с blur-эффектом
