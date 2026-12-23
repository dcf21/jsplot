// hover.js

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

// Library for working out what object the mouse pointer is hovering over

/**
 * HoverManager - Function for managing hover texts over a canvas. Element should be jQuery element, $("#foo")
 *
 * Each item which responds to the mouse is drawn onto an off-screen canvas, in a unique randomly chosen color. When
 * the mouse moves or clicks, we read the color of the pixel under the mouse pointer to look up which item it is over.
 *
 * @param element {Object} - The jQuery element which responds to mouse events
 * @param wrapX {boolean} - If true, the image wraps around horizontally (e.g. a map of the whole world), so mouse
 * positions beyond the right-hand edge wrap around to the left-hand edge
 * @param hoverHandle {?function} - Callback function(id, x, y) which is called when the mouse moves over the element
 * @param clickHandle {?function} - Callback function(id, x, y) which is called when the element is clicked
 * @param dblClickHandle {?function} - Callback function(id, x, y) which is called when the element is double-clicked
 * @constructor
 */
function HoverManager(element, wrapX, hoverHandle, clickHandle, dblClickHandle) {
    /** @type {HoverManager} */
    var self = this;
    /** @type {Object} */
    this.element = element;

    // Off-screen canvas onto which we draw the items which respond to the mouse
    this.canvas = document.createElement('canvas');
    this.reset(this.element.width(), this.element.height());

    // Offset between the mouse position and the off-screen canvas, pixels
    /** @type {number} */
    this._offset_x = 0;
    /** @type {number} */
    this._offset_y = 0;

    // Callback functions
    this._hH = hoverHandle;
    this._cH = clickHandle;
    this._dH = dblClickHandle;
    /** @type {boolean} */
    this._wrap_x = wrapX;

    // Wire up mouse and touch events
    if (dblClickHandle) {
        element.on({
            "dblclick": function (ev) {
                self.dblClickHandle(ev);
            }
        });
    }
    if (clickHandle) {
        element.on({
            "mousedown": function (ev) {
                self.clickHandle(ev);
            },
            "touchstart": function (ev) {
                ev.preventDefault();
                var oe = ev.originalEvent;
                self.clickHandle(oe.touches[0]);
            }
        });
    }
    if (hoverHandle) {
        element.on({
            "mousemove": function (ev) {
                self.hoverHandle(ev);
            },
            "touchmove": function (ev) {
                ev.preventDefault();
                var oe = ev.originalEvent;
                self.hoverHandle(oe.touches[0]);
            },
            "mouseout": function () {
                self.hoverHandle(null);
            },
            "touchend": function (ev) {
                ev.preventDefault();
                self.hoverHandle(null);
            },
            "touchcancel": function (ev) {
                ev.preventDefault();
                self.hoverHandle(null);
            }
        });
    }
}

/**
 * reset - Clear the off-screen canvas, removing all of the items which respond to the mouse
 * @param width {number} - The new width of the off-screen canvas, pixels. Defaults to the width of the element.
 * @param height {number} - The new height of the off-screen canvas, pixels. Defaults to the height of the element.
 */
HoverManager.prototype.reset = function (width, height) {
    /** @type {number} */
    this._width = (width === undefined) ? this.element.width() : width;
    /** @type {number} */
    this._height = (height === undefined) ? this.element.height() : height;

    // Resize the off-screen canvas, and fill it with black, which means "no item"
    this.canvas.width = this._width;
    this.canvas.height = this._height;
    var context = this.canvas.getContext("2d");
    context.width = this._width;
    context.height = this._height;
    context.rect(0, 0, this._width, this._height);
    context.fillStyle = "#000000";
    context.fill();

    // Dictionary of the item ID associated with each color
    this.keys = {};
};

/**
 * lookup - Look up which item is at a particular position on the element
 * @param x {number} - The horizontal pixel position, relative to the left edge of the element
 * @param y {number} - The vertical pixel position, relative to the top edge of the element
 * @returns {*} - The ID of the item at this position, or zero if there isn't one
 */
