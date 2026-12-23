// jsplot_canvas.js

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
 * JSPlot_Canvas - a page onto which we can draw graphs, represented by JSPlot_Graph objects.
 * @param initialItemList {Object.<string, JSPlot_Graph>} - Initial list of items to render onto this canvas
 * @param settings {Object} - Configuration options for this canvas
 * @constructor
 */

function JSPlot_Canvas(initialItemList, settings) {
    /** @type {JSPlot_Canvas} */
    var self = this;

    // Populate initial list of items to render onto canvas
    this.itemList = initialItemList;

    // Default rendering settings
    this.settings = {};
    this.settings.allow_export_png = true;
    this.settings.allow_export_svg = true;
    this.settings.allow_export_csv = false;

    // Constants which affect rendering
    this.constants = {};
    this.constants.DEFAULT_LINEWIDTH = 0.566929;  // 0.2mm in TeX points
    this.constants.DEFAULT_PS = 3.0;
    this.constants.ARROW_ANGLE = 45.0 * Math.PI / 180;
    this.constants.ARROW_CONSTRICT = 0.2;
    this.constants.ARROW_HEADSIZE = 6.0;
    this.constants.AXES_LINEWIDTH = 2.5;
    this.constants.AXES_MAJTICKLEN = 8;
    this.constants.AXES_MINTICKLEN = 4;
    this.constants.AXES_SEPARATION = 0.008;
    this.constants.AXES_TEXTGAP = 6;
    this.constants.AXES_LABELGAP = 34;
    this.constants.COLORSCALE_MARG = 3e-3;
    this.constants.COLORSCALE_WIDTH = 4e-3;
    this.constants.GRID_MAJLINEWIDTH = 0.8;
    this.constants.GRID_MINLINEWIDTH = 0.5;
    this.constants.LEGEND_fontFamily = "Arial,Helvetica,sans-serif";
    this.constants.LEGEND_fontSize = 14;
    this.constants.LEGEND_fontWeight = "";  // options "", "bold"
    this.constants.LEGEND_fontStyle = "";  // options "", "italic"
    this.constants.LEGEND_color = new JSPlot_Color(0, 0, 0, 1);
    this.constants.LEGEND_margin = 30;
    this.constants.LEGEND_horizontal_spacing = 48;
    this.constants.LEGEND_vertical_spacing = 9;
    this.constants.LEGEND_MAX_HGAP = 25;
    this.constants.LEGEND_MAX_VGAP = 25;
    this.constants.HOVER_POINT_RADIUS = 14;  // Distance from points at which they respond to the mouse, pixels
    this.constants.HOVER_LINE_RADIUS = 6;  // Distance from impulses and arrows at which they respond to the mouse, pixels
    this.constants.HOVER_BOX_MIN_SIZE = 6;  // Minimum size of the area in which each bar responds to the mouse, pixels
    this.constants.HOVER_TEXT_GAP = 14;  // Distance of hover texts from the mouse pointer, pixels
    this.constants.DRAG_MIN_DISTANCE = 4;  // Mouse movements smaller than this are clicks, not drags, pixels
    this.constants.DOUBLE_TAP_TIME = 400;  // Maximum time between the two taps of a double-tap, milliseconds
    this.constants.DOUBLE_TAP_DISTANCE = 40;  // Maximum distance between the two taps of a double-tap, pixels

    // Read user supplied settings
    this.configure(settings);

    // Styling of items to appear on this page
    this.styling = new JSPlot_Styling(this);

    // Internal state
    this.page_width = 1024;
    this.html_initialised = false;
    this.workspace = {};
    this.workspace.errorLog = "";

    // Interactivity state
    this.interactive_holder_element = null;
    this.interactive_canvas_element = null;
    this.is_pinching = false;
    this.pinch_distance = 0;
    this.mousedown = false;
    this.pos_start = [0, 0];
    this.pos_latest = [0, 0];
    this.needs_refresh = false;

    // Hover text state
    /** @type {?HoverManager} */
    this.hover_manager = null; // Looks up which data point is under the pointer. Created when it is first needed.
    /** @type {Array<{dataSet: JSPlot_DataSet, index: number}>} */
    this.hover_items = []; // List of data points which respond to the mouse. Their IDs are their position, plus one.
    /** @type {Array<{id: number, x: number, y: number}>} */
    this.hover_points = []; // List of data points waiting to be passed to <this.hover_manager.hoverPoints>
    /** @type {Array<number>} */
    this.hover_offset = [0, 0]; // Pixel position on the HTML canvas of the origin of our coordinate system
    /** @type {boolean} */
    this.hover_recording = false; // Flag indicating whether we are currently rendering to the screen, not to a file
    /** @type {?jQuery} */
    this.hover_text_element = null;
    /** @type {?Array<number>} */
    this.pos_hover = null; // Position of the mouse pointer; null if it isn't over the canvas
    /** @type {boolean} */
    this.hover_cursor_set = false; // Flag indicating whether we have changed the shape of the mouse pointer
    /** @type {Array<number>} */
    this.pos_press = [0, 0]; // Position where the mouse button was last pressed
    /** @type {boolean} */
    this.has_dragged = false; // Flag indicating whether the mouse has moved since the button was last pressed
    /** @type {?{time: number, pos: Array<number>}} */
    this.last_tap = null; // Time and position of the last tap on a touch screen

    this.canvas = null;
    /** @type {?JSPlot_ThreeDimBuffer} */
    this.threeDimensionalBuffer = null;

    // Check if we need to re-render
    setInterval(function () {
        if (self.needs_refresh && (self.interactive_holder_element !== null)) {
            self.renderToCanvas(self.interactive_holder_element);
            self.needs_refresh = false;
        }
    }, 100); // poll for mouse moves at 10fps
}

