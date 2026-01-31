import { NextRequest, NextResponse } from 'next/server'
import { SkillService } from '@/lib/services/skills'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const data = await req.json()
    const skillService = new SkillService()
    const skill = await skillService.update(params.id, data)

    return NextResponse.json({ success: true, skill })
  } catch (error) {
    console.error('Skill update error:', error)
    return NextResponse.json(
      { error: 'Failed to update skill' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const skillService = new SkillService()
    await skillService.uninstall(params.id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Skill uninstall error:', error)
    return NextResponse.json(
      { error: 'Failed to uninstall skill' },
      { status: 500 }
    )
  }
}
