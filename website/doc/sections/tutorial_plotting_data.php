<?php

// tutorial_plotting_data.php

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

function tutorial_plotting_data($this_url)
{
    global $const;

    ?>

    <p>
        This page explains how to plot data on a graph, using the
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph">
            <span class="code">JSPlot_Graph</span></a>
        and
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_DataSet">
            <span class="code">JSPlot_DataSet</span></a>
        classes. It assumes you have read the previous page, which explains
        <a href="<?php echo $const->server; ?>doc/documentation.php">how to display a canvas</a>.
    </p>

    <h4 id="data_sets">Data sets</h4>

    <p>
        Each set of data on a graph is a <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_DataSet"><span class="code">JSPlot_DataSet</span></a>, created with three arguments: a
        title to show in the graph's legend, an object of styling options, and the data itself. The data is a list of
        rows, each of which is a list of numbers. For most plot styles, each row contains an <i>(x, y)</i> pair.
    </p>

    <p>
        A <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph"><span class="code">JSPlot_Graph</span></a> takes a list of data sets, followed by an object of settings. When
        a graph shows several data sets, each is automatically given a different color. Set
        <span class="code">key</span> to <span class="code">true</span> to show a legend:
    </p>

    <?php tutorial_example("tutorial_data_sets", <<<'JS'
var temperatures_london = [[1, 8], [2, 9], [3, 12], [4, 15], [5, 18], [6, 21],
                           [7, 23], [8, 23], [9, 20], [10, 16], [11, 11], [12, 8]];
var temperatures_oslo = [[1, -1], [2, 0], [3, 4], [4, 10], [5, 16], [6, 20],
                         [7, 22], [8, 21], [9, 16], [10, 9], [11, 4], [12, 0]];

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("London", {}, temperatures_london),
        new JSPlot_DataSet("Oslo", {}, temperatures_oslo)
    ], {
        "key": true,
        "keyPosition": "bm"
    })
}, {});

canvas.renderToCanvas($("#tutorial_data_sets")[0]);
JS); ?>

    <p>
        The <span class="code">keyPosition</span> setting places the legend: <span class="code">"bm"</span> means
        bottom-middle. A data set with a blank title is left out of the legend. The styling options, such as colors
        and line styles, are covered on the next page,
        <a href="<?php echo $const->server; ?>doc/documentation03.php">Graph plotting styles</a>.
    </p>

    <h4 id="titles_and_axes">Titles, labels and axis ranges</h4>

    <p>
        The graph's <span class="code">title</span> setting writes a title above it. Each axis is configured by
        passing an object of settings for it, using the keys <span class="code">x1_axis</span> (the bottom axis)
        and <span class="code">y1_axis</span> (the left axis). The most commonly used axis settings are:
    </p>

    <ul>
        <li><span class="code">label</span> &ndash; the text to write alongside the axis.</li>
        <li><span class="code">min</span> and <span class="code">max</span> &ndash; the range of the axis. If they
            are not set, the axis scales itself automatically to fit the data.
        </li>
        <li><span class="code">log</span> &ndash; set to <span class="code">true</span> for a logarithmic axis.</li>
    </ul>

    <?php tutorial_example("tutorial_titles_and_axes", <<<'JS'
var data = [];
for (var n = 1; n < 20; n++) data.push([n, Math.pow(2, n)]);

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("", {"plotStyle": "points"}, data)
    ], {
        "title": "Powers of two",
        "x1_axis": {
            "label": "Exponent n",
            "min": 0,
            "max": 20
        },
        "y1_axis": {
            "label": "Two to the power n",
            "log": true
        }
    })
}, {});