/**
 * configure - Configure settings for a canvas
 * @param settings {Object} - An object containing settings
 */
JSPlot_Canvas.prototype.configure = function (settings) {
    /** @type {JSPlot_Canvas} */
    var self = this;

    $.each(settings, function (key, value) {
        switch (key) {
            case "allow_export_png":
                self.settings.allow_export_png = value;
                break;
            case "allow_export_svg":
                self.settings.allow_export_svg = value;
                break;
            case "allow_export_csv":
                self.settings.allow_export_csv = value;
                break;
            default:
                throw "Unrecognised canvas setting " + key;
        }
    });
};

/**
 * _render - Render this page to an output context
 * @param renderer {function(number, number): (GraphicsCanvas|GraphicsSVG)} - A function which takes a width and
 * height in pixels, and returns the graphics context we should render to
 * @param [interactive] {boolean} - Flag indicating whether we are rendering to the screen, in which case we record where
 * data points are drawn, so that they can respond to the mouse. Default false.
 * @private
 */
JSPlot_Canvas.prototype._render = function (renderer, interactive) {
    /** @type {JSPlot_Canvas} */
    var self = this;
    /** @type {JSPlot_BoundingBox} */
    var boundingBox = new JSPlot_BoundingBox();

    // Make a list of all items, sorted by z_index
    var sorted_item_list = [];
    $.each(this.itemList, function (index, item) {
        sorted_item_list.push(item);
    });
    sorted_item_list.sort(function (a, b) {
        return a.z_index - b.z_index;
    });

    // Create null canvas, so items can measure themselves
    this.canvas = renderer(0, 0)

    // Work out widths of all graphs
    $.each(sorted_item_list, function (index, item) {
        item.determineWidth(self);
    });

    // Work out axis ranges of all graphs
    $.each(sorted_item_list, function (index, item) {
        item.calculateDataRanges();
    });

    // Work out bounding box of all elements
    $.each(sorted_item_list, function (index, item) {
        boundingBox.includeBox(item.calculateBoundingBox());
    });

    // Instantiate plotting canvas
    /** @type GraphicsCanvas */
    this.canvas._resize(boundingBox.right - boundingBox.left, boundingBox.bottom - boundingBox.top);
    this.canvas._translate(-boundingBox.left, -boundingBox.top, 0);

    // Create a 3D rendering buffer
    this.threeDimensionalBuffer = new JSPlot_ThreeDimBuffer();

    // If we're rendering to the screen, start a new record of which data points respond to the mouse
    this.hover_recording = Boolean(interactive);
    if (this.hover_recording) {
        this.hover_items = [];
        this.hover_points = [];
        this.hover_offset = [-boundingBox.left, -boundingBox.top];
        if (this.hover_manager !== null) {
            this.hover_manager.reset(this.canvas._ca.width, this.canvas._ca.height);
        }
    }

    // Render each item
    $.each(sorted_item_list, function (index, item) {
        item.render();
    });

    // Finish recording which data points respond to the mouse
    if (this.hover_points.length > 0) {
        this.hover_manager.hoverPoints(this.hover_points, this.constants.HOVER_POINT_RADIUS);
        this.hover_points = [];
    }
    this.hover_recording = false;

    // Undo translation
    this.canvas._unsetTranslate();
};

