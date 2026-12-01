import type { VerbPlate, VerbStudyLanguage } from '@/data/grammar/verb-study-types'

const frenchColors = [
  { ink: '#253c8d', pale: '#eaf0ff' },
  { ink: '#8d302b', pale: '#fff0ee' },
  { ink: '#176457', pale: '#e7f4ed' },
]

const shorten = (text: string, limit: number) => {
  if (text.length <= limit) return text
  const end = text.lastIndexOf(' ', limit)
  return text.slice(0, end > 0 ? end : limit) + '…'
}

const germanColors = [
  { ink: '#70480b', pale: '#fff2d3' },
  { ink: '#8b3341', pale: '#fff0ef' },
  { ink: '#176457', pale: '#e7f4ed' },
]

export default function VerbStudyPoster({ plate, level, language = 'frances' }: { plate: VerbPlate; level: string; language?: VerbStudyLanguage }) {
  const german = language === 'aleman'
  const colors = german ? germanColors : frenchColors
  const sequence = plate.kind === 'sequence'
  const timeline = plate.kind === 'timeline'
  const titleSize = plate.title.length > 46 ? 42 : 53
  const examples = plate.examples.slice(0, 3)
  const columnWidth = (1096 - 20 * (examples.length - 1)) / examples.length

  return (
    <div style={{ display: 'flex', position: 'relative', flexDirection: 'column', width: '100%', height: '100%', color: '#16234e', backgroundColor: german ? '#faf7ef' : '#f5f7fc', padding: '42px 52px 30px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: '#445585', fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>
        <span>WELEARN · {german ? 'ALEMÁN' : 'FRANCÉS'} {level.toUpperCase()}</span>
        <span style={{ color: '#9d3f36' }}>GRAMÁTICA VISUAL</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', minHeight: 116, fontSize: titleSize, lineHeight: 1.13, fontWeight: 700, letterSpacing: -1.5 }}>
        {shorten(plate.title, 100)}
      </div>
      <div style={{ display: 'flex', position: 'relative', width: '100%', height: timeline ? 363 : 404, gap: 20 }}>
        {examples.map(([label, form, detail], index) => {
          const { ink, pale } = colors[index]
          return (
            <div key={label + form} style={{ display: 'flex', position: 'relative', flex: 1, minWidth: 0, flexDirection: 'column', backgroundColor: '#fff', borderRadius: 24, border: '1px solid #dce4f7', padding: '24px 23px' }}>
              <div style={{ display: 'flex', width: '100%', height: 10, backgroundColor: ink, borderRadius: 6, marginBottom: 21 }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, minHeight: 50, fontSize: 20, fontWeight: 700, color: ink }}>
                {sequence || timeline ? <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 34, height: 34, flexShrink: 0, borderRadius: 18, color: ink, backgroundColor: pale }}>{index + 1}</span> : null}
                <span>{shorten(label, 38)}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', minHeight: timeline ? 104 : 135, padding: '12px 14px', borderRadius: 13, backgroundColor: pale, lineHeight: 1.19, fontSize: form.length > 58 ? 23 : form.length > 34 ? 27 : 35, fontWeight: 700 }}>
                {shorten(form, 115)}
              </div>
              <div style={{ display: 'flex', marginTop: 15, lineHeight: 1.24, fontSize: 20, color: '#43517a' }}>
                {shorten(detail, 115)}
              </div>
            </div>
          )
        })}
        {sequence && examples.slice(1).map(([label], index) => (
          <div key={label} style={{ display: 'flex', position: 'absolute', left: columnWidth * (index + 1) + index * 20 - 10, top: 152, width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', backgroundColor: '#213366', color: '#fff', fontSize: 25 }}>
            {plate.connector ?? '→'}
          </div>
        ))}
      </div>
      {timeline ? (
        <div style={{ display: 'flex', alignItems: 'center', position: 'relative', height: 40, marginTop: 12 }}>
          <div style={{ display: 'flex', position: 'absolute', left: 14, right: 17, height: 4, borderRadius: 3, backgroundColor: '#7485b4' }} />
          {examples.map(([label], index) => (
            <div key={label} style={{ display: 'flex', flex: 1, justifyContent: 'center' }}>
              <div style={{ display: 'flex', width: 20, height: 20, border: '4px solid #fff', borderRadius: 11, backgroundColor: colors[index].ink }} />
            </div>
          ))}
          <div style={{ display: 'flex', color: '#384e8a', fontSize: 28 }}>→</div>
        </div>
      ) : null}
      {plate.note ? (
        <div style={{ display: 'flex', alignItems: 'center', flexGrow: 1, paddingTop: 15, fontSize: 23, lineHeight: 1.25, fontWeight: 700, color: '#34456f' }}>
          {shorten(plate.note, 150)}
        </div>
      ) : null}
    </div>
  )
}
