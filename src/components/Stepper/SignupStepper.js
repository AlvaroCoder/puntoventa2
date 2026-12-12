'use client'
import React from 'react'
import { Check } from 'lucide-react'

const STEPS = [
  { n: 1, label: 'Tu cuenta' },
  { n: 2, label: 'Verificar\ncorreo' },
  { n: 3, label: 'Tus datos' },
  { n: 4, label: 'Ubicación' },
]

export default function SignupStepper({ currentStep }) {
  return (
    <div className="flex items-start w-full px-8 pt-7 pb-2">
      {STEPS.map(({ n, label }, i) => {
        const done   = currentStep > n
        const active = currentStep === n

        return (
          <React.Fragment key={n}>
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <div
                className="flex items-center justify-center font-bold text-sm transition-all duration-200"
                style={{
                  height:       36,
                  minWidth:     36,
                  width:        active ? 'auto' : 36,
                  padding:      active ? '0 14px' : 0,
                  borderRadius: active ? 20 : '50%',
                  background:   done   ? '#1F2F57'
                             : active  ? '#1EB3B2'
                             :           'transparent',
                  border:       done || active ? 'none' : '1.5px solid rgba(31,47,87,0.25)',
                  color:        done || active ? '#fff' : 'rgba(31,47,87,0.4)',
                }}
              >
                {done ? <Check size={15} strokeWidth={3} /> : n}
              </div>
              <span
                className="text-xs text-center whitespace-pre-line leading-tight"
                style={{
                  color:      active ? '#1F2F57' : done ? '#1F2F57' : 'rgba(31,47,87,0.4)',
                  fontWeight: active ? 700 : done ? 500 : 400,
                }}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className="flex-1 h-px mx-2 mt-[18px]"
                style={{ background: currentStep > n ? '#1F2F57' : 'rgba(31,47,87,0.15)' }}
              />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}
