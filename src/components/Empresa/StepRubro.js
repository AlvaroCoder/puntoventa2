'use client'
import React from 'react'
import GridSelectCardRubro from '@/components/Cards/GridSelectCardRubro'

export default function StepRubro({ formData, onSelect }) {
    return (
        <div className="px-8 pb-2">
            <h2 className="text-3xl font-extrabold mb-1" style={{ color: '#1F2F57' }}>
                ¿A qué se dedica tu negocio?
            </h2>
            <p className="text-sm mb-6" style={{ color: 'rgba(31,47,87,0.5)' }}>
                Elige uno. Así preparamos el sistema para lo que vendes.
            </p>

            <GridSelectCardRubro
                formData={formData}
                onClick={(id, nombre) => onSelect(id, nombre)}
            />
        </div>
    )
}