/**
 * renderToPNG - Render this page to a PNG file
 * @param [page_width] {number} - The width of the canvas we should render onto (used for scaling elements with sizes as %)
 * @returns {void|string}
 */
JSPlot_Canvas.prototype.renderToPNG = function (page_width) {
    if (page_width !== undefined) this.page_width = page_width;
    var tmp = document.createElement('canvas');
    /**
     * renderer - Create the graphics context that this page is rendered onto
     * @param width {number} - The width of the graphics context, in pixels
     * @param height {number} - The height of the graphics context, in pixels
     * @returns {GraphicsCanvas}
     */
    var renderer = function (width, height) {
        return new GraphicsCanvas(tmp, width, height);
    };
    this._render(renderer);
    return this.canvas._renderPNG("plot.png");
};

/**
 * renderToCSV - Render this page to CSV data file, which is returned as a string
 * @returns {void|string}
 */
JSPlot_Canvas.prototype.renderToCSV = function () {
    var self = this;
    var doc = "";

    // Loop over elements on canvas
    $.each(self.itemList, function (key, item) {
        if (item.itemType === "graph") {
            if (item.title) doc += item.title + "\n";
            $.each(item.dataSets, function (key2, dataset) {
                if (dataset.title) doc += dataset.title + "\n";
                $.each(dataset.data, function (key3, row) {
                    $.each(row, function (key4, col) {
                        doc += col + ",";
                    });
                    doc += "\n";
                });
                doc += "\n";
            });
        }
        doc += "\n";
    });

    // Return CSV data
    return doc;
};

/**
 * renderToSVG - Render this page to SVG, which is returned as a string
 * @param [page_width] {number} - The width of the canvas we should render onto (used for scaling elements with sizes as %)
 * @returns {void|string}
 */
JSPlot_Canvas.prototype.renderToSVG = function (page_width) {
    if (page_width !== undefined) this.page_width = page_width;
    /**
     * renderer - Create the graphics context that this page is rendered onto
     * @param width {number} - The width of the graphics context, in pixels
     * @param height {number} - The height of the graphics context, in pixels
     * @returns {GraphicsSVG}
     */
    var renderer = function (width, height) {
        return new GraphicsSVG(width, height);
    };
    this._render(renderer);
    return this.canvas._render();
};

/**
 * renderToCanvas - Render this page into an HTML element, replacing its contents with an HTML5 canvas element and
 * any export buttons which are enabled
 * @param target_element {HTMLElement|jQuery} - The container element (e.g. a <div>) to render into
 */
