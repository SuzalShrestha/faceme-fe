import { Github, Linkedin } from "lucide-react"

import { cn } from "@/lib/utils"

interface CreatorSignatureProps {
  className?: string
}

function CreatorSignature({ className }: CreatorSignatureProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground",
        className
      )}
    >
      <span>Made with love ❤️ by Sujal</span>
      <a
        href="https://github.com/suzalshrestha"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 hover:text-foreground"
      >
        <Github className="h-4 w-4" />
        GitHub
      </a>
      <a
        href="https://linkedin.com/in/shresthasujal"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 hover:text-foreground"
      >
        <Linkedin className="h-4 w-4" />
        LinkedIn
      </a>
    </div>
  )
}

export { CreatorSignature }
