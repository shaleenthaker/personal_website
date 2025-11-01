import type { Portfolio } from "@/lib/types";

const PORTFOLIO_DATA: Portfolio = {
	name: "Shaleen Thaker",
	headline: "Aspiring Innovator | Full-Stack Developer | AI Enthusiast",
	bio: "A results-driven computer science student at UCLA with a passion for building disruptive, scalable, and user-centric applications. Eager to leverage modern technologies to solve real-world problems and drive impactful change. Currently seeking high-growth internship opportunities for Summer 2026.",

	// Your contact email
	email: "shaleenthaker@gmail.com",

	// Add your links here
	// Supported icons: 'GitHub', 'LinkedIn', 'Twitter', 'Blog'
	links: [
		{ name: "GitHub", url: "https://github.com/shaleenthaker" },
		{ name: "LinkedIn", url: "www.linkedin.com/in/shaleen-thaker-a409a4271" }
	],

	// Add your skills here
	skills: [
		"Java", "C++", "Python", "Firebase", "Swift",
		"SwiftUI", "C#", "HTML", "CSS"
	],

	// Add your projects here
	projects: [
		{
			title: "Venn",
			description: "A decentralized, AI-powered platform to streamline cross-functional team collaboration using a novel blockchain consensus algorithm. Built with a microservices architecture.",
			stack: ["Swift", "SwiftUI", "Firebase"],
			githubLink: "https://github.com/shaleenthaker/Venn",
			liveLink: ""
		}
	],

	// Add your experience here
	experience: [
		{
			role: "Finance and Outreach Lead / Co-Founder",
			company: "Bruin Software Engineers",
			date: "Sep 2025 - Present",
			location: "UCLA",
			description: "Grow the club's professional and faculty network, work directly with tech companies to get sponsorships for club events and projects, manage and track the club's finances"
		}
	],

	// Add any education or awards
	education: [
		{
			degree: "B.S. in Computer Science",
			institution: "UCLA",
			date: "Expected June 2029",
			note: ""
		}
	]
};

export default PORTFOLIO_DATA;