import Hero from '../components/Hero';
import LearningPaths from '../components/LearningPaths';
import HomeFooter from '../components/HomeFooter';
export default function Home() {
  return <>
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      <Hero />
      <LearningPaths />
    </div>
    <HomeFooter />
  </>;
}
