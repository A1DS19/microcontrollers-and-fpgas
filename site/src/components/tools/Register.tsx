import { useState } from 'react'

const bases = [
  { name: 'Decimal', base: 10 },
  { name: 'Binary', base: 2 },
  { name: 'Hex', base: 16 },
]
const digits = (value: number, base: number) => value.toString(base).toUpperCase()
const hex = (value: number, width: number) => '0x' + digits(value, 16).padStart(width / 4, '0')
const cut = (value: number, width: number) => (value & (2 ** width - 1)) >>> 0

function parse(text: string, base: number) {
  const raw = text.trim().replace(base === 16 ? /^0x/i : base === 2 ? /^0b/i : /^$/, '')
  const valid = base === 16 ? /^[0-9a-f]+$/i : base === 2 ? /^[01]+$/ : /^\d+$/
  return valid.test(raw) ? parseInt(raw, base) : NaN
}

type Editable = { value: number; width: number; setValue: (n: number) => void }

function Field({ name, base, value, width, setValue }: Editable & { name: string; base: number }) {
  const [draft, edit] = useState<string | null>(null)
  const valid = draft === null || parse(draft, base) < 2 ** width
  return (
    <label>
      {name}
      <input
        className="field"
        spellCheck={false}
        value={draft ?? digits(value, base)}
        aria-invalid={!valid}
        onBlur={() => edit(null)}
        onChange={(event) => {
          const raw = event.target.value
          edit(raw)
          const n = parse(raw, base)
          if (n < 2 ** width) setValue(n)
        }}
      />
      {!valid && (
        <span role="alert">
          Enter a base {base} value from 0 to {digits(2 ** width - 1, base)}.
        </span>
      )}
    </label>
  )
}

function Bits({
  name,
  width,
  value,
  setValue,
}: {
  name: string
  width: number
  value: number
  setValue?: (n: number) => void
}) {
  return (
    <div className="bits">
      {Array.from({ length: width }, (_, i) => {
        const bit = width - 1 - i
        const on = (value >>> bit) & 1
        return (
          <button
            key={bit}
            disabled={!setValue}
            aria-label={name + ' bit ' + bit}
            aria-pressed={!!on}
            title={'Bit ' + bit + ' · ' + 2 ** bit}
            onClick={() => setValue?.((value ^ (2 ** bit)) >>> 0)}
          >
            <small>{bit}</small>
            {on}
          </button>
        )
      })}
    </div>
  )
}

const operations = {
  AND: { op: '&', asm: 'and', run: (a: number, b: number) => a & b },
  OR: { op: '|', asm: 'orr', run: (a: number, b: number) => a | b },
  XOR: { op: '^', asm: 'eor', run: (a: number, b: number) => a ^ b },
  BIC: { op: '& ~', asm: 'bic', run: (a: number, b: number) => a & ~b },
  NOT: { op: '~', asm: 'mvn', run: (a: number) => ~a },
  LSL: { op: '<<', asm: 'lsl', run: (a: number, b: number) => a << b },
  LSR: { op: '>>', asm: 'lsr', run: (a: number, b: number) => a >>> b },
}
type Operation = keyof typeof operations

