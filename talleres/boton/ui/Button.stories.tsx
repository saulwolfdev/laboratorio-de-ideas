import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Check } from 'lucide-react'
import { Button } from './Button'

const tones = ['primary', 'secondary', 'cancel'] as const
const sizes = ['sm', 'md', 'lg', 'xl'] as const
const states = ['default', 'hover', 'focus', 'active', 'disabled']
type Controls = {
  tone: typeof tones[number]
  size: typeof sizes[number]
  content: 'text' | 'left' | 'right' | 'icon'
  flush: boolean
  full: boolean
  disabled: boolean
}

const meta = {
  title: 'Sistema/Button',
  tags: ['autodocs'],
  args: { tone:'primary', size:'md', content:'left', flush:false, full:false, disabled:false },
  argTypes: {
    tone: { control:'radio', options:tones },
    size: { control:'radio', options:sizes },
    content: { control:'radio', options:['text','left','right','icon'] },
  },
  render: ({ content, ...props }) => {
    const label = props.tone === 'cancel' ? 'Cancelar' : 'Guardar'
    if (content === 'icon') return <Button {...props} aria-label={label} icon={<Check />} />
    if (content === 'text') return <Button {...props}>{label}</Button>
    return <Button {...props} side={content} icon={<Check />}>{label}</Button>
  },
} satisfies Meta<Controls>
export default meta
export const Playground: StoryObj<Controls> = {}

export const Estados: StoryObj<Controls> = {
  render: () => <div style={{ overflowX:'auto' }}>
    <table style={{ borderSpacing:16 }}>
      <thead><tr><th>Variante</th>{states.map(s => <th key={s}>{s}</th>)}</tr></thead>
      <tbody>{tones.flatMap(tone => sizes.map(size =>
        <tr key={tone + size}>
          <th>{tone} · {size}</th>
          {states.map(state =>
            <td key={state} data-preview={state}>
              <Button tone={tone} size={size} disabled={state === 'disabled'}>
                {tone === 'cancel' ? 'Cancelar' : 'Guardar'}
              </Button>
            </td>)}
        </tr>))}</tbody>
    </table>
  </div>,
}
