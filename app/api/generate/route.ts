import { NextRequest, NextResponse } from 'next/server'
import { Factor, ALL_FACTORS } from '@/app/lib/types'
import { generate } from '@/app/lib/llm/index'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body?.factor || !ALL_FACTORS.includes(body.factor as Factor)) {
    return NextResponse.json({ error: 'valid factor is required' }, { status: 400 })
  }
  try {
    const suggestion = await generate(body.factor as Factor)
    return NextResponse.json({ suggestion })
  } catch (err) {
    console.error('[/api/generate]', err)
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 })
  }
}
