import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, Check, ChevronRight } from 'lucide-react';
import { products, type Product, type Screenshot } from '../data/products';
import { productMetadata } from '../data/productMetadata';
import { useLanguage } from '../context/LanguageContext';
import { DeviceMockup } from './DeviceMockup';
import { ScreenshotCarousel } from './ScreenshotCarousel';
import { ScreenshotThemeToggle, type ScreenshotThemeToggleProps } from './ScreenshotThemeToggle';
import { ActionLink, SiteCallout } from './MarketingElements';
import { SafeImage } from './SafeImage';
import TopBar from './TopBar';
import Footer from './Footer';

function ProductName({ product, heading: Heading }: { product: Product; heading: 'h2' | 'p' }) {
  return (
    <div className="product-name">
      <SafeImage src={product.icon} alt="" width={48} height={48} />
      <div>
        <span className="marketing-label">{product.category}</span>
        <Heading>{product.name}</Heading>
      </div>
    </div>
  );
}

function DevicePreview({ screenshots, dark, device, id }: {
  screenshots: Screenshot[];
  dark: boolean;
  device: 'phone' | 'window';
  id?: string;
}) {
  return (
    <div className={device === 'window' ? 'product-preview-window' : 'product-preview-phones'} id={id}>
      {screenshots.map(({ light, dark: darkImage, alt }) => (
        <DeviceMockup key={light} type={device} imageSrc={dark ? darkImage ?? light : light} alt={alt} />
      ))}
    </div>
  );
}

function HeroProductPreview({ screenshots, device, previewId, themeToggle }: {
  screenshots: Screenshot[];
  device: 'phone' | 'window';
  previewId: string;
  themeToggle: ScreenshotThemeToggleProps;
}) {
  const hasDarkCaptures = screenshots.every(({ dark }) => Boolean(dark));
  return (
    <div className="product-preview">
      {hasDarkCaptures && (
        <ScreenshotThemeToggle {...themeToggle} />
      )}
      <DevicePreview id={previewId} screenshots={screenshots} dark={themeToggle.dark} device={device} />
    </div>
  );
}

function Highlights({ product }: { product: Product }) {
  return (
    <ul className="product-highlights">
      {product.highlights.map(text => (
        <li key={text}><Check size={16} aria-hidden /><span>{text}</span></li>
      ))}
    </ul>
  );
}

function ProductDetails({ product }: { product: Product }) {
  const panelId = useId();
  const [open, setOpen] = useState(false);

  return (
    <div className="product-card-details">
      <button
        type="button"
        className="product-card-details-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(value => !value)}
      >
        <ChevronRight size={14} aria-hidden />
        Product highlights
      </button>
      <div id={panelId} className="product-card-details-panel" inert={!open}>
        <div className="product-card-details-content">
          <p>{product.tagline}</p>
          <p>{product.overview}</p>
          <Highlights product={product} />
        </div>
      </div>
    </div>
  );
}

function SpotlightArtwork({ product }: { product: Product }) {
  const { color, primary: Primary, top: Top, bottom: Bottom, end: End } = product.spotlightArtwork;
  const style = { '--spotlight-color': color } as CSSProperties;

  return (
    <div className="spotlight-artwork" style={style} aria-hidden="true">
      <div className="spotlight-brand">
        <div className="spotlight-brand-plaque">
          <SafeImage key={product.icon} src={product.icon} alt="" width={144} height={144} />
        </div>
      </div>
      <div className="spotlight-constellation">
        <svg className="spotlight-constellation-lines" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
          <path d="M27 16 L57 45 L76 83 L23 73 L57 45 M27 16 L23 73"
            fill="none" stroke="currentColor" strokeWidth={1} strokeDasharray="2.5 2.2" vectorEffect="non-scaling-stroke" />
          <path d="M57 45 L97 45 M23 73 L1 73" fill="none" stroke="currentColor" strokeWidth={0.65}
            strokeDasharray="1.5 2" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="spotlight-node spotlight-node-top"><Top strokeWidth={1.25} /></span>
        <span className="spotlight-node spotlight-node-primary"><Primary strokeWidth={1.25} /></span>
        <span className="spotlight-node spotlight-node-bottom"><Bottom strokeWidth={1.25} /></span>
        <span className="spotlight-node spotlight-node-end"><End strokeWidth={1.25} /></span>
      </div>
    </div>
  );
}

