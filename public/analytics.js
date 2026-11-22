(function () {
  var hostname = window.location.hostname.toLowerCase();
  if (hostname !== "our-moments.in" && hostname !== "www.our-moments.in") {
    return;
  }

  if (window.__ourMomentAnalyticsInitialized) return;
  window.__ourMomentAnalyticsInitialized = true;

  var measurementId = "G-HVCD5NXRS8";
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };

  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { send_page_view: false });

  var previousPage = document.referrer;
  window.ourMomentTrackPageView = function (pageTitle, pagePath) {
    var url = new URL(window.location.href);
    var params = new URLSearchParams();
    var allowedParams = /^(utm_(source|medium|campaign|term|content|id|source_platform|creative_format|marketing_tactic)|gclid|dclid|gbraid|wbraid)$/i;

    url.searchParams.forEach(function (value, key) {
      if (allowedParams.test(key)) params.set(key, value);
    });

    var path = pagePath || url.pathname;
    var query = params.toString();
    if (query) path += "?" + query;

    var referrer = "";
    if (previousPage) {
      try {
        var parsedReferrer = new URL(previousPage, url.origin);
        referrer =
          parsedReferrer.origin === url.origin
            ? parsedReferrer.origin + parsedReferrer.pathname
            : parsedReferrer.origin;
      } catch {
        referrer = "";
      }
    }

    var pageLocation = url.origin + path;
    window.gtag("event", "page_view", {
      page_title: pageTitle || document.title,
      page_location: pageLocation,
      page_path: path,
      page_referrer: referrer,
    });
    previousPage = pageLocation;
  };

  window.ourMomentTrackPageView(document.title, window.location.pathname);

  var script = document.createElement("script");
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtag/js?id=" +
    encodeURIComponent(measurementId);
  script.onerror = function () {
    console.error("[analytics] Failed to load the Google tag.");
  };
  document.head.appendChild(script);
})();
