// Shared analytics for upfdetector.com — loaded by every page via <script src="/analytics.js"></script>.
// One file so a new page/blog post only needs a single tag, and can't accidentally ship without tracking.

// Google Analytics 4 — load the real gtag.js library (was missing after the analytics
// centralization: without this line, gtag() calls below just queued into dataLayer with
// nothing ever reading it, so GA silently stopped tracking).
(function () {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-4KF9E5Q4HB';
    document.head.appendChild(s);
})();
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-4KF9E5Q4HB');

// PostHog — separate "UPF Detector — Website" project, distinct from the iOS app's PostHog project.
!function (t, e) { var o, n, p, r; e.__SV || (window.posthog = e, e._i = [], e.init = function (i, s, a) { function g(t, e) { var o = e.split("."); 2 == o.length && (t = t[o[0]], e = o[1]), t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } } (p = t.createElement("script")).type = "text/javascript", p.crossOrigin = "anonymous", p.async = !0, p.src = s.api_host.replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js", (r = t.getElementsByTagName("script")[0]).parentNode.insertBefore(p, r); var u = e; for (void 0 !== a ? u = e[a] = [] : a = "posthog", u.people = u.people || [], u.toString = function (t) { var e = "posthog"; return "posthog" !== a && (e += "." + a), t || (e += " (stub)"), e }, u.people.toString = function () { return u.toString(1) + ".people (stub)" }, o = "init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "), n = 0; n < o.length; n++)g(u, o[n]); e._i.push([i, s, a]) }, e.__SV = 1) }(document, window.posthog || []);
posthog.init('phc_oVsiXN5gzebGieUFwdXE5fw2wsxZpJL5SWa4N5enh34q', {
    api_host: 'https://eu.i.posthog.com',
    person_profiles: 'identified_only'
});

// Keep article events separate from automatic pageviews and link autocapture.
(function () {
    const campaign = document.documentElement.dataset.blogCampaign;
    if (!campaign) return;

    const article = {
        blog_campaign: campaign,
        article_path: new URL(document.querySelector('link[rel="canonical"]').href).pathname
    };
    posthog.capture('blog_article_view', article);

    // The navbar is injected after the page loads. Delegate clicks to cover it too.
    function trackStoreClick(event) {
        if (event.type === 'auxclick' && event.button !== 1) return;
        const link = event.target.closest('a[href]');
        if (!link || link.origin !== 'https://apps.apple.com' ||
            !link.pathname.endsWith('/id6738797472')) return;

        const placement = link.closest('#mobileMenu') ? 'mobile_nav'
            : link.classList.contains('nav-download-btn') ? 'desktop_nav'
            : link.classList.contains('download-btn') ? 'article_button' : 'inline_link';
        posthog.capture('blog_app_store_click', {
            ...article,
            placement,
            link_campaign: new URL(link.href).searchParams.get('ct')
        }, { send_instantly: true, transport: 'sendBeacon' });
    }
    document.addEventListener('click', trackStoreClick, true);
    document.addEventListener('auxclick', trackStoreClick, true);
})();
