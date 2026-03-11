// import RotatingEarth from '../components/ui/dot-globe/wireframe-dotted-globe';
import { ShaderAnimation } from "@/components/ui/shader-line/shader-lines";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background font-sans">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between bg-background sm:items-start">
        <a href="/login">
          <ShaderAnimation />
        </a>
      </main>
    </div>
  );
}
