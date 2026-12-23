// jsplot_plotter.js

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
 * JSPlot_Plotter - A class which plots data sets onto graphs
 * @param page {JSPlot_Canvas} - The canvas that this graph is to be drawn onto
 * @param graph {JSPlot_Graph} - The graph that we are drawing data sets onto
 * @constructor
 */
function JSPlot_Plotter(page, graph) {
    /** @type {JSPlot_Canvas} */
    this.page = page;
    /** @type {JSPlot_Graph} */
    this.graph = graph;
}

/**
 * data_columns_required - Return the number of columns of data required by a particular named plot style
 * @param style {string} - The name of the plot style to be used
 * @returns {number} - The number of required columns
 */
JSPlot_Plotter.prototype.data_columns_required = function (style) {
    /** @type {boolean} */
    var is_3d = this.graph.threeDimensional;

    if (style === "points") return 2 + (is_3d ? 1 : 0);
    else if (style === "lines") return 2 + (is_3d ? 1 : 0);
    else if (style === "linespoints") return 2 + (is_3d ? 1 : 0);
    else if (style === "xerrorbars") return 3 + (is_3d ? 1 : 0);
    else if (style === "yerrorbars") return 3 + (is_3d ? 1 : 0);
    else if (style === "zerrorbars") return 3 + 1;
    else if (style === "xyerrorbars") return 4 + (is_3d ? 1 : 0);
    else if (style === "xzerrorbars") return 4 + 1;
    else if (style === "yzerrorbars") return 4 + 1;
    else if (style === "xyzerrorbars") return 5 + 1;
    else if (style === "xerrorrange") return 4 + (is_3d ? 1 : 0);
    else if (style === "yerrorrange") return 4 + (is_3d ? 1 : 0);
    else if (style === "zerrorrange") return 4 + 1;
    else if (style === "xyerrorrange") return 6 + (is_3d ? 1 : 0);
    else if (style === "xzerrorrange") return 6 + 1;
    else if (style === "yzerrorrange") return 6 + 1;
    else if (style === "xyzerrorrange") return 8 + 1;
    else if (style === "upperlimits") return 2 + (is_3d ? 1 : 0);
    else if (style === "lowerlimits") return 2 + (is_3d ? 1 : 0);
    else if (style === "dots") return 2 + (is_3d ? 1 : 0);
    else if (style === "impulses") return 2 + (is_3d ? 1 : 0);
    else if (style === "boxes") return 2;
    else if (style === "wboxes") return 3;
    else if (style === "steps") return 2;
    else if (style === "fsteps") return 2;
    else if (style === "histeps") return 2;
    else if (style === "arrows_head") return 4 + 2 * (is_3d ? 1 : 0);
    else if (style === "arrows_nohead") return 4 + 2 * (is_3d ? 1 : 0);
    else if (style === "arrows_twohead") return 4 + 2 * (is_3d ? 1 : 0);
    else if (style === "surface") return 3;

    this.page.workspace.errorLog += "Unrecognised style type passed to <data_columns_required>\n";
    return -1;
};

/**
 * update_axis_usage - Update the used range on each axis in response to the data we're plotting against it
 * @param data {JSPlot_DataSet} - The dataset that we are going to plot
 * @param style {string} - The name of the plot style we are going to use
 * @param a1 {JSPlot_Axis} - The axis we are going to use as an x axis
 * @param a2 {JSPlot_Axis} - The axis we are going to use as an y axis
 * @param a3 {JSPlot_Axis} - The axis we are going to use as an z axis
 */
