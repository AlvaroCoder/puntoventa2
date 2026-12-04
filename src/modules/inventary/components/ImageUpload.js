import { ImageIcon, X, UploadCloud } from 'lucide-react';
import Image from 'next/image';
import React, { useRef, useState } from 'react'

export default function ImageUpload({ value, onChange }) {
    const inputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFile = (file) => {
        if (!file || !file.type.startsWith('image/')) return;
        onChange({ file, preview: URL.createObjectURL(file) });
    };

    const clear = (e) => {
        e.stopPropagation();
        onChange(null);
    };

    const onDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isDragging) setIsDragging(true);
    };

    const onDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const onDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        // Solo salir si el cursor abandona el contenedor (no sus hijos)
        if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsDragging(false);
        }
    };

    const onDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        handleFile(file);
    };

    return (
        <div>
            <div
                onClick={() => !value && inputRef.current?.click()}
                onDragOver={onDragOver}
                onDragEnter={onDragEnter}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                className="relative flex items-center justify-center rounded-xl transition-all overflow-hidden"
                style={{
                    height: value ? 240 : 96,
                    cursor: value ? 'default' : 'pointer',
                    border: value
                        ? '1.5px solid rgba(31,47,87,0.1)'
                        : isDragging
                            ? '2px dashed #3960A9'
                            : '1.5px dashed rgba(31,47,87,0.2)',
                    background: value
                        ? 'transparent'
                        : isDragging
                            ? 'rgba(57,96,169,0.06)'
                            : 'rgba(31,47,87,0.02)',
                }}
            >
                {value ? (
                    <>
                        <Image
                            src={value.preview}
                            alt="preview"
                            fill
                            sizes="600px"
                            className="object-cover rounded-xl"
                        />
                        {/* Overlay al hacer hover con imagen */}
                        <div
                            className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 hover:opacity-100 transition-opacity rounded-xl"
                            style={{ background: 'rgba(31,47,87,0.45)', cursor: 'pointer' }}
                            onClick={() => inputRef.current?.click()}
                        >
                            <UploadCloud size={22} className="text-white" />
                            <p className="text-xs font-semibold text-white">Cambiar imagen</p>
                        </div>
                        <button
                            onClick={clear}
                            type="button"
                            className="absolute top-2 right-2 z-10 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md transition-opacity hover:opacity-80"
                        >
                            <X size={13} style={{ color: '#1F2F57' }} />
                        </button>
                    </>
                ) : isDragging ? (
                    <div className="flex flex-col items-center gap-2 pointer-events-none">
                        <UploadCloud size={26} strokeWidth={1.5} style={{ color: '#3960A9' }} />
                        <p className="text-sm font-semibold" style={{ color: '#3960A9' }}>
                            Suelta la imagen aquí
                        </p>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-1.5">
                        <ImageIcon size={22} strokeWidth={1.5} style={{ color: 'rgba(31,47,87,0.25)' }} />
                        <p className="text-xs" style={{ color: 'rgba(31,47,87,0.4)' }}>
                            Haz clic o arrastra una imagen aquí
                        </p>
                        <p className="text-[10px]" style={{ color: 'rgba(31,47,87,0.3)' }}>
                            PNG, JPG · Opcional
                        </p>
                    </div>
                )}
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
            />
        </div>
    );
}
