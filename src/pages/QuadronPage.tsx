import { Smartphone } from 'lucide-react';
import { DeviceMockup } from '../components/DeviceMockup';
import { ActionLink, SiteCallout } from '../components/MarketingElements';
import { ProductPage } from '../components/ProductPresentation';
import { quadron } from '../data/products';

export default function QuadronPage() {
  return (
    <ProductPage
      product={quadron}
      galleryTitle="See Quadron in action"
      heroActions={
        <span className="product-status marketing-label">
          <Smartphone size={16} aria-hidden />
          Android &amp; iOS
        </span>
      }
      supportActions={(
        <>
          <ActionLink to="/legal/quadron/subscription-refund-policy">Subscription and Refund Policy</ActionLink>
          <ActionLink to="/quadron/delete-account">Delete Account</ActionLink>
          <ActionLink to="mailto:support@rhumblabs.com">Email support</ActionLink>
        </>
      )}
    >
      <SiteCallout
        title="Android & iOS"
        description="Version 1.0.0 is prepared for Android and iOS. Core gameplay is available offline. Online features require an internet connection."
      >
        <figure className="quadron-ipad">
          <DeviceMockup
            type="tablet"
            imageSrc="/images/quadron/screenshots/ipad-gameplay.webp"
            alt="Quadron gameplay on iPad"
            loading="lazy"
          />
          <figcaption>Quadron gameplay on iPad</figcaption>
        </figure>
      </SiteCallout>
    </ProductPage>
  );
}
