import Button from "@/src/shared/ui/button"

const VideoFilters = () => {
  const filters = [
    "All",
    "Music",
    "News",
    "Chill-out music",
    "Gaming",
    "Live",
    "Meditation music",
    "Inventions",
    "Game shows",
    "Comedy",
    "Trucks",
    "Deep House",
    "Inventions",
    "Game shows",
    "Comedy",
    "Trucks",
    "Deep House",
  ];
  return (
    <div className="flex items-center gap-2 overflow-x-auto overflow-hidden  scrollbar-hide">
      {filters.map((filter) => (
        <Button
          key={filter}
          variant="chip"
        >
          {filter}
        </Button>
      ))}
    </div>
  )
}

export default VideoFilters