function Bitwise({ width, value, setValue }: Editable) {
  const [operation, change] = useState<Operation>('AND')
  const [mask, setMask] = useState(15)
  const [amount, setAmount] = useState(1)
  const shift = operation === 'LSL' || operation === 'LSR'
  const unary = operation === 'NOT'
  const b = shift ? amount : cut(mask, width)
  const { op, asm, run } = operations[operation]
  const full = run(value, b) >>> 0
  const result = cut(full, width)
  const expression = unary ? '~a' : 'a ' + op + ' b'
  return (
    <>
      <div className="tool-options" role="group" aria-label="Operation">
        {(Object.keys(operations) as Operation[]).map((id) => (
          <button key={id} aria-pressed={operation === id} onClick={() => change(id)}>
            {id}
          </button>
        ))}
      </div>
      {shift ? (
        <label>
          Shift distance{' '}
          <select
            className="field"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          >
            {Array.from({ length: 32 }, (_, i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
      ) : (
        !unary && (
          <>
            <Field name="Mask B (hex)" base={16} width={width} value={b} setValue={setMask} />
            <Bits name="B" width={width} value={b} setValue={setMask} />
            <div className="tool-options" role="group" aria-label="Bit 5 shortcuts">
              {(
                [
                  ['Set', 'OR'],
                  ['Clear', 'BIC'],
                  ['Toggle', 'XOR'],
                  ['Test', 'AND'],
                ] as const
              ).map(([label, id]) => (
                <button
                  key={id}
                  onClick={() => {
                    setMask(32)
                    change(id)
                  }}
                >
                  {label} bit 5
                </button>
              ))}
            </div>
          </>
        )
      )}
      <div className="tool-result">
        <h3>
          Result{' '}
          <output>
            {hex(result, width)} · {result}
          </output>
        </h3>
        <Bits name="Result" width={width} value={result} />
        <button className="primary" onClick={() => setValue(result)}>
          Use result as A
        </button>
      </div>
      <div className="snippets">
        <section>
          <h3>Unsigned C</h3>
          <pre>
            {'uint32_t a = ' +
              hex(value, width) +
              'u;\n' +
              (unary ? '' : 'uint32_t b = ' + b + 'u;\n') +
              'uint' +
              width +
              '_t out = (uint' +
              width +
              '_t)(' +
              expression +
              ');'}
          </pre>
        </section>
        <section>
          <h3>GNU assembly</h3>
          <pre>
            {'ldr r0, =' +
              hex(value, width) +
              '\n' +
              (unary ? 'mvn r0, r0' : 'ldr r1, =' + b + '\n' + asm + ' r0, r0, r1') +
              '\n@ r0 = ' +
              hex(full, 32)}
          </pre>
        </section>
      </div>
      <p>
        The display keeps the low {width} bits. The ARM register holds all 32 bits. Shifts use
        unsigned values.
      </p>
      {!shift && (
        <details>
          <summary>Truth table</summary>
          <pre>
            {(unary ? [0, 1] : [0, 1, 2, 3])
              .map((i) => {
                const a = unary ? i : i >> 1,
                  b = i & 1
                return (unary ? '~' + a : a + ' ' + op + ' ' + b) + ' = ' + (run(a, b) & 1)
              })
              .join('\n')}
          </pre>
        </details>
      )}
    </>
  )
}

function Conversion({ value, width, setValue }: Editable) {
  const [base, change] = useState(2)
  const steps = []
  let n = value
  do {
    const quotient = Math.floor(n / base)
    steps.push(n + ' ÷ ' + base + ' = ' + quotient + '   remainder ' + digits(n % base, base))
    n = quotient
  } while (n)
  const parts = digits(value, 2)
    .split('')
    .flatMap((v, i, a) => (v === '1' ? [2 ** (a.length - i - 1)] : []))
  return (
    <>
      <p className="my-4">
        Set bits add up to {parts.join(' + ') || '0'} = {value}. In GNU assembly use{' '}
        <code>ldr r0, ={hex(value, width)}</code>.
      </p>
      <h3>Convert by hand</h3>
      <div className="tool-options">
        {[2, 16].map((b) => (
          <button key={b} aria-pressed={b === base} onClick={() => change(b)}>
            To {b === 2 ? 'binary' : 'hex'}
          </button>
        ))}
      </div>
      <p>Divide by {base} until the quotient is zero. Read the remainders from bottom to top.</p>
      <pre>{steps.join('\n')}</pre>
      <p>
        Answer <strong>{digits(value, base)}</strong>
      </p>
      <h3 className="mt-6">Hex digit reference</h3>
      <div className="hex-grid">
        {Array.from({ length: 16 }, (_, n) => (
          <button key={n} onClick={() => setValue(n)}>
            <b>{digits(n, 16)}</b> {digits(n, 2).padStart(4, '0')} <small>{n}</small>
          </button>
        ))}
      </div>
    </>
  )
}

export function Register({
  value,
  width,
  setValue,
  setWidth,
  bitwise,
}: Editable & { setWidth: (n: number) => void; bitwise: boolean }) {
  return (
    <div className="panel register">
      <h2>{bitwise ? 'Bitwise operations' : 'Decimal, binary and hex'}</h2>
      <p>Edit a value or select a bit. Narrowing the register discards the high bits.</p>
      <div className="tool-options" role="group" aria-label="Register width">
        {[8, 16, 32].map((w) => (
          <button
            key={w}
            aria-pressed={w === width}
            onClick={() => {
              setWidth(w)
              setValue(cut(value, w))
            }}
          >
            {w} bits
          </button>
        ))}
      </div>
      <div className="fields">
        {bases.map((b) => (
          <Field key={b.base} {...b} value={value} width={width} setValue={setValue} />
        ))}
      </div>
      <h3 className="mt-4">
        {bitwise ? 'Operand A' : 'Register'} · {hex(value, width)}
      </h3>
      <Bits name="A" width={width} value={value} setValue={setValue} />
      {bitwise ? (
        <Bitwise width={width} value={value} setValue={setValue} />
      ) : (
        <Conversion value={value} width={width} setValue={setValue} />
      )}
    </div>
  )
}

export function Practice() {
  const [question, next] = useState(0)
  const [answer, edit] = useState('')
  const [checked, check] = useState(false)
  const value = (45 + question * 73) % 256
  const from = bases[question % 3],
    to = bases[(question + 1 + (Math.floor(question / 3) % 2)) % 3]
  const correct = parse(answer, to.base) === value
  return (
    <form
      className="panel register"
      onSubmit={(e) => {
        e.preventDefault()
        if (checked && correct) {
          next(question + 1)
          edit('')
          check(false)
        } else check(true)
      }}
    >
      <h2>Conversion practice</h2>
      <p className="my-4">
        Convert {from.name.toLowerCase()} <strong>{digits(value, from.base)}</strong> to{' '}
        {to.name.toLowerCase()}.
      </p>
      <label>
        Your answer
        <input
          className="field"
          required
          value={answer}
          onChange={(e) => {
            edit(e.target.value)
            check(false)
          }}
        />
      </label>
      <button className="primary my-4">
        {checked && correct ? 'Next question' : 'Check answer'}
      </button>
      <p role="status">
        {checked
          ? correct
            ? 'Correct.'
            : 'Try again. Check the place values from right to left.'
          : question + ' correct'}
      </p>
    </form>
  )
}
