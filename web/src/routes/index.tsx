import { createFileRoute } from "@tanstack/react-router";
import { ThemeToggle } from "#/components/theme-toggle";
import { Button } from "#/components/ui/button";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<main className="relative mx-auto flex min-h-svh max-w-2xl flex-col justify-center gap-4 p-8">
			<div className="absolute top-4 right-4">
				<ThemeToggle />
			</div>
			<h1 className="text-4xl font-bold tracking-tight">Codics</h1>
			<p className="text-muted-foreground text-lg">
				1v1 coding duels. Edit <code className="text-ember">src/routes/index.tsx</code>{" "}
				to get started.
			</p>
			<div>
				<Button type="button">Ready when you are</Button>
			</div>
		</main>
	);
}
