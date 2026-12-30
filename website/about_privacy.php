<?php

// about_privacy.php

// -------------------------------------------------
// Copyright 2020-2026 Dominic Ford.

// This file is part of JSPlot.

// JSPlot is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// JSPlot is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with JSPlot.  If not, see <http://www.gnu.org/licenses/>.
// -------------------------------------------------

require "php/imports.php";

$pageInfo = [
    "pageTitle" => "Privacy policy",
    "pageDescription" => "JSPlot - Privacy policy",
    "activeTab" => "about",
    "teaserImg" => null,
    "cssextra" => null,
    "includes" => [],
    "linkRSS" => null,
    "options" => []
];

$pageTemplate->header($pageInfo);

?>

    <div>
        <p>
            We take your privacy seriously, however we do use cookies to personalise the content you see on this
            website.
        </p>
        <h5>
            Analytics
        </h5>
        <p>
            We use Google Analytics to collect information about the usage of this site. We use the information we get
            from Google Analytics only to improve this website. For example, using cookies we can look at aggregate
            patterns such as the most popular pages of the website. We use such analysis to gain insights about how to
            improve the functionality of the website.
        </p>
        <h5>
            Advertising
        </h5>
        <p>
            The servers used to host this website are expensive. As we do not make money in any other way, we use
            third-party advertisements to offset our hosting costs. Some of these advertisers may use technology such
            as cookies and web beacons when they advertise on our site, which will also send these advertisers (such
            as Google through the Google Adsense program) information including your IP address, your ISP, and the
            browser you used to visit this site. This is generally used for geotargeting purposes, or showing certain
            ads based on specific sites visited.
        </p>
        <p>
            You can choose to disable or selectively turn off cookies or third-party cookies in your browser settings.
            However, this can affect how you are able to interact with our site as well as other websites.
            Alternatively, you may opt out of personalised advertising by visiting
            <a href="https://www.google.co.uk/settings/ads">Google Ads Settings</a>, or opt out of a third-party
            vendor's use of cookies for personalised advertising by visiting
            <a href="http://www.aboutads.info/choices/">www.aboutads.info</a>.
        </p>
        <p>
            If you are in the UK, the European Economic Area or Switzerland, then a message from Google will ask whether
            you agree to the use of cookies for analytics and advertising, and we only use them for these purposes if
            you do.
        </p>
        <p class="cookie-settings" style="display: none;">
            You can change your mind at any time by visiting our <a href="#">cookie settings</a>.
        </p>
    </div>

    <script type="text/javascript">
        // Show the link to the cookie settings once Google's consent message has loaded, if it applies in this country
        window.googlefc = window.googlefc || {};
        window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
        window.googlefc.callbackQueue.push({
            "CONSENT_API_READY": function () {
                window.__tcfapi("addEventListener", 0, function (tcdata, success) {
                    $(".cookie-settings").toggle(Boolean(success && tcdata && tcdata.gdprApplies));
                });
            }
        });

        // Ask for consent again when the user clicks on the link
        $(".cookie-settings a").click(function (e) {
            e.preventDefault();
            window.googlefc.showRevocationMessage();
        });
    </script>

<?php
$pageTemplate->footer($pageInfo);
