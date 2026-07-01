export const loadKlaviyo = (companyId) => {
  if (!companyId || document.getElementById('klaviyo-script')) return;

  const script = document.createElement('script');
  script.id = 'klaviyo-script';
  script.type = 'text/javascript';
  script.async = true;
  script.src = `https://static.klaviyo.com/onsite/js/klaviyo.js?company_id=${companyId}`;

  document.head.appendChild(script);
};