export function ProductSpotlight() {
  const [product, setProduct] = useState<Product>(products[0]);
  const panelId = useId();
  const titleId = `${panelId}-title`;
  const screenshots = product.spotlightPreview ?? product.preview;

  return (
    <>
      <article className="linear-card product-spotlight" id={panelId} aria-labelledby={titleId}>
        <div className="product-spotlight-copy">
          <span className="marketing-label">{product.category}</span>
          <h3 id={titleId}>{product.name}</h3>
          <div>
            <p>{product.headline}</p>
            <p>{product.summary}</p>
          </div>
          <ActionLink to={product.route} variant="primary">{product.action}</ActionLink>
        </div>
        <div className="product-preview" data-device={product.device}>
          <DevicePreview screenshots={screenshots} device={product.device} dark={product.cardTheme !== 'light'} />
          <SpotlightArtwork product={product} />
        </div>
      </article>
      <div className="product-spotlight-options" role="group" aria-label="Choose a product">
        {products.map(option => (
          <button key={option.route} type="button" aria-pressed={option === product}
            aria-controls={panelId} onClick={() => setProduct(option)}>
            <SafeImage src={option.icon} alt="" width={28} height={28} />
            <span>{option.name}</span>
          </button>
        ))}
      </div>
    </>
  );
}

export function ProductGrid() {
  return (
    <div className="product-grid">
      {products.map(product => (
        <article className="linear-card product-card" data-product={product.name} key={product.name}>
          <div className="product-card-copy">
            <ProductName product={product} heading="h2" />
            <p>{product.summary}</p>
            <ActionLink to={product.route}>{product.action}</ActionLink>
          </div>
          <div className="product-preview">
            <DevicePreview
              screenshots={product.preview}
              device={product.device}
              dark={product.cardTheme !== 'light'}
            />
          </div>
          <ProductDetails product={product} />
        </article>
      ))}
    </div>
  );
}

export function ProductPage({ product, heroActions, supportActions, initialScreenshotTheme = 'light', galleryTitle, children }: {
  product: Product;
  heroActions: ReactNode;
  supportActions?: ReactNode;
  initialScreenshotTheme?: 'light' | 'dark';
  galleryTitle?: string;
  children?: ReactNode;
}) {
  const { language } = useLanguage();
  const { title, summary } = productMetadata[product.route][language];
  const previewId = useId();
  const trackId = `${product.name.toLowerCase()}-screenshot-track`;
  const [dark, setDark] = useState(initialScreenshotTheme === 'dark');
  const themeToggle: ScreenshotThemeToggleProps = {
    dark,
    onToggle: () => setDark(value => !value),
    controls: `${previewId} ${trackId}`,
  };

  useEffect(() => {
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const isProductEntry = description?.hasAttribute('data-product');
    const previousTitle = isProductEntry ? 'RhumbLabs' : document.title;
    const meta = description ?? document.createElement('meta');
    const previousSummary = meta.content;

    document.title = title;
    meta.name = 'description';
    meta.content = summary;
    if (!description) document.head.append(meta);

    return () => {
      document.title = previousTitle;
      if (description && !isProductEntry) meta.content = previousSummary;
      else meta.remove();
    };
  }, [title, summary]);

  return (
    <div>
      <TopBar />
      <main className="marketing-page" data-product={product.name}>
        <section className="marketing-band app-hero">
          <div className="app-hero-copy">
            <ActionLink to="/products" variant="inline" icon={ArrowLeft} className="marketing-back">Back to products</ActionLink>
            <ProductName product={product} heading="p" />
            <h1>{product.headline}</h1>
            <p>{product.description}</p>
            <div className="marketing-actions">{heroActions}</div>
          </div>
          <HeroProductPreview
            screenshots={product.preview}
            device={product.device}
            previewId={previewId}
            themeToggle={themeToggle}
          />
        </section>
        <section className="marketing-band app-features">
          <h2 className="marketing-section-title">What you can do</h2>
          <div className="app-feature-grid">
            {product.features.map(({ icon: Icon, title, description }) => (
              <article className="linear-card app-feature" key={title}>
                <Icon size={20} aria-hidden />
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </section>
        <section className="marketing-band app-gallery">
          <ScreenshotCarousel
            productName={product.name}
            title={galleryTitle}
            screenshots={product.gallery}
            device={product.device}
            trackId={trackId}
            themeToggle={themeToggle}
          />
        </section>
        {children}
        <SiteCallout title="Support and privacy" description={product.terms ? 'Find help and read the app’s privacy policy and terms of use.' : 'Find help and read the app’s privacy policy.'}>
          <ActionLink to={`/legal${product.route}/privacy-policy`}>Privacy</ActionLink>
          {product.terms && <ActionLink to={`/legal${product.route}/terms-of-use`}>Terms</ActionLink>}
          {supportActions}
          <ActionLink to="/contact" variant="primary">Get help</ActionLink>
        </SiteCallout>
      </main>
      <Footer />
    </div>
  );
}
