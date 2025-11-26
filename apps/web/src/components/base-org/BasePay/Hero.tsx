import Title from 'apps/web/src/components/base-org/typography/TitleRedesign';
import { TitleLevel } from 'apps/web/src/components/base-org/typography/TitleRedesign/types';
import ImageWithLoading from 'apps/web/src/components/ImageWithLoading';
import AsciiFluidScene from 'apps/web/src/components/WebGL/Scenes/AsciiFluidScene';
import defaultImg from 'apps/web/public/images/backgrounds/space2.webp';
import {
  Button,
  ButtonVariants,
  ButtonSizes,
} from 'apps/web/src/components/Button/Redesign/Button';
import Link from 'apps/web/src/components/Link';

export default function Hero() {
  return (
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
  );
}
