// jsplot_ticking_timestamp.js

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
 * JSPlot_TickingTimestamp - A class used to place ticks along timestamp axes
 * @param axis {JSPlot_Axis} - The axis we are to place ticks along
 * @constructor
 */
function JSPlot_TickingTimestamp(axis) {
    /** @type {JSPlot_Axis} */
    this.axis = axis;
    this.max_allowed_ticks = 256;

    // Acceptable intervals between ticks
    this.acceptable_intervals =
        [1, 2, 5, 10, 20, 30, 60,
            120, 300, 600, 900, 1800, 3600,
            7200, 10800, 14400, 21600, 43200, 86400,
            172800, 259200, 345600, 604800];
}

/**
 * process - Finalise the range of the axis (unless it is already finalised, e.g. by a linked axis), and then place
 * the major and minor ticks along it, storing the results in the axis's workspace
 */
JSPlot_TickingTimestamp.prototype.process = function () {
    /** @type {JSPlot_TickingTimestamp} */
    var self = this;

    // Fix the axis range
    if (!this.axis.workspace.rangeFinalised) {
        /** @type {boolean} */
        var hard_min_set = (this.axis.workspace.minHard !== null);
        /** @type {boolean} */
        var hard_max_set = (this.axis.workspace.maxHard !== null);

        /** @type {?number} */
        var axis_min_data = null, axis_max_data = null;

        if (hard_min_set) {
            axis_min_data = this.axis.workspace.minHard;
        } else if (this.axis.workspace.minUsed !== null) {
            axis_min_data = (this.axis.workspace.minUsed -
                this.axis.dataMarginAbsolute -
                this.axis.dataMarginFraction * (this.axis.workspace.maxUsed - this.axis.workspace.minUsed)
            );
        }

        if (hard_max_set) {
            axis_max_data = this.axis.workspace.maxHard;
        } else if (this.axis.workspace.maxUsed !== null) {
            axis_max_data = (this.axis.workspace.maxUsed +
                this.axis.dataMarginAbsolute +
                this.axis.dataMarginFraction * (this.axis.workspace.maxUsed - this.axis.workspace.minUsed)
            );
        } else if (axis_min_data !== null) {
            axis_max_data = axis_min_data + 60;
        } else {
            axis_min_data = 946684800.;
            axis_max_data = 978307200.;
        }

        // If there's no spread of data, make a range up
        if (Math.abs(axis_max_data - axis_min_data) <= 1e-14 * Math.max(axis_min_data, axis_max_data)) {
            if (hard_min_set && hard_max_set) {
                this.axis.graph.page.workspace.errorLog += "Axis range set to zero. Ignoring manually set range.\n"
            }

            var expansion = 30;  // arbitrary span of 30 seconds either side of single data point
            axis_min_data -= expansion;
            axis_max_data += expansion;
        }

        // If axis does not have a user-specified range, round it outwards
        var data_span = Math.abs(axis_max_data - axis_min_data);

        if (data_span > 3 * 365 * 86400) {
            // For spans longer than 3 years, we round axis range outwards to encompass a whole number of years
            var calendar_date_min = this.timestamp_to_calendar(axis_min_data);
            var calendar_date_max = this.timestamp_to_calendar(axis_max_data);

            axis_min_data = this.calendar_to_timestamp(calendar_date_min[0], 1, 1, 0, 0, 0);

            // Unless the data ends exactly at the start of a year, extend the axis to the start of the following year
            var final_year_start = this.calendar_to_timestamp(calendar_date_max[0], 1, 1, 0, 0, 0);
            if (final_year_start < axis_max_data) {
                final_year_start = this.calendar_to_timestamp(calendar_date_max[0] + 1, 1, 1, 0, 0, 0);
            }
            axis_max_data = final_year_start;
        } else if (data_span > 90 * 86400) {
            // For spans longer than 3 months, we round axis range outwards to encompass a whole number of months
            calendar_date_min = this.timestamp_to_calendar(axis_min_data);
            calendar_date_max = this.timestamp_to_calendar(axis_max_data);

            // Find the start of the month following the one containing <calendar_date_max>
            if (calendar_date_max[1]++ > 12) {
                calendar_date_max[1] = 1;
                calendar_date_min[0]++;
            }

            axis_min_data = this.calendar_to_timestamp(calendar_date_min[0], calendar_date_min[1], 1, 0, 0, 0);
            axis_max_data = this.calendar_to_timestamp(calendar_date_max[0], calendar_date_max[1], 1, 0, 0, 0);

        } else {
            // For spans shorter than 3 months, we round axis range outwards to a multiple of the longest acceptable
            // interval which is no more than a fifth of the span, so that little blank space is added. Never round to
            // more than a day, since multiples of several days do not fall on any particular dates.
            var rounding = this.acceptable_intervals[0];
            for (var i = 0; i < this.acceptable_intervals.length; i++) {
                if (this.acceptable_intervals[i] <= Math.min(data_span / 5, 86400)) {
                    rounding = this.acceptable_intervals[i];
                }
            }

            axis_min_data = Math.floor(axis_min_data / rounding) * rounding;
            axis_max_data = Math.ceil(axis_max_data / rounding) * rounding;
        }

        // Set final range of axis
        this.axis.workspace.minFinal = hard_min_set ? this.axis.workspace.minHard : axis_min_data;
        this.axis.workspace.maxFinal = hard_max_set ? this.axis.workspace.maxHard : axis_max_data;

        // Range is now finalised
        this.axis.workspace.rangeFinalised = true;
    }

    // Fix the axis ticks
    if (this.axis.workspace.tickListFinal === null) {
        // Create empty data structure for ticks
        this.axis.workspace.tickListFinal = {
            'major': [],
            'minor': []
        }

        // Allocate major ticks first, and then minor ticks
        $.each(['major', 'minor'], function (index, tick_level) {
            /** @type {JSPlot_AxisTics} */
            var tick_list = index ? self.axis.ticksMinor : self.axis.ticks;

            // If a list of ticks has been explicitly supplied, use that
            if (tick_list.tickList !== null) {
                $.each(tick_list.tickList, function (tick_index, tick_item) {
                    self.axis.workspace.tickListFinal[tick_level].push(
                        [parseFloat(tick_item[0]), "" + tick_item[1]]
                    );
                });

                // Finished
                return;
            }

            // If a tick scheme has been specified via min, max and step, use that scheme
            if (tick_list.tickStep !== null) {
                self.fixed_step_ticking(tick_level, tick_list);

                // Finished
                return;
            }

            // Automatic ticking
            self.automatic_ticking(tick_level);
        });
    }
};

