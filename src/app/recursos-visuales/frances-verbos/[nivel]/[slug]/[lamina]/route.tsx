import { renderVerbStudyImage, type VerbStudyImageParams } from '@/lib/verb-study-image-response'

export const runtime = 'nodejs'

export async function GET(_request: Request, { params }: { params: Promise<VerbStudyImageParams> }) {
  return renderVerbStudyImage('frances', await params)
}
