<?php

// tutorial_plot_styles.php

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

$php_path = realpath(dirname(__FILE__)) . "/../../php";
require_once $php_path . "/imports.php";
require_once $php_path . "/../doc/sections/tutorial_example.php";

function tutorial_plot_styles($this_url)
{
    global $const;

    ?>

    <p>
        Each data set on a graph is drawn in a <i>plot style</i>, such as points, lines or bars. This page shows how
        to choose a plot style, and how to change the colors, lines and points used to draw it. The full list of plot
        styles, and the columns of data that each one needs, is in the
        <a href="<?php echo $const->server; ?>doc/documentation13.php">plot styles API reference</a>.
    </p>

    <h4 id="choosing_a_style">Choosing a plot style</h4>

    <p>
        A data set's plot style is set by the <span class="code">plotStyle</span> option in its styling settings,
        which is the second argument to <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_DataSet"><span class="code">JSPlot_DataSet</span></a>. The default is
        <span class="code">"lines"</span>, which joins the data points with straight lines.
        <span class="code">"points"</span> draws a symbol at each point, and <span class="code">"linespoints"</span>
        does both:
    </p>

    <?php tutorial_example("tutorial_choosing_a_style", <<<'JS'
var data_points = [], data_lines = [], data_linespoints = [];
for (var x = 1; x <= 10; x++) {
    data_points.push([x, Math.sqrt(x)]);
    data_lines.push([x, Math.sqrt(x) + 2]);
    data_linespoints.push([x, Math.sqrt(x) + 4]);
}

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("points", {"plotStyle": "points"}, data_points),
        new JSPlot_DataSet("lines", {"plotStyle": "lines"}, data_lines),
        new JSPlot_DataSet("linespoints", {"plotStyle": "linespoints"}, data_linespoints)
    ], {
        "key": true,
        "keyPosition": "tl",
        "x1_axis": {"min": 0, "max": 11}
    })
}, {});

canvas.renderToCanvas($("#tutorial_choosing_a_style")[0]);
JS); ?>

    <h4 id="colors_lines_and_points">Colors, lines and points</h4>

    <p>
        Unless you choose otherwise, each data set is drawn in a different color, and each one drawn with points uses
        a different shape of point. The following styling options override these choices:
    </p>

    <ul>
        <li><span class="code">color</span> &ndash; the color to draw in, as a
            <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Color">
                <span class="code">JSPlot_Color</span></a>
            object made from red, green, blue and opacity values, each between 0 and 1.
        </li>
        <li><span class="code">lineType</span> &ndash; the style of line: 1 for solid, 2 for dashed, 3 for dotted,
            and so on up to 9.
        </li>
        <li><span class="code">lineWidth</span> &ndash; the width of lines.</li>
        <li><span class="code">pointType</span> &ndash; the shape of point, numbered from 0 to 19.</li>
        <li><span class="code">pointSize</span> &ndash; a scaling factor for the size of points.</li>
    </ul>

    <?php tutorial_example("tutorial_colors_lines_and_points", <<<'JS'
var data_sets = [];
for (var i = 1; i <= 4; i++) {
    var data = [];
    for (var x = 0; x <= 10; x += 0.25) data.push([x, i + 0.4 * Math.sin(x)]);

    data_sets.push(new JSPlot_DataSet("lineType " + i, {
        "lineType": i,
        "lineWidth": 2,
        "color": new JSPlot_Color(0, 0, 0.6, 1)
    }, data));
}

data_sets.push(new JSPlot_DataSet("pointType 5", {
    "plotStyle": "points",
    "pointType": 5,
    "pointSize": 1.5,
    "color": new JSPlot_Color(0.8, 0.3, 0, 1)
}, [[1, 5.5], [3, 5.5], [5, 5.5], [7, 5.5], [9, 5.5]]));

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph(data_sets, {
        "key": true,
        "keyPosition": "right",
        "y1_axis": {"min": 0, "max": 6}
    })
}, {});

canvas.renderToCanvas($("#tutorial_colors_lines_and_points")[0]);
JS); ?>

    <p>
        The full lists of line types and point types are in the
        <a href="<?php echo $const->server; ?>doc/documentation11.php#styling_options">styling options API
            reference</a>.
    </p>

    <h4 id="error_bars">Error bars</h4>

    <p>
        Some plot styles need more than two columns of data. The <span class="code">yerrorbars</span> style reads a
        third column, giving the size of the uncertainty in each <i>y</i> value, and draws an error bar of that size
        above and below each point. The <span class="code">yerrorrange</span> style instead reads the lower and upper
        ends of each error bar from the third and fourth columns. There are matching styles for errors in
        <i>x</i>, and in both <i>x</i> and <i>y</i>:
    </p>

    <?php tutorial_example("tutorial_error_bars", <<<'JS'
// Each row is: x, y, uncertainty in y
var measurements = [[1, 2.1, 0.3], [2, 3.9, 0.4], [3, 6.2, 0.3], [4, 7.8, 0.6], [5, 10.1, 0.5]];

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Measurements", {"plotStyle": "yerrorbars"}, measurements),
        new JSPlot_DataSet("Model", {}, [[0, 0], [6, 12]])
    ], {
        "key": true,
        "keyPosition": "tl"
    })
}, {});

