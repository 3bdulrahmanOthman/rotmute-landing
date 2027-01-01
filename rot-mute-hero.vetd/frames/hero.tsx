export const frame = { width: 1440, height: 2400, title: "Hero" };

import { Link, useLocation } from "react-router";

export default function Hero() {
	return (
		<div className="flex h-full flex-col bg-surface p-6 lg:px-0 text-surface-foreground">
			<div className="grid grid-cols-2 gap-8 lg:grid-cols-6 gap-6 lg:gap-8 px-6">
				{/* Top row - left: name tile, right: text links + action */}
				<div className="col-span-2 lg:col-span-5 flex flex-col lg:flex-row gap-4 lg:gap-0">
					{/* Name tile - square ink tile */}
					<div className="flex-shrink-0 rounded-8 bg-primary text-primary-foreground p-6 flex flex-col">
						<p className="font-display font-medium tracking-[-0.05em] text-2xl">Rot Mute</p>
						<p className="mt-2 text-sm">Browser extension</p>
					</div>

					{/* Text links + action */}
					<div className="lg:col-span-1 flex flex-col lg:flex-row justify-end items-center gap-4">
						<Link
							to="/"
							className="text-primary/80 hover:text-primary transition-colors text-sm font-medium"
						>
							Overview
						</Link>
						<Link
							to="/features"
							className="text-primary/80 hover:text-primary transition-colors text-sm font-medium"
						>
							Features
						</Link>
						<Link
							to="/pricing"
							className="text-primary/80 hover:text-primary transition-colors text-sm font-medium"
						>
							Pricing
						</Link>
						<div className="flex items-center gap-3">
							<Link
								to="/"
								className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium transition-colors hover:shadow-lg hover:shadow-primary/20"
							>
								Get Extension
							</Link>
						</div>
					</div>
				</div>

				{/* Top row - rightmost action tile */}
				<div className="col-span-2 lg:col-span-1 rounded-8 bg-primary text-primary-foreground p-6 flex flex-col items-center justify-center">
					<p className="text-lg font-medium">Install</p>
					<p className="mt-2 text-sm">Add to Chrome/Firefox</p>
				</div>

				{/* Second row - left: photograph tile */}
				<div className="col-span-2 lg:col-span-2 rounded-8 bg-panel p-8 data-ui" data-ui="hero-image">
					<img
						src="/assets/brand/mascot.webp"
						alt=""
						className="h-[300px] w-full object-cover object-center rounded-8"
					/>
				</div>

				{/* Second row - right: statement tile */}
				<div className="col-span-2 lg:col-span-2 rounded-8 bg-panel p-8 data-ui" data-ui="hero-statement">
					<p className="text-muted text-lg leading-relaxed">Mute the rot. for the feed you actually wanted</p>
					<p className="mt-4 text-primary-foreground">Your feed, your rules.</p>
				</div>

				{/* Third row - spanning all: how-it-works strip */}
				<div className="col-span-6 lg:col-span-6 rounded-8 bg-primary/20 p-8 my-8 data-ui" data-ui="hero-how-it-works">
					<div className="grid grid-cols-4 gap-6">
						<div>
							<p className="text-primary-foreground/80 text-sm">One rule</p>
							<p className="font-medium mt-2">Hide by topic</p>
						</div>
						<div>
							<p className="text-primary-foreground/80 text-sm">Another rule</p>
							<p className="font-medium mt-2">Mute posts</p>
						</div>
						<div>
							<p className="text-primary-foreground/80 text-sm">Third rule</p>
							<p className="font-medium mt-2">Reduce noise</p>
						</div>
						<div>
							<p className="text-primary-foreground/80 text-sm">Fourth rule</p>
							<p className="font-medium mt-2">Filter keywords</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}