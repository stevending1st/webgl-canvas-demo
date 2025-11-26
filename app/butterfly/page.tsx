import AsciiFluidScene from '../src/components/WebGL/Scenes/AsciiFluidScene';
import defaultImg from '../public/backgrounds/space2.webp';
import Container from '../src/components/Container';
import { WebGLCanvas } from '../src/components/WebGL/WebGLCanvas';


export default async function Pay() {
  return (
    <div className="text-black bg-white transition-colors">
      <div className="min-w-screen relative mx-auto grid min-h-screen w-full max-w-[1920px] grid-cols-1 selection:bg-blue-5 selection:text-base-blue lg:grid-cols-[13.438rem_1fr]">
        <main className="mx-auto flex w-full max-w-[clamp(1024px,calc(1024px+(100vw-1024px)*0.25),1248px)] justify-center px-4 md:px-6 lg:col-start-2 lg:px-8">
          <div id="webgl-canvas" className="fixed left-0 top-0 w-screen h-screen overflow-hidden">
            <div className="-z-1 h-full w-full">
              <WebGLCanvas />
            </div>
          </div>
          <Container className="lg:pt-0">
            <div className="col-span-full flex flex-col gap-12">
              <section className="col-span-full">
                <div className="relative mb-52 h-[412px] w-full lg:mb-12 lg:h-[670px] xl:h-[870px]">
                  {/* AsciiFluidScene Background */}
                  <div className="absolute inset-0">
                    <div className="h-full w-full">
                      <AsciiFluidScene
                        className="flex h-full w-full"
                        imageUrl={defaultImg.src}
                        enableInteractivity
                        radius={0.35}
                        velocityDissipation={0.9}
                      />
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </Container>
        </main>
      </div>
    </div>
  );
}
