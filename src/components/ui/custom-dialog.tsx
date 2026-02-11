'use client'

import * as React from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    children: React.ReactNode
}

export function Dialog({ open, onOpenChange, children }: DialogProps) {
    if (!open) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg bg-white rounded-xl shadow-2xl animate-in zoom-in-95 duration-200 border border-gray-100 max-h-[90vh] flex flex-col">
                {children}
            </div>
        </div>
    )
}

export function DialogContent({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={cn("p-6 overflow-y-auto custom-scrollbar", className)}>
            {children}
        </div>
    )
}

export function DialogHeader({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={cn("px-6 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur z-10", className)}>
            {children}
        </div>
    )
}

export function DialogTitle({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <h2 className={cn("text-lg font-semibold text-gray-900", className)}>
            {children}
        </h2>
    )
}

export function DialogFooter({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <div className={cn("px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex justify-end gap-2 rounded-b-xl", className)}>
            {children}
        </div>
    )
}

export function DialogClose({ onClick }: { onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="rounded-full p-1.5 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
        >
            <X size={18} />
        </button>
    )
}
