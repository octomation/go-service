'use client'

// The scene of this template: one method of the example service, asked over each
// of its four transports. The requests are the ones that work against a server
// started with the config.toml of the template; nothing is sent from this page.
import { useEffect, useRef, useState } from 'react'
import { CopyIcon } from '../kit/motion.jsx'
import { useStage } from '../kit/stage.jsx'
import './demo.css'

const METHOD = 'api.rpc.v1.GreeterService/Hello'
// one argument for sh: single quotes, and a quote inside closes, escapes and reopens them
const quote = text => `'${text.replaceAll("'", `'\\''`)}'`
const json = subject => quote(`{"subject": ${JSON.stringify(subject)}}`)
const flat = text => `{"text":${JSON.stringify(text)}}`
const pretty = text => `{\n  "text": ${JSON.stringify(text)}\n}`

// in the order of the satellites of the object
const WAYS = [
  {
    name: 'Connect',
    port: 8890,
    key: 'server.connect',
    request: subject => [`curl --header 'Content-Type: application/json' \\`, `     --data ${json(subject)} \\`, `     http://127.0.0.1:8890/${METHOD}`],
    answer: flat,
    note: 'HTTP/1.1 or HTTP/2, JSON or binary. The client of the template talks to this port.',
  },
  {
    name: 'gRPC',
    port: 8891,
    key: 'server.grpc',
    request: subject => ['buf build --as-file-descriptor-set -o service.binpb &&', `grpcurl -plaintext -protoset service.binpb \\`, `        -d ${json(subject)} \\`, `        127.0.0.1:8891 ${METHOD}`],
    answer: pretty,
    note: 'The server has no reflection, so grpcurl reads a descriptor set that buf builds from the proto.',
  },
  {
    name: 'REST',
    port: 8081,
    key: 'server.gateway',
    request: subject => [`curl --header 'Content-Type: application/json' \\`, `     --data ${json(subject)} \\`, '     http://127.0.0.1:8081/v1/hello'],
    answer: flat,
    note: 'A gateway in front of gRPC. The route comes from the google.api.http option of the method.',
  },
  {
    name: 'Twirp',
    port: 8080,
    key: 'server.twirp',
    request: subject => [`curl --header 'Content-Type: application/json' \\`, `     --data ${json(subject)} \\`, `     http://127.0.0.1:8080/twirp/${METHOD}`],
    answer: flat,
    note: 'Plain HTTP with a path per method, for clients that already speak Twirp.',
  },
]

const PROTO = [
  ['service', ' GreeterService {'],
  ['  rpc', ' Hello(HelloRequest) ', 'returns', ' (HelloResponse) {'],
  ['    option', " (google.api.http) = { post: '/v1/hello' body: '*' };"],
  ['', '  }'],
  ['', '}'],
]

export function Demo() {
  const stage = useStage()
  const [at, setAt] = useState(0)
  const [subject, setSubject] = useState('World')
  const [state, setState] = useState('idle')
  const [done, setDone] = useState(false)
  const timer = useRef(0)
  const way = WAYS[at]
  const name = subject.trim() || 'World'
  const lines = way.request(name)

  useEffect(() => () => clearTimeout(timer.current), [])

  // the object follows the choice: the satellite of the transport lights up
  const light = index => {
    if (stage?.active?.el.classList.contains('domain')) stage.params({ active: index })
  }
  const pick = index => {
    setAt(index)
    setState('idle')
    light(index)
  }
  const send = () => {
    clearTimeout(timer.current)
    setState('sent')
    light(at)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = setTimeout(() => setState('answered'), reduced ? 0 : 520)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setDone(true)
      setTimeout(() => setDone(false), 1600)
    } catch {}
  }
  const onKeyDown = event => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!move) return
    event.preventDefault()
    const next = (at + move + WAYS.length) % WAYS.length
    pick(next)
    document.getElementById(`way-${next}`)?.focus()
  }

  return (
    <div className="ways glow">
      <div className="ways-tabs" role="tablist" aria-label="The transport" onKeyDown={onKeyDown}>
        {WAYS.map((item, i) => (
          <button key={item.name} id={`way-${i}`} type="button" role="tab" aria-selected={i === at} aria-controls="way-panel" tabIndex={i === at ? 0 : -1} onClick={() => pick(i)}>
            <b>{item.name}</b>
            <span>:{item.port}</span>
          </button>
        ))}
      </div>
      <div className="ways-panel" id="way-panel" role="tabpanel" aria-labelledby={`way-${at}`}>
        <form
          className="ways-ask"
          onSubmit={event => {
            event.preventDefault()
            send()
          }}
        >
          <label htmlFor="way-subject">Hello,</label>
          <input id="way-subject" value={subject} onChange={event => setSubject(event.target.value.slice(0, 24))} spellCheck="false" autoComplete="off" placeholder="World" />
          <button type="submit" className="ways-send">
            Send
            <span className="arrow">→</span>
          </button>
        </form>
        <div className="ways-io">
          <div className="ways-box">
            <p>
              <span>request</span>
              <button type="button" onClick={copy} data-done={done ? '' : undefined} aria-label={`Copy the ${WAYS[at].name} request`}>
                <CopyIcon done={done} />
                {done ? 'copied' : 'copy'}
              </button>
            </p>
            <pre>
              {lines.map((line, i) => (
                <code key={i}>{line}</code>
              ))}
            </pre>
          </div>
          <div className="ways-box" data-state={state} aria-live="polite">
            <p>
              <span>response</span>
              <em>{state === 'answered' ? '200 · simulated' : state === 'sent' ? 'on the wire' : `[${way.key}]`}</em>
            </p>
            <pre>{state === 'answered' ? <code key={`${at}-${name}`}>{way.answer(`Hello, ${name}!`)}</code> : <code className="ways-wait">{state === 'sent' ? ' ' : 'Send the request to see what comes back.'}</code>}</pre>
          </div>
        </div>
        <p className="ways-note">{way.note}</p>
      </div>
      <div className="ways-proto" aria-label="The definition of the method">
        <p>api/rpc/v1/service.proto</p>
        <pre>
          {PROTO.map(([keyword, ...rest], i) => (
            <code key={i}>
              <b>{keyword}</b>
              {rest.map((part, j) => (j % 2 ? <b key={j}>{part}</b> : part))}
            </code>
          ))}
        </pre>
      </div>
    </div>
  )
}
