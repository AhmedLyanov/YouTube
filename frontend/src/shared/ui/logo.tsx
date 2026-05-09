import Image from "next/image";
import Logo from "@/src/shared/images/youtube-logo.svg"

export const Logotype = () => {
    return (
        <div className="flex items-center gap-2 cursor-pointer">
            <Image
                src={Logo}
                alt="YouTube"
                width={90}
                height={20}
                priority
            />
        </div>
    )
}