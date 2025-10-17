import '@shopify/ui-extensions/preact';
import { render } from 'preact';

const CTA_URL = 'https://mantoo-web-ui.vercel.app/productos';

export default () => {
  render(<Extension />, document.body);
};

function Extension() {
  return (
    <>
      {/* s-* son los web components de Checkout */}
      <s-text size="medium" emphasis="bold">¡Gracias por tu compra!</s-text>
      <s-view padding="base" border="highlight" corner-radius="base" background="surface-secondary">
        <s-link to={CTA_URL}>Seguir comprando en Mantoo</s-link>
      </s-view>
    </>
  );
}
