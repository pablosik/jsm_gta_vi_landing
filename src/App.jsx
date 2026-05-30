import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './sections/Hero.jsx';
import NavBar from './sections/NavBar.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
	return (
		<main>
			<NavBar />
			<Hero />
		</main>
	)
}