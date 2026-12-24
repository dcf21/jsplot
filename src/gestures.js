// gestures.js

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

// Library for handling scroll-wheel events, and touch-screen gestures, on items which the user can drag and zoom

// The minimum time between zoom steps, so that zooming isn't uncontrollably fast, milliseconds
/** @type {number} */
var GESTURE_ZOOM_INTERVAL = 100;

/**
 * getWheelDelta - Work out which direction a scroll-wheel event should zoom in. Sideways scrolling, for example swiping
 * left or right on a trackpad, should not zoom. Such swipes are rarely perfectly horizontal, so we compare the amount
 * of scrolling in the two directions.
 * @param evt {WheelEvent} - The scroll-wheel event
 * @returns {number} - Negative to zoom in, positive to zoom out, or zero if this event should not zoom
 */
function getWheelDelta(evt) {
    var x = evt.deltaX || 0;
    var y = evt.deltaY;

    // Older browsers use different names, and wheelDelta has the opposite sign
    if (y === undefined) {
        x = evt.wheelDeltaX || 0;
        y = (evt.wheelDelta !== undefined) ? -evt.wheelDelta : (evt.detail || 0);
    }

    return (Math.abs(y) > Math.abs(x)) ? y : 0;
}

/**
 * bindWheelZoom - Call a function each time that the user zooms in or out with the scroll wheel
 * @param element {jQuery} - The HTML element which should respond to the scroll wheel
 * @param zoom {function(WheelEvent, number): (boolean|undefined)} - Function called with the scroll-wheel event, and the
 * direction to zoom in: negative to zoom in, or positive to zoom out. It should return false if it didn't respond to the
 * event, in which case the page scrolls as normal.
 * @param [allow_sideways] {boolean} - If true, scrolling sideways over the element scrolls the page. Otherwise it does
 * nothing.
 */
function bindWheelZoom(element, zoom, allow_sideways) {
    var last_zoom_time = 0;
    var wheelEvt = "onwheel" in document.createElement("div") ? "wheel" :  // Modern browsers support "wheel"
        document.onmousewheel !== undefined ? "mousewheel" :  // Webkit and IE support at least "mousewheel"
            "DOMMouseScroll";  // let's assume that remaining browsers are older Firefox

    element.on(wheelEvt, function (e) {
        var delta = getWheelDelta(e.originalEvent);
        var time_now = Date.now();

        if (delta === 0) {
            if (allow_sideways) return;
        } else if (time_now >= last_zoom_time + GESTURE_ZOOM_INTERVAL) {
            if (zoom(e.originalEvent, delta) === false) return;
            last_zoom_time = time_now;
        }
        e.preventDefault();
    });
}

/**
 * bindTouchGestures - Allow the user to drag an item with one finger, and to zoom it by pinching with two fingers
 * @param element {jQuery} - The HTML element which should respond to touch events
 * @param handlers {Object<string, function>} - The functions to call in response to gestures:
 * <press(Touch)> - A finger has touched the element. This may be the start of a drag.
 * <drag(Touch)> - The finger has moved.
 * <release()> - The user has stopped touching the element.
 * <cancel()> - A second finger has touched the element, so stop dragging it.
 * <zoom({pageX: number, pageY: number}, number)> - The user has pinched. The arguments are the point midway between the
 * two fingers, and the direction to zoom in: negative to zoom in, or positive to zoom out.
 * <tap()> - Optional. Called after <release> if only one finger touched the element. It may have moved.
 * @param pinch_step {number} - How far the user's fingers must move together or apart to zoom by one step, pixels
 */
function bindTouchGestures(element, handlers, pinch_step) {
    var is_dragging = false;
    var is_pinching = false;
    var pinch_distance = 0; // The distance between the user's fingers when we last zoomed, pixels
    var last_zoom_time = 0;

    /**
     * get_separation - Measure the distance between the user's first two fingers
     * @param touches {TouchList} - The fingers touching the screen
     * @returns {number} - Distance, pixels
     */
    var get_separation = function (touches) {
        var x = touches[0].pageX - touches[1].pageX;
        var y = touches[0].pageY - touches[1].pageY;
        return Math.sqrt(x * x + y * y);
    };

    element.on({
        "touchstart": function (e) {
            e.preventDefault();
            var touches = e.originalEvent.touches;
            if (touches.length === 1) {
                is_dragging = true;
                is_pinching = false;
                handlers["press"](touches[0]);
            } else if (touches.length === 2) {
                // The first finger will have started dragging the item, but this turns out to be a pinch
                is_dragging = false;
                is_pinching = true;
                pinch_distance = get_separation(touches);
                handlers["cancel"]();
            }
        },
        "touchmove": function (e) {
            e.preventDefault();
            var touches = e.originalEvent.touches;
            if (is_dragging) {
                handlers["drag"](touches[0]);
            } else if (is_pinching) {
                var separation = get_separation(touches);
                var time_now = Date.now();
                if ((Math.abs(separation - pinch_distance) > pinch_step) &&
                    (time_now >= last_zoom_time + GESTURE_ZOOM_INTERVAL)) {
                    handlers["zoom"]({
                        "pageX": (touches[0].pageX + touches[1].pageX) / 2,
                        "pageY": (touches[0].pageY + touches[1].pageY) / 2
                    }, pinch_distance - separation);
                    pinch_distance = separation;
                    last_zoom_time = time_now;
                }
            }
        },
        "touchend": function (e) {
            e.preventDefault();
            var is_tap = is_dragging;
            is_dragging = is_pinching = false;
            handlers["release"]();
            if (is_tap && handlers["tap"]) handlers["tap"]();
        },
        "touchcancel": function (e) {
            e.preventDefault();
            is_dragging = is_pinching = false;
            handlers["release"]();
        }
    });
}
