import { ProductPage } from '../components/ProductPresentation';
import { ActionLink } from '../components/MarketingElements';
import { rhumbId } from '../data/products';

export default function RhumbIdPage() {
  return (
    <ProductPage
      product={rhumbId}
      heroActions={(
        <ActionLink to="https://rhumb-id.web.app" variant="primary">Open web beta</ActionLink>
      )}
    >
      <div className="marketing-band">
        <ActionLink to="https://rhumb-id.web.app/delete-account" variant="inline">Account deletion</ActionLink>
      </div>
    </ProductPage>
  );
}
