import { APP_LOGO_LIGHT_BACKGROUND } from '@/constants';
import { Button } from '@/ui/button';
import { ContainerWithGradientMeshBg } from '@/ui/gradient-mesh';
import { Separator } from '@/ui/separator';
import Image from 'next/image';
import Link from 'next/link';

interface SplashLandingProps {
  onProceed?: () => void;
}
export const SplashLanding = ({ onProceed }: SplashLandingProps) => {
  return (
    <div className=" h-svh flex flex-col">
      <ContainerWithGradientMeshBg className="w-full flex-1">
        <div className="h-full w-full bg-gradient-to-b from-transparent to-white p-6 md:p-10 flex flex-col">
          <div className="flex justify-center gap-2 md:justify-start ">
            <Image
              alt="logo"
              width={136}
              height={29}
              src={APP_LOGO_LIGHT_BACKGROUND}
            />
          </div>

          <div className="flex-1 flex flex-col justify-center items-center text-gray-800">
            <div className=" flex-1 flex flex-col justify-center items-center">
              {/* <Image
                alt="avatar"
                width={200}
                height={200}
                src={
                  'https://firebasestorage.googleapis.com/v0/b/pitchtovc.firebasestorage.app/o/public%2Fassets%2Fpitchtovc-avatar.png?alt=media&token=59a552ca-e4d6-4042-a4f3-cd939ad64e11'
                }
              /> */}
            </div>
            <div className="text-center text-gray-800 py-7.5">
              <div className="space-y-2.5 mb-7.5">
                <h3 className="text-2xl font-light flex flex-col lg:flex-row gap-2.5 lg:font-normal">
                  <span>
                    Hey, welcome to{' '}
                    <span className="text-blue-500 font-semibold lg:font-bold">
                      pitchto.vc
                    </span>
                  </span>
                  {/* <span> AI assistant</span> */}
                </h3>
                <p className={'text-sm'}>
                  Sharpen your pitch and connect with VCs{' '}
                </p>
              </div>
              <Button className="px-10" onClick={onProceed}>
                Let's Start!
              </Button>
            </div>
            <div className="text-balance text-center text-xs text-muted-foreground [&_a]:hover:text-primary  flex  gap-2.5">
              <Link
                href="https://www.pitchto.vc/terms-and-conditions"
                target={'_blank'}
              >
                Terms of Service
              </Link>{' '}
              <Separator orientation={'vertical'} />
              <Link
                href={'https://www.pitchto.vc/privacy-policy'}
                target={'_blank'}
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </ContainerWithGradientMeshBg>
    </div>
  );
};
