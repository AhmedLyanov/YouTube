import { Logotype } from "@/src/shared/ui/logo"
import Input from '@/src/shared/ui/input'
import AuthSection from "./ui/auth-section"
import HeaderMenu from "./ui/header-menu"

export const Header = () => {
  return (
    <>
      <header
        className="fixed top-0 left-0 z-50 backdrop-blur-lg flex items-center justify-between w-full h-14 px-4">
        <div className="flex gap-6">
          <HeaderMenu />
          <Logotype />
        </div>
        <Input />
        <AuthSection />
      </header>
    </>

  )
}