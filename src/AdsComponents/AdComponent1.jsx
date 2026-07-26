import { useEffect, useRef } from "react";

const AdComponent1 = () => {
  const adRef = useRef(null);

  useEffect(() => {
    try {
      if (adRef.current) {
        adRef.current.innerHTML = "";
        adRef.current.removeAttribute("data-adsbygoogle-status");
      }

      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error("Error Loading Ads:", e);
    }
  }, []);

  return (
    <ins
      ref={adRef}
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client="ca-pub-9046613214728168"
      data-ad-slot="3748806499"
      data-ad-format="auto"
      data-full-width-responsive="true"
    ></ins>
  );
};

export default AdComponent1;