/**
 * Assign automatically placed ticks along this axis
 * @param tick_level {string} - Either 'major' or 'minor'
 */
JSPlot_TickingTimestamp.prototype.automatic_ticking = function (tick_level) {
    /** @type {JSPlot_TickingTimestamp} */
    var self = this;

    var axis_min = Math.min(this.axis.workspace.minFinal, this.axis.workspace.maxFinal);
    var axis_max = Math.max(this.axis.workspace.minFinal, this.axis.workspace.maxFinal);

    // Estimate how many ticks belong along this axis
    var target_tick_count = ((tick_level === 'major') ?
        this.axis.workspace.target_number_major_ticks :
        this.axis.workspace.target_number_minor_ticks);
    target_tick_count = Math.max(target_tick_count, 2);
    target_tick_count = Math.min(target_tick_count, this.max_allowed_ticks);

    // Generate a list of candidate tick schemes for this axis
    var tick_schemes = [
        {'year_step': 1000},
        {'year_step': 500},
        {'year_step': 250},
        {'year_step': 200},
        {'year_step': 100},
        {'year_step': 50},
        {'year_step': 25},
        {'year_step': 20},
        {'year_step': 10},
        {'year_step': 5},
        {'year_step': 2},
        {'year_step': 1},
        {'month_step': 6},
        {'month_step': 4},
        {'month_step': 3},
        {'month_step': 2},
        {'month_step': 1},
    ]

    // Add candidate tick schemes where ticks are placed at fixed time intervals, not fixed calendar dates
    for (var i = this.acceptable_intervals.length - 1; i >= 0; i--) {
        tick_schemes.push({'tick_interval': this.acceptable_intervals[i]});
    }

    // Try each ticking scheme in turn
    var ticking_scheme_best = [[], null];
    var too_many_ticks = false;

    $.each(tick_schemes, function (index, tick_scheme) {
        // Once one ticking scheme has produced too many ticks, subsequent schemes will only produce more
        if (too_many_ticks) return;

        // Data structures for holding this list of ticks
        var candidate_ticking_scheme = [[], null];

        // Start realising this ticking scheme
        if (tick_scheme.hasOwnProperty('year_step')) {
            var year_min = self.timestamp_to_calendar(axis_min)[0];
            var year_max = self.timestamp_to_calendar(axis_max)[0];

            year_min = Math.floor(year_min / tick_scheme['year_step']) * tick_scheme['year_step'];

            for (var year = year_min; year <= year_max; year += tick_scheme['year_step']) {
                if (candidate_ticking_scheme[0].length > self.max_allowed_ticks) break;
                var timestamp = self.calendar_to_timestamp(year, 1, 1, 0, 0, 0);
                if ((timestamp < axis_min) || (timestamp > axis_max)) continue;
                candidate_ticking_scheme[0].push([
                    timestamp,
                    self.date_display(timestamp, true, false, false, false, false)
                ]);
            }
        } else if (tick_scheme.hasOwnProperty('month_step')) {
            var calendar_min = self.timestamp_to_calendar(axis_min);
            var calendar_max = self.timestamp_to_calendar(axis_max);
            var month_min = calendar_min[0] * 12 + calendar_min[1] - 1;
            var month_max = calendar_max[0] * 12 + calendar_max[1] - 1;

            month_min = Math.floor(month_min / tick_scheme['month_step']) * tick_scheme['month_step'];

            for (var month = month_min; month <= month_max; month += tick_scheme['month_step']) {
                if (candidate_ticking_scheme[0].length > self.max_allowed_ticks) break;
                timestamp = self.calendar_to_timestamp(Math.floor(month / 12), (month % 12) + 1, 1, 0, 0, 0);
                if ((timestamp < axis_min) || (timestamp > axis_max)) continue;
                candidate_ticking_scheme[0].push([
                    timestamp,
                    self.date_display(timestamp, (month % 12) === 0, true, true, false, false)
                ]);
            }

            // The year is not shown on every tick, so describe the span of dates in the axis label
            candidate_ticking_scheme[1] = self.describe_span(axis_min, axis_max, false, true);
        } else {
            var interval = tick_scheme['tick_interval'];
            var show_year = (interval > 28 * 86400);
            var show_date = (interval > 7200);
            var tick_scheme_min = Math.floor(axis_min / interval) * interval;

            for (timestamp = tick_scheme_min; timestamp <= axis_max; timestamp += interval) {
                if (candidate_ticking_scheme[0].length > self.max_allowed_ticks) break;
                if ((timestamp < axis_min) || (timestamp > axis_max)) continue;

                candidate_ticking_scheme[0].push([
                    timestamp,
                    self.date_display(timestamp, show_year, show_date, show_date, (interval < 86400), (interval < 60))
                ]);
            }

            // The tick labels may omit the year or the date, so describe the span of dates in the axis label
            candidate_ticking_scheme[1] = self.describe_span(axis_min, axis_max, show_year, show_date);
        }

        // If we're allocating minor ticks, we need to ensure this scheme overlays the major ticks
        var overlay_match = true;
        if (tick_level !== 'major') {
            $.each(self.axis.workspace.tickListFinal['major'], function (index3, major_tick) {
                if (!overlay_match) return;
                var matched = false;
                $.each(candidate_ticking_scheme[0], function (index4, minor_tick) {
                    if (matched) return;
                    if (Math.abs(major_tick[0] - minor_tick[0]) < 1e-2) {
                        matched = true;
                    }
                });
                if (!matched) overlay_match = false;
            });
        }
        if (!overlay_match) return;

        // See if this ticking scheme is better than the previous best

        // Linear ticking schemes only introduce more ticks in successive schemes, so if this scheme has too many
        // ticks, we don't need to trial any more schemes.
        if (candidate_ticking_scheme[0].length > target_tick_count) {
            too_many_ticks = true;
        } else {
            ticking_scheme_best = candidate_ticking_scheme;
        }
    });

    // Commit the best list of ticks we've found
    this.axis.workspace.tickListFinal[tick_level] = ticking_scheme_best[0];

    // The ticking scheme we accepted may need some text to be appended to the axis label
    if (tick_level === 'major') this.append_to_label(ticking_scheme_best[1]);
};

