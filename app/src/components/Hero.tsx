import { CalculatorForm } from './CalculatorForm';
import { ResultsCards } from './ResultsCards';
import type { CalcInputs } from '../lib/calculator';
import type { AppMode } from '../App';

interface Props {
  mode: AppMode;
  inputs: CalcInputs;
  setInputs: (v: CalcInputs | ((prev: CalcInputs) => CalcInputs)) => void;
  onCalculate: () => void;
}

export function Hero({ mode, inputs, setInputs, onCalculate }: Props) {
  return (
    <section className={`hero hero--${mode}`} id="results">
      <div className="hero__bg" aria-hidden="true">
        <img src="assets/hero.png" alt="" />
      </div>
      <div className="hero__inner">
        {mode === 'input' ? (
          <>
            <div className="hero__head">
              <h1 className="hero__title">
                Узнайте реальную стоимость
                <br />
                совещаний в вашей компании
              </h1>
              <p className="hero__subtitle">
                Ответьте на 6 вопросов о вашей компании — мы покажем три слоя
                потерь, о которых вы не задумывались.
              </p>
              <p className="hero__proof">
                78% сотрудников не могут работать из-за совещаний — Atlassian 2024
              </p>
            </div>

            <CalculatorForm
              mode="input"
              inputs={inputs}
              setInputs={setInputs}
              onSubmit={onCalculate}
            />
          </>
        ) : (
          <>
            <div className="hero__head">
              <h1 className="hero__title">Ваш расчёт</h1>
              <p className="hero__subtitle">
                Гайдлайн «7 практических рекомендаций по повышению эффективности
                ваших встреч» отправили вам на почту.
              </p>
            </div>

            <ResultsCards inputs={inputs} />
          </>
        )}
      </div>
    </section>
  );
}
