
import React from 'react';

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <h3 className="text-xl font-semibold text-gray-800 mb-3">{title}</h3>
    <div className="space-y-2 text-gray-600">{children}</div>
  </div>
);

const InfoSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Entenda a Calculadora do Primeiro Milhão
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
          Nossa ferramenta é projetada para te ajudar a visualizar o caminho até seu primeiro milhão, usando o poder dos juros compostos.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <InfoCard title="Como Usar a Calculadora">
          <p><strong>1. Valor Inicial:</strong> Comece com o valor que você já possui investido. Se estiver começando do zero, pode inserir R$ 0.</p>
          <p><strong>2. Aporte Mensal:</strong> Informe o valor que você planeja investir todos os meses consistentemente.</p>
          <p><strong>3. Taxa de Juros:</strong> Defina a rentabilidade esperada dos seus investimentos. Você pode inserir uma taxa anual (ex: 8% ao ano) ou uma taxa mensal (ex: 0.64% ao mês).</p>
          <p><strong>4. Clique em "Calcular":</strong> Veja a mágica acontecer! A calculadora projetará o tempo necessário para atingir R$ 1 milhão e mostrará a evolução do seu patrimônio com gráficos e tabelas.</p>
        </InfoCard>

        <InfoCard title="O que você descobre?">
          <p><strong>Tempo Exato:</strong> Saiba em quantos anos e meses você pode se tornar milionário mantendo a disciplina.</p>
          <p><strong>Evolução do Patrimônio:</strong> Acompanhe o crescimento anual do seu dinheiro, separando o que você investiu do que os juros renderam.</p>
          <p><strong>O Poder dos Juros Compostos:</strong> Visualize claramente como seus rendimentos geram novos rendimentos, acelerando seu crescimento patrimonial.</p>
        </InfoCard>
        
        <div className="md:col-span-2">
            <InfoCard title="Metodologia de Cálculo">
                <p>Nossa calculadora se baseia na fórmula de juros compostos, aplicada mês a mês para máxima precisão. Convertemos a taxa anual para uma taxa mensal equivalente para garantir que os cálculos reflitam o crescimento real dos seus aportes mensais.</p>
                <p className="mt-2 text-sm text-gray-500"><strong>Fórmula de conversão (taxa anual para mensal):</strong> (1 + taxa anual)^(1/12) – 1</p>
                <p className="mt-2">Os resultados incluem reinvestimento automático dos rendimentos, que é a chave para o crescimento exponencial.</p>
            </InfoCard>
        </div>

        <div className="md:col-span-2 bg-blue-50 border-l-4 border-blue-400 p-6 rounded-r-lg">
          <h3 className="text-xl font-semibold text-blue-900 mb-3">Consulte um Profissional Especializado</h3>
          <p className="text-blue-800">Esta calculadora é uma ferramenta de simulação e educação financeira. Os resultados são projeções e não garantias de rentabilidade.</p>
          <p className="text-blue-800 mt-2">Para decisões de investimento personalizadas, diversificação de carteira e otimização tributária, recomendamos fortemente a consulta a um planejador financeiro certificado ou um consultor de investimentos. Um profissional qualificado pode te ajudar a definir seu perfil de risco e construir uma estratégia sólida e adequada aos seus objetivos.</p>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