/**
 * fixed_step_ticking - Place ticks at a fixed interval which was chosen by the user
 * @param tick_level {string} - Either 'major' or 'minor'
 * @param tick_list {JSPlot_AxisTics} - The user's settings for these ticks
 */
JSPlot_TickingTimestamp.prototype.fixed_step_ticking = function (tick_level, tick_list) {
    /** @type {JSPlot_TickingTimestamp} */
    var self = this;
    var step = tick_list.tickStep;

    var axis_min = Math.min(this.axis.workspace.minFinal, this.axis.workspace.maxFinal);
    var axis_max = Math.max(this.axis.workspace.minFinal, this.axis.workspace.maxFinal);

    // Find the first tick on the axis. If the user did not choose a first tick, use multiples of the step.
    var ticks_min = (tick_list.tickMin === null) ? Math.ceil(axis_min / step) * step : tick_list.tickMin;
    if (ticks_min < axis_min) {
        ticks_min += Math.ceil((axis_min - ticks_min) / step) * step;
    }

    // Create a maximum of 100 ticks
    var positions = [];
    for (var count = 0; count < 100; count++) {
        var tick_pos = ticks_min + count * step;

        // Stop if we've exceeded axis range
        if (tick_pos > axis_max) break;
        positions.push(tick_pos);
    }
    if (positions.length === 0) return;

    // Work out which parts of the date and time are needed to label these ticks
    var all_midnight = true, all_month_starts = true, all_year_starts = true, any_seconds = false;
    $.each(positions, function (index, position) {
        // Add a millisecond offset, as <date_display> does
        var date = self.timestamp_to_calendar(position + 1e-3);
        if (date[5] >= 0.5) any_seconds = true;
        if ((date[3] !== 0) || (date[4] !== 0) || (date[5] >= 0.5)) all_midnight = false;
        if ((!all_midnight) || (date[2] !== 1)) all_month_starts = false;
        if ((!all_month_starts) || (date[1] !== 1)) all_year_starts = false;
    });

    var show_year = (step > 28 * 86400);
    var show_date = (all_midnight || (step > 7200));
    var show_time = ((!all_midnight) && (!show_year));

    // Commit ticks
    $.each(positions, function (index, position) {
        var label;
        if (all_year_starts) {
            label = self.date_display(position, true, false, false, false, false);
        } else if (all_month_starts) {
            var is_january = (self.timestamp_to_calendar(position + 1e-3)[1] === 1);
            label = self.date_display(position, is_january, true, false, false, false);
        } else {
            label = self.date_display(position, show_year, show_date, show_date, show_time, show_time && any_seconds);
        }
        self.axis.workspace.tickListFinal[tick_level].push([position, label]);
    });

    // State any parts of the date which the tick labels omit in the axis label
    if ((tick_level === 'major') && (!all_year_starts)) {
        this.append_to_label(this.describe_span(axis_min, axis_max, show_year && !all_month_starts, show_date));
    }
};

