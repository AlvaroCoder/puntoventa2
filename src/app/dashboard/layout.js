import React from 'react'
import TopBarNavigationDashbord from '@/components/Navigation/TopBarNavigationDashbord';
import { LoadingProvider } from "@/Context/LoadingContext";
import { EmpresaProvider } from "@/Context/EmpresaContext";

export default function Layout({children}) {
  return (
    <LoadingProvider>
      <EmpresaProvider>
        <div className='w-full h-screen flex flex-row overflow-hidden'>
          <div className='flex-1 flex flex-col min-w-0 bg-[#E1E7F0]'>
            <TopBarNavigationDashbord/>
            <main className='flex-1 overflow-y-auto'>
              {children}
            </main>
          </div>
        </div>
      </EmpresaProvider>
    </LoadingProvider>
  )
}