canvas.renderToCanvas($("#tutorial_error_bars")[0]);
JS); ?>

    <h4 id="bar_charts">Bar charts</h4>

    <p>
        The <span class="code">boxes</span> style draws a bar chart, with a bar for each data point. The bars are
        filled with the data set's <span class="code">fillColor</span>, and outlined in its
        <span class="code">color</span>. By default the bars fill the horizontal space available, and rise from
        zero. The graph's <span class="code">boxWidth</span> setting gives all the bars a fixed width instead, and
        <span class="code">boxFrom</span> sets the level the bars rise from:
    </p>

    <?php tutorial_example("tutorial_bar_charts", <<<'JS'
var sales = [[2020, 12], [2021, 15], [2022, 9], [2023, 18], [2024, 21], [2025, 17]];

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Sales", {
            "plotStyle": "boxes",
            "color": new JSPlot_Color(0, 0, 0, 1),
            "fillColor": new JSPlot_Color(0.3, 0.5, 0.9, 1)
        }, sales)
    ], {
        "boxWidth": 0.6,
        "key": true,
        "keyPosition": "tl",
        "x1_axis": {"label": "Year"},
        "y1_axis": {"label": "Sales", "min": 0, "max": 25}
    })
}, {});

canvas.renderToCanvas($("#tutorial_bar_charts")[0]);
JS); ?>

    <p>
        Related styles include <span class="code">wboxes</span>, which reads each bar's width from a third column of
        data; <span class="code">impulses</span>, which draws a thin line from zero up to each point; and
        <span class="code">steps</span>, <span class="code">fsteps</span> and <span class="code">histeps</span>,
        which join the points with a staircase.
    </p>

    <h4 id="arrows">Arrows</h4>

    <p>
        The <span class="code">arrows_head</span> style draws an arrow for each row of data, from the point given in
        the first two columns to the point given in the next two. This is useful for drawing vector fields.
        <span class="code">arrows_nohead</span> draws plain lines instead, and
        <span class="code">arrows_twohead</span> puts a head on each end:
    </p>

    <?php tutorial_example("tutorial_arrows", <<<'JS'
// A field of arrows circling the origin. Each row is: x0, y0, x1, y1
var arrows = [];
for (var x = -4; x <= 4; x++) {
    for (var y = -4; y <= 4; y++) {
        arrows.push([x, y, x - 0.15 * y, y + 0.15 * x]);
    }
}

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("", {"plotStyle": "arrows_head"}, arrows)
    ], {
        "aspect": 1,
        "width": 500
    })
}, {});

canvas.renderToCanvas($("#tutorial_arrows")[0]);
JS); ?>

    <h4 id="three_dimensional_plots">Three-dimensional plots</h4>

    <p>
        Set a graph's <span class="code">threeDimensional</span> setting to <span class="code">true</span> to plot
        data in three dimensions. Each row of data then needs a <i>z</i> value, after its <i>x</i> and <i>y</i>
        values. Setting <span class="code">interactiveMode</span> to <span class="code">"rotate"</span> lets the user
        turn the graph by dragging it:
    </p>

    <?php tutorial_example("tutorial_three_dimensional_plots", <<<'JS'
// A helix. Each row is: x, y, z
var helix = [];
for (var t = 0; t <= 6 * Math.PI; t += 0.1) helix.push([Math.cos(t), Math.sin(t), t]);

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Helix", {"lineWidth": 2}, helix)
    ], {
        "threeDimensional": true,
        "interactiveMode": "rotate",
        "key": true,
        "width": 500
    })
}, {});

canvas.renderToCanvas($("#tutorial_three_dimensional_plots")[0]);
JS); ?>

    <p>
        The <span class="code">surface</span> style draws a surface from data sampled on a regular grid. The easiest
        way to make such data is to evaluate a function, as described on the next page,
        <a href="<?php echo $const->server; ?>doc/documentation04.php#function_surfaces">Plotting functions</a>.
    </p>

    <?php
}
