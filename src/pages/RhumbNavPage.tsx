import { ActionLink } from '../components/MarketingElements';
import { ProductPage } from '../components/ProductPresentation';
import { rhumbNav } from '../data/products';

export default function RhumbNavPage() {
  return (
    <ProductPage product={rhumbNav} initialScreenshotTheme="dark" heroActions={
      <>
        <ActionLink
          to="https://play.google.com/store/apps/details?id=com.rhumblabs.rhumbnav"
          variant="primary"
          target="_blank"
          rel="noopener noreferrer"
        >Google Play</ActionLink>
        <ActionLink
          to="https://apps.apple.com/mx/app/rhumbnav/id6847283534"
          target="_blank"
          rel="noopener noreferrer"
        >App Store</ActionLink>
      </>
    }>
      <section className="marketing-band app-note">
        <h2>Aviation in your pocket.</h2>
        <p>Experience modern flying without the clutter. Start navigating, planning, and logging with unprecedented clarity.</p>
      </section>
    </ProductPage>
  );
}
