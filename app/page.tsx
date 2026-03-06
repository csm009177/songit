import Image from "next/image";
import RotatingEarth from '../components/ui/dot-globe/wireframe-dotted-globe';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between  bg-black dark:bg-black sm:items-start">
        <RotatingEarth />
      </main>
    </div>
  );
}