HoverManager.prototype.lookup = function (x, y) {
    // Work out the position on the off-screen canvas
    var x_pos = toInt(x + this._offset_x);
    var y_pos = toInt(y + this._offset_y);
    if (this._wrap_x && (x_pos >= this._width)) x_pos = toInt(x_pos - this._width);

    // Read the color of the pixel at this position
    var context = this.canvas.getContext("2d");
    var data = context.getImageData(x_pos, y_pos, 1, 1).data;
    var key = data[0] * 65536 + data[1] * 256 + data[2];
    return (key in this.keys) ? this.keys[key] : 0;
};

/**
 * _newKey - Choose a color to represent an item on the off-screen canvas, which isn't already used by another item
 * @param id {*} - The ID to pass to the callback functions when the mouse is over this item
 * @returns {number} - The color, as a 24-bit RGB value
 * @private
 */
HoverManager.prototype._newKey = function (id) {
    // Pick a random color between #100000 and #efffff, so that it can't be confused with the black background
    var key;
    do {
        key = toInt(Math.random() * 14680063 + 1048576);
    } while (key in this.keys);
    this.keys[key] = id;
    return key;
};

/**
 * hoverHandle - Handle the mouse moving over the element, by looking up which item it is over, and calling the hover
 * callback
 * @param ev {?Object} - The mouse or touch event, or null if the mouse has left the element
 */
HoverManager.prototype.hoverHandle = function (ev) {
    var id = 0;
    var p = [0, 0];
    if (ev) {
        p = getCursorPos(ev, this.element);
        id = this.lookup(p[0], p[1]);
    }

    // Pass the ID of the item under the mouse, or zero if there isn't one, to the callback
    this._hH(id, p[0], p[1]);
};

/**
 * clickHandle - Handle a click on the element, by looking up which item it is over, and calling the click callback
 * @param ev {Object} - The mouse or touch event
 */
HoverManager.prototype.clickHandle = function (ev) {
    var p = getCursorPos(ev, this.element);

    // Pass the ID of the item under the mouse, or zero if there isn't one, to the callback
    this._cH(this.lookup(p[0], p[1]), p[0], p[1]);
};

/**
 * dblClickHandle - Handle a double-click on the element, by looking up which item it is over, and calling the
 * double-click callback. The callback is only called if the mouse is over an item.
 * @param ev {Object} - The mouse event
 */
HoverManager.prototype.dblClickHandle = function (ev) {
    var p = getCursorPos(ev, this.element);
    var id = this.lookup(p[0], p[1]);
    if (id !== 0) this._dH(id, p[0], p[1]);
};

/**
 * hoverPolygon - Add a polygon which responds to the mouse
 * @param id {*} - The ID to pass to the callback functions when the mouse is over this polygon
 * @param path {Array<Array<number>>} - List of the [x, y] pixel positions of the vertices of the polygon
 * @param filled {boolean} - If true, the whole interior of the polygon responds to the mouse. If false, only its
 * outline does.
 */
HoverManager.prototype.hoverPolygon = function (id, path, filled) {
    var col = "#" + this._newKey(id).toString(16);

    // Draw the polygon onto the off-screen canvas
    var context = this.canvas.getContext("2d");
    context.beginPath();
    context.moveTo(path[0][0], path[0][1]);
    for (var i = 1; i < path.length; i++) context.lineTo(path[i][0], path[i][1]);
    context.closePath();
    if (filled) {
        context.fillStyle = col;
        context.fill();
    } else {
        context.strokeStyle = col;
        context.lineWidth = 12;
        context.stroke();
    }
};

/**
 * hoverCircle - Add a filled circle which responds to the mouse
 * @param id {*} - The ID to pass to the callback functions when the mouse is over this circle
 * @param x {number} - The horizontal pixel position of the centre of the circle
 * @param y {number} - The vertical pixel position of the centre of the circle
 * @param r {number} - The radius of the circle, pixels
 */
HoverManager.prototype.hoverCircle = function (id, x, y, r) {
    var col = "#" + this._newKey(id).toString(16);

    // Draw the circle onto the off-screen canvas
    var context = this.canvas.getContext("2d");
    context.beginPath();
    context.arc(x, y, r, 0, 2 * Math.PI);
    context.fillStyle = col;
    context.fill();
};

