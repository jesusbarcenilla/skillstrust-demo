import { ReactNode } from 'react'

type Props = {
  instruction: ReactNode
  children: ReactNode
  cta?: ReactNode
}

export default function PhaseLayout({ instruction, children, cta }: Props) {
  return (
    <div className="flex flex-col gap-4 w-2xl">
      <p className="text-sm font-medium text-gray-700">{instruction}</p>
      <div className="overflow-y-auto">
        {children}
      </div>
      {cta && <div>{cta}</div>}
    </div>
  )
}
