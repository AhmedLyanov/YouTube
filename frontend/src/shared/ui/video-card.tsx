import Typography from "@/src/shared/ui/typography"
import Image from "next/image"
import Link from "next/link"

export const VideoCard = () => {
    return (
        <article className="w-full max-w-80 cursor-pointer "> {/* msx-w-80 просто заглушка для наглядной презентации, ширину будем регулировать спомощью грид */}
            <Link href="https://www.youtube.com/watch?v=TbHcZSBpbTo&list=RDTbHcZSBpbTo&start_radio=1">
                <div className="relative aspect-video overflow-hidden rounded-xl">
                    <Image
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL8Lh2G2j2gyons_z0a9zIgmd3GM4N2ROJ1A&s"
                        alt="Video thumbnail"
                        fill
                        className="object-cover"
                    />
                </div>
                    <Typography variant="video-title" as="h2">New attack targets U.S. base in Syria following American airstrikes over contractor's death</Typography>
                    <div className="mt-1">
                        <Typography variant="video-meta">CBS News</Typography>
                    </div>
                    <div className="flex items-center gap-1 select-none">
                        <Typography variant="video-meta">126K views</Typography>
                        <span className="text-text-secondary">•</span>
                        <Typography variant="video-meta">2 hours ago  </Typography>
                    </div>
            </Link>

        </article>
    )
}