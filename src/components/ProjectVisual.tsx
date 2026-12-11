// Ilustrações em código para cada projeto (não são prints reais dos sistemas internos).
import type { Project } from '../content'

const Dot = ({ c }: { c: string }) => <span className={`size-2 rounded-full ${c}`} />

function Terminal() {
  const lines = [
    ['$', 'itops-health --tag CTB-0427', 'text-snow'],
    ['✓', 'equipamento identificado: Dell Latitude', 'text-accent'],
    ['✓', 'drivers do fabricante instalados', 'text-accent'],
    ['✓', 'softwares da área: Financeiro (12)', 'text-accent'],
    ['✓', 'Windows Update + BitLocker ativo', 'text-accent'],
    ['→', 'self-check concluído em 28 min', 'text-sky'],
  ]
  return (
    <div className="h-full rounded-xl border border-line bg-[#06040a] p-4 font-mono text-[11px] leading-6">
      <div className="mb-3 flex gap-1.5">
        <Dot c="bg-[#ff6b6b]" /> <Dot c="bg-[#ffd166]" /> <Dot c="bg-accent" />
      </div>
      {lines.map(([s, t, c], i) => (
        <p key={i} className="truncate">
          <span className={c}>{s}</span> <span className="text-fog">{t}</span>
        </p>
      ))}
    </div>
  )
}

function Chat() {
  return (
    <div className="flex h-full flex-col justify-end gap-2.5 rounded-xl border border-line bg-[#06040a] p-4 text-[12px]">
      <p className="ml-auto max-w-[75%] rounded-2xl rounded-br-sm bg-snow/10 px-3 py-2 text-snow">
        Meu notebook não conecta na VPN
      </p>
      <p className="max-w-[80%] rounded-2xl rounded-bl-sm bg-accent/15 px-3 py-2 text-snow">
        Entendi! Abri o chamado <b className="text-accent">#4821</b>. Quer agendar o atendimento para hoje às 15h?
      </p>
      <p className="ml-auto rounded-2xl rounded-br-sm bg-snow/10 px-3 py-2 text-snow">Pode ser 👍</p>
      <p className="flex items-center gap-2 font-mono text-[10px] text-fog">
        <span className="pulse-dot size-1.5 rounded-full bg-accent" /> Bot ITOps · Google Chat
      </p>
    </div>
  )
}

function Migration() {
  return (
    <div className="flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-[#06040a] p-5 font-mono text-[11px]">
      {['OTO CRM', 'CRMBonus'].map((label, i) => (
        <div key={label} className={`flex-1 rounded-lg border p-3 ${i ? 'border-accent/50 bg-accent/10' : 'border-line'}`}>
          <p className={i ? 'text-accent' : 'text-fog'}>{label}</p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {Array.from({ length: 9 }).map((_, k) => (
              <span key={k} className={`h-3 rounded-sm ${i ? 'bg-accent/60' : 'bg-snow/15'}`} />
            ))}
          </div>
        </div>
      ))}
      <span className="absolute left-1/2 -translate-x-1/2 text-lg text-accent">→</span>
    </div>
  )
}

function Monitor() {
  const bars = [40, 62, 48, 75, 58, 82, 66, 70, 55, 88, 72, 64]
  return (
    <div className="flex h-full flex-col rounded-xl border border-line bg-[#06040a] p-4 font-mono text-[11px]">
      <div className="flex justify-between text-fog">
        <span>zabbix · ctrob</span>
        <span className="text-accent">● 100% online</span>
      </div>
      <div className="mt-auto flex h-24 items-end gap-1.5">
        {bars.map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t-sm bg-gradient-to-t from-accent/20 to-accent/70" />
        ))}
      </div>
    </div>
  )
}

function Network() {
  return (
    <div className="h-full rounded-xl border border-line bg-[#06040a] p-4">
      <svg viewBox="0 0 200 110" className="size-full" aria-hidden>
        <g stroke="rgba(167,123,255,0.45)" strokeWidth="1.2">
          {[30, 70, 130, 170].map((x) => (
            <line key={x} x1="100" y1="22" x2={x} y2="62" />
          ))}
          {[20, 40, 60, 80, 120, 140, 160, 180].map((x, i) => (
            <line key={x} x1={[30, 30, 70, 70, 130, 130, 170, 170][i]} y1="62" x2={x} y2="96" />
          ))}
        </g>
        <rect x="84" y="12" width="32" height="18" rx="4" fill="#a77bff" />
        {[30, 70, 130, 170].map((x) => (
          <rect key={x} x={x - 12} y="55" width="24" height="14" rx="3" fill="#24163d" stroke="#a77bff" />
        ))}
        {[20, 40, 60, 80, 120, 140, 160, 180].map((x) => (
          <circle key={x} cx={x} cy="96" r="5" fill="#a59db5" />
        ))}
      </svg>
    </div>
  )
}

export default function ProjectVisual({ kind }: { kind: Project['visual'] }) {
  return (
    <div className="relative h-full">
      {kind === 'terminal' && <Terminal />}
      {kind === 'chat' && <Chat />}
      {kind === 'migration' && <Migration />}
      {kind === 'monitor' && <Monitor />}
      {kind === 'network' && <Network />}
    </div>
  )
}
