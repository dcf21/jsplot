// jsplot_axis_ticks.js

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
 * JSPlot_AxisTics - A class representing a scheme for placing ticks along a graph axis.
 * @param settings {Object} - An object containing settings
 * @constructor
 */
function JSPlot_AxisTics(settings) {
    /** @type {?string} */
    this.ticDir = null;
    /** @type {?number} */
    this.tickMin = null;
    /** @type {?number} */
    this.tickMax = null;
    /** @type {?number} */
    this.tickStep = null;
    /** @type {Array.<{0: number, 1:string}>} */
    this.tickList = null;
    this.configure(settings);
}

/**
 * configure - Configure settings for a set of axis ticks
 * @param settings {Object} - An object containing settings
 */
JSPlot_AxisTics.prototype.configure = function (settings) {
    /** @type {JSPlot_AxisTics} */
    var self = this;

    $.each(settings, function (key, value) {
        switch (key) {
            case "ticDir":
                self.ticDir = value;
                break;
            case "tickList":
                self.tickList = value;
                break;
            case "tickMin":
                self.tickMin = value;
                break;
            case "tickMax":
                self.tickMax = value;
                break;
            case "tickStep":
                self.tickStep = value;
                break;
            default:
                throw "Unrecognised axis tick setting " + key;
        }
    });
};

/**
 * fixed_step_positions - Return the positions of ticks which are placed at a fixed interval, as specified by the settings
 * tickStep, tickMin and tickMax
 * @param axis_min {number} - The lowest value on the axis
 * @param axis_max {number} - The highest value on the axis
 * @param logarithmic {boolean} - If true, each tick is at <tickStep> times the value of the previous one
 * @returns {Array<number>} - The positions of the ticks, in ascending order
 */
JSPlot_AxisTics.prototype.fixed_step_positions = function (axis_min, axis_max, logarithmic) {
    var step = this.tickStep;
    var output = [];

    // Reject steps which do not advance along the axis
    if (!(step > (logarithmic ? 1 : 0))) return output;
    if (logarithmic && ((!(axis_min > 0)) || ((this.tickMin !== null) && (!(this.tickMin > 0))))) return output;

    // Measure positions in steps from the first tick. If the user did not choose a first tick, use multiples (or powers)
    // of the step.
    var origin = (this.tickMin !== null) ? this.tickMin : (logarithmic ? 1 : 0);
    var steps_from_origin = function (value) {
        return logarithmic ? (Math.log(value / origin) / Math.log(step)) : ((value - origin) / step);
    };

    // Allow for rounding errors, so that ticks are not lost from the ends of the axis
    var tolerance = 1e-9;
    var first = Math.ceil(steps_from_origin(axis_min) - tolerance);
    var last = Math.floor(steps_from_origin(axis_max) + tolerance);

    // Do not place ticks before tickMin, or after tickMax
    if (this.tickMin !== null) first = Math.max(first, 0);
    if (this.tickMax !== null) {
        if (logarithmic && (!(this.tickMax > 0))) return output;
        last = Math.min(last, Math.floor(steps_from_origin(this.tickMax) + tolerance));
    }

    // Create a maximum of 100 ticks
    for (var count = first; (count <= last) && (output.length < 100); count++) {
        var position = logarithmic ? (origin * Math.pow(step, count)) : (origin + count * step);

        // Ensure ticks at zero display correctly
        if ((!logarithmic) && (Math.abs(position) < step * 1e-12)) position = 0;

        output.push(position);
    }
    return output;
};
