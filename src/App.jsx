import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './sections/Hero.jsx';
import NavBar from './sections/NavBar.jsx';
import FirstVideo from './sections/FirstVideo.jsx';
import Jason from './sections/Jason.jsx';
import SecondVideo from './sections/SecondVideo.jsx';
import Lucia from './sections/Lucia.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
	return (
		<main>
			<NavBar />
			<Hero />

			<FirstVideo />
			<Jason />

			<SecondVideo />
			<Lucia />
		</main>
	)
}