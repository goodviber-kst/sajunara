import { SajuInput, SajuAnalysis } from './types';

/**
 * Mock LLM response - Replace with real API call
 * TODO: Integrate with Anthropic Claude or OpenAI GPT-4
 */
export async function analyzeSajuWithMockLLM(input: SajuInput): Promise<SajuAnalysis> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Mock response based on input
  const isMale = input.gender === '남성';
  const dayOfWeek = new Date(input.birthDate).getDay();

  return {
    summary: `${input.birthDate}에 태어난 당신은 성실하고 신중한 성격으로, 전통을 존중하면서도 혁신을 추구하는 균형 잡힌 인물입니다. 주변 사람들로부터 신뢰받는 리더십을 발휘할 수 있습니다.`,
    personality: [
      '신중하고 깊이 있는 사고',
      '사람들과의 관계를 소중히 여김',
      '책임감이 강하고 신뢰할 수 있는 성격',
      '도전적이면서도 현실적인 태도',
    ],
    career: [
      '사업, 관리직, 전문직에 적합',
      '인간관계를 바탕으로 하는 업무에서 성공',
      '40대 이후 큰 성과 기대',
      '창의성과 안정성을 겸비한 분야 추천',
    ],
    relationships: [
      '진실한 감정 표현으로 좋은 인연을 만남',
      '배우자와의 관계는 상호 존중이 중요',
      '가족 관계는 매우 안정적',
      '친구들 사이에서 신뢰의 대상이 됨',
    ],
    health: [
      '전반적으로 건강하나 과로 주의',
      '스트레스 관리를 통해 장수 가능',
      '봄철과 여름철에 건강 유지에 신경 쓸 것',
      '명상, 운동 등 정신 수양 권장',
    ],
    lucky_elements: [
      '행운의 색상: 파란색, 녹색',
      '행운의 숫자: 3, 6, 9',
      '행운의 방향: 동쪽, 북동쪽',
      '행운의 계절: 봄',
    ],
  };
}

/**
 * Real LLM integration (commented for future use)
 *
 * export async function analyzeSajuWithClaude(input: SajuInput): Promise<SajuAnalysis> {
 *   const prompt = buildSajuPrompt(input);
 *   const response = await fetch('https://api.anthropic.com/v1/messages', {
 *     method: 'POST',
 *     headers: {
 *       'x-api-key': process.env.ANTHROPIC_API_KEY!,
 *       'anthropic-version': '2023-06-01',
 *       'content-type': 'application/json',
 *     },
 *     body: JSON.stringify({
 *       model: 'claude-3-5-sonnet-20241022',
 *       max_tokens: 1024,
 *       messages: [{ role: 'user', content: prompt }],
 *     }),
 *   });
 *
 *   const data = await response.json();
 *   const content = data.content[0].text;
 *   return JSON.parse(content);
 * }
 */

export function buildSajuPrompt(input: SajuInput): string {
  return `당신은 한국의 사주 전문가입니다. 다음 정보를 바탕으로 사주 분석을 제공해주세요.

생년월일: ${input.birthDate}
${input.birthTime ? `출생시간: ${input.birthTime}` : ''}
${input.gender ? `성별: ${input.gender}` : ''}

다음의 JSON 형식으로 응답해주세요. 절대 다른 형식으로 답변하지 마세요:

{
  "summary": "전체적인 사주 분석 요약 (2-3문장)",
  "personality": ["성격 특징 1", "성격 특징 2", "성격 특징 3", "성격 특징 4"],
  "career": ["직업 조언 1", "직업 조언 2", "직업 조언 3", "직업 조언 4"],
  "relationships": ["관계 조언 1", "관계 조언 2", "관계 조언 3", "관계 조언 4"],
  "health": ["건강 조언 1", "건강 조언 2", "건강 조언 3", "건강 조언 4"],
  "lucky_elements": ["행운의 요소 1", "행운의 요소 2", "행운의 요소 3", "행운의 요소 4"]
}

주의사항:
- 숙명론적 표현은 피하고, 가능성과 제안의 형태로 작성하세요
- 한국 문화에 존경을 표하며 작성하세요
- 모든 조언은 긍정적이고 건설적이어야 합니다`;
}
