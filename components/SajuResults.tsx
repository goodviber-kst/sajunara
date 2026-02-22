import { SajuAnalysis } from '@/lib/types';
import ResultsSection from './ResultsSection';

interface SajuResultsProps {
  analysis: SajuAnalysis;
}

export default function SajuResults({ analysis }: SajuResultsProps) {
  return (
    <div className="mt-8 border-t pt-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">분석 결과</h2>
        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
          <p className="text-gray-700 text-sm leading-relaxed">
            {analysis.summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultsSection
          title="성격"
          icon="👤"
          items={analysis.personality}
          bgColor="bg-blue-50"
          borderColor="border-blue-200"
        />
        <ResultsSection
          title="직업"
          icon="💼"
          items={analysis.career}
          bgColor="bg-green-50"
          borderColor="border-green-200"
        />
        <ResultsSection
          title="관계"
          icon="💑"
          items={analysis.relationships}
          bgColor="bg-pink-50"
          borderColor="border-pink-200"
        />
        <ResultsSection
          title="건강"
          icon="❤️"
          items={analysis.health}
          bgColor="bg-red-50"
          borderColor="border-red-200"
        />
      </div>

      <div className="mt-6">
        <ResultsSection
          title="행운의 요소"
          icon="✨"
          items={analysis.lucky_elements}
          bgColor="bg-yellow-50"
          borderColor="border-yellow-200"
          fullWidth
        />
      </div>
    </div>
  );
}