JSPlot_Plotter.prototype.update_axis_usage = function (data, style, a1, a2, a3) {
    /** @type {JSPlot_Plotter} */
    var self = this;
    /** @type {boolean} */
    var is_3d = this.graph.threeDimensional;

    // Make sure the axes we use are enabled
    a1.enabled = a2.enabled = a3.enabled = true;

    // Bar charts need to include the horizontal level that the bars emerge from
    if (((style === "boxes") || (style === "impulses")) && (this.graph.boxFrom !== null)) {
        a2.includePoint(this.graph.boxFrom);
    }

    // Special treatment for bar charts
    if ((style === "boxes") || (style === "steps") || (style === "fsteps") || (style === "histeps")) {

        if ((style === "boxes") && (this.graph.boxWidth !== null)) {
            // We are rendering a series of boxes with a constant defined width
            $.each(data.data, function (index, dataPoint) {
                if (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1])) {
                    if (!a1.logarithmic) {
                        a1.includePoint(dataPoint[0] - self.graph.boxWidth / 2);
                        a1.includePoint(dataPoint[0] + self.graph.boxWidth / 2);
                    } else {
                        a1.includePoint(dataPoint[0] / Math.sqrt(self.graph.boxWidth));
                        a1.includePoint(dataPoint[0] * Math.sqrt(self.graph.boxWidth));
                    }
                    a2.includePoint(dataPoint[1]);
                }
            });
        } else {
            // We are rendering a series of boxes, with interfaces at the horizontal midpoints between boxes
            for (var i = 0; i < data.data.length; i++) {
                /** @type {?number} */
                var margin_left = null, margin_right = null;

                // Work out margin to leave on left side of box
                if (i > 0) {
                    if ((style === "boxes") || (style === "histeps")) {
                        if (!a1.logarithmic) {
                            margin_left = (data.data[i][0] - data.data[i - 1][0]) / 2;
                        } else {
                            margin_left = Math.sqrt(data.data[i][0] / data.data[i - 1][0]);
                        }
                    } else if (style === "steps") {
                        if (!a1.logarithmic) {
                            margin_left = data.data[i][0] - data.data[i - 1][0];
                        } else {
                            margin_left = data.data[i][0] / data.data[i - 1][0];
                        }
                    } else {
                        margin_left = a1.logarithmic ? 1 : 0;
                    }
                }

                // Work out margin to leave on right side of box
                if (i < data.data.length - 1) {
                    if ((style === "boxes") || (style === "histeps")) {
                        if (!a1.logarithmic) {
                            margin_right = (data.data[i + 1][0] - data.data[i][0]) / 2;
                        } else {
                            margin_right = Math.sqrt(data.data[i + 1][0] / data.data[i][0])
                        }
                    } else if (style === "steps") {
                        margin_right = a1.logarithmic ? 1 : 0;
                    } else {
                        if (!a1.logarithmic) {
                            margin_right = data.data[i + 1][0] - data.data[i][0];
                        } else {
                            margin_right = data.data[i + 1][0] / data.data[i][0];
                        }
                    }
                }

                // For the first and last boxes, we make width symmetrical on both sides
                if ((margin_left === null) && (margin_right === null)) {
                    // ... unless we only have one box, in which case we make up an arbitrary width
                    margin_left = margin_right = 0.5;
                } else if (margin_left === null) {
                    margin_left = margin_right
                } else if (margin_right === null) {
                    margin_right = margin_left;
                }

                // Factor this box into the ranges of each axis
                if (!a1.logarithmic) {
                    a1.includePoint(data.data[i][0] - margin_left);
                    a1.includePoint(data.data[i][0] + margin_right);
                } else {
                    a1.includePoint(data.data[i][0] / margin_left);
                    a1.includePoint(data.data[i][0] * margin_right);
                }
                a2.includePoint(data.data[i][1]);
            }
        }
    }

    // Cycle through data table, ensuring that axis ranges are sufficient to include all data
    $.each(data.data, function (index, dataPoint) {

        if ((style === "points") || (style === "lines") || (style === "linespoints") || (style === "lowerlimits") ||
            (style === "upperlimits") || (style === "dots") || (style === "surface")) {
            if (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) && ((!is_3d) || a3.inRange(dataPoint[2]))) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                if (is_3d) a3.includePoint(dataPoint[2]);
            }
        } else if (style === "xerrorbars") {
            if (a2.inRange(dataPoint[1]) && ((!is_3d) && a3.inRange(dataPoint[2])) &&
                (a1.inRange(dataPoint[0] - dataPoint[2 + is_3d])
                    || a1.inRange(dataPoint[0])
                    || a1.inRange(dataPoint[0] + dataPoint[2 + is_3d])
                )) {
                a1.includePoint(dataPoint[0]);
                a1.includePoint(dataPoint[0] - dataPoint[2 + is_3d]);
                a1.includePoint(dataPoint[0] + dataPoint[2 + is_3d]);
                a2.includePoint(dataPoint[1]);
                if (is_3d) a3.includePoint(dataPoint[2]);
            }
        } else if (style === "yerrorbars") {
            if (a1.inRange(dataPoint[0]) && ((!is_3d) && a3.inRange(dataPoint[2])) &&
                (a2.inRange(dataPoint[1] - dataPoint[2 + is_3d])
                    || a2.inRange(dataPoint[1])
                    || a2.inRange(dataPoint[1] + dataPoint[2 + is_3d])
                )) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                a2.includePoint(dataPoint[1] - dataPoint[2 + is_3d]);
                a2.includePoint(dataPoint[1] + dataPoint[2 + is_3d]);
                if (is_3d) a3.includePoint(dataPoint[2]);
            }
        } else if (style === "zerrorbars") {
            if (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) &&
                (a3.inRange(dataPoint[2])
                    || a3.inRange(dataPoint[2] - dataPoint[3])
                    || a3.inRange(dataPoint[2] + dataPoint[3])
                )) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                a3.includePoint(dataPoint[2]);
                a3.includePoint(dataPoint[2] - dataPoint[3]);
                a3.includePoint(dataPoint[2] + dataPoint[3]);
            }
        } else if (style === "xyerrorbars") {
            if (((!is_3d) || a3.inRange(dataPoint[2])) &&
                ((a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1] - dataPoint[3 + is_3d]))
                    || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]))
                    || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1] + dataPoint[3 + is_3d]))
                    || (a1.inRange(dataPoint[0] - dataPoint[2 + is_3d]) && a2.inRange(dataPoint[1]))
                    || (a1.inRange(dataPoint[0] + dataPoint[2 + is_3d]) && a2.inRange(dataPoint[1]))
                )) {
                a1.includePoint(dataPoint[0]);
                a1.includePoint(dataPoint[0] - dataPoint[2 + is_3d]);
                a1.includePoint(dataPoint[0] + dataPoint[2 + is_3d]);
                a2.includePoint(dataPoint[1]);
                a2.includePoint(dataPoint[1] - dataPoint[3 + is_3d]);
                a2.includePoint(dataPoint[1] + dataPoint[3 + is_3d]);
                if (is_3d) a3.includePoint(dataPoint[2]);
            }
        } else if (style === "xzerrorbars") {
            if (a2.inRange(dataPoint[1]) &&
                ((a1.inRange(dataPoint[0]) && a3.inRange(dataPoint[2] - dataPoint[4]))
                    || (a1.inRange(dataPoint[0]) && a3.inRange(dataPoint[2]))
                    || (a1.inRange(dataPoint[0]) && a3.inRange(dataPoint[2] + dataPoint[4]))
                    || (a1.inRange(dataPoint[0] - dataPoint[3]) && a3.inRange(dataPoint[2]))
                    || (a1.inRange(dataPoint[0] + dataPoint[3]) && a3.inRange(dataPoint[2]))
                )) {
                a1.includePoint(dataPoint[0]);
                a1.includePoint(dataPoint[0] - dataPoint[3]);
                a1.includePoint(dataPoint[0] + dataPoint[3]);
                a2.includePoint(dataPoint[1]);
                a3.includePoint(dataPoint[2]);
                a3.includePoint(dataPoint[2] - dataPoint[4]);
                a3.includePoint(dataPoint[2] + dataPoint[4]);
            }
        } else if (style === "yzerrorbars") {
            if (a1.inRange(dataPoint[0]) &&
                ((a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2] - dataPoint[4]))
                    || (a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2]))
                    || (a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2] + dataPoint[4]))
                    || (a2.inRange(dataPoint[1] - dataPoint[3]) && a3.inRange(dataPoint[2]))
                    || (a2.inRange(dataPoint[1] + dataPoint[3]) && a3.inRange(dataPoint[2]))
                )) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                a2.includePoint(dataPoint[1] - dataPoint[3]);
                a2.includePoint(dataPoint[1] + dataPoint[3]);
                a3.includePoint(dataPoint[2]);
                a3.includePoint(dataPoint[2] - dataPoint[4]);
                a3.includePoint(dataPoint[2] + dataPoint[4]);
            }
        } else if (style === "xyzerrorbars") {
            if ((a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2] - dataPoint[5]))
                || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2]))
                || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2] + dataPoint[5]))
                || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1] - dataPoint[4]) && a3.inRange(dataPoint[2]))
                || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1] + dataPoint[4]) && a3.inRange(dataPoint[2]))
                || (a1.inRange(dataPoint[0] - dataPoint[3]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2]))
                || (a1.inRange(dataPoint[0] + dataPoint[3]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2]))
            ) {
                a1.includePoint(dataPoint[0]);
                a1.includePoint(dataPoint[0] - dataPoint[3]);
                a1.includePoint(dataPoint[0] + dataPoint[3]);
                a2.includePoint(dataPoint[1]);
                a2.includePoint(dataPoint[1] - dataPoint[4]);
                a2.includePoint(dataPoint[1] + dataPoint[4]);
                a3.includePoint(dataPoint[2]);
                a3.includePoint(dataPoint[2] - dataPoint[5]);
                a3.includePoint(dataPoint[2] + dataPoint[5]);
            }
        } else if (style === "xerrorrange") {
            if (a2.inRange(dataPoint[1]) && ((!is_3d) || a3.inRange(dataPoint[2])) &&
                (a1.inRange(dataPoint[2 + is_3d]) || a1.inRange(dataPoint[0]) || a1.inRange(dataPoint[3 + is_3d]))
            ) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                a1.includePoint(dataPoint[2 + is_3d]);
                a1.includePoint(dataPoint[3 + is_3d]);
                if (is_3d) a3.includePoint(dataPoint[2]);
            }
        } else if (style === "yerrorrange") {
            if (a1.inRange(dataPoint[0]) && ((!is_3d) || a3.inRange(dataPoint[2])) &&
                (a2.inRange(dataPoint[2 + is_3d]) || a2.inRange(dataPoint[1]) || a2.inRange(dataPoint[3 + is_3d]))
            ) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                a2.includePoint(dataPoint[2 + is_3d]);
                a2.includePoint(dataPoint[3 + is_3d]);
                if (is_3d) a3.includePoint(dataPoint[2]);
            }
        } else if (style === "zerrorrange") {
            if (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) &&
                (a3.inRange(dataPoint[2]) || a3.inRange(dataPoint[3]) || a3.inRange(dataPoint[4]))
            ) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                a3.includePoint(dataPoint[2]);
                a3.includePoint(dataPoint[3]);
                a3.includePoint(dataPoint[4]);
            }
        } else if (style === "xyerrorrange") {
            if (((!is_3d) || a3.inRange(dataPoint[2])) &&
                ((a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[4 + is_3d]))
                    || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]))
                    || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[5 + is_3d]))
                    || (a1.inRange(dataPoint[2 + is_3d]) && a2.inRange(dataPoint[1]))
                    || (a1.inRange(dataPoint[3 + is_3d]) && a2.inRange(dataPoint[1]))
                )) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                a1.includePoint(dataPoint[2 + is_3d]);
                a1.includePoint(dataPoint[3 + is_3d]);
                a2.includePoint(dataPoint[4 + is_3d]);
                a2.includePoint(dataPoint[5 + is_3d]);
                if (is_3d) a3.includePoint(dataPoint[2]);
            }
        } else if (style === "xzerrorrange") {
            if (a2.inRange(dataPoint[1]) &&
                ((a1.inRange(dataPoint[0]) && a3.inRange(dataPoint[5]))
                    || (a1.inRange(dataPoint[0]) && a3.inRange(dataPoint[2]))
                    || (a1.inRange(dataPoint[0]) && a3.inRange(dataPoint[6]))
                    || (a1.inRange(dataPoint[3]) && a3.inRange(dataPoint[2]))
                    || (a1.inRange(dataPoint[4]) && a3.inRange(dataPoint[2]))
                )) {
                a2.includePoint(dataPoint[1]);
                a1.includePoint(dataPoint[0]);
                a1.includePoint(dataPoint[3]);
                a1.includePoint(dataPoint[4]);
                a3.includePoint(dataPoint[2]);
                a3.includePoint(dataPoint[5]);
                a3.includePoint(dataPoint[6]);
            }
        } else if (style === "yzerrorrange") {
            if (a1.inRange(dataPoint[0]) &&
                ((a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[5]))
                    || (a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2]))
                    || (a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[6]))
                    || (a2.inRange(dataPoint[3]) && a3.inRange(dataPoint[2]))
                    || (a2.inRange(dataPoint[4]) && a3.inRange(dataPoint[2]))
                )) {
                a1.includePoint(dataPoint[0]);
                a1.includePoint(dataPoint[3]);
                a1.includePoint(dataPoint[4]);
                a2.includePoint(dataPoint[1]);
                a2.includePoint(dataPoint[5]);
                a2.includePoint(dataPoint[6]);
                a3.includePoint(dataPoint[2]);
                a3.includePoint(dataPoint[7]);
                a3.includePoint(dataPoint[8]);
            }
        } else if (style === "xyzerrorrange") {
            if ((a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[7]))
                || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2]))
                || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[8]))
                || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[5]) && a3.inRange(dataPoint[2]))
                || (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[6]) && a3.inRange(dataPoint[2]))
                || (a1.inRange(dataPoint[3]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2]))
                || (a1.inRange(dataPoint[4]) && a2.inRange(dataPoint[1]) && a3.inRange(dataPoint[2]))
            ) {
                a1.includePoint(dataPoint[0]);
                a1.includePoint(dataPoint[0] - dataPoint[3]);
                a1.includePoint(dataPoint[0] + dataPoint[3]);
                a2.includePoint(dataPoint[1]);
                a2.includePoint(dataPoint[1] - dataPoint[4]);
                a2.includePoint(dataPoint[1] + dataPoint[4]);
                a3.includePoint(dataPoint[2]);
                a3.includePoint(dataPoint[2] - dataPoint[5]);
                a3.includePoint(dataPoint[2] + dataPoint[5]);
            }
        } else if (style === "impulses") {
            if (a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) && ((!is_3d) || a3.inRange(dataPoint[2]))) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                if (is_3d) a3.includePoint(dataPoint[2]);
                a2.includePoint(self.graph.boxFrom);
            }
        } else if (style === "wboxes") {
            if (a2.inRange(dataPoint[1]) &&
                (a1.inRange(dataPoint[0]) || a1.inRange(dataPoint[0] - dataPoint[2]) || a1.inRange(dataPoint[0] + dataPoint[2]))) {
                a2.includePoint(dataPoint[1]);
                a1.includePoint(dataPoint[0]);
                a1.includePoint(dataPoint[0] - dataPoint[2]);
                a1.includePoint(dataPoint[0] + dataPoint[2]);
                a2.includePoint(self.graph.boxFrom);
            }
        } else if ((style === "arrows_head") || (style === "arrows_nohead") || (style === "arrows_twohead")) {
            if ((a1.inRange(dataPoint[0]) && a2.inRange(dataPoint[1]) && ((!is_3d) || a3.inRange(dataPoint[2])))
                || (a1.inRange(dataPoint[2 + is_3d]) && a2.inRange(dataPoint[3 + is_3d]) && ((!is_3d) || a3.inRange(dataPoint[5])))
            ) {
                a1.includePoint(dataPoint[0]);
                a2.includePoint(dataPoint[1]);
                a1.includePoint(dataPoint[2 + is_3d]);
                a2.includePoint(dataPoint[3 + is_3d]);
                if (is_3d) {
                    a3.includePoint(dataPoint[2]);
                    a3.includePoint(dataPoint[5]);
                }
            }
        }
    });

    return 0;
};