JSPlot_Canvas.prototype.renderToCanvas = function (target_element) {
    /** @type {JSPlot_Canvas} */
    var self = this;

    /**
     * render_canvas - Create the HTML elements for this page (on first use), and then render the page onto them
     */
    var render_canvas = function () {
        target_element = $(target_element);
        self.page_width = target_element.width();

        // Create HTML for this canvas
        if (!self.html_initialised) {
            var html = "<div><canvas width='1' height='1'></canvas></div>";

            if (self.settings.allow_export_png) {
                html += "<input class='btn btn-success jsplot_export_png' type='button' value='Export PNG' />";
            }

            if (self.settings.allow_export_svg) {
                html += "<input class='btn btn-success jsplot_export_svg' type='button' value='Export SVG' />";
            }

            if (self.settings.allow_export_csv) {
                html += "<input class='btn btn-success jsplot_export_csv' type='button' value='Export CSV' />";
            }

            // Ensure that if the canvas over-fills the target, it doesn't break page
            target_element.css('overflow', 'hidden');

            // Create target elements
            target_element.html(html);

            // Wire up buttons to export images
            $(".jsplot_export_png").click(function () {
                self.renderToPNG();
            });

            $(".jsplot_export_svg").click(function () {
                var doc = self.renderToSVG();
                saveBlob("plot.svg", doc);
            });

            $(".jsplot_export_csv").click(function () {
                var doc = self.renderToCSV();
                saveBlob("plot_data.csv", doc);
            });

            // Bind mouse events
            var fore = $("canvas", target_element);
            self.interactive_holder_element = target_element;
            self.interactive_canvas_element = fore;

            fore.mousedown(function (e) {
                self.mouseDown(e);
            });
            fore.mouseup(function (e) {
                self.mouseUp(e);
            });
            fore.mousemove(function (e) {
                self.mouseDrag(e);
            });
            fore.mouseleave(function () {
                self.mouseUp(0);
                self.hoverClear();
            });
            fore.dblclick(function (e) {
                if (self.doubleClick(getCursorPos(e, fore))) e.preventDefault();
            });

            // Bind mouse scroll-wheel events
            var wheelEvt = "onwheel" in document.createElement("div") ? "wheel" :  // Modern browsers support "wheel"
                document.onmousewheel !== undefined ? "mousewheel" :  // Webkit and IE support at least "mousewheel"
                    "DOMMouseScroll";  // let's assume that remaining browsers are older Firefox
            fore.bind(wheelEvt, function (e) {
                self.displayWheel(e.originalEvent);
            });

            // Bind touch events
            fore.on({
                "touchstart": function (e) {
                    e.preventDefault();
                    var oe = e.originalEvent;
                    if (oe.touches.length === 1) {
                        self.is_pinching = false;
                        self.mouseDown(oe.touches[0]);
                    } else if (oe.touches.length === 2) {
                        self.is_pinching = true;
                        self.has_dragged = true; // This gesture isn't a tap
                        self.hoverClear();
                        self.pinch_distance = self.hypot(oe.touches[0].pageX - oe.touches[1].pageX, oe.touches[0].pageY - oe.touches[1].pageY);
                    }
                },
                "touchend": function (e) {
                    e.preventDefault();
                    if (!self.is_pinching) {
                        self.mouseUp(0);
                        self.touchTap();
                    }
                    self.is_pinching = false;
                    self.mousedown = false;
                },
                "touchmove": function (e) {
                    e.preventDefault();
                    var oe = e.originalEvent;
                    if (!self.is_pinching) {
                        self.mouseDrag(oe.touches[0]);
                    } else {
                        var newpinch_distance = self.hypot(oe.touches[0].pageX - oe.touches[1].pageX, oe.touches[0].pageY - oe.touches[1].pageY);
                        if (Math.abs(newpinch_distance - self.pinch_distance) > 25) {
                            self.displayWheel(oe.touches[0], self.pinch_distance - newpinch_distance);
                            self.pinch_distance = newpinch_distance;
                        }
                    }
                },
                "touchcancel": function (e) {
                    e.preventDefault();
                    if (!self.is_pinching) self.mouseUp(0);
                    self.is_pinching = false;
                    self.mousedown = false;
                }
            });

            // Re-render if the page changes size
            $(window).resize(function () {
                self.renderToCanvas(self.interactive_holder_element);
            });

            // We have now initialised the HTML elements we will use
            self.html_initialised = true;
        }

        // Render plot onto the canvas we have just created
        var target_canvas = $("canvas", target_element)[0];

        /**
         * renderer - Create the graphics context that this page is rendered onto
         * @param width {number} - The width of the graphics context, in pixels
         * @param height {number} - The height of the graphics context, in pixels
         * @returns {GraphicsCanvas}
         */
        var renderer = function (width, height) {
            return new GraphicsCanvas(target_canvas, width, height);
        };
        self._render(renderer, true);

        // The data points may have moved, so update which one is under the mouse pointer
        if (!self.mousedown) self.hoverUpdate(self.pos_hover);
    }

    // Render now
    render_canvas();
};

