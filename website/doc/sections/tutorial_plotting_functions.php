<?php

// tutorial_plotting_functions.php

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

function tutorial_plotting_functions($this_url)
{
    global $const;

    ?>

    <p>
        As well as plotting lists of data, JSPlot can plot mathematical functions, written as Javascript functions.
        The
        <a href="<?php echo $const->server; ?>doc/documentation14.php#JSPlot_FunctionEvaluator">
            <span class="code">JSPlot_FunctionEvaluator</span></a>
        class evaluates functions at a series of points, and turns the results into a
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_DataSet"><span class="code">JSPlot_DataSet</span></a> which can be plotted like any other.
    </p>

    <h4 id="function_evaluator">Evaluating a function</h4>

    <p>
        A <a href="<?php echo $const->server; ?>doc/documentation14.php#JSPlot_FunctionEvaluator"><span class="code">JSPlot_FunctionEvaluator</span></a> is created with a title and styling options, exactly as
        for a <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_DataSet"><span class="code">JSPlot_DataSet</span></a>, followed by a list of functions. Its
        <span class="code">evaluate_linear_raster</span> method then evaluates the functions at evenly spaced values
        of <i>x</i>, and returns a data set. Its arguments are the lowest and highest values of <i>x</i>, the number of
        points to evaluate, and whether to re-evaluate the functions when the graph's range changes (see
        <a href="#function_auto_update">below</a>):
    </p>

    <?php tutorial_example("tutorial_function_evaluator", <<<'JS'
var gaussian = function (x) {
    return Math.exp(-x * x / 2);
};

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_FunctionEvaluator("sin(x)", {}, [Math.sin]).evaluate_linear_raster(-5, 5, 200, false),
        new JSPlot_FunctionEvaluator("exp(-x^2 / 2)", {}, [gaussian]).evaluate_linear_raster(-5, 5, 200, false)
    ], {
        "key": true,
        "keyPosition": "below",
        "y1_axis": {"min": -1.2, "max": 1.2}
    })
}, {});

canvas.renderToCanvas($("#tutorial_function_evaluator")[0]);
JS); ?>

    <p>
        Any Javascript function that takes a number and returns a number can be plotted, including the functions
        built into Javascript's <span class="code">Math</span> object. Use enough points that the curve looks smooth.
    </p>

    <h4 id="function_auto_update">Re-evaluating functions as the graph moves</h4>

    <p>
        If the last argument to <span class="code">evaluate_linear_raster</span> is <span class="code">true</span>,
        the functions are evaluated afresh whenever the range of the graph's horizontal axis is fixed &ndash; either
        because you have set its <span class="code">min</span> and <span class="code">max</span>, or because the user
        has scrolled the graph. Combined with an
        <a href="<?php echo $const->server; ?>doc/documentation02.php#interactive_graphs">interactive graph</a>,
        this lets the user scroll along a function forever. Try dragging this graph sideways:
    </p>

    <?php tutorial_example("tutorial_function_auto_update", <<<'JS'
var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_FunctionEvaluator("sin(x) / x", {}, [
            function (x) {
                return (x === 0) ? 1 : Math.sin(x) / x;
            }
        ]).evaluate_linear_raster(-20, 20, 400, true)
    ], {
        "key": true,
        "interactiveMode": "pan",
        "x1_axis": {
            "min": -20,
            "max": 20,
            "scrollEnabled": true,
            "zoomEnabled": true
        },
        "y1_axis": {
            "min": -0.4,
            "max": 1.2
        }
    })
}, {});

canvas.renderToCanvas($("#tutorial_function_auto_update")[0]);
JS); ?>

    <h4 id="function_columns">Functions which make several columns of data</h4>

    <p>
        The first column of the data set is the value of <i>x</i>, and each function in the list adds another column.
        Plot styles which need several columns, such as error bars, can therefore be drawn from several functions.
        Here, the first function gives the <i>y</i> value of each point, and the second gives the size of its error
        bar:
    </p>

    <?php tutorial_example("tutorial_function_columns", <<<'JS'
var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_FunctionEvaluator("A growing uncertainty", {"plotStyle": "yerrorbars"}, [
            function (x) {
                return Math.sqrt(x);
            },
            function (x) {
                return 0.05 * x;
            }
        ]).evaluate_linear_raster(1, 10, 10, false)
    ], {
        "key": true,
        "keyPosition": "tl",
        "x1_axis": {"min": 0, "max": 11}
    })
}, {});

canvas.renderToCanvas($("#tutorial_function_columns")[0]);
JS); ?>

    <h4 id="function_log_axes">Functions on logarithmic axes</h4>

    <p>
        On a logarithmic axis, evenly spaced points would be crowded together at one end of the axis. The
        <span class="code">evaluate_log_raster</span> method takes the same arguments as
        <span class="code">evaluate_linear_raster</span>, but spaces the points evenly in the logarithm of
        <i>x</i>:
    </p>

    <?php tutorial_example("tutorial_function_log_axes", <<<'JS'
// The response of a simple low-pass filter, as a function of frequency
var response = function (frequency) {
    return 1 / Math.sqrt(1 + Math.pow(frequency / 1000, 2));
};

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_FunctionEvaluator("Low-pass filter", {}, [response]).evaluate_log_raster(1, 1e6, 200, false)
    ], {
        "key": true,
        "keyPosition": "bl",
        "x1_axis": {"label": "Frequency / Hz", "log": true},
        "y1_axis": {"label": "Gain", "log": true, "min": 0.001, "max": 2}
    })
}, {});

canvas.renderToCanvas($("#tutorial_function_log_axes")[0]);
JS); ?>

    <h4 id="function_surfaces">Surfaces</h4>

    <p>
        Functions of two variables, <i>x</i> and <i>y</i>, can be evaluated over a grid of points with the
        <span class="code">evaluate_over_grid</span> method, and drawn as a surface on a three-dimensional graph. Its
        arguments are the range of <i>x</i> and the number of points along it, followed by the same for <i>y</i>.
        Drag the graph to rotate it:
    </p>

    <?php tutorial_example("tutorial_function_surfaces", <<<'JS'
var ripple = function (x, y) {
    var r = Math.hypot(x, y);
    return Math.cos(r) * Math.exp(-r / 4);
};

var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_FunctionEvaluator("Ripple", {
            "plotStyle": "surface",
            "fillColor": new JSPlot_Color(0.2, 0.5, 0.9, 1),
            "color": new JSPlot_Color(0, 0, 0, 0)
        }, [ripple]).evaluate_over_grid(-10, 10, 50, -10, 10, 50)
    ], {
        "threeDimensional": true,
        "interactiveMode": "rotate",
        "width": 500
    })
}, {});

canvas.renderToCanvas($("#tutorial_function_surfaces")[0]);
JS); ?>

    <?php
}
