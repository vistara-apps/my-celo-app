import { Counter } from '../components/Counter';
import { ThemeToggle } from '../components/ThemeToggle';

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Counter />
    </main>
  );
}
