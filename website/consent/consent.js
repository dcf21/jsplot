// consent.js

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

/**
 * CookieConsent - Ask the user whether they agree to third-party cookies, and don't load any scripts which use them
 * until they do.
 *
 * Scripts which need consent are written into web pages with the attributes type="text/plain" class="needs-consent",
 * so that the web browser doesn't run them. We remember the user's choice using the browser's local storage. Links with
 * the class <cookie-settings> allow the user to change their mind.
 *
 * This file is shared by several websites.
 * @constructor
 */
function CookieConsent() {
    var self = this;
    this._storage_key = "cookie_consent";

    if (this._read() === "granted") this._load_scripts();
    else if ((this._read() === null) && ($(".needs-consent").length > 0)) this._show_banner();

    $(".cookie-settings").click(function (e) {
        e.preventDefault();
        self._show_banner();
    });
}

/**
 * _read - Look up the choice that the user has made
 * @returns {string|null} - Either "granted", "denied", or null if the user hasn't chosen yet
 * @private
 */
CookieConsent.prototype._read = function () {
    try {
        return window.localStorage.getItem(this._storage_key);
    } catch (e) {
        // Local storage is disabled, so the user is unlikely to want third-party cookies
        return "denied";
    }
};

/**
 * _choose - Act on the choice that the user has made
 * @param choice {string} - Either "granted" or "denied"
 * @private
 */
CookieConsent.prototype._choose = function (choice) {
    var previous_choice = this._read();
    $(".consent-banner").remove();
    if (choice === previous_choice) return;

    try {
        window.localStorage.setItem(this._storage_key, choice);
    } catch (e) {
        // Local storage is disabled, so this choice only applies to the current page
    }

    if (choice === "granted") {
        this._load_scripts();
    } else if (previous_choice === "granted") {
        // The user has withdrawn their consent, so remove existing cookies, and stop any scripts which are running
        this._delete_cookies();
        window.location.reload();
    }
};

/**
 * _load_scripts - Run all the scripts in this page which need the user's consent
 * @private
 */
CookieConsent.prototype._load_scripts = function () {
    $("script.needs-consent").each(function () {
        // Changing the type of an existing script doesn't make it run, so we have to create a new one
        var script = document.createElement("script");
        var src = this.getAttribute("src");
        if (src) script.src = src;
        else script.text = this.text;
        this.parentNode.replaceChild(script, this);
    });
};

/**
 * _delete_cookies - Delete the cookies which Google Analytics and Google Adsense have set for this website
 * @private
 */
CookieConsent.prototype._delete_cookies = function () {
    var expired = "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    $.each(document.cookie.split(";"), function (i, cookie) {
        var name = cookie.split("=")[0].trim();
        if (!/^(_ga|__gads|__gpi|__eoi)/.test(name)) return;
        document.cookie = name + expired;
        document.cookie = name + expired + "; domain=" + window.location.hostname;
    });
};

/**
 * _show_banner - Ask the user whether they agree to third-party cookies
 * @private
 */
CookieConsent.prototype._show_banner = function () {
    var self = this;
    var purpose = $(".adsbygoogle").length ? "count our visitors and to show adverts" : "count our visitors";
    var button = function (label, style, choice) {
        return $("<button type='button'>").addClass("btn btn-sm ml-2 " + style).text(label).click(function () {
            self._choose(choice);
        });
    };

    $(".consent-banner").remove();
    $("<div class='consent-banner fixed-bottom bg-dark text-light text-center p-3 d-print-none' role='region'>")
        .attr("aria-label", "Cookie settings")
        .append($("<span>").text("May we use cookies from Google to " + purpose + "? See our "))
        .append($("<a class='text-light'>").css("text-decoration", "underline")
            .attr("href", window.server + "about_privacy.php").text("privacy policy"))
        .append($("<span>").text("."))
        .append(button("Decline", "btn-light", "denied"))
        .append(button("Accept", "btn-light", "granted"))
        .appendTo("body");
};

// Ask for consent as soon as the page has loaded
$(function () {
    new CookieConsent();
});
