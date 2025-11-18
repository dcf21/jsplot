<?php

// api_jsplot_axistics.php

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

function api_jsplot_axistics($this_url)
{
    global $const;

    ?>

    <h5 id="JSPlot_AxisTics"><span class="code">JSPlot_AxisTics</span> class</h5>

    <p>
        The following configuration parameters can be passed in an associative array to the
        <span class="code">ticks</span> and <span class="code">ticksMinor</span> settings of
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph">
            <span class="code">JSPlot_Graph</span>
        </a> instances:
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
            <td class="code">ticDir</td>
            <td>String</td>
            <td>
                Not implemented
            </td>
        </tr>
        <tr>
            <td class="code">tickList</td>
            <td>Array of [Number, String]</td>
            <td>
                An array of manually-placed ticks to render along this axis. Each tick is specified by an array
                containing the numerical position of the tick, followed by the label to place next to that tick.
                Set to <span class="code">null</span> (default) to enabled automatic tick placement.
            </td>
        </tr>
        <tr>
            <td class="code">tickMin</td>
            <td>Number</td>
            <td>
                The numerical value at which to place the leftmost tick along the axis.
                Set to <span class="code">null</span> (default) to enabled automatic tick placement.
            </td>
        </tr>
        <tr>
            <td class="code">tickMax</td>
            <td>Number</td>
            <td>
                The numerical value at which to place the rightmost tick along the axis.
                Set to <span class="code">null</span> (default) to enabled automatic tick placement.
            </td>
        </tr>
        <tr>
            <td class="code">tickStep</td>
            <td>Number</td>
            <td>
                The numerical spacing of the ticks along the axis. This should either be a linear spacing (linear axes)
                or a multiplicative spacing (logarithmic axes).
                Set to <span class="code">null</span> (default) to enabled automatic tick placement.
            </td>
        </tr>
        </tbody>
    </table>

    <?php
}
