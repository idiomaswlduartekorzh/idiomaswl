'use client'

import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { useEffect, useId, useRef, useState, useTransition } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { conjugatorPath, LANGUAGES, MAX_QUERY_LENGTH, minimumQueryLength, normalizeQuery, normalizeSearchTerm } from '@/lib/conjugador/shared'
import type { Language, VerbSuggestion } from '@/lib/conjugador/shared'
import styles from './conjugador.module.css'

type Result = { query: string; matches: VerbSuggestion[]; error?: string }

async function lookup(language: Language, query: string, signal: AbortSignal): Promise<VerbSuggestion[]> {
  const params = new URLSearchParams({ idioma: language, q: query })
  const response = await fetch('/api/conjugador?' + params, { signal })
  if (!response.ok) throw new Error('No pudimos completar la búsqueda.')
  return response.json()
}

export default function SearchVerb({ language }: { language: Language }) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState(-1)
  const [result, setResult] = useState<Result>()
  const [pending, startTransition] = useTransition()
  const [composing, setComposing] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const submitRequest = useRef<AbortController>(null)
  const id = useId()
  const router = useRouter()
  const query = value.trim()
  const ready = !composing && query.length >= minimumQueryLength(language)
  const current = result?.query === query ? result : undefined
  const items = current?.matches ?? []
  const showOptions = focused && !hidden && items.length > 0
  const showMessage = focused && !hidden && ready && current && !items.length

  useEffect(() => {
    if (!ready) return
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      try {
        const matches = await lookup(language, query, controller.signal)
        if (!controller.signal.aborted) setResult({ query, matches })
      } catch {
        if (!controller.signal.aborted) setResult({ query, matches: [], error: 'No pudimos buscar. Inténtalo otra vez.' })
      }
    }, 180)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [language, query, ready])

  useEffect(() => () => submitRequest.current?.abort(), [])

  function openVerb(item: VerbSuggestion) {
    setHidden(true)
    setActive(-1)
    startTransition(() => router.push(conjugatorPath(language, item.slug) + '#conjugacion'))
  }

  function onKeys(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || composing) return
    if (event.key === 'Escape') {
      setHidden(true)
      setActive(-1)
    }
    if (!items.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setHidden(false)
      const direction = event.key === 'ArrowDown' ? 1 : -1
      setActive((i) => i < 0 ? (direction > 0 ? 0 : items.length - 1) : (i + direction + items.length) % items.length)
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ready || pending) return
    if (showOptions && items[active]) {
      openVerb(items[active])
      return
    }
    submitRequest.current?.abort()
    const controller = new AbortController()
    submitRequest.current = controller
    try {
      const matches = current && !current.error ? current.matches : await lookup(language, query, controller.signal)
      if (controller.signal.aborted) return
      const exactLemma = matches.find((item) => normalizeSearchTerm(language, item.lemma) === normalizeQuery(language, query))
      if (exactLemma || matches.length === 1) {
        openVerb(exactLemma ?? matches[0])
        return
      }
      setResult({ query, matches })
      setHidden(false)
      input.current?.focus()
    } catch {
      if (controller.signal.aborted) return
      setResult({ query, matches: [], error: 'No pudimos buscar. Inténtalo otra vez.' })
      setHidden(false)
      input.current?.focus()
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} role="search">
      <label htmlFor={id} className={styles.label}>Escribe un verbo o una forma conjugada</label>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <Search size={19} aria-hidden="true" />
          <input
            ref={input}
            id={id}
            value={value}
            maxLength={MAX_QUERY_LENGTH}
            placeholder={LANGUAGES[language].placeholder}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={showOptions}
            aria-controls={id + '-options'}
            aria-activedescendant={showOptions && items[active] ? id + '-option-' + active : undefined}
            onFocus={() => { setFocused(true); setHidden(false) }}
            onBlur={() => { setFocused(false); setActive(-1) }}
            onKeyDown={onKeys}
            onCompositionStart={() => { submitRequest.current?.abort(); setComposing(true); setHidden(true) }}
            onCompositionEnd={() => { setComposing(false); setHidden(false) }}
            onChange={(event) => {
              submitRequest.current?.abort()
              setValue(event.target.value)
              setHidden(false)
              setActive(-1)
            }}
          />
          <ul className={styles.options} id={id + '-options'} role="listbox" aria-label="Verbos encontrados" hidden={!showOptions}>
            {items.map((item, i) => (
              <li
                key={item.slug}
                id={id + '-option-' + i}
                role="option"
                aria-selected={i === active}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => openVerb(item)}
              >
                <strong lang={LANGUAGES[language].code}>{item.lemma}</strong>
                {item.gloss && <span>{item.gloss}</span>}
              </li>
            ))}
          </ul>
        </div>
        <button type="submit" className={styles.searchButton} disabled={!ready || pending}>
          {pending ? 'Abriendo…' : 'Conjugar'}
        </button>
      </div>
      <div role="status" className={styles.status}>
        {showMessage && (current.error ?? 'Este verbo no aparece en el catálogo. Prueba con el infinitivo.')}
      </div>
    </form>
  )
}