/**
 * describe_span - Describe those parts of the span of dates covered by an axis which its tick labels do not show
 * @param axis_min {number} - The unix time at the start of the axis
 * @param axis_max {number} - The unix time at the end of the axis
 * @param show_year {boolean} - Do the tick labels show the year?
 * @param show_date {boolean} - Do the tick labels show the month, or the day and month?
 * @returns {?string} - The text to append to the axis label, or null if the tick labels show the whole date
 */
JSPlot_TickingTimestamp.prototype.describe_span = function (axis_min, axis_max, show_year, show_date) {
    if (show_year && show_date) return null;

    var year_min = this.date_display(axis_min, true, false, false, false, false);
    var year_max = this.date_display(axis_max, true, false, false, false, false);

    if (show_date) {
        return (year_max !== year_min) ? (year_min + " – " + year_max) : year_min;
    }

    var date_min = this.date_display(axis_min, false, true, true, false, false);
    var date_max = this.date_display(axis_max, false, true, true, false, false);

    if (year_max !== year_min) {
        return date_min + " " + year_min + " – " + date_max + " " + year_max;
    } else if (date_max !== date_min) {
        return date_min + " – " + date_max + " " + year_max;
    } else {
        return date_min + " " + year_min;
    }
};

/**
 * append_to_label - Append a description of the span of dates covered by this axis to the axis's label
 * @param label_suffix {?string} - The description to append, or null if none is needed
 */
JSPlot_TickingTimestamp.prototype.append_to_label = function (label_suffix) {
    if (label_suffix === null) return;

    if ((this.axis.workspace.labelFinal === null) || (this.axis.workspace.labelFinal.length === 0)) {
        this.axis.workspace.labelFinal = label_suffix;
    } else {
        this.axis.workspace.labelFinal += ", within " + label_suffix;
    }
};

/**
 * date_display - convert a unix time into a string representation
 * @param timestamp {number} - The unix time to render
 * @param include_year {boolean} - Should the date string include the year?
 * @param include_month {boolean} - Should the date string include the month?
 * @param include_day {boolean} - Should the date string include the day?
 * @param include_time {boolean} - Should the date string include the time?
 * @param include_seconds {boolean} - Should the date string include the seconds?
 * @return {string} - A textual representation of the supplied unix timestamp
 */
