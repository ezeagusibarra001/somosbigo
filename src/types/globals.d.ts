interface Window {
  dataLayer: object[];
  gtag?: (event: string, action: string, params: { send_to: string }) => void;
}
