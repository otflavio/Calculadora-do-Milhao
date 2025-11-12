import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine } from 'recharts';
import { CalculationResult, AnnualData } from '../types';

const formatCurrency = (value: number) => {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const formatYearsAndMonths = (totalMonths: number) => {
  if (totalMonths === 0) return '0 meses';
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  let result = '';
  if (years > 0) {
    result += `${years} ${years > 1 ? 'anos' : 'ano'}`;
  }
  if (months > 0) {
    if (years > 0) result += ' e ';
    result += `${months} ${months > 1 ? 'meses' : 'mês'}`;
  }
  return result;
};

const ResultCard: React.FC<{ title: string; value: string; isPrimary?: boolean; }> = ({ title, value, isPrimary = false }) => {
    const primaryClasses = "bg-[#2C3FA5] text-white";
    const defaultClasses = "bg-white text-gray-800 border border-gray-200";
    return (
        <div className={`p-6 rounded-lg shadow-md text-center ${isPrimary ? primaryClasses : defaultClasses}`}>
            <p className={`text-sm ${isPrimary ? 'text-blue-100' : 'text-gray-500'}`}>{title}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    );
}

const AnnualTable: React.FC<{ data: AnnualData[] }> = ({ data }) => (
  <div className="mt-8">
    <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">Detalhamento Anual:</h3>
    <div className="max-h-96 overflow-y-auto rounded-lg shadow-lg border border-gray-200">
      <table className="w-full text-sm text-left text-gray-500">
        <thead className="text-xs text-gray-700 uppercase bg-gray-100 sticky top-0">
          <tr>
            <th scope="col" className="px-6 py-3">Ano</th>
            <th scope="col" className="px-6 py-3">Investimento Anual</th>
            <th scope="col" className="px-6 py-3">Juros do Ano</th>
            <th scope="col" className="px-6 py-3">Total Investido</th>
            <th scope="col" className="px-6 py-3">Total Juros</th>
            <th scope="col" className="px-6 py-3">Total Acumulado</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.ano} className="bg-white border-b hover:bg-gray-50">
              <td className="px-6 py-4 font-medium text-gray-900">{row.ano}</td>
              <td className="px-6 py-4">{formatCurrency(row.investimentoAnual)}</td>
              <td className="px-6 py-4">{formatCurrency(row.jurosDoAno)}</td>
              <td className="px-6 py-4">{formatCurrency(row.totalInvestido)}</td>
              <td className="px-6 py-4">{formatCurrency(row.totalJuros)}</td>
              <td className="px-6 py-4 font-semibold text-gray-900">{formatCurrency(row.totalAcumulado)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);


const ResultsDisplay: React.FC<{ result: CalculationResult }> = ({ result }) => {
  const { timeToTargetMonths, finalAmount, totalInvested, totalInterest, compositionData, evolutionData, annualBreakdown } = result;

  const COLORS = ['#4A5568', '#2C3FA5'];
  const powerOfCompoundInterest = totalInvested > 0 ? (totalInterest / totalInvested) * 100 : 0;
  
  return (
    <div className="bg-gray-100 p-4 sm:p-6 lg:p-8 rounded-xl shadow-inner mt-8">
        <div className="text-center mb-8 bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Você atingirá R$ 1 milhão em <span className="text-blue-600">{formatYearsAndMonths(timeToTargetMonths)}</span>!</h2>
            <p className="text-gray-600 mt-2">Tempo necessário: <strong>{formatYearsAndMonths(timeToTargetMonths)}</strong></p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <ResultCard title="Valor total final" value={formatCurrency(finalAmount)} isPrimary />
            <ResultCard title="Valor total investido" value={formatCurrency(totalInvested)} />
            <ResultCard title="Total em juros" value={formatCurrency(totalInterest)} />
        </div>

        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 mb-10 text-yellow-800 text-sm">
            <h4 className="font-bold mb-2">Considerações Importantes:</h4>
            <ul className="list-disc list-inside space-y-1">
                <li>Este cálculo não considera Imposto de Renda sobre rendimentos.</li>
                <li>A inflação pode reduzir o poder de compra do valor final.</li>
                <li>Rentabilidades podem variar ao longo do tempo.</li>
            </ul>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg mb-10">
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">Composição do Primeiro Milhão:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie data={compositionData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} fill="#8884d8" paddingAngle={5} dataKey="value" >
                                {compositionData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                             <Tooltip formatter={(value: number) => formatCurrency(value)} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                    <div className="p-4 border-l-4 border-gray-600 bg-gray-50 rounded-r-lg">
                        <p className="text-gray-500">Valor Investido</p>
                        <p className="text-xl font-bold text-gray-800">{formatCurrency(totalInvested)}</p>
                        <p className="text-sm text-gray-600">{((totalInvested/finalAmount)*100).toFixed(1)}% do total</p>
                    </div>
                     <div className="p-4 border-l-4 border-[#2C3FA5] bg-blue-50 rounded-r-lg">
                        <p className="text-gray-500">Total em Juros</p>
                        <p className="text-xl font-bold text-[#2C3FA5]">{formatCurrency(totalInterest)}</p>
                        <p className="text-sm text-gray-600">{((totalInterest/finalAmount)*100).toFixed(1)}% do total</p>
                    </div>
                    <div className="p-4 border-l-4 border-green-600 bg-green-50 rounded-r-lg">
                        <p className="text-gray-500">Poder dos Juros Compostos</p>
                        <p className="text-xl font-bold text-green-800">{powerOfCompoundInterest.toFixed(0)}%</p>
                        <p className="text-sm text-gray-600">mais em rendimentos do que investido</p>
                    </div>
                    <div className="p-4 border-l-4 border-blue-600 bg-blue-50 rounded-r-lg">
                        <p className="text-gray-500">Tempo para a Meta</p>
                        <p className="text-xl font-bold text-blue-800">{formatYearsAndMonths(timeToTargetMonths)}</p>
                    </div>
                </div>
            </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg mb-10">
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">Evolução no Tempo:</h3>
            <p className="text-center text-gray-500 mb-6 text-sm">
                Visualização anual - {annualBreakdown.length} anos analisados. Meta atingida em {formatYearsAndMonths(timeToTargetMonths)}.
            </p>
            <div style={{ width: '100%', height: 400 }}>
                <ResponsiveContainer>
                    <LineChart data={evolutionData} margin={{ top: 5, right: 30, left: 50, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" label={{ value: 'Anos', position: 'insideBottom', offset: -5 }} />
                        <YAxis tickFormatter={(value) => `${(Number(value) / 1000)}k`} />
                        <Tooltip formatter={(value: number) => formatCurrency(value)} />
                        <Legend />
                        <ReferenceLine y={1000000} label={{ value: "Meta R$ 1 Milhão", position: 'insideTopLeft' }} stroke="gray" strokeDasharray="3 3" />
                        <Line type="monotone" dataKey="totalAcumulado" name="Total Acumulado" stroke="#2C3FA5" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}}/>
                        <Line type="monotone" dataKey="valorInvestido" name="Valor Investido" stroke="#1F2937" strokeWidth={2} />
                        <Line type="monotone" dataKey="totalJuros" name="Total em Juros" stroke="#F59E0B" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>

        <AnnualTable data={annualBreakdown} />
    </div>
  );
};

export default ResultsDisplay;