canvas.renderToCanvas($("#tutorial_titles_and_axes")[0]);
JS); ?>

    <p>
        The full list of axis settings is in the
        <a href="<?php echo $const->server; ?>doc/documentation12.php#JSPlot_Axis">
            <span class="code">JSPlot_Axis</span> API reference</a>.
        It includes settings to control the placement of tick marks, to reverse an axis, and to rotate its labels.
    </p>

    <h4 id="second_axis">Plotting against a second axis</h4>

    <p>
        A graph has a second horizontal axis along its top (<span class="code">x2</span>), and a second vertical axis
        along its right-hand side (<span class="code">y2</span>). These are useful for plotting two quantities with
        different units on the same graph. To plot a data set against a second axis, set
        <span class="code">axis1</span> (the axis for the first column of data) or <span class="code">axis2</span>
        (the axis for the second column) in its styling options:
    </p>

    <?php tutorial_example("tutorial_second_axis", <<<'JS'
var rainfall = [[1, 55], [2, 41], [3, 42], [4, 44], [5, 49], [6, 45],
                [7, 45], [8, 50], [9, 49], [10, 69], [11, 59], [12, 55]];
var temperature = [[1, 8], [2, 9], [3, 12], [4, 15], [5, 18], [6, 21],
                   [7, 23], [8, 23], [9, 20], [10, 16], [11, 11], [12, 8]];

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Rainfall", {"plotStyle": "boxes"}, rainfall),
        new JSPlot_DataSet("Temperature", {"axis2": "y2", "plotStyle": "linespoints"}, temperature)
    ], {
        "key": true,
        "keyPosition": "above",
        "x1_axis": {"label": "Month"},
        "y1_axis": {"label": "Rainfall / mm", "min": 0, "max": 80},
        "y2_axis": {"label": "Temperature / degrees C", "min": 0, "max": 25}
    })
}, {});

canvas.renderToCanvas($("#tutorial_second_axis")[0]);
JS); ?>

    <h4 id="dates_and_times">Dates and times</h4>

    <p>
        To plot data against time, set an axis's <span class="code">dataType</span> to
        <span class="code">"timestamp"</span>. The data should then contain Unix timestamps &ndash; the number of
        seconds since 1 January 1970 (UTC) &ndash; which are labelled as dates and times along the axis:
    </p>

    <?php tutorial_example("tutorial_dates_and_times", <<<'JS'
// One reading per day through January 2026
var start = Date.UTC(2026, 0, 1) / 1000;
var data = [];
for (var day = 0; day < 31; day++) {
    data.push([start + day * 86400, 10 + 5 * Math.sin(day / 3)]);
}

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Daily readings", {"plotStyle": "linespoints"}, data)
    ], {
        "key": true,
        "x1_axis": {
            "dataType": "timestamp"
        },
        "y1_axis": {
            "min": 0,
            "max": 20
        }
    })
}, {});

canvas.renderToCanvas($("#tutorial_dates_and_times")[0]);
JS); ?>

    <h4 id="interactive_graphs">Interactive graphs</h4>

    <p>
        Graphs can respond to the user. Set the graph's <span class="code">interactiveMode</span> to
        <span class="code">"pan"</span>, and turn on <span class="code">scrollEnabled</span> for an axis, to let the
        user drag the graph along that axis. Turning on <span class="code">zoomEnabled</span> as well lets them zoom
        in and out with the mouse wheel, or by pinching on a touchscreen. Try dragging this graph sideways:
    </p>

    <?php tutorial_example("tutorial_interactive_graphs", <<<'JS'
var data = [];
for (var x = 0; x <= 100; x += 0.5) data.push([x, Math.sin(x) * Math.exp(-x / 30)]);

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Damped oscillation", {}, data)
    ], {
        "key": true,
        "interactiveMode": "pan",
        "x1_axis": {
            "min": 0,
            "max": 20,
            "scrollEnabled": true,
            "zoomEnabled": true
        }
    })
}, {});

canvas.renderToCanvas($("#tutorial_interactive_graphs")[0]);
JS); ?>

    <p>
        The <span class="code">scrollMin</span> and <span class="code">scrollMax</span> axis settings limit how far
        the user can scroll. On three-dimensional graphs, an <span class="code">interactiveMode</span> of
        <span class="code">"rotate"</span> lets the user rotate the graph by dragging it.
    </p>

    <h4 id="hover_text">Hover texts and double-clicks</h4>

    <p>
        Data points can display information about themselves when the user hovers the mouse over them. To do this, set
        <span class="code">hoverText</span> in a data set's styling options to a list of strings, with one entry for each
        row of data. Use <span class="code">\n</span> to start a new line. To make data points act as links to other pages,
        set <span class="code">doubleClickAction</span> to a list of URLs. Try hovering over the planets on this graph,
        and double-clicking on them:
    </p>

    <?php tutorial_example("tutorial_hover_text", <<<'JS'
var planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];
var data = [[0.387, 0.241], [0.723, 0.615], [1, 1], [1.52, 1.88],
            [5.20, 11.9], [9.58, 29.4], [19.2, 83.7], [30.0, 164]];