/**
 * recordHoverPoints - Record where the data points in a data set are drawn on the canvas, so that they can display
 * hover texts and respond to double-clicks. This is used for all plot styles in which a data point is represented by a
 * single position, rather than by a bar or an arrow.
 * @param graph {JSPlot_Graph} - The graph we plot this data set onto
 * @param data {JSPlot_DataSet} - The dataset that we are plotting
 * @param a1 {JSPlot_Axis} - The axis we are using as an x axis
 * @param a2 {JSPlot_Axis} - The axis we are using as an y axis
 * @param a3 {JSPlot_Axis} - The axis we are using as an z axis
 */
JSPlot_Plotter.prototype.recordHoverPoints = function (graph, data, a1, a2, a3) {
    /** @type {JSPlot_Plotter} */
    var self = this;

    // Don't waste time on data sets which don't respond to the mouse
    if ((data.hoverText === null) && (data.doubleClickAction === null)) return;

    $.each(data.data, function (index, dataPoint) {
        var position = graph.projectPoint(dataPoint[0], dataPoint[1], graph.threeDimensional ? dataPoint[2] : 0,
            a1, a2, a3, false);
        self.page.hoverAddPoint(data, index, position['xpos'], position['ypos']);
    });
};

/**
 * clipToGraph - Clip a rectangle, or a horizontal or vertical line, to the area within the axes of a graph
 * @param graph {JSPlot_Graph} - The graph
 * @param p0 {{xpos: number, ypos: number}} - One corner of the rectangle, or one end of the line
 * @param p1 {{xpos: number, ypos: number}} - The opposite corner of the rectangle, or the other end of the line
 * @returns {Array<number>} - The clipped coordinates [x_min, y_min, x_max, y_max]. If nothing is visible, these are NaN.
 */
