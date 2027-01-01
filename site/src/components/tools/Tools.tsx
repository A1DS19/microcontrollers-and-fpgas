import { useEffect, useState } from 'react'
import { tools } from '@/lib/tools'
import { Register, Practice } from './Register'

export default function Tools() {
  const [tab, setTab] = useState(tools[0].id)
  const [value, setValue] = useState(45)
  const [width, setWidth] = useState(8)
  useEffect(() => {
    function update() {
      const topic = tools.find((t) => t.id === location.hash.slice(1))
      setTab(topic?.id ?? tools[0].id)
    }
    update()
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  return (
    <div className="workbench">
      <nav aria-label="Tools" className="tool-nav">
        {tools.map((tool) => (
          <a key={tool.id} href={'#' + tool.id} aria-current={tab === tool.id ? 'page' : undefined}>
            {tool.title}
          </a>
        ))}
      </nav>
      {tab === 'practice' ? (
        <Practice />
      ) : (
        <Register
          value={value}
          setValue={setValue}
          width={width}
          setWidth={setWidth}
          bitwise={tab === 'bitwise'}
        />
      )}
    </div>
  )
}