var hover_text = [], urls = [];
for (var i = 0; i < planets.length; i++) {
    hover_text.push(planets[i] + "\nDistance: " + data[i][0] + " AU" +
        "\nOrbital period: " + data[i][1] + " years");
    urls.push("https://en.wikipedia.org/wiki/" + planets[i] + (planets[i] === "Mercury" ? "_(planet)" : ""));
}

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("", {
            "plotStyle": "points",
            "pointSize": 2,
            "hoverText": hover_text,
            "doubleClickAction": urls
        }, data)
    ], {
        "x1_axis": {"label": "Distance from Sun / AU", "log": true, "min": 0.2, "max": 50},
        "y1_axis": {"label": "Orbital period / years", "log": true, "min": 0.1, "max": 300}
    })
}, {});

canvas.renderToCanvas($("#tutorial_hover_text")[0]);
JS); ?>

    <p>
        On touch screens, tapping on a data point displays its text, and double-tapping has the same effect as
        double-clicking.
        For a longer example, see the
        <a href="<?php echo $const->server; ?>demos/demo_hover_text.php">hover tooltips demo</a>.
    </p>

    <p>
        Both settings can alternatively be functions, which are passed the row of data that the user is pointing at, its
        position in the list of data (counting from zero), and the
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_DataSet"><span class="code">JSPlot_DataSet</span></a>
        it belongs to. This is useful when the text can be worked out from the data itself, or when double-clicking
        should do something other than visiting another page. In this bar chart, double-clicking on a bar changes the
        title of the graph:
    </p>

    <?php tutorial_example("tutorial_hover_function", <<<'JS'
var months = ["January", "February", "March", "April", "May", "June"];
var rainfall = [[1, 55], [2, 41], [3, 42], [4, 44], [5, 49], [6, 45]];

var graph = new JSPlot_Graph([
    new JSPlot_DataSet("Rainfall", {
        "plotStyle": "boxes",
        "fillColor": new JSPlot_Color(0.6, 0.8, 1, 1),
        "hoverText": function (dataPoint, index, dataSet) {
            return months[index] + "\n" + dataSet.title + ": " + dataPoint[1] + " mm";
        },
        "doubleClickAction": function (dataPoint, index) {
            graph.configure({"title": "You chose " + months[index]});
            canvas.renderToCanvas($("#tutorial_hover_function")[0]);
        }
    }, rainfall)
], {
    "title": "Double-click on a bar",
    "boxWidth": 0.8,
    "boxFrom": 0,
    "x1_axis": {"label": "Month"},
    "y1_axis": {"label": "Rainfall / mm", "min": 0, "max": 60}
});

var canvas = new JSPlot_Canvas({"my_graph": graph}, {});
canvas.renderToCanvas($("#tutorial_hover_function")[0]);
JS); ?>

    <p>
        See the <a href="<?php echo $const->server; ?>doc/documentation11.php#hoverText">
            <span class="code">JSPlot_DataSet</span> API reference</a> for more details.
    </p>

    <h4 id="annotations">Annotations</h4>

    <p>
        Text labels and arrows can be drawn over a graph using the
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Label_Text">
            <span class="code">JSPlot_Label_Text</span></a>
        and
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Label_Arrow">
            <span class="code">JSPlot_Label_Arrow</span></a>
        classes. Their positions are given in the graph's own coordinates, measured along the axes you pass them in
        the <span class="code">axis_x</span>, <span class="code">axis_y</span> and <span class="code">axis_z</span>
        settings. All three must be set, even on two-dimensional graphs, so the graph needs to be created first and
        the annotations added to it afterwards:
    </p>

    <?php tutorial_example("tutorial_annotations", <<<'JS'
var data = [];
for (var x = 0; x <= 10; x += 0.1) data.push([x, x * x * Math.exp(-x)]);

var graph = new JSPlot_Graph([
    new JSPlot_DataSet("", {}, data)
], {});

graph.configure({
    "annotations": [
        new JSPlot_Label_Text({
            "position": [5, 0.5],
            "text": "Peak at x = 2",
            "fontSize": 16,
            "h_align": "left",
            "axis_x": graph.axes["x1"],
            "axis_y": graph.axes["y1"],
            "axis_z": graph.axes["z1"]
        }),
        new JSPlot_Label_Arrow({
            "origin": [4.9, 0.5],
            "target": [2.1, 0.54],
            "strokeLineWidth": 2,
            "axis_x": graph.axes["x1"],
            "axis_y": graph.axes["y1"],
            "axis_z": graph.axes["z1"]
        })
    ]
});

var canvas = new JSPlot_Canvas({"my_graph": graph}, {});
canvas.renderToCanvas($("#tutorial_annotations")[0]);
JS); ?>

    <p>
        For more examples of graphs, see the <a href="<?php echo $const->server; ?>demos/demos.php">demos</a>.
    </p>

    <?php
}
