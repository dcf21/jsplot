<?php

// api_jsplot_canvas.php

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

$php_path = realpath(dirname(__FILE__)) . "/../../php";
require_once $php_path . "/imports.php";

function api_jsplot_canvas($this_url)
{
    global $const;

    ?>

    <h5 id="JSPlot_Canvas"><span class="code">JSPlot_Canvas</span> class: API reference</h5>

    <p>
        Instances of the <span class="code">JSPlot_Canvas</span> class are used to create a new drawing canvas onto
        which to add charts and other vector graphics objects. Once a new canvas has been populated, call the
        <span class="code">renderToCanvas</span> method to render its contents into an HTML element on the
        page, such as a <span class="code">&lt;div&gt;</span>. Alternatively, the <span class="code">renderToPNG</span>
        and <span class="code">renderToSVG</span> methods render the canvas to PNG and SVG files respectively.
    </p>

    <p class="code">
        my_canvas = new JSPlot_Canvas(list_of_objects, settings);
    </p>

    <table class="bordered stripy api_ref">
        <thead>
        <tr>
            <td>Argument</td>
            <td>Allowed values</td>
            <td>Description</td>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td class="code">list_of_objects</td>
            <td>
                Associative array
            </td>
            <td>
                <p>
                    An associative array of items to put on the canvas. These should be instances of the
                    <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph">
                        <span class="code">JSPlot_Graph</span>
                    </a>,
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Arrow">
                        <span class="code">JSPlot_Arrow</span>
                    </a>,
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Circle">
                        <span class="code">JSPlot_Circle</span>
                    </a>,
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Ellipse">
                        <span class="code">JSPlot_Ellipse</span>
                    </a>,
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Rectangle">
                        <span class="code">JSPlot_Rectangle</span>
                    </a> or
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Text">
                        <span class="code">JSPlot_Text</span></a> classes.
                </p>
                <p>
                    The key associated with each member of the associated array may subsequently be used to remove
                    that item from the canvas, using the <span class="code">JSPlot_Canvas</span> instance's
                    <span class="code">removeItem</span> method. Additional items can be added to the canvas
                    using the <span class="code">addItem</span> method.
                </p>
            </td>
        </tr>
        <tr>
            <td class="code">settings</td>
            <td>
                Associative array
            </td>
            <td>
                An associative array of configuration options. Allowed key values are listed below.
            </td>
        </tr>
        </tbody>
    </table>

    <p>
        Allowed configuration parameters within the <span class="code">settings</span> array are as follows:
    </p>

    <table class="bordered stripy api_ref">
        <thead>
        <tr>
            <td>Field</td>
            <td>Allowed values</td>
            <td>Description</td>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td class="code">allow_export_png</td>
            <td>
                boolean
            </td>
            <td>
                Choose whether a button should appear beneath the plot, inviting the user to download a PNG copy of the
                canvas.
            </td>
        </tr>
        <tr>
            <td class="code">allow_export_svg</td>
            <td>
                boolean
            </td>
            <td>
                Choose whether a button should appear beneath the plot, inviting the user to download a SVG copy of the
                canvas.
            </td>
        </tr>
        <tr>
            <td class="code">allow_export_csv</td>
            <td>
                boolean
            </td>
            <td>
                Choose whether a button should appear beneath the plot, inviting the user to download a copy of the data
                plotted on all of the graphs on the canvas, in CSV format.
            </td>
        </tr>
        </tbody>
    </table>

    <p>
        Once instantiated, a <span class="code">JSPlot_Canvas</span> instance offers the following methods:
    </p>

    <table class="bordered stripy api_ref">
        <thead>
        <tr>
            <td>Method</td>
            <td>Arguments</td>
            <td>Description</td>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td class="code">configure</td>
            <td>
                <span class="code">settings</span> (associative array)
            </td>
            <td>
                Update the settings for this canvas. <span class="code">settings</span> should be an associative
                array, with the same keys as listed above.
            </td>
        </tr>
        <tr>
            <td class="code">renderToCanvas</td>
            <td>
                <span class="code">target_element</span> (HTML container element, e.g. a
                <span class="code">&lt;div&gt;</span>)
            </td>
            <td>
                Render the drawing canvas into the target element. The existing contents of the target element are
                replaced with a new HTML5 <span class="code">&lt;canvas&gt;</span> element, followed by any export
                buttons enabled in the settings. The width of the target element sets the page width used to lay
                out the graphs, and the HTML5 canvas is resized to accommodate the objects on the JSPlot canvas.
                The plot is re-rendered automatically whenever the browser window is resized. If any data sets have
                <a href="<?php echo $const->server; ?>doc/documentation11.php#hoverText"><span class="code">hoverText</span></a>
                or
                <a href="<?php echo $const->server; ?>doc/documentation11.php#doubleClickAction"><span class="code">doubleClickAction</span></a>
                settings, then their data points respond to the mouse.
            </td>
        </tr>
        <tr>
            <td class="code">addItem</td>
            <td>
                <span class="code">name</span> (string)
                <br/>
                <span class="code">item</span> (canvas object)
            </td>
            <td>
                <p>
                    Add an object to the drawing canvas. The <span class="code">name</span> should be a unique string
                    which can be used to subsequently remove the item by calling the
                    <span class="code">removeItem</span> method on the <span class="code">JSPlot_Canvas</span>
                    instance.
                </p>
                <p>
                    The <span class="code">item</span> argument should be an instance of the
                    <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph">
                        <span class="code">JSPlot_Graph</span>
                    </a>,
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Arrow">
                        <span class="code">JSPlot_Arrow</span>
                    </a>,
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Circle">
                        <span class="code">JSPlot_Circle</span>
                    </a>,
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Ellipse">
                        <span class="code">JSPlot_Ellipse</span>
                    </a>,
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Rectangle">
                        <span class="code">JSPlot_Rectangle</span>
                    </a> or
                    <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Text">
                        <span class="code">JSPlot_Text</span>
                    </a> classes.
                </p>
            </td>
        </tr>
        <tr>
            <td class="code">removeItem</td>
            <td>
                <span class="code">name</span> (string)
            </td>
            <td>
                Remove a named object from the drawing canvas.
            </td>
        </tr>
        <tr>
            <td class="code">renderToPNG</td>
            <td>
                <span class="code">page_width</span> (number)
            </td>
            <td>
                Render the contents of the canvas to a PNG file, and open a new browser window showing that PNG
                image. (In Internet Explorer, the PNG file is downloaded instead.) If specified, the argument <span class="code">page_width</span> should indicate
                the width of the PNG file in pixels.
            </td>
        </tr>
        <tr>
            <td class="code">renderToSVG</td>
            <td>
                <span class="code">page_width</span> (number)
            </td>
            <td>
                Render the contents of the canvas to a SVG file, and return the contents of the SVG file as a string.
                If specified, the argument <span class="code">page_width</span> should indicate
                the width of the SVG file in pixels.
            </td>
        </tr>
        <tr>
            <td class="code">renderToCSV</td>
            <td>
                None
            </td>
            <td>
                Render the data shown on all of the graphs on the canvas into CSV, and return the contents of that
                CSV file as a string. Each graph's title, and each dataset's title, is written on its own line above
                the data it labels.
            </td>
        </tr>
        </tbody>
    </table>


    </p>

    <?php
}
