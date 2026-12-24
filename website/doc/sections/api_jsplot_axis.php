<?php

// api_jsplot_axis.php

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

function api_jsplot_axis($this_url)
{
    global $const;

    ?>

    <h5 id="JSPlot_Axis"><span class="code">JSPlot_Axis</span> class: API reference</h5>

    <p>
        Instances of the <span class="code">JSPlot_Axis</span> class are used to configure the axes associated with
        a graph. You should never normally need to instantiate this class yourself, since axes are already
        instantiated by the
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph">
            <span class="code">JSPlot_Graph</span>
        </a> class.
        However, you can configure the <a href="#JSPlot_Axis_settings">settings</a> associated with each axis
        by passing the <a href="<?php echo $const->server; ?>doc/documentation11.php#config_x1_axis">appropriate settings</a> to the
        <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph">
            <span class="code">JSPlot_Graph</span>
        </a> instance.
    </p>

    <p class="code">
        my_axis = new JSPlot_Axis(graph, axis_name, enabled, settings);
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
            <td class="code">graph</td>
            <td>
                <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph">
                    <span class="code">JSPlot_Graph</span>
                </a> instance
            </td>
            <td>
                <p>
                    The graph that this axis is to be associated with.
                </p>
            </td>
        </tr>
        <tr>
            <td class="code">axis_name</td>
            <td>
                String
            </td>
            <td>
                <p>
                    The name of this axis. Possibilities are
                    <span class="code">x1</span>, <span class="code">x2</span>,
                    <span class="code">y1</span>, <span class="code">y2</span>,
                    <span class="code">z1</span> or <span class="code">z2</span>.
                </p>
            </td>
        </tr>
        <tr>
            <td class="code">enabled</td>
            <td>
                Boolean
            </td>
            <td>
                <p>
                    Boolean flag indicating whether this axis is in use.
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

    <table class="bordered stripy api_ref" id="JSPlot_Axis_settings">
        <thead>
        <tr>
            <td>Field</td>
            <td>Allowed values</td>
            <td>Description</td>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td class="code">arrowType</td>
            <td>String</td>
            <td>
                String indicating the kinds of arrowhead to place on the axis. Options are:
                <span class="code">none</span> &ndash; No arrowhead (default),
                <span class="code">single</span> &ndash; An arrow on the upper end of the axis,
                <span class="code">back</span> &ndash; An arrow on the lower end of the axis,
                <span class="code">double</span> &ndash; An arrow on both ends of the axis.
            </td>
        </tr>
        <tr>
            <td class="code">atZero</td>
            <td>Boolean</td>
            <td>
                Not implemented.
            </td>
        </tr>
        <tr>
            <td class="code">dataMarginAbsolute</td>
            <td>Number</td>
            <td>
                Indicates that the range of the axis will include the specified margin around the outermost data
                points when set to autoscale. Default: 0.
            </td>
        </tr>
        <tr>
            <td class="code">dataMarginFraction</td>
            <td>Number</td>
            <td>
                Indicates that the range of the axis, when set to autoscale, will include an additional margin of
                the specified fraction of the full spread of the data, beyond the outermost data points. Default: 0.
            </td>
        </tr>
        <tr>
            <td class="code">dataRangeSigmaClip</td>
            <td>Number</td>
            <td>
                If non-null, then this setting indicates that the data on the axis will be sigma-clipped before the
                axis is auto-scaled to include the full range of the data points. That is, the mean and standard
                deviation of the data points plotted against the axis are calculated, and any points that are more
                than the specified number of standard deviations away from the mean are rejected. The axis is then
                autoscaled to show the remaining data points. This stops outlier points from being included in the
                autoscaled axis range. Default: null.
            </td>
        </tr>
        <tr>
            <td class="code">dataType</td>
            <td>String</td>
            <td>
                Indicates the type of data to be plotted along the axis &ndash; either
                <span class="code">numeric</span> or <span class="code">timestamp</span>.
                In the latter case, data should be supplied as (numeric) Unix timestamps, but will be rendered
                as dates and times.
            </td>
        </tr>
        <tr>
            <td class="code">enabled</td>
            <td>Boolean</td>
            <td>
                Boolean indicating whether this axis is in use.
            </td>
        </tr>
        <tr>
            <td class="code">label</td>
            <td>String</td>
            <td>
                The text label to write next to this axis.
            </td>
        </tr>
        <tr>
            <td class="code">labelRotate</td>
            <td>Number</td>
            <td>
                A rotation to apply to the label written next to this axis, in degrees, measured anticlockwise.
                The label is always kept the right way up, so rotations are effectively limited to a half turn.
                Default: 0
            </td>
        </tr>
        <tr>
            <td class="code">linkTo</td>
            <td>Array of two strings</td>
            <td>
                This setting is used to allow two axes &ndash; usually on different graphs, but on the same plotting
                canvas &ndash; to vary in lock-step. This is useful, for example, if two graphs are showing different
                data side-by-side, but need to have the same vertical scale. The first string in the array should be the
                name of the graph in the array of items in the canvas, and the second should be the name of the axis
                to link to within that graph. For an example, <a href="<?php echo $const->server; ?>demos/demo_linked_axes.php">see here</a>.
            </td>
        </tr>
        <tr>
            <td class="code">log</td>
            <td>Boolean</td>
            <td>
                Boolean indicating whether this axis is logarithmically spaced. Default: <span class="code">false</span>
            </td>
        </tr>
        <tr>
            <td class="code">min</td>
            <td>Number</td>
            <td>
                The lower-limit for the range of this axis. If left <span class="code">null</span>, the axis will
                automatically scale to fit the supplied data.
            </td>
        </tr>
        <tr>
            <td class="code">max</td>
            <td>Number</td>
            <td>
                The upper-limit for the range of this axis. If left <span class="code">null</span>, the axis will
                automatically scale to fit the supplied data.
            </td>
        </tr>
        <tr>
            <td class="code">mirror</td>
            <td>Boolean</td>
            <td>
                Boolean indicating whether this axis should be duplicated on the opposite side of the graph.
            </td>
        </tr>
        <tr>
            <td class="code">rangeReversed</td>
            <td>Boolean</td>
            <td>
                Boolean indicating whether this axis should have be flipped relative to its usual orientation, with
                higher values on the left/bottom of the axis. Default: <span class="code">false</span>
            </td>
        </tr>
        <tr>
            <td class="code">scrollEnabled</td>
            <td>Boolean</td>
            <td>
                Boolean indicating whether this axis should scroll when the user clicks and drags the graph (providing
                that the
                <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph_interactiveMode"><span class="code">interactiveMode</span></a>
                setting on the
                <a href="<?php echo $const->server; ?>doc/documentation11.php#JSPlot_Graph">
                    <span class="code">JSPlot_Graph</span>
                </a> instance
                is also set to <span class="code">pan</span>).
                Default: <span class="code">false</span>
            </td>
        </tr>
        <tr>
            <td class="code">scrollMin</td>
            <td>Number</td>
            <td>
                The lower-limit for the possible range of this axis, when being scrolled by the user. If left
                <span class="code">null</span>, the user will be able to scroll the axis indefinitely far to the left.
            </td>
        </tr>
        <tr>
            <td class="code">scrollMax</td>
            <td>Number</td>
            <td>
                The upper-limit for the possible range of this axis, when being scrolled by the user. If left
                <span class="code">null</span>, the user will be able to scroll the axis indefinitely far to the right.
            </td>
        </tr>
        <tr>
            <td class="code">scrollSpan</td>
            <td>Number</td>
            <td>
                The span of this axis, from left to right, when being panned by the user.
            </td>
        </tr>
        <tr>
            <td class="code">showLabels</td>
            <td>Boolean</td>
            <td>
                Boolean indicating whether this axis should have numerical labels placed along it.
                Default: <span class="code">true</span>
            </td>
        </tr>
        <tr>
            <td class="code">tickLabelRotation</td>
            <td>Number</td>
            <td>
                Specify an arbitrary rotation to apply to the tick labels written along this axis, in degrees,
                measured anticlockwise. For example, 90 makes the labels read upwards. Default: 0
            </td>
        </tr>
        <tr>
            <td class="code">ticksMinor</td>
            <td>Assocative array</td>
            <td>
                Configure the minor (small, unlabelled) tick markers placed along the axis. The allowed settings are
                <a href="#JSPlot_AxisTics">listed below</a>.
            </td>
        </tr>
        <tr>
            <td class="code">ticks</td>
            <td>Assocative array</td>
            <td>
                Configure the major (larger, labelled) tick markers placed along the axis. The allowed settings are
                <a href="#JSPlot_AxisTics">listed below</a>.
            </td>
        </tr>
        <tr>
            <td class="code">visible</td>
            <td>Boolean</td>
            <td>
                Boolean indicating whether this axis should be visible, or invisible.
                Default: <span class="code">true</span>
            </td>
        </tr>
        <tr>
            <td class="code">zoomEnabled</td>
            <td>Boolean</td>
            <td>
                Boolean indicating whether this axis should zoom when the user scrolls the scroll-wheel, or uses
                a pinch gesture on a touchscreen device. The scroll-wheel zooms around the centre of the axis, while
                pinch gestures zoom around the point between the user's fingers.
                Default: <span class="code">false</span>
            </td>
        </tr>
        </tbody>
    </table>

    <?php
}
