<?php

// api_jsplot_ellipse.php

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

function api_jsplot_ellipse($this_url)
{
    global $const;

    ?>

    <h5 id="JSPlot_Ellipse"><span class="code">JSPlot_Ellipse</span> class</h5>

    <p>
        Instances of the <span class="code">JSPlot_Ellipse</span> class can be used to add ellipses to the drawing
        canvas.
    </p>
    <p class="code">
        my_ellipse = new JSPlot_Ellipse(settings);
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
            <td class="code">strokeColor</td>
            <td>
                Any valid
                <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Color">
                    <span class="code">JSPlot_Color</span>
                </a> instance
            </td>
            <td>
                The color to stroke the outline of the ellipse
            </td>
        </tr>
        <tr>
            <td class="code">fillColor</td>
            <td>
                Any valid
                <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Color">
                    <span class="code">JSPlot_Color</span>
                </a> instance
            </td>
            <td>
                The color to fill the interior of the ellipse
            </td>
        </tr>
        <tr>
            <td class="code">strokeLineWidth</td>
            <td>Number</td>
            <td>The width of the line (pixels) to stroke around the outline of the ellipse</td>
        </tr>
        <tr>
            <td class="code">origin</td>
            <td>[Number, Number]</td>
            <td>The pixel coordinates of the center of the ellipse</td>
        </tr>
        <tr>
            <td class="code">major_axis</td>
            <td>Number</td>
            <td>The semi-major axis of the ellipse (half the length of the major axis), in pixels</td>
        </tr>
        <tr>
            <td class="code">minor_axis</td>
            <td>Number</td>
            <td>The semi-minor axis of the ellipse (half the length of the minor axis), in pixels</td>
        </tr>
        <tr>
            <td class="code">position_angle</td>
            <td>Number</td>
            <td>The position angle of the major axis of the ellipse, in degrees clockwise from vertical</td>
        </tr>
        <tr>
            <td class="code">z_index</td>
            <td>Number</td>
            <td>
                The stack order of the element on the canvas. An element with greater stack order is always in front of
                an element with a lower stack order.
            </td>
        </tr>
        </tbody>
    </table>

    <?php
}
