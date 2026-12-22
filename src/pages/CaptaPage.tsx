import { Smartphone } from 'lucide-react';
import { ActionLink } from '../components/MarketingElements';
import { ProductPage } from '../components/ProductPresentation';
import { capta } from '../data/products';

export default function CaptaPage() {
  return (
    <ProductPage
      product={capta}
      heroActions={(
        <>
          <ActionLink
            to="https://play.google.com/store/apps/details?id=com.rhumblabs.capta"
            variant="primary"
            target="_blank"
            rel="noopener noreferrer"
          >Google Play</ActionLink>
          <span className="product-status marketing-label">
            <Smartphone size={16} aria-hidden />
            Coming Soon on iOS
          </span>
        </>
      )}
      supportActions={(
        <>
          <ActionLink to="/legal/capta/subscription-refund-policy">Subscription &amp; Refund Policy</ActionLink>
          <ActionLink to="/capta/delete-account">Account deletion</ActionLink>
        </>
      )}
    />
  );
}
