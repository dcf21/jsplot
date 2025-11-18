<?php

// api_jsplot_color.php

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

function api_jsplot_color($this_url)
{
    global $const;

    ?>

    <h5 id="JSPlot_Color"><span class="code">JSPlot_Color</span> class</h5>

    <p>
        Instances of the <span class="code">JSPlot_Color</span> class are used to specify the colors to be used in
        plots and vector graphics. The constructor takes four parameters to specify the color and opacity (alpha),
        each of which should be between 0 and 1 inclusive:
    </p>
    <p class="code">
        my_color = new JSPlot_Color(red, green, blue, alpha);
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
            <td class="code">red</td>
            <td>
                Number (0&ndash;1)
            </td>
            <td>
                Red channel component
            </td>
        </tr>
        <tr>
            <td class="code">green</td>
            <td>
                Number (0&ndash;1)
            </td>
            <td>
                Green channel component
            </td>
        </tr>
        <tr>
            <td class="code">blue</td>
            <td>
                Number (0&ndash;1)
            </td>
            <td>
                Blue channel component
            </td>
        </tr>
        <tr>
            <td class="code">alpha</td>
            <td>
                Number (0&ndash;1)
            </td>
            <td>
                Alpha channel, from 0 (transparent) to 1 (fully opaque)
            </td>
        </tr>
        </tbody>
    </table>

    <?php
}
