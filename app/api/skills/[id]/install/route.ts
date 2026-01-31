import { NextRequest, NextResponse } from 'next/server'
import { SkillService } from '@/lib/services/skills'

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const skillService = new SkillService()
    const skill = await skillService.install(params.id)

    return NextResponse.json({ success: true, skill })
  } catch (error) {
    console.error('Skill install error:', error)
    return NextResponse.json(
      { error: 'Failed to install skill' },
      { status: 500 }
    )
  }
}
