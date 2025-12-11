import { Currency } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
    <div>
      <header className="flex items-center gap-4 border-b border-slate-200 dark:border-slate-800 p-6">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#2b8cee]/10 text-[#2b8cee]">
          <Currency />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white">
            Currency Converter
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-200">
            A simple and intuitive currency converter interface.
          </p>
        </div>
      </header>
    </div>
  )
}

export default Header
