import { useEffect, useState } from 'react'
import { ArrowUpRight, Map, Wrench, Cpu, Moon, Search, Sun } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from './ui/dialog'
import { sequence } from '@/lib/guide'
import { resources, books } from '@/lib/library'
import { tools } from '@/lib/tools'

const pages = [
  { href: '/', name: 'Roadmap', icon: Map },
  { href: '/hardware/', name: 'Hardware', icon: Cpu },
  { href: '/tools/', name: 'Tools', icon: Wrench },
]
const entries = [
  ...tools.map(({ id, title, keywords }) => ({
    title,
    text: keywords,
    href: '/tools/#' + id,
    group: 'Tool',
  })),
  ...sequence.flatMap(({ id, skill, focus, reading, extras }, index) => [
    ...[id, ...extras].map((course) => {
      const [title, author, , description, access] = resources[course]
      return {
        title,
        text: [skill, author, access, course === id ? focus : description].join(' '),
        href: '/#course-' + course,
        group: course === id ? 'Course' : 'Extra',
      }
    }),
    ...reading.map(([book, guidance]) => {
      const [title, author, , , access] = books[book]
      return {
        title: title + ' · ' + (index + 1) + '. ' + skill,
        text: [author, access, guidance].join(' '),
        href: '/#book-' + id + '-' + book,
        group: 'Book',
      }
    }),
  ]),
  {
    title: 'Hardware',
    text: 'NUCLEO-L476RG NUCLEO-F411RE logic analyzer FPGA board',
    href: '/hardware/',
    group: 'Guide',
  },
]

export default function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const matches = entries.filter((item) =>
    (item.title + ' ' + item.text).toLowerCase().includes(query.trim().toLowerCase()),
  )
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle('dark')
    try {
      localStorage.setItem('benchbook.theme', dark ? 'dark' : 'light')
    } catch {}
  }
  return (
    <header className="top">
      <div className="wrap flex items-center">
        <a href="/" className="brand flex items-center gap-2.5">
          <img width="35" height="35" src="/mark.svg" alt="" />
          Benchbook
        </a>
        <nav className="flex" aria-label="Main">
          {pages.map(({ href, name, icon: Icon }) => (
            <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>
              <Icon size={17} />
              {name}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Dialog
            open={open}
            onOpenChange={(v) => {
              setOpen(v)
              setQuery('')
            }}
          >
            <DialogTrigger className="search flex items-center gap-2" aria-label="Search Benchbook">
              <Search size={17} />
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </DialogTrigger>
            <DialogContent aria-describedby={undefined} className="rounded-2xl border-border">
              <DialogTitle>Search Benchbook</DialogTitle>
              <input
                className="field"
                type="search"
                aria-label="Search all"
                placeholder="Courses, tools, books…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && matches.length) {
                    setOpen(false)
                    location.href = matches[0].href
                  }
                }}
              />
              <div className="results max-h-[50dvh] overflow-auto">
                {matches.map(({ title, href, group }) => (
                  <a key={href} href={href} onClick={() => setOpen(false)}>
                    <span className="min-w-16 text-sm text-muted-foreground">{group}</span>
                    {title}
                    <ArrowUpRight size={15} className="ml-auto shrink-0" />
                  </a>
                ))}
                {!matches.length && <p>No matches. Try “UART” or “testing”.</p>}
              </div>
            </DialogContent>
          </Dialog>
          <button aria-label="Toggle color theme" className="theme" onClick={toggleTheme}>
            <Moon className="dark:hidden" size={20} />
            <Sun className="hidden dark:block" size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}
