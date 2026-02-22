import { SajuInput, ApiResponse } from '@/lib/types';
import { analyzeSajuWithMockLLM } from '@/lib/saju-prompt';

export async function POST(request: Request): Promise<Response> {
  try {
    const body: SajuInput = await request.json();

    // Validate input
    if (!body.birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(body.birthDate)) {
      return Response.json(
        { success: false, error: '올바른 생년월일 형식을 입력해주세요 (YYYY-MM-DD)' } as ApiResponse,
        { status: 400 }
      );
    }

    // Call mock LLM (or real LLM when integrated)
    const analysis = await analyzeSajuWithMockLLM(body);

    return Response.json(
      { success: true, data: analysis } as ApiResponse,
      { status: 200 }
    );
  } catch (error) {
    console.error('Saju analysis error:', error);
    return Response.json(
      { success: false, error: '분석 중 오류가 발생했습니다' } as ApiResponse,
      { status: 500 }
    );
  }
}
