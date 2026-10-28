<?php

// tutorial_plotting_canvas.php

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

function tutorial_plotting_canvas($this_url)
{
    global $const;

    ?>

    <p>
        JSPlot is a Javascript library for drawing graphs and simple vector graphics in web pages. Everything that
        JSPlot draws is placed onto a <i>drawing canvas</i>, represented by an instance of the
        <a href="<?php echo $const->server; ?>doc/documentation10.php#JSPlot_Canvas">
            <span class="code">JSPlot_Canvas</span></a>
        class. This page explains how to create a canvas, put things onto it, and display it in a web page.
    </p>

    <h4 id="including_jsplot">Including JSPlot in a web page</h4>

    <p>
        JSPlot depends on <a href="https://jquery.com/">jQuery</a>, which must be loaded first. Then load the JSPlot
        library itself, which you can <a href="<?php echo $const->server; ?>download.php">download here</a>:
    </p>

    <pre class="tutorial_code"><?php echo htmlspecialchars(<<<'HTML'
<script src="jquery.min.js"></script>
<script src="jsplot.min.js"></script>
HTML); ?></pre>

    <p>
        Next, add an empty element to the page, which the canvas will be drawn into. The canvas takes its width from
        this element, so give it the width you want the plot to have:
    </p>

    <pre class="tutorial_code"><?php echo htmlspecialchars(<<<'HTML'
<div id="my_plot" style="max-width: 800px;"></div>
HTML); ?></pre>

    <h4 id="first_plot">A first plot</h4>

    <p>
        To draw a graph, create a <a href="<?php echo $const->server; ?>doc/documentation10.php#JSPlot_Canvas"><span class="code">JSPlot_Canvas</span></a> containing a
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph"><span class="code">JSPlot_Graph</span></a>, and then call the canvas's
        <span class="code">renderToCanvas</span> method, passing it the element to draw into. The graph below plots
        a single data set, made up of a list of <i>(x, y)</i> points:
    </p>

    <?php tutorial_example("tutorial_first_plot", <<<'JS'
var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Square numbers", {}, [[0, 0], [1, 1], [2, 4], [3, 9], [4, 16], [5, 25]])
    ], {
        "key": true
    })
}, {});

canvas.renderToCanvas($("#tutorial_first_plot")[0]);
JS); ?>

    <p>
        Because the code needs the page's elements to exist before it runs, it should be placed inside a jQuery
        <span class="code">$(function () { ... });</span> block, or at the end of the page. The next tutorial page,
        <a href="<?php echo $const->server; ?>doc/documentation02.php">Plotting data</a>, explains the
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph"><span class="code">JSPlot_Graph</span></a> and <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_DataSet"><span class="code">JSPlot_DataSet</span></a> classes in detail.
    </p>

    <h4 id="canvas_items">Items on the canvas</h4>

    <p>
        The first argument to the <a href="<?php echo $const->server; ?>doc/documentation10.php#JSPlot_Canvas"><span class="code">JSPlot_Canvas</span></a> constructor is an object listing the items
        to draw, each with a name of your choosing. As well as graphs, a canvas can hold
        <a href="<?php echo $const->server; ?>doc/documentation05.php">vector graphics</a> objects such as text,
        arrows, rectangles, circles and ellipses.
    </p>

    <p>
        Items can be added later with the <span class="code">addItem</span> method, and removed by name with
        <span class="code">removeItem</span>. After changing a canvas, call <span class="code">renderToCanvas</span>
        again to redraw it:
    </p>

    <?php tutorial_example("tutorial_canvas_items", <<<'JS'
var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Square numbers", {}, [[0, 0], [1, 1], [2, 4], [3, 9], [4, 16], [5, 25]])
    ], {
        "width": 500,
        "widthIncludesAxes": false
    })
}, {});

// Add a text label in the middle of the graph. Positions on the canvas are measured in pixels.
canvas.addItem("my_label", new JSPlot_Text({
    "origin": [250, -150],
    "text": "Added with addItem()",
    "fontSize": 18
}));

canvas.renderToCanvas($("#tutorial_canvas_items")[0]);
JS); ?>

    <p>
        When items overlap, their <span class="code">z_index</span> setting decides which is drawn in front: items
        with a higher <span class="code">z_index</span> are drawn on top. All items have a
        <span class="code">z_index</span> of 0 unless you set one.
    </p>

    <h4 id="canvas_layout">Size and layout</h4>

    <p>
        Positions on the canvas are measured in pixels, with the <i>x</i> coordinate increasing to the right and the
        <i>y</i> coordinate increasing <i>downwards</i>. The canvas is automatically sized to fit everything on it,
        so only the positions of items relative to one another matter.
    </p>

    <p>
        A graph's <span class="code">origin</span> setting is the position of the bottom-left corner of its plotting
        area, and the graph extends upwards and to the right from there. By default, a graph fills the width of the
        element that the canvas is drawn into. Its <span class="code">width</span> can instead be set in pixels, or
        as a percentage of the available width, such as <span class="code">"50%"</span>.
    </p>

    <p>
        This example stacks two graphs on one canvas. The second graph's origin is 250 pixels above the first's:
    </p>

    <?php tutorial_example("tutorial_canvas_layout", <<<'JS'
var canvas = new JSPlot_Canvas({
    "lower_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Square numbers", {}, [[0, 0], [1, 1], [2, 4], [3, 9], [4, 16]])
    ], {
        "aspect": 0.25,
        "key": true
    }),
    "upper_graph": new JSPlot_Graph([
        new JSPlot_DataSet("Cube numbers", {}, [[0, 0], [1, 1], [2, 8], [3, 27], [4, 64]])
    ], {
        "aspect": 0.25,
        "key": true,
        "origin": [0, -250]
    })
}, {});

canvas.renderToCanvas($("#tutorial_canvas_layout")[0]);
JS); ?>

    <p>
        The <span class="code">aspect</span> setting is the ratio of each graph's height to its width. When the
        browser window is resized, the canvas is redrawn automatically to fit its new width.
    </p>

    <h4 id="canvas_export">Exporting plots</h4>

    <p>
        By default, buttons appear underneath each canvas inviting the user to download a copy of it as a PNG or SVG
        image. You can choose which buttons appear with the settings passed as the second argument to
        <a href="<?php echo $const->server; ?>doc/documentation10.php#JSPlot_Canvas"><span class="code">JSPlot_Canvas</span></a>. A third button, which downloads the plotted data as a CSV file, is
        off by default:
    </p>

    <pre class="tutorial_code"><?php echo htmlspecialchars(<<<'JS'
var canvas = new JSPlot_Canvas(items, {
    "allow_export_png": false,
    "allow_export_svg": true,
    "allow_export_csv": true
});
JS); ?></pre>

    <p>
        A canvas can also be rendered without displaying it. The <span class="code">renderToSVG</span> method returns
        an SVG document as a string, and <span class="code">renderToCSV</span> returns the plotted data as CSV. Both
        are described in the
        <a href="<?php echo $const->server; ?>doc/documentation10.php#JSPlot_Canvas">
            <span class="code">JSPlot_Canvas</span> API reference</a>.
    </p>

    <?php
}
