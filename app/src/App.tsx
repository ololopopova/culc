import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { CalculatorForm } from './components/CalculatorForm';
import { DemoRequestForm } from './components/DemoRequestForm';
import { LeadModal, type LeadData } from './components/LeadModal';
import { defaultInputs, type CalcInputs } from './lib/calculator';
import './App.css';

export type AppMode = 'input' | 'results';

export function App() {
  const [mode, setMode] = useState<AppMode>('input');
  const [inputs, setInputs] = useState<CalcInputs>(defaultInputs);
  const [modalOpen, setModalOpen] = useState(false);

  const handleLeadSubmit = (_lead: LeadData) => {
    // TODO: POST _lead + inputs to backend
    setModalOpen(false);
    setMode('results');
    requestAnimationFrame(() =>
      window.scrollTo({ top: 0, behavior: 'smooth' }),
    );
  };

  return (
    <>
      <Header />
      <main>
        <Hero mode={mode} inputs={inputs} setInputs={setInputs} onCalculate={() => setModalOpen(true)} />
        {mode === 'results' && (
          <section className="edit-inputs" id="edit-inputs">
            <div className="edit-inputs__inner">
              <CalculatorForm
                mode="results"
                inputs={inputs}
                setInputs={setInputs}
                onSubmit={() => {
                  document
                    .getElementById('results')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              />
            </div>
          </section>
        )}
        {mode === 'results' && <DemoRequestForm />}
      </main>
      <Footer />

      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleLeadSubmit}
      />
    </>
  );
}
