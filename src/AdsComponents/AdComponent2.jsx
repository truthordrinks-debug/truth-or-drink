import { useEffect, useRef } from "react";

const AdComponent2 = () => {
  const adRef = useRef(null);

  useEffect(() => {
    const initAd = () => {
      if (!adRef.current) return;
      adRef.current.innerHTML = "";
      adRef.current.removeAttribute("data-adsbygoogle-status");

      if (adRef.current.offsetWidth > 0) {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (err) {
          console.error("AdSense error:", err);
        }
      } else {
        setTimeout(initAd, 500);
      }
    };

    initAd();
  }, []);

  return (
    <div
      key="ads-container-2"
      style={{ width: "100%", minWidth: "300px", minHeight: "250px" }}
    >
      <ins
        ref={adRef}
        className="adsbygoogle ad-unit-2" 
        style={{ display: "block", width: "100%" }}
        data-ad-client="ca-pub-9046613214728168"
        data-ad-slot="4221742926"
        data-ad-format="autorelaxed"
      ></ins>
    </div>
  );
};

export default AdComponent2;
