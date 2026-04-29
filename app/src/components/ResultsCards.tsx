import { calculate, fmt, fmtShort, type CalcInputs } from '../lib/calculator';

interface Props {
  inputs: CalcInputs;
}

export function ResultsCards({ inputs }: Props) {
  const r = calculate(inputs);
  const mult = r.multiplier;
  const wasteMonthlyShort = fmtShort(r.wasteMonthly);
  const opportunityMonthlyShort = fmtShort(r.opportunityMonthly);

  // Stacked bar: waste takes 1 unit, opportunity takes mult units
  const total = 1 + mult;
  const wasteWidthPct = (1 / total) * 100;
  const opportunityWidthPct = (mult / total) * 100;

  return (
    <div className="results-view">
      <div className="results-view__main">
        <div className="results-view__main-label">
          Реальная стоимость неэффективных совещаний
        </div>
        <div className="results-view__main-value">
          {fmt(r.grandTotalYearly)} ₽ / год
        </div>
      </div>

      <div className="results-view__row">
        <article className="result-card">
          <div className="result-card__label">Прямые потери</div>
          <div className="result-card__value">
            {fmtShort(r.wasteYearly)} ₽ / год
          </div>
          <div className="result-card__text">
            Стоимость всех совещаний:{' '}
            <b>{fmtShort(r.totalMonthly)} ₽/мес.</b> Половина этого времени — без
            повестки и результата. Это <b>{r.fotPercentOfPayroll.toFixed(1)}%</b>{' '}
            от вашего ФОТ.
          </div>
        </article>

        <article className="result-card">
          <div className="result-card__title-row">
            <span className="result-card__label">Упущенная выгода</span>
            <span className="result-card__badge">×{mult.toFixed(1)}</span>
          </div>
          <div className="result-card__value">
            {fmtShort(r.opportunityYearly)} ₽ / год
          </div>
          <div className="result-card__bar" aria-hidden="true">
            <div
              className="result-card__bar-waste"
              style={{ width: `${Math.max(wasteWidthPct, 14)}%` }}
            >
              <span>{wasteMonthlyShort} ₽</span>
            </div>
            <div
              className="result-card__bar-opportunity"
              style={{ width: `${Math.min(opportunityWidthPct, 86)}%` }}
            >
              <span>{opportunityMonthlyShort} ₽</span>
            </div>
          </div>
          <div className="result-card__text">
            Каждый рубль зарплаты генерирует <b>×{mult.toFixed(1)}</b> выручки.
            Время впустую — пропорциональная упущенная прибыль.
          </div>
        </article>

        <article className="result-card">
          <div className="result-card__label">Текучка от выгорания</div>
          <div className="result-card__value">
            {fmtShort(r.turnoverCost)} ₽ / год
          </div>
          <div className="result-card__text">
            <b>~{Math.round(r.burnoutFirings)}</b> сотрудников в год уходят из-за
            выгорания от совещаний. Поиск, найм и адаптация замены —{' '}
            <b>
              {fmtShort(inputs.salary * 12 * inputs.replacement)} ₽
            </b>{' '}
            на каждого.
          </div>
        </article>
      </div>

      <div className="results-view__footnote">
        С учётом контекстного переключения (~23 мин на возврат к работе после каждой
        встречи, Microsoft 2023)
        <br />и каскадного эффекта (77% совещаний порождают новые, Atlassian 2024){' '}
        <br />
        реальная стоимость ещё выше:{' '}
        <b>~{fmtShort(r.extendedTotalYearly)} ₽/год</b>
      </div>
    </div>
  );
}
