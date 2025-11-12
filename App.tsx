import React, { useState } from 'react';
import { CalculationInput, CalculationResult, RateType } from './types';
import { calculateCompoundInterest } from './services/calculationService';
import ResultsDisplay from './components/ResultsDisplay';
import InfoSection from './components/InfoSection';

const InputField: React.FC<{
  label: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ label, id, value, onChange }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">
      {label}
    </label>
    <div className="mt-1 relative rounded-md shadow-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
        <span className="text-gray-500 sm:text-sm">R$</span>
      </div>
      <input
        type="number"
        name={id}
        id={id}
        className="block w-full rounded-md border border-gray-300 bg-white text-gray-900 pl-10 pr-4 focus:border-[#2C3FA5] focus:ring-[#2C3FA5] sm:text-sm py-2"
        placeholder="0.00"
        value={value}
        onChange={onChange}
      />
    </div>
  </div>
);

const App: React.FC = () => {
  const [initialValue, setInitialValue] = useState('1000');
  const [monthlyValue, setMonthlyValue] = useState('200');
  const [interestRate, setInterestRate] = useState('8');
  const [rateType, setRateType] = useState<RateType>(RateType.Anual);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    const input: CalculationInput = {
      initialValue: parseFloat(initialValue) || 0,
      monthlyValue: parseFloat(monthlyValue) || 0,
      interestRate: parseFloat(interestRate) || 0,
      rateType: rateType,
    };
    
    // Simulate calculation time for better UX
    setTimeout(() => {
        const calculationResult = calculateCompoundInterest(input);
        setResult(calculationResult);
        setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Simulador de Juros Compostos para o Primeiro Milhão
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-200">
            <form onSubmit={handleCalculate} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <InputField
                  label="Valor inicial (R$)"
                  id="initialValue"
                  value={initialValue}
                  onChange={(e) => setInitialValue(e.target.value)}
                />
                <InputField
                  label="Valor mensal (R$)"
                  id="monthlyValue"
                  value={monthlyValue}
                  onChange={(e) => setMonthlyValue(e.target.value)}
                />
                <div>
                  <label htmlFor="interestRate" className="block text-sm font-medium text-gray-700">
                    Taxa de juros
                  </label>
                  <div className="mt-1 flex rounded-md shadow-sm">
                    <input
                      type="number"
                      name="interestRate"
                      id="interestRate"
                      step="0.01"
                      className="block w-full flex-1 rounded-none rounded-l-md border border-r-0 border-gray-300 bg-white text-gray-900 focus:border-[#2C3FA5] focus:ring-[#2C3FA5] sm:text-sm px-3 py-2"
                      placeholder="8.0"
                      value={interestRate}
                      onChange={(e) => setInterestRate(e.target.value)}
                    />
                    <span className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-sm text-gray-500">
                      %
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Tipo de taxa
                  </label>
                  <div className="mt-1 flex rounded-md">
                    <button type="button" onClick={() => setRateType(RateType.Anual)} className={`w-1/2 py-2 text-sm font-medium rounded-l-md transition-colors ${rateType === RateType.Anual ? 'bg-[#2C3FA5] text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'}`}>
                      Anual
                    </button>
                    <button type="button" onClick={() => setRateType(RateType.Mensal)} className={`w-1/2 py-2 text-sm font-medium rounded-r-md transition-colors ${rateType === RateType.Mensal ? 'bg-[#2C3FA5] text-white' : 'bg-white text-gray-700 border border-r-0 border-gray-300 hover:bg-gray-50'}`}>
                      Mensal
                    </button>
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#2C3FA5] hover:bg-[#223080] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2C3FA5] disabled:bg-[#596ab8] disabled:cursor-not-allowed">
                  {isLoading ? 'Calculando...' : 'Calcular'}
                </button>
              </div>
            </form>
          </div>
          
          {isLoading && (
              <div className="text-center py-10">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2C3FA5] mx-auto"></div>
                <p className="mt-4 text-gray-600">Analisando projeções...</p>
              </div>
          )}

          {result && <ResultsDisplay result={result} />}
        </div>
        
        <InfoSection />
      </main>
      <footer className="bg-white mt-12">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Simulador de Juros Compostos. Ferramenta para fins educacionais.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;