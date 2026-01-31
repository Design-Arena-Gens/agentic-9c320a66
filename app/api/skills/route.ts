import { NextRequest, NextResponse } from 'next/server'
import { SkillService } from '@/lib/services/skills'

export async function GET(req: NextRequest) {
  try {
    const skillService = new SkillService()
    const skills = await skillService.list()
    return NextResponse.json({ skills })
  } catch (error) {
    console.error('Skill list error:', error)
    return NextResponse.json({ skills: [] })
  }
}
