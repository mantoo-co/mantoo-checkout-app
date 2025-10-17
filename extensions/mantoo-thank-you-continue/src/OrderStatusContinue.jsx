import '@shopify/ui-extensions/preact';
import { render } from 'preact';

const CTA_URL = 'https://mantoo-web-ui.vercel.app/productos';

export default () => {
  render(<Extension />, document.body);
};

function Extension() {
  return (
    <>
      <s-text>¿Buscas algo más?</s-text>
      <s-view padding="base" border="highlight" corner-radius="base" background="surface-secondary">
        <s-link to={CTA_URL}>Volver a Mantoo</s-link>
      </s-view>
    </>
  );
}