/**
 * addItem - Add a graph to this graphics canvas
 * @param name {string} - The name to use to later refer to this graph (for example when linking axes between plots)
 * @param item {JSPlot_Graph} - The graph we are to add to this canvas
 */
JSPlot_Canvas.prototype.addItem = function (name, item) {
    this.itemList[name] = item;
};

/**
 * removeItem - Remove a graph from this graphics canvas
 * @param name {string} - The name of the graph we are to remove
 */
JSPlot_Canvas.prototype.removeItem = function (name) {
    delete this.itemList[name];
};

// Interactivity

/**
 * hypot - Calculate the length of the hypotenuse of a right-angled triangle
 * @param x {number} - The length of the first side
 * @param y {number} - The length of the second side
 * @returns {number}
 */
JSPlot_Canvas.prototype.hypot = function (x, y) {
    return Math.sqrt(x * x + y * y);
};

/**
 * mouseDown - Handle the user pressing the mouse button, or touching the screen, over the canvas
 * @param e {MouseEvent|Touch} - The event describing the position of the pointer
 */
JSPlot_Canvas.prototype.mouseDown = function (e) {
    this.pos_start = getCursorPos(e, this.interactive_canvas_element);
    this.pos_latest = this.pos_start;
    this.pos_press = this.pos_start;
    this.has_dragged = false;
    this.mousedown = true;
};

/**
 * mouseDrag - Handle the pointer moving over the canvas. If the mouse button is held down, scroll the items on the
 * canvas by the distance moved.
 * @param e {MouseEvent|Touch|number} - The event describing the position of the pointer, or 0 to reuse the last known
 * pointer position
 */
JSPlot_Canvas.prototype.mouseDrag = function (e) {
    var p;
    if (e === 0) {
        p = this.pos_latest;
    } else {
        p = getCursorPos(e, this.interactive_canvas_element);
        this.pos_latest = p;
    }

    // If we're not dragging the canvas, show information about the data point under the mouse pointer
    if (!this.mousedown) {
        if (e !== 0) this.hoverUpdate(p);
        return;
    }

    // Hide any hover text while the canvas is being dragged
    if (this.hypot(p[0] - this.pos_press[0], p[1] - this.pos_press[1]) > this.constants.DRAG_MIN_DISTANCE) {
        this.has_dragged = true;
        this.hoverClear();
    }

    var x_offset = (p[0] - this.pos_start[0]);
    var y_offset = (p[1] - this.pos_start[1]);

    // Pass scroll event to all graphs
    $.each(this.itemList, function (index, item) {
        item.interactive_scroll(x_offset, y_offset);
    });
    this.pos_start = p;
};

/**
 * mouseUp - Handle the user releasing the mouse button, lifting their finger, or the pointer leaving the canvas
 * @param e {MouseEvent|Touch|number} - The event describing the position of the pointer, or 0 to reuse the last known
 * pointer position
 */
