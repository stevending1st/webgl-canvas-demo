import type { Metadata } from 'next';
import AsciiFluidScene from 'apps/web/src/components/WebGL/Scenes/AsciiFluidScene';
import defaultImg from 'apps/web/public/images/backgrounds/space2.webp';
import Container from 'apps/web/src/components/base-org/Container';
import { WebGLCanvas } from 'apps/web/src/components/WebGL/WebGLCanvas';

export const metadata: Metadata = {
  metadataBase: new URL('https://base.org'),
  title: 'Base Pay',
  description: 'The fastest way to pay with USDC.',
  openGraph: {
    title: 'Base Pay',
    description: 'The fastest way to pay with USDC.',
    url: '/base-pay',
  },
};

export default async function Pay() {
  return (
    <>
      <div id="webgl-canvas" className="absolute left-0 top-0 h-full w-full overflow-hidden">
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
    </>
  );
}