JSPlot_Plotter.prototype.clipToGraph = function (graph, p0, p1) {
    var output = [
        Math.min(p0['xpos'], p1['xpos']), Math.min(p0['ypos'], p1['ypos']),
        Math.max(p0['xpos'], p1['xpos']), Math.max(p0['ypos'], p1['ypos'])
    ];
    if (graph.clip && !graph.threeDimensional) {
        // The height is negative when the y-axis runs up the canvas
        var x_end = graph.origin[0] + graph.workspace.width_pixels;
        var y_end = graph.origin[1] + graph.workspace.width_pixels * graph.workspace.aspect;
        output[0] = Math.max(output[0], Math.min(graph.origin[0], x_end));
        output[1] = Math.max(output[1], Math.min(graph.origin[1], y_end));
        output[2] = Math.min(output[2], Math.max(graph.origin[0], x_end));
        output[3] = Math.min(output[3], Math.max(graph.origin[1], y_end));
    }
    return ((output[0] <= output[2]) && (output[1] <= output[3])) ? output : [NaN, NaN, NaN, NaN];
};

/**
 * renderDataSet - Render a data set onto a canvas
 * @param graph {JSPlot_Graph} - The graph we plot this data set onto
 * @param data {JSPlot_DataSet} - The dataset that we are going to plot
 * @param style {string} - The name of the plot style we are going to use
 * @param a1_name {string} - The name of the axis we are going to use as an x axis
 * @param a2_name {string} - The name of the axis we are going to use as an y axis
 * @param a3_name {string} - The name of the axis we are going to use as an z axis
 */