JSPlot_Canvas.prototype.mouseUp = function (e) {
    this.mouseDrag(e);
    this.mousedown = false;
};

/**
 * _hoverAddItem - Add a data point to the list of those which respond to the mouse
 * @param dataSet {JSPlot_DataSet} - The data set that this data point belongs to
 * @param index {number} - The index of the data point within the data set
 * @param coordinates {Array<number>} - The coordinates of the data point
 * @returns {number} - The ID to pass to the HoverManager, or zero if this data point does not respond to the mouse
 * @private
 */
JSPlot_Canvas.prototype._hoverAddItem = function (dataSet, index, coordinates) {
    // Ignore data points if we are rendering to a file, or they have nothing to display, or they are not visible
    if (!this.hover_recording || !dataSet.respondsToMouse(index)) return 0;
    for (var i = 0; i < coordinates.length; i++) if (!isFinite(coordinates[i])) return 0;

    // Create a HoverManager the first time that we need it. We do our own handling of mouse events, so that we can
    // distinguish the user hovering over data points from them dragging the canvas. So we don't pass it any callbacks.
    if (this.hover_manager === null) {
        this.hover_manager = new HoverManager(this.interactive_canvas_element, false, null, null, null);
        this.hover_manager.reset(this.canvas._ca.width, this.canvas._ca.height);
    }

    this.hover_items.push({"dataSet": dataSet, "index": index});
    return this.hover_items.length;
};

/**
 * hoverAddPoint - Record that a data point has been drawn at a single position. When points are close together, the
 * one closest to the mouse pointer is selected. Points take precedence over bars, impulses and arrows.
 * @param dataSet {JSPlot_DataSet} - The data set that this data point belongs to
 * @param index {number} - The index of the data point within the data set
 * @param x {number} - The horizontal position of the data point
 * @param y {number} - The vertical position of the data point
 */
JSPlot_Canvas.prototype.hoverAddPoint = function (dataSet, index, x, y) {
    var id = this._hoverAddItem(dataSet, index, [x, y]);
    if (id === 0) return;
    this.hover_points.push({"id": id, "x": x + this.hover_offset[0], "y": y + this.hover_offset[1]});
};

/**
 * hoverAddLine - Record that a data point has been drawn as a straight line, such as an arrow
 * @param dataSet {JSPlot_DataSet} - The data set that this data point belongs to
 * @param index {number} - The index of the data point within the data set
 * @param x0 {number} - The horizontal position of the start of the line
 * @param y0 {number} - The vertical position of the start of the line
 * @param x1 {number} - The horizontal position of the end of the line
 * @param y1 {number} - The vertical position of the end of the line
 */
JSPlot_Canvas.prototype.hoverAddLine = function (dataSet, index, x0, y0, x1, y1) {
    var id = this._hoverAddItem(dataSet, index, [x0, y0, x1, y1]);
    if (id === 0) return;
    this.hover_manager.hoverLine(id,
        x0 + this.hover_offset[0], y0 + this.hover_offset[1], x1 + this.hover_offset[0], y1 + this.hover_offset[1],
        this.constants.HOVER_LINE_RADIUS);
};

/**
 * hoverAddBox - Record that a data point has been drawn as a filled rectangle, such as a bar in a bar chart
 * @param dataSet {JSPlot_DataSet} - The data set that this data point belongs to
 * @param index {number} - The index of the data point within the data set
 * @param x_min {number} - The horizontal position of the left edge of the box
 * @param y_min {number} - The vertical position of the top edge of the box
 * @param x_max {number} - The horizontal position of the right edge of the box
 * @param y_max {number} - The vertical position of the bottom edge of the box
 */
