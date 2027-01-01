<?php

// api_jsplot_axistics.php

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

function api_jsplot_axistics($this_url)
{
    global $const;

    ?>

    <h5 id="JSPlot_AxisTics"><span class="code">JSPlot_AxisTics</span> class</h5>

    <p>
        The following configuration parameters can be passed in an associative array to the
        <span class="code">ticks</span> and <span class="code">ticksMinor</span> settings of
        <a href="<?php echo $const->server; ?>doc/documentation12.php#JSPlot_Axis">
            <span class="code">JSPlot_Axis</span>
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
                The numerical value at which to place the leftmost tick along the axis. This is only used if
                <span class="code">tickStep</span> is also set. If not set, ticks are placed at multiples (linear axes) or
                powers (logarithmic axes) of <span class="code">tickStep</span>.
            </td>
        </tr>
        <tr>
            <td class="code">tickMax</td>
            <td>Number</td>
            <td>
                The numerical value at which to place the rightmost tick along the axis. This is only used if
                <span class="code">tickStep</span> is also set. No ticks are placed beyond this value. If not set, ticks
                continue to the end of the axis.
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
