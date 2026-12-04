import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

/** Alterna entre o tema claro e o escuro. Presente no login e no cabeçalho de todas as telas. */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const escuro = resolvedTheme !== 'light'
  const rotulo = escuro ? 'Ativar modo claro' : 'Ativar modo escuro'

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn('relative rounded-full', className)}
          onClick={() => setTheme(escuro ? 'light' : 'dark')}
          aria-label={rotulo}
        >
          <Sun className="size-[1.15rem] scale-0 -rotate-90 transition-transform dark:scale-100 dark:rotate-0" />
          <Moon className="absolute size-[1.15rem] scale-100 rotate-0 transition-transform dark:scale-0 dark:rotate-90" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{rotulo}</TooltipContent>
    </Tooltip>
  )
}