JSPlot_Canvas.prototype.hoverAddBox = function (dataSet, index, x_min, y_min, x_max, y_max) {
    var id = this._hoverAddItem(dataSet, index, [x_min, y_min, x_max, y_max]);
    if (id === 0) return;

    // Make sure that very short bars are still big enough to point at
    var x_margin = Math.max(0, this.constants.HOVER_BOX_MIN_SIZE - (x_max - x_min)) / 2;
    var y_margin = Math.max(0, this.constants.HOVER_BOX_MIN_SIZE - (y_max - y_min)) / 2;

    // Round to whole pixels, so that there isn't a blurred edge between neighbouring bars
    var left = Math.round(x_min - x_margin + this.hover_offset[0]);
    var top = Math.round(y_min - y_margin + this.hover_offset[1]);
    var right = Math.round(x_max + x_margin + this.hover_offset[0]);
    var bottom = Math.round(y_max + y_margin + this.hover_offset[1]);
    this.hover_manager.hoverBox(id, left, top, right - left, bottom - top);
};

/**
 * hoverFind - Look up which data point is at a particular position on the canvas
 * @param pos {Array<number>} - The [x, y] pixel position on the canvas
 * @returns {?{dataSet: JSPlot_DataSet, index: number}} - The data point at this position, or null if there isn't one
 */
JSPlot_Canvas.prototype.hoverFind = function (pos) {
    if (this.hover_items.length === 0) return null;
    var id = this.hover_manager.lookup(pos[0], pos[1]);
    return (id === 0) ? null : this.hover_items[id - 1];
};

/**
 * hoverUpdate - Show the hover text of the data point under the pointer, or hide the hover text if there isn't one
 * @param pos {?Array<number>} - The [x, y] pixel position of the pointer, or null if it isn't over the canvas
 */
JSPlot_Canvas.prototype.hoverUpdate = function (pos) {
    this.pos_hover = pos;

    // Look up which data point is under the pointer
    var item = (pos === null) ? null : this.hoverFind(pos);

    // Change the shape of the mouse pointer when it is over something which can be double-clicked
    var clickable = (item !== null) && item.dataSet.hasDoubleClickAction(item.index);
    if (clickable !== this.hover_cursor_set) {
        this.interactive_canvas_element.css("cursor", clickable ? "pointer" : "");
        this.hover_cursor_set = clickable;
    }

    // Display hover text
    var text = (item === null) ? null : item.dataSet.getHoverText(item.index);
    if (text !== null) {
        this.hoverTextShow(text, pos);
    } else if (this.hover_text_element !== null) {
        this.hover_text_element.css("display", "none");
    }
};

/**
 * hoverClear - Hide any hover text, for example because the pointer has left the canvas
 */
JSPlot_Canvas.prototype.hoverClear = function () {
    this.hoverUpdate(null);
};

/**
 * hoverTextShow - Display a hover text next to the pointer
 * @param text {string} - The text to display. This is plain text, not HTML. Newline characters start a new line.
 * @param pos {Array<number>} - The [x, y] pixel position of the pointer
 */
JSPlot_Canvas.prototype.hoverTextShow = function (text, pos) {
    /** @type {jQuery} */
    var holder = this.interactive_canvas_element.parent();

    // Create the HTML element for hover texts the first time that we need it
    if (this.hover_text_element === null) {
        holder.css("position", "relative");
        this.hover_text_element = $("<div class='jsplot_hover_text'></div>").css({
            "position": "absolute",
            "z-index": 10,
            "box-sizing": "border-box",
            "padding": "5px 9px",
            "border-radius": "4px",
            "background-color": "rgba(32, 32, 32, 0.9)",
            "color": "#ffffff",
            "font-family": this.constants.LEGEND_fontFamily,
            "font-size": "13px",
            "line-height": "1.4",
            "text-align": "left",
            "white-space": "pre-line",
            "pointer-events": "none"
        });
        holder.append(this.hover_text_element);
    }

    // The area that the hover text needs to fit within
    /** @type {number} */
    var width = Math.min(holder.width(), this.interactive_canvas_element.width());
    /** @type {number} */
    var height = this.interactive_canvas_element.height();

    // Place the text at the top-left of the canvas while we measure it, so that it doesn't wrap at the right-hand edge
    var el = this.hover_text_element;
    el.text(text).css({"display": "block", "left": 0, "top": 0, "width": "auto", "max-width": width + "px"});
    var text_width = Math.min(width, el.outerWidth() + 1); // Allow for the browser having rounded this down
    var text_height = el.outerHeight();

    // Place the text to the bottom-right of the pointer, unless it would overflow the edge of the canvas
    var gap = this.constants.HOVER_TEXT_GAP;
    var x = pos[0] + gap;
    var y = pos[1] + gap;
    if (x + text_width > width) x = pos[0] - gap - text_width;
    if (y + text_height > height) y = pos[1] - gap - text_height;
    el.css({
        "width": text_width + "px",
        "left": Math.max(0, Math.min(x, width - text_width)) + "px",
        "top": Math.max(0, y) + "px"
    });
};

