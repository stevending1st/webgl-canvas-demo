import { ButtonVariants } from 'apps/web/src/components/Button/Button';
import SuccessMessage, {
  SuccessAction,
} from 'apps/web/src/components/Basenames/shared/SuccessMessage';
import { useRenewal, RenewalSteps } from 'apps/web/src/components/Basenames/RenewalContext';
import { useRouter } from 'next/navigation';
import { useCallback, useMemo } from 'react';

export default function RenewalSuccessMessage() {
  const { redirectToProfile, setRenewalStep, expirationDate, loadingExpirationDate } = useRenewal();
  const router = useRouter();

  const goToProfileOnClick = useCallback(() => {
    redirectToProfile();
  }, [redirectToProfile]);

  const manageNamesOnClick = useCallback(() => {
    router.push('/names');
  }, [router]);

  const renewAgainOnClick = useCallback(() => {
    setRenewalStep(RenewalSteps.Form);
  }, [setRenewalStep]);

  const actions: SuccessAction[] = useMemo(
    () => [
      {
        label: 'View Profile',
        onClick: goToProfileOnClick,
        isPrimary: true,
      },
      {
        label: 'Extend Again',
        onClick: renewAgainOnClick,
        variant: ButtonVariants.Secondary,
      },
      {
        label: 'Manage Names',
        onClick: manageNamesOnClick,
        variant: ButtonVariants.Secondary,
      },
    ],
    [goToProfileOnClick, renewAgainOnClick, manageNamesOnClick],
  );

  const subtitle = useMemo(() => {
    if (loadingExpirationDate) {
      return 'Loading new expiration date...';
    }
    if (expirationDate) {
      return `Your name is now extended until ${expirationDate}`;
    }
    return 'Your registration has been successfully extended!';
  }, [expirationDate, loadingExpirationDate]);

  return <SuccessMessage title="Extension Complete!" subtitle={subtitle} actions={actions} />;
}
