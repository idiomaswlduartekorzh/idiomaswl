import SpeakingDilemmaHub, { speakingDilemmaHubMetadata } from '@/components/practica/speaking-dilemmas/SpeakingDilemmaHub'
import SpeakingWorksheetDownload from './SpeakingWorksheetDownload'

export const metadata = speakingDilemmaHubMetadata('a1', 'frances')

export default function Page() {
  return <SpeakingDilemmaHub level="a1" language="frances" worksheet={<SpeakingWorksheetDownload />} />
}