/**
 * doubleClick - Handle the user double-clicking on the canvas, by performing the action associated with the data point
 * under the pointer
 * @param pos {Array<number>} - The [x, y] pixel position of the pointer
 * @returns {boolean} - Flag indicating whether there was an action to perform
 */
JSPlot_Canvas.prototype.doubleClick = function (pos) {
    var item = this.hoverFind(pos);
    if ((item === null) || !item.dataSet.hasDoubleClickAction(item.index)) return false;
    item.dataSet.doubleClick(item.index);
    return true;
};

/**
 * touchTap - Handle the user lifting their finger from a touch screen, by showing the hover text of the data point that
 * they tapped on, which stays visible until they next touch the canvas. Two taps in quick succession are treated as a
 * double-click, because browsers don't generate double-click events when we handle touch events ourselves.
 */
JSPlot_Canvas.prototype.touchTap = function () {
    // If the user has dragged the canvas, this wasn't a tap
    if (this.has_dragged) {
        this.last_tap = null;
        return;
    }

    var pos = this.pos_press;
    this.hoverUpdate(pos);

    var time_now = Date.now();
    if ((this.last_tap !== null) && (time_now < this.last_tap.time + this.constants.DOUBLE_TAP_TIME) &&
        (this.hypot(pos[0] - this.last_tap.pos[0], pos[1] - this.last_tap.pos[1]) <
            this.constants.DOUBLE_TAP_DISTANCE)) {
        this.last_tap = null;
        this.doubleClick(pos);
    } else {
        this.last_tap = {"time": time_now, "pos": pos};
    }
};

/**
 * displayWheel - Handle a mouse scroll-wheel or pinch event, by zooming the items on the canvas
 * @param evt {WheelEvent|Touch} - The event which triggered the zoom
 * @param [explicit_delta] {number} - The amount to zoom by, used for pinch gestures. If omitted, it is read from the
 * scroll-wheel event. Negative values zoom in, and positive values zoom out.
 */
JSPlot_Canvas.prototype.displayWheel = function (evt, explicit_delta) {

    // Throttle events so that zooming isn't uncontrollably fast
    var time_now = Date.now();
    if ((typeof this._lastZoomEventTime !== 'undefined') && (time_now < this._lastZoomEventTime + 120)) {
        // Prevent default event handler
        if (evt.preventDefault) evt.preventDefault();
        evt.returnValue = false;
        return;
    }

    // Work out which direction zoom is moving in
    var delta;
    if (typeof explicit_delta !== 'undefined') {
        delta = explicit_delta;
    } else {
        delta = evt.deltaY || evt.wheelDelta;
    }

    // Pass scroll event to all graphs
    var event_handled = false;
    $.each(this.itemList, function (index, item) {
        event_handled |= item.interactive_zoom(delta < 0);
    });

    if (event_handled) {
        // Prevent default event handler
        if (evt.preventDefault) evt.preventDefault();
        evt.returnValue = false;
        this._lastZoomEventTime = time_now;
    }
};