JSPlot_Plotter.prototype.renderDataSet = function (graph, data, style, a1_name, a2_name, a3_name) {
    var i, j;

    /** @type {JSPlot_Plotter} */
    var self = this;
    /** @type {JSPlot_Axis} */
    var a1 = graph.axes[a1_name];
    /** @type {JSPlot_Axis} */
    var a2 = graph.axes[a2_name];
    /** @type {JSPlot_Axis} */
    var a3 = graph.axes[a3_name];

    var renderer;

    /**
     * record_hover_box - Record where a bar is drawn on the canvas, so that it can respond to the mouse
     * @param index {number} - The index of the bar within the data set
     * @param p0 {{xpos: number, ypos: number}} - The position of one corner of the bar
     * @param p1 {{xpos: number, ypos: number}} - The position of the opposite corner of the bar
     */
    var record_hover_box = function (index, p0, p1) {
        var position = self.clipToGraph(graph, p0, p1);
        self.page.hoverAddBox(data, index, position[0], position[1], position[2], position[3]);
    };

    // Record where data points are drawn, so that they can respond to the mouse. Bars and arrows are recorded below, as
    // they are drawn.
    if (["boxes", "wboxes", "impulses", "arrows_head", "arrows_nohead", "arrows_twohead"].indexOf(style) < 0) {
        this.recordHoverPoints(graph, data, a1, a2, a3);
    }

    if ((style === "lines") || (style === "linespoints")) {
        var line_draw = new JSPlot_LineDraw(graph.page, graph, a1, a2, a3,
            data.workspace.styleFinal.color.toHTML(),
            data.workspace.styleFinal.lineType, data.workspace.styleFinal.lineWidth);

        // Cycle through data table, plotting each point in turn
        $.each(data.data, function (index, dataPoint) {
            line_draw.point(dataPoint[0], dataPoint[1], graph.threeDimensional ? dataPoint[2] : 0,
                0, 0, 0, 0, 0, 0);
        });

        // Finish up
        line_draw.penUp();
        line_draw.renderLine();
    }

    if ((style === "points") || (style === "linespoints")) {
        var point_type = (data.workspace.styleFinal.pointType % this.page.styling.pointTypes.length);
        var point_render = self.page.styling.pointTypes[point_type];

        // Cycle through data table, plotting each point in turn
        $.each(data.data, function (index, dataPoint) {
            var position = graph.projectPoint(dataPoint[0], dataPoint[1], graph.threeDimensional ? dataPoint[2] : 0,
                a1, a2, a3, false);
            if ((!isNaN(position['xpos'])) && (!isNaN(position['ypos']))) {
                point_render(
                    position['xpos'], position['ypos'],
                    data.workspace.styleFinal.pointSize, data.workspace.styleFinal.pointLineWidth,
                    data.workspace.styleFinal.color.toHTML());
            }
        });
    }

    // Bar charts
    else if ((style === "boxes") || (style === "steps") || (style === "fsteps") || (style === "histeps")) {

        if ((style === "boxes") && (this.graph.boxWidth !== null)) {
            // We are rendering a series of boxes with a constant defined width
            $.each(data.data, function (index, dataPoint) {
                var x0, x1, p0, p1, p2, p3;
                if (!a1.logarithmic) {
                    x0 = dataPoint[0] - self.graph.boxWidth / 2;
                    x1 = dataPoint[0] + self.graph.boxWidth / 2;
                } else {
                    x0 = dataPoint[0] / Math.sqrt(self.graph.boxWidth);
                    x1 = dataPoint[0] * Math.sqrt(self.graph.boxWidth);
                }
                p0 = graph.projectPoint(x0, dataPoint[1], 0, a1, a2, a3, true);
                p1 = graph.projectPoint(x1, dataPoint[1], 0, a1, a2, a3, true);
                p2 = graph.projectPoint(x1, self.graph.boxFrom, 0, a1, a2, a3, true);
                p3 = graph.projectPoint(x0, self.graph.boxFrom, 0, a1, a2, a3, true);
                record_hover_box(index, p0, p2);

                self.page.canvas._fillStyle(data.workspace.styleFinal.fillColor.toHTML());
                self.page.styling.setLineType(data.workspace.styleFinal.color.toHTML(), data.workspace.styleFinal.lineType, data.workspace.styleFinal.lineWidth);
                self.page.canvas._beginPath();
                self.page.canvas._moveTo(p0['xpos'], p0['ypos']);
                self.page.canvas._lineTo(p1['xpos'], p1['ypos']);
                self.page.canvas._lineTo(p2['xpos'], p2['ypos']);
                self.page.canvas._lineTo(p3['xpos'], p3['ypos']);
                self.page.canvas._fill();
                self.page.canvas._stroke();
            });
        } else {
            if (style !== "boxes") {
                self.page.styling.setLineType(data.workspace.styleFinal.color.toHTML(), data.workspace.styleFinal.lineType, data.workspace.styleFinal.lineWidth);
                self.page.canvas._beginPath();
            }

            // We are rendering a series of boxes, with interfaces at the horizontal midpoints between boxes
            for (i = 0; i < data.data.length; i++) {
                /** @type {?number} */
                var margin_left = null, margin_right = null;

                // Work out margin to leave on left side of box
                if (i > 0) {
                    if ((style === "boxes") || (style === "histeps")) {
                        if (!a1.logarithmic) {
                            margin_left = (data.data[i][0] - data.data[i - 1][0]) / 2;
                        } else {
                            margin_left = Math.sqrt(data.data[i][0] / data.data[i - 1][0]);
                        }
                    } else if (style === "steps") {
                        if (!a1.logarithmic) {
                            margin_left = data.data[i][0] - data.data[i - 1][0];
                        } else {
                            margin_left = data.data[i][0] / data.data[i - 1][0];
                        }
                    } else {
                        margin_left = a1.logarithmic ? 1 : 0;
                    }
                }

                // Work out margin to leave on right side of box
                if (i < data.data.length - 1) {
                    if ((style === "boxes") || (style === "histeps")) {
                        if (!a1.logarithmic) {
                            margin_right = (data.data[i + 1][0] - data.data[i][0]) / 2;
                        } else {
                            margin_right = Math.sqrt(data.data[i + 1][0] / data.data[i][0])
                        }
                    } else if (style === "steps") {
                        margin_right = a1.logarithmic ? 1 : 0;
                    } else {
                        if (!a1.logarithmic) {
                            margin_right = data.data[i + 1][0] - data.data[i][0];
                        } else {
                            margin_right = data.data[i + 1][0] / data.data[i][0];
                        }
                    }
                }

                // For the first and last boxes, we make width symmetrical on both sides
                if ((margin_left === null) && (margin_right === null)) {
                    // ... unless we only have one box, in which case we make up an arbitrary width
                    margin_left = margin_right = 0.5;
                } else if (margin_left === null) {
                    margin_left = margin_right
                } else if (margin_right === null) {
                    margin_right = margin_left;
                }

                // Draw this box
                var x0, x1, p0, p1, p2, p3;

                if (!a1.logarithmic) {
                    x0 = data.data[i][0] - margin_left;
                    x1 = data.data[i][0] + margin_right;
                } else {
                    x0 = data.data[i][0] / margin_left;
                    x1 = data.data[i][0] * margin_right;
                }

                p0 = graph.projectPoint(x0, data.data[i][1], 0, a1, a2, a3, true);
                p1 = graph.projectPoint(x1, data.data[i][1], 0, a1, a2, a3, true);
                p2 = graph.projectPoint(x1, self.graph.boxFrom, 0, a1, a2, a3, true);
                p3 = graph.projectPoint(x0, self.graph.boxFrom, 0, a1, a2, a3, true);

                if (style === "boxes") {
                    record_hover_box(i, p0, p2);
                    self.page.canvas._fillStyle(data.workspace.styleFinal.fillColor.toHTML());
                    self.page.styling.setLineType(data.workspace.styleFinal.color.toHTML(), data.workspace.styleFinal.lineType, data.workspace.styleFinal.lineWidth / 2);
                    self.page.canvas._beginPath();
                    self.page.canvas._moveTo(p0['xpos'], p0['ypos']);
                    self.page.canvas._lineTo(p1['xpos'], p1['ypos']);
                    self.page.canvas._lineTo(p2['xpos'], p2['ypos']);
                    self.page.canvas._lineTo(p3['xpos'], p3['ypos']);
                    self.page.canvas._fill();
                    self.page.canvas._stroke();
                } else {
                    self.page.canvas._lineTo(p0['xpos'], p0['ypos']);
                    self.page.canvas._lineTo(p1['xpos'], p1['ypos']);
                }
            }

            if (style !== "boxes") {
                self.page.canvas._stroke();
            }
        }
    }

    // Variable width boxes
    else if (style === "wboxes") {
        // We are rendering a series of boxes with a variable width
        $.each(data.data, function (index, dataPoint) {
            var x0, x1, p0, p1, p2, p3;
            var box_width = dataPoint[2];
            if (!a1.logarithmic) {
                x0 = dataPoint[0] - box_width / 2;
                x1 = dataPoint[0] + box_width / 2;
            } else {
                x0 = dataPoint[0] / Math.sqrt(box_width);
                x1 = dataPoint[0] * Math.sqrt(box_width);
            }
            p0 = graph.projectPoint(x0, dataPoint[1], 0, a1, a2, a3, true);
            p1 = graph.projectPoint(x1, dataPoint[1], 0, a1, a2, a3, true);
            p2 = graph.projectPoint(x1, self.graph.boxFrom, 0, a1, a2, a3, true);
            p3 = graph.projectPoint(x0, self.graph.boxFrom, 0, a1, a2, a3, true);
            record_hover_box(index, p0, p2);

            self.page.canvas._fillStyle(data.workspace.styleFinal.fillColor.toHTML());
            self.page.styling.setLineType(data.workspace.styleFinal.color.toHTML(), data.workspace.styleFinal.lineType, data.workspace.styleFinal.lineWidth / 2);
            self.page.canvas._beginPath();
            self.page.canvas._moveTo(p0['xpos'], p0['ypos']);
            self.page.canvas._lineTo(p1['xpos'], p1['ypos']);
            self.page.canvas._lineTo(p2['xpos'], p2['ypos']);
            self.page.canvas._lineTo(p3['xpos'], p3['ypos']);
            self.page.canvas._fill();
            self.page.canvas._stroke();
        });
    }

    // Impulses
    else if (style === "impulses") {
        // We are rendering a series of boxes with a variable width
        $.each(data.data, function (index, dataPoint) {
            var x0, p0, p1;
            x0 = dataPoint[0];
            p0 = graph.projectPoint(x0, dataPoint[1], 0, a1, a2, a3, true);
            p1 = graph.projectPoint(x0, self.graph.boxFrom, 0, a1, a2, a3, true);
            var hover_position = self.clipToGraph(graph, p0, p1);
            self.page.hoverAddLine(data, index,
                hover_position[0], hover_position[1], hover_position[2], hover_position[3]);

            self.page.styling.setLineType(data.workspace.styleFinal.color.toHTML(), data.workspace.styleFinal.lineType, data.workspace.styleFinal.lineWidth);
            self.page.canvas._beginPath();
            self.page.canvas._moveTo(p0['xpos'], p0['ypos']);
            self.page.canvas._lineTo(p1['xpos'], p1['ypos']);
            self.page.canvas._stroke();
        });
    }

    // Dots
    else if (style === "dots") {
        // Cycle through data table, plotting each point in turn
        $.each(data.data, function (index, dataPoint) {
            var position = graph.projectPoint(dataPoint[0], dataPoint[1], graph.threeDimensional ? dataPoint[2] : 0,
                a1, a2, a3, false);
            if ((!isNaN(position['xpos'])) && (!isNaN(position['ypos']))) {
                var size = data.workspace.styleFinal.pointSize * self.page.constants.DEFAULT_PS * 0.25;
                self.page.canvas._fillStyle(data.workspace.styleFinal.color.toHTML());
                self.page.canvas._beginPath();
                self.page.canvas._arc(position['xpos'], position['ypos'], size, 0, 2 * Math.PI, 0);
                self.page.canvas._fill();
            }
        });
    }

    // Limits
    else if ((style === "upperlimits") || (style === "lowerlimits")) {
        renderer = new JSPlot_DrawArrow();

        // Cycle through data table, plotting each point in turn
        $.each(data.data, function (index, dataPoint) {
            var position = graph.projectPoint(dataPoint[0], dataPoint[1], graph.threeDimensional ? dataPoint[2] : 0,
                a1, a2, a3, false);
            var bar_length = data.workspace.styleFinal.pointSize * self.page.constants.DEFAULT_PS * 3;
            var arrow_length = 2 * bar_length;
            if (style === "upperlimits") {
                arrow_length *= -1;
            }

            var barX_x = Math.sin(position['theta_x']);
            var barX_y = Math.cos(position['theta_x']);
            var barY_x = Math.sin(position['theta_y']);
            var barY_y = Math.cos(position['theta_y']);
            var barZ_x = Math.sin(position['theta_z']);
            var barZ_y = Math.cos(position['theta_z']);

            if ((!isNaN(position['xpos'])) && (!isNaN(position['ypos']))) {
                self.page.canvas._strokeStyle(data.workspace.styleFinal.color.toHTML(), data.workspace.styleFinal.lineWidth);
                self.page.canvas._beginPath();

                // Bar along x-axis
                self.page.canvas._moveTo(position['xpos'] - bar_length * barX_x, position['ypos'] - bar_length * barX_y);
                self.page.canvas._lineTo(position['xpos'] + bar_length * barX_x, position['ypos'] + bar_length * barX_y);

                // Bar along z-axis
                if (graph.threeDimensional) {
                    self.page.canvas._moveTo(position['xpos'] - bar_length * barZ_x, position['ypos'] - bar_length * barZ_y);
                    self.page.canvas._lineTo(position['xpos'] + bar_length * barZ_x, position['ypos'] + bar_length * barZ_y);
                }
                self.page.canvas._stroke();

                // Limit arrow
                renderer.primitive_arrow(self.page, 'single',
                    position['xpos'], position['ypos'], position['zpos'],
                    position['xpos'] + arrow_length * barY_x,
                    position['ypos'] + arrow_length * barY_y,
                    position['zpos'],
                    data.workspace.styleFinal.color, data.workspace.styleFinal.lineWidth, 1);
            }
        });
    }

    // Arrows
    else if ((style === "arrows_head") || (style === "arrows_twohead") || (style === "arrows_nohead")) {
        renderer = new JSPlot_DrawArrow();

        var arrowType;
        if (style === "arrows_head") {
            arrowType = "single"
        } else if (style === "arrows_twohead") {
            arrowType = "double"
        } else {
            arrowType = "none"
        }

        // Cycle through data table, plotting each arrow in turn
        $.each(data.data, function (index, dataPoint) {
            var position;
            if (graph.threeDimensional) {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                    graph.projectPoint(dataPoint[3], dataPoint[4], dataPoint[5], a1, a2, a3, false)
                ];
            } else {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], 0, a1, a2, a3, false),
                    graph.projectPoint(dataPoint[2], dataPoint[3], 0, a1, a2, a3, false)
                ];
            }

            if ((!isNaN(position[0]['xpos'])) && (!isNaN(position[0]['ypos'])) && (!isNaN(position[1]['xpos'])) && (!isNaN(position[1]['ypos']))) {
                renderer.primitive_arrow(self.page, arrowType,
                    position[0]['xpos'], position[0]['ypos'], position[0]['zpos'],
                    position[1]['xpos'], position[1]['ypos'], position[1]['zpos'],
                    data.workspace.styleFinal.color, data.workspace.styleFinal.lineWidth, 1);
                self.page.hoverAddLine(data, index,
                    position[0]['xpos'], position[0]['ypos'], position[1]['xpos'], position[1]['ypos']);
            }
        });
    }

    // Error bars
    else if (
        (style === "xerrorbars") || (style === "yerrorbars") || (style === "zerrorbars") ||
        (style === "xerrorrange") || (style === "yerrorrange") || (style === "zerrorrange") ||
        (style === "xyerrorbars") || (style === "xzerrorbars") || (style === "yzerrorbars") ||
        (style === "xyerrorrange") || (style === "xzerrorrange") || (style === "yzerrorrange") ||
        (style === "xyzerrorbars") || (style === "xyzerrorrange")
    ) {
        var theta_list;

        self.page.canvas._strokeStyle(data.workspace.styleFinal.color.toHTML(), data.workspace.styleFinal.lineWidth);
        self.page.canvas._beginPath();

        // Cycle through data table, plotting each error bar in turn
        $.each(data.data, function (index, dataPoint) {
            var position;

            // Look up position of the bottom, middle and top of the error bar
            if (style === "xerrorbars") {
                if (graph.threeDimensional) {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[0] - dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0] + dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true)
                        ]
                    ];
                } else {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], 0, a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[0] - dataPoint[2], dataPoint[1], 0, a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0] + dataPoint[2], dataPoint[1], 0, a1, a2, a3, true)
                        ]
                    ];
                }
                theta_list = ['x', 'y', 'z'];
            } else if (style === "xerrorrange") {
                if (graph.threeDimensional) {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true),
                            graph.projectPoint(dataPoint[4], dataPoint[1], dataPoint[2], a1, a2, a3, true)
                        ]
                    ];
                } else {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], 0, a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[2], dataPoint[1], 0, a1, a2, a3, true),
                            graph.projectPoint(dataPoint[3], dataPoint[1], 0, a1, a2, a3, true)
                        ]
                    ];
                }
                theta_list = ['x', 'y', 'z'];
            } else if (style === "yerrorbars") {
                if (graph.threeDimensional) {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[0], dataPoint[1] - dataPoint[3], dataPoint[2], a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0], dataPoint[1] + dataPoint[3], dataPoint[2], a1, a2, a3, true)
                        ]
                    ];
                } else {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], 0, a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[0], dataPoint[1] - dataPoint[2], 0, a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0], dataPoint[1] + dataPoint[2], 0, a1, a2, a3, true)
                        ]
                    ];
                }
                theta_list = ['y', 'x', 'z'];
            } else if (style === "yerrorrange") {
                if (graph.threeDimensional) {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[0], dataPoint[3], dataPoint[2], a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0], dataPoint[4], dataPoint[2], a1, a2, a3, true)
                        ]
                    ];
                } else {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], 0, a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[0], dataPoint[2], 0, a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0], dataPoint[3], 0, a1, a2, a3, true)
                        ]
                    ];
                }
                theta_list = ['y', 'x', 'z'];
            } else if (style === "zerrorbars") {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                    [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2] - dataPoint[3], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2] + dataPoint[3], a1, a2, a3, true)
                    ]
                ];
                theta_list = ['z', 'x', 'y'];
            } else if (style === "zerrorrange") {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                    [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[3], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[4], a1, a2, a3, true)
                    ]
                ];
                theta_list = ['z', 'x', 'y'];
            } else if (style === "xyerrorbars") {
                if (graph.threeDimensional) {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[0] - dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0] + dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true)
                        ], [
                            graph.projectPoint(dataPoint[0], dataPoint[1] - dataPoint[4], dataPoint[2], a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0], dataPoint[1] + dataPoint[4], dataPoint[2], a1, a2, a3, true)
                        ]
                    ];
                } else {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], 0, a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[0] - dataPoint[2], dataPoint[1], 0, a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0] + dataPoint[2], dataPoint[1], 0, a1, a2, a3, true)
                        ], [
                            graph.projectPoint(dataPoint[0], dataPoint[1] - dataPoint[3], 0, a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0], dataPoint[1] + dataPoint[3], 0, a1, a2, a3, true)
                        ]
                    ];
                }
                theta_list = ['x', 'y', 'z'];
            } else if (style === "xyerrorrange") {
                if (graph.threeDimensional) {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true),
                            graph.projectPoint(dataPoint[4], dataPoint[1], dataPoint[2], a1, a2, a3, true)
                        ], [
                            graph.projectPoint(dataPoint[0], dataPoint[5], dataPoint[2], a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0], dataPoint[6], dataPoint[2], a1, a2, a3, true)
                        ]
                    ];
                } else {
                    position = [
                        graph.projectPoint(dataPoint[0], dataPoint[1], 0, a1, a2, a3, false),
                        [
                            graph.projectPoint(dataPoint[2], dataPoint[1], 0, a1, a2, a3, true),
                            graph.projectPoint(dataPoint[3], dataPoint[1], 0, a1, a2, a3, true)
                        ], [
                            graph.projectPoint(dataPoint[0], dataPoint[4], 0, a1, a2, a3, true),
                            graph.projectPoint(dataPoint[0], dataPoint[5], 0, a1, a2, a3, true)
                        ]
                    ];
                }
                theta_list = ['x', 'y', 'z'];
            } else if (style === "xzerrorbars") {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                    [
                        graph.projectPoint(dataPoint[0] - dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0] + dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true)
                    ], [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2] - dataPoint[4], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2] + dataPoint[4], a1, a2, a3, true)
                    ]
                ];
                theta_list = ['x', 'z', 'y'];
            } else if (style === "xzerrorrange") {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                    [
                        graph.projectPoint(dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[4], dataPoint[1], dataPoint[2], a1, a2, a3, true)
                    ], [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[5], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[6], a1, a2, a3, true)
                    ]
                ];
                theta_list = ['x', 'z', 'y'];
            } else if (style === "yzerrorbars") {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                    [
                        graph.projectPoint(dataPoint[0], dataPoint[1] - dataPoint[3], dataPoint[2], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1] + dataPoint[3], dataPoint[2], a1, a2, a3, true)
                    ], [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2] - dataPoint[4], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2] + dataPoint[4], a1, a2, a3, true)
                    ]
                ];
                theta_list = ['y', 'z', 'x'];
            } else if (style === "yzerrorrange") {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                    [
                        graph.projectPoint(dataPoint[0], dataPoint[3], dataPoint[2], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[4], dataPoint[2], a1, a2, a3, true)
                    ], [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[5], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[6], a1, a2, a3, true)
                    ]
                ];
                theta_list = ['y', 'z', 'x'];
            } else if (style === "xyzerrorbars") {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                    [
                        graph.projectPoint(dataPoint[0] - dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0] + dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true)
                    ], [
                        graph.projectPoint(dataPoint[0], dataPoint[1] - dataPoint[4], dataPoint[2], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1] + dataPoint[4], dataPoint[2], a1, a2, a3, true)
                    ], [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2] - dataPoint[5], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2] + dataPoint[5], a1, a2, a3, true)
                    ]
                ];
                theta_list = ['x', 'y', 'z'];
            } else if (style === "xyzerrorrange") {
                position = [
                    graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[2], a1, a2, a3, false),
                    [
                        graph.projectPoint(dataPoint[3], dataPoint[1], dataPoint[2], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[4], dataPoint[1], dataPoint[2], a1, a2, a3, true)
                    ], [
                        graph.projectPoint(dataPoint[0], dataPoint[5], dataPoint[2], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[6], dataPoint[2], a1, a2, a3, true)
                    ], [
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[7], a1, a2, a3, true),
                        graph.projectPoint(dataPoint[0], dataPoint[1], dataPoint[8], a1, a2, a3, true)
                    ]
                ];
                theta_list = ['x', 'y', 'z'];
            }

            // Convert theta_list from list of directions into a list of vectors in screen coordinates
            var i, j, k, bar_vectors = [];
            for (i = 0; i < theta_list.length; i++) {
                var theta = position[0]['theta_' + theta_list[i]];
                bar_vectors.push([
                    Math.sin(theta), Math.cos(theta)
                ])
            }

            // Only draw this data point if it is within the visible axis range
            if ((!isNaN(position[0]['xpos'])) && (!isNaN(position[0]['ypos']))) {
                // Draw the body of the error bar
                for (i = 1; i < position.length; i++) {
                    self.page.canvas._moveTo(position[i][0]['xpos'], position[i][0]['ypos']);
                    self.page.canvas._lineTo(position[i][1]['xpos'], position[i][1]['ypos']);
                }

                // Draw bars on ends of the error bar
                var bar_length;
                for (i = 1; i < position.length; i++)
                    for (j = 0; j <= 1; j++)
                        for (k = 0; k <= (graph.threeDimensional ? 2 : 1); k++)
                            if (k !== i - 1) {
                                bar_length = 4 * data.workspace.styleFinal.lineWidth;

                                self.page.canvas._moveTo(
                                    position[i][j]['xpos'] - bar_vectors[k][0] * bar_length,
                                    position[i][j]['ypos'] - bar_vectors[k][1] * bar_length
                                );
                                self.page.canvas._lineTo(
                                    position[i][j]['xpos'] + bar_vectors[k][0] * bar_length,
                                    position[i][j]['ypos'] + bar_vectors[k][1] * bar_length
                                );
                            }

                // Draw bar on the middle of the error bar
                for (k = position.length - 1; k <= (graph.threeDimensional ? 2 : 1); k++) {
                    bar_length = 3 * data.workspace.styleFinal.lineWidth;

                    self.page.canvas._moveTo(
                        position[0]['xpos'] - bar_vectors[k][0] * bar_length,
                        position[0]['ypos'] - bar_vectors[k][1] * bar_length
                    );
                    self.page.canvas._lineTo(
                        position[0]['xpos'] + bar_vectors[k][0] * bar_length,
                        position[0]['ypos'] + bar_vectors[k][1] * bar_length
                    );
                }
            }
        });

        self.page.canvas._stroke();
    }

    // Surface plots
    else if (style === "surface") {
        // Check that input data set represents a 2D grid
        if (!data.grid) {
            graph.page.errorLog += "The surface plot style can only operate of data sets generated with the <evaluate_over_grid> method of the <JSPlot_FunctionEvaluator> class.\n";
            return;
        }

        // Compute vector representing the illumination direction
        var illumination_direction = new JSPlot_Vector(0, 0, 1);

        // Loop over surface elements
        var d = data.data;
        for (i = 0; i < data.grid_dimensions[0] - 1; i++)
            for (j = 0; j < data.grid_dimensions[1] - 1; j++) {
                // Convert four vertices of this grid square into JSPlot_Point instances
                var vertices = [];
                $.each([0, 1, data.grid_dimensions[1], data.grid_dimensions[1] + 1], function (index, offset) {
                    var o = i * data.grid_dimensions[1] + j + offset;
                    var p = graph.projectPoint(d[o][0], d[o][1], d[o][2], a1, a2, a3, false);
                    vertices.push(new JSPlot_Vector(p['xpos'], p['ypos'], p['depth']));
                });

                // Render this square as two triangles
                for (var t = 0; t < 2; t++) {
                    if (t) {
                        var indices = [0, 1, 2];
                    } else {
                        indices = [1, 2, 3];
                    }

                    // Compute vectors along two sides of the triangle
                    var side1 = vertices[indices[1]].sub(vertices[indices[0]]);
                    var side2 = vertices[indices[2]].sub(vertices[indices[0]]);
                    var normal = side1.cross_product(side2);
                    var illumination_angle = normal.angle_with(illumination_direction);
                    var norm = Math.abs(Math.cos(illumination_angle));

                    // Work out colour for this triangle
                    var fill_color = data.workspace.styleFinal.fillColor.multiply(norm);
                    var line_color = data.workspace.styleFinal.color.isVisible() ? data.workspace.styleFinal.color : fill_color;

                    // Draw triangle
                    var render_element = function (style, lineColor, fillColor, triangle) {
                        return function () {
                            self.page.canvas._strokeStyle(lineColor.toHTML(), style.lineWidth / 2);
                            self.page.canvas._fillStyle(fillColor.toHTML())
                            self.page.canvas._beginPath();
                            self.page.canvas._moveTo(triangle[0]._x, triangle[0]._y);
                            self.page.canvas._lineTo(triangle[1]._x, triangle[1]._y);
                            self.page.canvas._lineTo(triangle[2]._x, triangle[2]._y);
                            self.page.canvas._fill()
                            self.page.canvas._stroke();
                        }
                    }(data.workspace.styleFinal, line_color, fill_color,
                        [vertices[indices[0]], vertices[indices[1]], vertices[indices[2]]]);

                    this.page.threeDimensionalBuffer.addItem(vertices[0]._z, render_element);
                }
            }
    }
};
