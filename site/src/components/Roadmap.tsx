import type { ReactNode } from 'react'
import { ArrowUpRight, BookOpen, Check } from 'lucide-react'
import { Checkbox } from './ui/checkbox'
import { sequence } from '@/lib/guide'
import { resources, library, type Resource } from '@/lib/library'
import { useProgress } from '@/lib/progress'

const number = (index: number) => String(index + 1).padStart(2, '0')

function Companion({ id, item, guidance }: { id: string; item: Resource; guidance?: string }) {
  const [title, author, url, summary, access] = library[item]
  return (
    <div className="companion" id={id}>
      <a href={url} target="_blank" rel="noopener noreferrer">
        {title} <ArrowUpRight size={14} />
      </a>
      <span>
        {author} · {access}
      </span>
      <p>{guidance ?? summary}</p>
    </div>
  )
}

export default function Roadmap({ children }: { children: ReactNode }) {
  const { progress, failed, toggle } = useProgress()
  const active = sequence.findIndex((stage) => !progress.includes(stage.id))
  const current = sequence[active] ?? sequence.at(-1)!
  const course = resources[current.id]
  const finished = sequence.filter((stage) => progress.includes(stage.id)).length
  return (
    <>
      <div className="intro flex justify-between gap-6">
        <div>
          <h1>Course roadmap</h1>
          <p>Follow the courses in order. Move on when you can explain the skill.</p>
        </div>
        <div className="overall">
          <div className="flex justify-between items-center">
            <b>Progress</b>
            <span>
              {finished} of {sequence.length} complete
            </span>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            {sequence.map(({ id }) => (
              <div className="segment" key={id}>
                {progress.includes(id) && <div />}
              </div>
            ))}
          </div>
        </div>
      </div>
      {failed && <p role="alert">Storage unavailable. Changes may be lost on reload.</p>}
      <section className="hero">
        <div className="hero-copy">
          <div className="next-label text-sm font-semibold">
            <i />
            {active < 0 ? 'All courses complete' : 'Up next · Course ' + number(active)}
          </div>
          <h2>{active < 0 ? 'Course sequence complete' : course[0]}</h2>
          <p>
            {active < 0 ? 'Revisit the readings and supplementary courses below.' : current.focus}
          </p>
          {active < 0 ? (
            <a className="primary" href="#learning-order">
              Review courses
            </a>
          ) : (
            <a className="primary" href={course[2]} target="_blank" rel="noopener noreferrer">
              Open course <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        {children}
      </section>
      <h2 id="learning-order" className="mt-9 mb-2">
        Learning order
      </h2>
      <p className="text-sm mb-5">
        Check off skills you already know. Use the paired readings when you need them. Progress
        stays in this browser.
      </p>
      <ol className="course-order">
        {sequence.map(({ id, skill, ready, focus, reading, extras }, i) => {
          const [name, author, url, , access] = resources[id]
          const done = progress.includes(id)
          return (
            <li
              className={'panel stage' + (active === i ? ' active' : '')}
              key={id}
              id={'course-' + id}
            >
              <span className="num">{done ? <Check size={16} /> : number(i)}</span>
              <div>
                <span className="access">{skill}</span>
                <h3>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {name} <ArrowUpRight size={16} />
                  </a>
                </h3>
                <p className="text-sm">
                  {author} · {access}
                </p>
                <p className="mt-3">{focus}</p>
                <p className="mt-2">
                  <strong>{i === sequence.length - 1 ? 'Finish when' : 'Move on when'}</strong>{' '}
                  {ready.slice(0, 1).toLowerCase() + ready.slice(1)}
                </p>
                <div className="reading">
                  <h4>
                    <BookOpen size={16} /> Companion reading
                  </h4>
                  {reading.map(([key, guidance]) => (
                    <Companion
                      key={key}
                      item={key}
                      id={'book-' + id + '-' + key}
                      guidance={guidance}
                    />
                  ))}
                </div>
                {extras.length > 0 && (
                  <details className="optional">
                    <summary>Optional resources ({extras.length})</summary>
                    {extras.map((key) => (
                      <Companion key={key} item={key} id={'course-' + key} />
                    ))}
                  </details>
                )}
              </div>
              <label>
                <Checkbox
                  checked={done}
                  aria-label={'Complete ' + skill}
                  onCheckedChange={() => toggle(id)}
                />{' '}
                {done ? 'Completed' : 'Mark complete'}
              </label>
            </li>
          )
        })}
      </ol>
    </>
  )
}
