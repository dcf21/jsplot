// jsplot_data_set.js

// -------------------------------------------------
// Copyright 2020-2027 Dominic Ford.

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
 * JSPlot_DataSet - A class representing a single data set to be plotted on a graph.
 * @param title {string} - The text to display in the graph's legend next to this data set
 * @param styling {Object} - Settings to associate with the JSPlot_PlotStyle to associate with this data set. This may
 * also include the settings <axis1>, <axis2>, <axis3>, <hoverText> and <doubleClickAction>, which are stored within the
 * JSPlot_DataSet.
 * @param data {Array<Array<number>>} - The data to be plotted, as a list of rows, each represented as a list of columns
 * @param update_callback {function} - An optional callback function which we call if the axis ranges ever change
 * @constructor
 */
function JSPlot_DataSet(title, styling, data, update_callback) {
    var self = this;

    /** @type {string} */
    this.title = title; // Title for this data set to put into the graph legend
    /** @type {JSPlot_PlotStyle} */
    this.style = new JSPlot_PlotStyle({}); // Styling for this data set
    /** @type {Object.<number, string>} */
    this.axes = {1: 'x1', 2: 'y1', 3: 'z1'}; // Which axes do we plot this data set against?
    /** @type {Array<Array<number>>} */
    this.data = data;
    /** @type {?function} */
    this.update_callback = update_callback;

    // Text to display when the mouse hovers over each data point. Either an array with one entry for each row of <data>,
    // or a function(dataPoint, index, dataSet) which returns the text for a data point. Null for no text.
    /** @type {?Array<?string>|function(Array<number>, number, JSPlot_DataSet): ?string} */
    this.hoverText = null;

    // What to do when the user double-clicks on each data point. Either an array of URLs to visit, with one entry for
    // each row of <data>, or a function(dataPoint, index, dataSet) to call. Null for no action.
    /** @type {?Array<?string>|function(Array<number>, number, JSPlot_DataSet)} */
    this.doubleClickAction = null;

    // Variables which tell us whether this data set has been sampled on a regular 2D grid (necessary for surface plots!)
    /** @type {boolean} */
    this.grid = false;
    /** @type {?Array} */
    this.grid_dimensions = null;

    // Parse settings
    $.each(styling, function (keyword, value) {
        if (keyword === 'axis1') {
            self.axes[1] = value;
        } else if (keyword === 'axis2') {
            self.axes[2] = value;
        } else if (keyword === 'axis3') {
            self.axes[3] = value;
        } else if (keyword === 'hoverText') {
            self.hoverText = value;
        } else if (keyword === 'doubleClickAction') {
            self.doubleClickAction = value;
        } else {
            var passed_object = {};
            passed_object[keyword] = value;
            self.style.configure(passed_object);
        }
    });

    // Initialise computed elements
    this.cleanWorkspace();
}

/**
 * cleanWorkspace - Create a clean workspace to be used for plotting this data set
 */
JSPlot_DataSet.prototype.cleanWorkspace = function () {
    this.workspace = {};
    /** @type {?JSPlot_PlotStyle} */
    this.workspace.styleFinal = null;
    /** @type {?number} */
    this.workspace.requiredColumns = null;
};

/**
 * axisRangeUpdated - Called when the parent graph's axis ranges are updated
 * @param new_x_min {number} - The new lower-limit of the x-axis
 * @param new_x_max {number} - The new upper-limit of the x-axis
 */
JSPlot_DataSet.prototype.axisRangeUpdated = function (new_x_min, new_x_max) {
    if (typeof this.update_callback === 'function') {
        this.update_callback(this, new_x_min, new_x_max)
    }
}

/**
 * getHoverText - Fetch the text to display when the mouse hovers over a data point
 * @param index {number} - The index of the data point within <this.data>
 * @returns {?string} - The text to display, or null if this data point doesn't have any
 */
JSPlot_DataSet.prototype.getHoverText = function (index) {
    var text = this.hoverText;
    if (typeof text === 'function') {
        text = text(this.data[index], index, this);
    } else if (text !== null) {
        text = text[index];
    }

    // Treat undefined values and blank strings as meaning that there is no text to display
    if ((text === undefined) || (text === null) || (text === "")) return null;
    return String(text);
};

/**
 * hasDoubleClickAction - Test whether anything happens when the user double-clicks on a data point
 * @param index {number} - The index of the data point within <this.data>
 * @returns {boolean}
 */
JSPlot_DataSet.prototype.hasDoubleClickAction = function (index) {
    if (typeof this.doubleClickAction === 'function') return true;
    return (this.doubleClickAction !== null) && Boolean(this.doubleClickAction[index]);
};

/**
 * doubleClick - Perform the action associated with the user double-clicking on a data point
 * @param index {number} - The index of the data point within <this.data>
 */
JSPlot_DataSet.prototype.doubleClick = function (index) {
    if (!this.hasDoubleClickAction(index)) return;

    if (typeof this.doubleClickAction === 'function') {
        this.doubleClickAction(this.data[index], index, this);
    } else {
        window.location.href = this.doubleClickAction[index];
    }
};

/**
 * respondsToMouse - Test whether a data point has either a hover text or a double-click action. If the hover texts are
 * generated by a function, this returns true without calling it.
 * @param index {number} - The index of the data point within <this.data>
 * @returns {boolean}
 */
JSPlot_DataSet.prototype.respondsToMouse = function (index) {
    return (typeof this.hoverText === 'function') || this.hasDoubleClickAction(index) ||
        (this.getHoverText(index) !== null);
};
