import { Smartphone } from 'lucide-react';
import { ActionLink } from '../components/MarketingElements';
import { ProductPage } from '../components/ProductPresentation';
import { capta } from '../data/products';

export default function CaptaPage() {
  return (
    <ProductPage
      product={capta}
      heroActions={(
        <span className="product-status marketing-label">
          <Smartphone size={16} aria-hidden />
          Coming Soon on Android and iOS
        </span>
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
