import { NextRequest, NextResponse } from 'next/server'
import { analyze } from '@/app/lib/llm/index'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  if (!body?.text) {
    return NextResponse.json({ error: 'text is required' }, { status: 400 })
  }
  try {
    const spans = await analyze(body.text)
    return NextResponse.json({ spans })
  } catch (err) {
    console.error('[/api/analyze]', err)
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 })
  }
}