JSPlot_TickingTimestamp.prototype.date_display = function (timestamp, include_year,
                                                           include_month, include_day,
                                                           include_time, include_seconds) {
    var month_names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Add a millisecond offset to input timestamp, to ensure data points at midnight round correctly
    var date = this.timestamp_to_calendar(timestamp + 1e-3);
    var output = "";

    if (include_day) {
        output += date[2] + " " + month_names[date[1] - 1] + " ";
    } else if (include_month) {
        output += month_names[date[1] - 1] + " ";
    }

    if (include_year) {
        output += date[0] + " ";
    }

    if (include_time) {
        output += padStr(date[3]) + ":" + padStr(date[4]);
    }

    if (include_seconds) {
        output += ":" + padStr(date[5].toFixed(0));
    }

    // Remove the space left after the last item, so that labels are centred on their ticks
    return output.trim();
}

/**
 * timestamp_to_calendar - convert a unix timestamp into a calendar representation
 * @param timestamp {number} - The unix time to render
 * @returns {(number)[]}
 */
JSPlot_TickingTimestamp.prototype.timestamp_to_calendar = function (timestamp) {
    // Convert unix timestamp into Julian day number
    var JD = timestamp / 86400.0 + 2440587.5;

    // Magic due to Jean Meeus
    var dayFraction = (JD + 0.5) - Math.floor(JD + 0.5);
    var hour = Math.floor(24 * dayFraction);
    var min = Math.floor((1440 * dayFraction) % 60);
    var sec = (86400 * dayFraction) % 60;

    // Number of whole Julian days. b = Number of centuries since the Council of Nicaea. c = Julian Day number as if century leap years happened.
    var a, b, c, d, e, f, day, month, year;
    a = Math.floor(JD + 0.5);
    if (a < 2361222.0) {
        c = Math.floor(a + 1524); // Julian calendar
    } else {
        b = Math.floor((a - 1867216.25) / 36524.25);
        c = Math.floor(a + b - Math.floor(b / 4) + 1525); // Gregorian calendar
    }
    d = Math.floor((c - 122.1) / 365.25);   // Number of 365.25 periods, starting the year at the end of February
    e = Math.floor(365 * d + Math.floor(d / 4)); // Number of days accounted for by these
    f = Math.floor((c - e) / 30.6001);      // Number of 30.6001 days periods (a.k.a. months) in remainder
    day = Math.floor(c - e - Math.floor(30.6001 * f));
    month = Math.floor(f - 1 - 12 * (f >= 14 ? 1 : 0));
    year = Math.floor(d - 4715 - (month >= 3 ? 1 : 0));
    return [year, month, day, hour, min, sec];
};

/**
 * calendar_to_timestamp - convert a calendar date (UTC) into a unix timestamp
 * @param year {number} - The year
 * @param month {number} - The month of the year, 1-12
 * @param day {number} - The day of the month
 * @param hour {number} - The hour of the day, 0-23
 * @param min {number} - The minute of the hour, 0-59
 * @param sec {number} - The second of the minute, 0-59
 * @returns {number|*}
 */
JSPlot_TickingTimestamp.prototype.calendar_to_timestamp = function (year, month, day, hour, min, sec) {
    // Magic due to Jean Meeus
    var b, JD, dayFraction;
    var lastJulian = 17520902.0;
    var firstGregorian = 17520914.0;
    var reqDate = 10000.0 * year + 100 * month + day;

    if (month <= 2) {
        month += 12;
        year -= 1;
    }

    if (reqDate <= lastJulian) {
        b = -2 + (Math.floor(year + 4716) / 4) - 1179; // Julian calendar
    } else if (reqDate >= firstGregorian) {
        b = Math.floor(year / 400) - Math.floor(year / 100) + Math.floor(year / 4); // Gregorian calendar
    } else {
        return 0;
    }

    JD = 365.0 * Math.floor(year) - 679004.0 + 2400000.5 + b + Math.floor(30.6001 * (month + 1)) + day;
    dayFraction = (Math.abs(hour) + Math.abs(min) / 60.0 + Math.abs(sec) / 3600.0) / 24.0;
    var JD_final = JD + dayFraction;

    // Convert output from Julian day number into a unix timestamp
    return 86400.0 * (JD_final - 2440587.5);
};