/**
 * hoverPoints - Add a set of points which respond to the mouse when it is close to them. Unlike items added with
 * <hoverCircle>, which cover up any items beneath them, the mouse always selects the closest of these points to it,
 * however close together they are.
 * @param points {Array<{id: *, x: number, y: number}>} - List of points. For each point, <id> is the ID to pass to the
 * callback functions when the mouse is over this point, and <x> and <y> are the pixel position of the point.
 * @param r {number} - The distance from each point within which it responds to the mouse, pixels
 */
HoverManager.prototype.hoverPoints = function (points, r) {
    var width = this.canvas.width;
    var height = this.canvas.height;
    if ((points.length === 0) || (width === 0) || (height === 0)) return;

    // Fetch the contents of the off-screen canvas
    var context = this.canvas.getContext("2d");
    var image = context.getImageData(0, 0, width, height);

    // The square of the distance of each pixel from the closest point to it. Zero means no point is within range, so
    // we store all distances with one added to them.
    var distances = new Float32Array(width * height);

    // Loop over all the pixels close to each point, claiming those which aren't already claimed by a closer point
    for (var i = 0; i < points.length; i++) {
        var point = points[i];
        var key = this._newKey(point.id);
        var x_max = Math.min(width - 1, Math.floor(point.x + r));
        var y_max = Math.min(height - 1, Math.floor(point.y + r));
        for (var y = Math.max(0, Math.floor(point.y - r)); y <= y_max; y++)
            for (var x = Math.max(0, Math.floor(point.x - r)); x <= x_max; x++) {
                // Measure distance from the centre of the pixel
                var distance = Math.pow(x + 0.5 - point.x, 2) + Math.pow(y + 0.5 - point.y, 2);
                var pixel = y * width + x;
                if (distance > r * r) continue;
                if ((distances[pixel] > 0) && (distances[pixel] < distance + 1)) continue;
                distances[pixel] = distance + 1;
                image.data[pixel * 4] = (key >> 16) & 255;
                image.data[pixel * 4 + 1] = (key >> 8) & 255;
                image.data[pixel * 4 + 2] = key & 255;
                image.data[pixel * 4 + 3] = 255;
            }
    }

    // Update the off-screen canvas
    context.putImageData(image, 0, 0);
};

/**
 * hoverLine - Add a line which responds to the mouse when it is close to it
 * @param id {*} - The ID to pass to the callback functions when the mouse is over this line
 * @param x0 {number} - The horizontal pixel position of the start of the line
 * @param y0 {number} - The vertical pixel position of the start of the line
 * @param x1 {number} - The horizontal pixel position of the end of the line
 * @param y1 {number} - The vertical pixel position of the end of the line
 * @param [r] {number} - The distance from the line within which it responds to the mouse, pixels. Default 10.
 */
HoverManager.prototype.hoverLine = function (id, x0, y0, x1, y1, r) {
    if (r === undefined) r = 10;
    var col = "#" + this._newKey(id).toString(16);

    // Draw a thick line onto the off-screen canvas, with rounded ends
    var context = this.canvas.getContext("2d");
    context.beginPath();
    context.moveTo(x0, y0);
    context.lineTo(x1, y1);
    context.lineWidth = 2 * r;
    context.strokeStyle = col;
    context.stroke();
    context.beginPath();
    context.arc(x0, y0, r, 0, 2 * Math.PI);
    context.arc(x1, y1, r, 0, 2 * Math.PI);
    context.fillStyle = col;
    context.fill();
};

/**
 * hoverBox - Add a filled rectangle which responds to the mouse
 * @param id {*} - The ID to pass to the callback functions when the mouse is over this rectangle
 * @param x {number} - The horizontal pixel position of the left edge of the rectangle
 * @param y {number} - The vertical pixel position of the top edge of the rectangle
 * @param w {number} - The width of the rectangle, pixels
 * @param h {number} - The height of the rectangle, pixels
 */
HoverManager.prototype.hoverBox = function (id, x, y, w, h) {
    var col = "#" + this._newKey(id).toString(16);

    // Draw the rectangle onto the off-screen canvas
    var context = this.canvas.getContext("2d");
    context.beginPath();
    context.rect(x, y, w, h);
    context.fillStyle = col;
    context.fill();
};

