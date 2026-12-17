import type {Meta,StoryObj} from '@storybook/react-vite'
import {Producto} from './Producto'
const meta = {
  component:Producto,
  decorators:[(Story,ctx)=><main data-tema={ctx.parameters.tema ?? 'dia'}><Story/></main>],
  args:{item:{id:'lima',nombre:'Limonada de menta y jengibre',stock:2},
    variante:'compacta', cantidad:0, agregar:()=>{}}
} satisfies Meta<typeof Producto>
export default meta
type Story = StoryObj<typeof meta>
export const Disponible:Story={}
export const Ultima:Story={args:{cantidad:1,variante:'amplia'},parameters:{tema:'noche'}}
export const Limite:Story={args:{cantidad:2}}
export const Agotado:Story={args:{item:{id:'mora',nombre:'Agua de mora',stock:0}},parameters:{tema:'noche'}}
import { useState, type ComponentProps } from 'react'
import { expect, fn } from 'storybook/test'

function CompraControlada(props: ComponentProps<typeof Producto>) {
  const [cantidad, cambiar] = useState(props.cantidad)
  function pedir() {
    props.agregar()
    cambiar(n => Math.min(n + 1, props.item.stock))
  }
  return <Producto {...props} cantidad={cantidad} agregar={pedir} />
}

export const LlegarAlLimite: Story = {
  args: { cantidad: 1, agregar: fn() },
  render: args => <CompraControlada {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    const boton = canvas.getByRole('button', { name: /Agregar Limonada/i })
    await expect(boton).toBeEnabled()
    await userEvent.click(boton)
    await expect(args.agregar).toHaveBeenCalledTimes(1)
    await expect(canvas.getByRole('status')).toHaveTextContent(/Disponibles: 0/)
    await expect(canvas.getByRole('button')).toHaveTextContent('Máximo alcanzado')
    await expect(canvas.getByRole('button')).toBeDisabled()
  }
}
