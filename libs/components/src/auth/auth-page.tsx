import { APP_LOGO_LIGHT_BACKGROUND, APP_LOGO_PRIMARY } from '@/constants';
import { ContainerWithGradientMeshBg } from '@/ui/gradient-mesh';
import Image from 'next/image';
import { Suspense } from 'react';

interface AuthPageProps {
  children: React.ReactNode;
}
export const AuthPageLayout = ({ children }: AuthPageProps) => {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <ContainerWithGradientMeshBg className="relative hidden lg:block   ">
        <div className="h-full w-full bg-gradient-to-b from-transparent to-white p-6 md:p-10 flex flex-col">
          <div className="flex justify-center gap-2 md:justify-start ">
            <a href="#">
              <Image
                alt="logo"
                width={136}
                height={29}
                src={APP_LOGO_LIGHT_BACKGROUND}
              />
            </a>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center text-gray-800">
            <div className=" flex-1 flex flex-col justify-center items-center">
              {/* <Image
                alt="avatar"
                width={100}
                height={100}
                src={
                  'https://firebasestorage.googleapis.com/v0/b/pitchtovc.firebasestorage.app/o/public%2Fassets%2Fpitchtovc-avatar.png?alt=media&token=59a552ca-e4d6-4042-a4f3-cd939ad64e11'
                }
              /> */}
              <p className="text-2xl font-semibold mb-1">
                Your pitch, smarter.
              </p>
              <p className="text-sm">In minutes, not months.</p>
            </div>
            <div className="text-xs text-center text-gray-600">
              <blockquote className="font-medium mb-1 ">
                If you’re not embarrassed by the first version of your product,
                <br />
                you’ve launched too late.
              </blockquote>
              <p className="text-blue-900">
                Reid Hoffman, LinkedIn, Co-Founder
              </p>
            </div>
          </div>
        </div>
      </ContainerWithGradientMeshBg>
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 lg:hidden">
          <a href="#">
            <Image alt="logo" width={136} height={29} src={APP_LOGO_PRIMARY} />
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            <Suspense>{children}</Suspense>
          </div>
        </div>
      </div>
    </div>
  );
};
