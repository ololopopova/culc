import type { CalcInputs } from '../lib/calculator';

const salaryPresets = [
  { label: 'Москва', value: 180_000 },
  { label: 'Регионы', value: 100_000 },
  { label: 'IT', value: 250_000 },
];

function formatNumberWithSpaces(n: number | string): string {
  const num = typeof n === 'string' ? parseFloat(n.replace(/\s/g, '')) : n;
  if (isNaN(num)) return '';
  return num.toLocaleString('ru-RU').replace(/,/g, ' ');
}

function parseNumber(v: string): number {
  const cleaned = v.replace(/\s/g, '').replace(/,/g, '.');
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
}

interface Props {
  mode: 'input' | 'results';
  inputs: CalcInputs;
  setInputs: (v: CalcInputs | ((prev: CalcInputs) => CalcInputs)) => void;
  onSubmit: () => void;
}

export function CalculatorForm({ mode, inputs, setInputs, onSubmit }: Props) {
  const update = <K extends keyof CalcInputs>(key: K, value: CalcInputs[K]) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const activeSalaryPreset = salaryPresets.find((p) => p.value === inputs.salary);

  return (
    <form className="calc" onSubmit={handleSubmit} id="calc">
      <div className="calc__heading">
        <h2 className="calc__title">
          {mode === 'input'
            ? 'Расскажите о вашей компании'
            : 'Вы можете скорректировать вводные'}
        </h2>
        <p className="calc__subtitle">
          Все данные остаются в вашем браузере. Расчёт происходит мгновенно.
        </p>
      </div>

      <div className="calc__fields">
        <div className="calc__row">
          <Field label="Количество сотрудников">
            <input
              type="text"
              inputMode="numeric"
              value={formatNumberWithSpaces(inputs.people)}
              onChange={(e) => update('people', parseNumber(e.target.value))}
              aria-label="Количество сотрудников"
            />
          </Field>

          <Field
            label="Средняя зарплата"
            below={
              <div className="preset-row">
                {salaryPresets.map((p) => (
                  <button
                    type="button"
                    key={p.label}
                    className={`preset ${activeSalaryPreset?.label === p.label ? 'preset--active' : ''}`}
                    onClick={() => update('salary', p.value)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            }
          >
            <div className="field__input-with-suffix">
              <input
                type="text"
                inputMode="numeric"
                value={formatNumberWithSpaces(inputs.salary)}
                onChange={(e) => update('salary', parseNumber(e.target.value))}
                aria-label="Средняя зарплата, рублей в месяц"
              />
              <span className="field__suffix">₽ / месяц</span>
            </div>
          </Field>

          <Field
            label="Часов в неделю на встречи"
            hint="среднее по рынку — 11 ч (Atlassian 2024)"
          >
            <div className="field__input-with-suffix">
              <input
                type="text"
                inputMode="numeric"
                value={inputs.hours}
                onChange={(e) => update('hours', parseNumber(e.target.value))}
                aria-label="Часов в неделю на встречи"
              />
              <span className="field__suffix">часов / нед.</span>
            </div>
          </Field>
        </div>

        <div className="calc__row">
          <Field
            label="Доля ФОТ в выручке"
            hint="производство 5–15%, торговля 15–25%, IT/услуги 25–40%"
          >
            <div className="field__input-with-suffix">
              <input
                type="text"
                inputMode="numeric"
                value={inputs.fotPercent}
                onChange={(e) =>
                  update('fotPercent', parseNumber(e.target.value))
                }
                aria-label="Доля ФОТ в выручке, процентов"
              />
              <span className="field__suffix">%</span>
            </div>
          </Field>

          <Field label="Текучка за год" hint="среднее по РФ — 25%">
            <div className="field__input-with-suffix">
              <input
                type="text"
                inputMode="numeric"
                value={inputs.turnover}
                onChange={(e) => update('turnover', parseNumber(e.target.value))}
                aria-label="Текучка за год, процентов"
              />
              <span className="field__suffix">%</span>
            </div>
          </Field>

          <Field
            label="Доля увольнений из-за выгорания"
            hint="по данным HR-исследований — 25–35%"
          >
            <div className="field__input-with-suffix">
              <input
                type="text"
                inputMode="numeric"
                value={inputs.burnout}
                onChange={(e) => update('burnout', parseNumber(e.target.value))}
                aria-label="Доля увольнений из-за выгорания, процентов"
              />
              <span className="field__suffix">%</span>
            </div>
          </Field>
        </div>
      </div>

      <button
        type="submit"
        className={`calc__submit ${mode === 'results' ? 'calc__submit--dark' : ''}`}
      >
        Рассчитать стоимость совещаний
      </button>
    </form>
  );
}

interface FieldProps {
  label: string;
  hint?: string;
  below?: React.ReactNode;
  children: React.ReactNode;
}

function Field({ label, hint, below, children }: FieldProps) {
  return (
    <div className="field">
      <label className="field__label">{label}</label>
      <div className="field__input">{children}</div>
      {hint && <div className="field__hint">{hint}</div>}
      {below}
    </div>
  );
}
