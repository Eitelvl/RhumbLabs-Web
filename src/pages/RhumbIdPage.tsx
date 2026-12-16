import { ProductPage } from '../components/ProductPresentation';
import { ActionLink } from '../components/MarketingElements';
import { rhumbId } from '../data/products';

export default function RhumbIdPage() {
  return (
    <ProductPage
      product={rhumbId}
      heroActions={(
        <>
          <ActionLink
            to="https://play.google.com/store/apps/details?id=com.rhumbid.rhumblabs"
            variant="primary"
            target="_blank"
            rel="noopener noreferrer"
          >Google Play</ActionLink>
          <ActionLink
            to="https://apps.apple.com/mx/app/rhumb-id/id6845588693"
            target="_blank"
            rel="noopener noreferrer"
          >App Store</ActionLink>
          <ActionLink to="https://rhumb-id.web.app" variant="inline">Open web app</ActionLink>
        </>
      )}
    >
      <div className="marketing-band">
        <ActionLink to="https://rhumb-id.web.app/delete-account" variant="inline">Account deletion</ActionLink>
      </div>
    </ProductPage>
  );
}
