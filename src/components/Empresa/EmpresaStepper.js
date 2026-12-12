'use client'
import React from 'react'
import { Check } from 'lucide-react'

const STEPS = ['Rubro', 'Datos del negocio']

export default function EmpresaStepper({ currentStep }) {
    return (
        <div className="flex items-start gap-0 w-full">
            {STEPS.map((label, idx) => {
                const n = idx + 1
                const isActive = currentStep === n
                const isDone   = currentStep > n

                return (
                    <React.Fragment key={n}>
                        <div className="flex flex-col items-center gap-2 shrink-0">
                            <div
                                className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all"
                                style={{
                                    background: isDone ? '#1F2F57' : isActive ? '#1EB3B2' : 'transparent',
                                    border:     isDone || isActive ? 'none' : '2px solid rgba(31,47,87,0.2)',
                                    color:      isDone || isActive ? '#fff' : 'rgba(31,47,87,0.4)',
                                }}
                            >
                                {isDone ? <Check size={16} strokeWidth={3} /> : n}
                            </div>
                            <span
                                className="text-xs font-semibold"
                                style={{ color: isActive ? '#1EB3B2' : isDone ? '#1F2F57' : 'rgba(31,47,87,0.4)' }}
                            >
                                {label}
                            </span>
                        </div>

                        {idx < STEPS.length - 1 && (
                            <div
                                className="flex-1 h-0.5 mt-4 mx-3 rounded-full transition-colors"
                                style={{ background: isDone ? '#1F2F57' : 'rgba(31,47,87,0.12)' }}
                            />
                        )}
                    </React.Fragment>
                )
            })}
        </div>
    )
}
