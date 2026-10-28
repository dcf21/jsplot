<?php

// tutorial_vector_graphics.php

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

function tutorial_vector_graphics($this_url)
{
    global $const;

    ?>

    <p>
        As well as graphs, JSPlot can draw some basic vector graphics objects &ndash; rectangles, circles, ellipses,
        arrows and text &ndash; onto the drawing canvas. They can be used on their own, or alongside graphs, for
        example to add captions or highlight parts of a figure. Each object is added to a
        <a href="<?php echo $const->server; ?>doc/documentation10.php#JSPlot_Canvas">
            <span class="code">JSPlot_Canvas</span></a>
        in the same way as a graph, as described on the
        <a href="<?php echo $const->server; ?>doc/documentation.php">plotting canvas</a> page. The settings for
        each class are listed in the
        <a href="<?php echo $const->server; ?>doc/documentation15.php">vector graphics API reference</a>.
    </p>

    <h4 id="vector_shapes">Shapes and text</h4>

    <p>
        Each object is created from an object of settings. Its position is given by its
        <span class="code">origin</span>, in pixels, with <i>x</i> increasing to the right and <i>y</i> increasing
        <i>downwards</i>. For a rectangle the origin is its top-left corner, and for a circle or ellipse it is the
        centre:
    </p>

    <?php tutorial_example("tutorial_vector_shapes", <<<'JS'
var canvas = new JSPlot_Canvas({
    "rectangle": new JSPlot_Rectangle({
        "origin": [0, 0],
        "width": 160,
        "height": 100
    }),
    "circle": new JSPlot_Circle({
        "origin": [300, 50],
        "radius": 50
    }),
    "ellipse": new JSPlot_Ellipse({
        "origin": [500, 50],
        "major_axis": 60,
        "minor_axis": 30,
        "position_angle": 45
    }),
    "rectangle_label": new JSPlot_Text({"origin": [80, 130], "text": "JSPlot_Rectangle"}),
    "circle_label": new JSPlot_Text({"origin": [300, 130], "text": "JSPlot_Circle"}),
    "ellipse_label": new JSPlot_Text({"origin": [500, 130], "text": "JSPlot_Ellipse"})
}, {});

canvas.renderToCanvas($("#tutorial_vector_shapes")[0]);
JS); ?>

    <p>
        An ellipse's <span class="code">major_axis</span> and <span class="code">minor_axis</span> are its radii
        along its longest and shortest directions, and its <span class="code">position_angle</span> is the angle of
        its long axis, in degrees clockwise from vertical. The canvas is sized automatically to fit everything on it,
        so only the positions of objects relative to one another matter.
    </p>

    <h4 id="vector_colors">Colors, outlines and stacking order</h4>

    <p>
        Shapes have a <span class="code">fillColor</span> for their interior, and a
        <span class="code">strokeColor</span> and <span class="code">strokeLineWidth</span> for their outline. Set a
        color to <span class="code">null</span> to leave out the fill or the outline. Colors are
        <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Color">
            <span class="code">JSPlot_Color</span></a>
        objects, and their fourth component sets their opacity, from 0 (transparent) to 1 (opaque).
    </p>

    <p>
        Where objects overlap, the one with the higher <span class="code">z_index</span> is drawn on top. Here, the
        three translucent circles are drawn above the grey square, because they have a higher
        <span class="code">z_index</span>:
    </p>

    <?php tutorial_example("tutorial_vector_colors", <<<'JS'
var canvas = new JSPlot_Canvas({
    "background": new JSPlot_Rectangle({
        "origin": [-140, -140],
        "width": 280,
        "height": 280,
        "fillColor": new JSPlot_Color(0.85, 0.85, 0.85, 1),
        "strokeColor": null
    }),
    "red": new JSPlot_Circle({
        "origin": [0, -40], "radius": 70, "z_index": 1, "strokeColor": null,
        "fillColor": new JSPlot_Color(1, 0, 0, 0.5)
    }),
    "green": new JSPlot_Circle({
        "origin": [-40, 30], "radius": 70, "z_index": 1, "strokeColor": null,
        "fillColor": new JSPlot_Color(0, 0.8, 0, 0.5)
    }),
    "blue": new JSPlot_Circle({
        "origin": [40, 30], "radius": 70, "z_index": 1, "strokeColor": null,
        "fillColor": new JSPlot_Color(0, 0, 1, 0.5)
    })
}, {});

canvas.renderToCanvas($("#tutorial_vector_colors")[0]);
JS); ?>

    <h4 id="vector_arrows_and_text">Arrows and text</h4>

    <p>
        A <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Arrow"><span class="code">JSPlot_Arrow</span></a> is drawn from its <span class="code">origin</span> to its
        <span class="code">target</span>. Its <span class="code">arrowType</span> chooses where the arrow heads go:
        <span class="code">"single"</span> (at the target), <span class="code">"back"</span> (at the origin),
        <span class="code">"double"</span> (at both ends) or <span class="code">"none"</span> (a plain line).
    </p>

    <p>
        A <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Text"><span class="code">JSPlot_Text</span></a> object's <span class="code">h_align</span> and
        <span class="code">v_align</span> settings control how the text sits relative to its origin. Its font is set
        with <span class="code">fontSize</span> (in pixels), <span class="code">fontFamily</span>,
        <span class="code">fontWeight</span> and <span class="code">fontStyle</span>:
    </p>

    <?php tutorial_example("tutorial_vector_arrows_and_text", <<<'JS'
var canvas = new JSPlot_Canvas({}, {});

var arrow_types = ["single", "back", "double", "none"];
for (var i = 0; i < arrow_types.length; i++) {
    canvas.addItem("arrow_" + i, new JSPlot_Arrow({
        "origin": [0, i * 50],
        "target": [200, i * 50],
        "arrowType": arrow_types[i],
        "strokeLineWidth": 2
    }));
    canvas.addItem("label_" + i, new JSPlot_Text({
        "origin": [220, i * 50],
        "text": 'arrowType: "' + arrow_types[i] + '"',
        "h_align": "left",
        "v_align": "center",
        "fontFamily": "monospace"
    }));
}

canvas.addItem("title", new JSPlot_Text({
    "origin": [0, -50],
    "text": "Arrow heads",
    "h_align": "left",
    "fontSize": 20,
    "fontWeight": "bold"
}));

canvas.renderToCanvas($("#tutorial_vector_arrows_and_text")[0]);
JS); ?>

    <h4 id="vector_with_graphs">Combining shapes with graphs</h4>

    <p>
        Vector graphics objects share the canvas with any graphs on it, and use the same pixel coordinates. A graph's
        <span class="code">origin</span> is the bottom-left corner of its plotting area, so objects can be placed
        relative to it. This example highlights a region of a graph with a translucent rectangle, and adds a caption:
    </p>

    <?php tutorial_example("tutorial_vector_with_graphs", <<<'JS'
var canvas = new JSPlot_Canvas({
    "my_graph": new JSPlot_Graph([
        new JSPlot_FunctionEvaluator("sin(x)", {}, [Math.sin]).evaluate_linear_raster(0, 10, 200, false)
    ], {
        "width": 600,
        "widthIncludesAxes": false,
        "aspect": 0.5
    }),
    "highlight": new JSPlot_Rectangle({
        "origin": [60, -300],
        "width": 120,
        "height": 300,
        "fillColor": new JSPlot_Color(1, 0.8, 0, 0.3),
        "strokeColor": null,
        "z_index": -1
    }),
    "caption": new JSPlot_Text({
        "origin": [120, -310],
        "text": "First peak",
        "v_align": "bottom"
    })
}, {});

canvas.renderToCanvas($("#tutorial_vector_with_graphs")[0]);
JS); ?>

    <p>
        For another example of these classes in use, see the
        <a href="<?php echo $const->server; ?>demos/demo_vector_graphics.php">vector graphics demo</a>.
    </p>

    <?php
}
