import { Logotype } from "@/src/shared/ui/logo"
import Input from '@/src/shared/ui/input'
import AuthSection from "./ui/auth-section"
import HeaderMenu from "./ui/header-menu"

export const Header = () => {
  return (
    <header className="flex items-center justify-between w-full h-14 px-4 fixed ">
      <div className="flex gap-6">
        <HeaderMenu />
        <Logotype />
      </div>
      <Input />
      <AuthSection />
    </header>
  )
}