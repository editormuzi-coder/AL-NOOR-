import { useNavigate } from 'react-router-dom';
import { TajweedComingSoonModal } from '@/src/components/TajweedComingSoonModal';
import { performSmartBack } from '@/src/lib/backNavigation';
import { FeaturesHubPage } from './FeaturesHubPage';

/**
 * Direct route handler for /features/tajweed.
 * Shows the compact Coming Soon overlay popup and returns the user to the previous screen on close.
 */
export function TajweedPage() {
  const navigate = useNavigate();
  const handleClose = () => {
    performSmartBack(navigate, '/features/tajweed', '/features');
  };

  return (
    <>
      <FeaturesHubPage />
      <TajweedComingSoonModal open={true} onClose={handleClose} />
    </>
  );
}
