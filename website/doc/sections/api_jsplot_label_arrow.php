<?php

// api_jsplot_label_arrow.php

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

function api_jsplot_label_arrow($this_url)
{
    global $const;

    ?>

    <h5 id="JSPlot_Label_Arrow"><span class="code">JSPlot_Label_Arrow</span> class</h5>

    <p>
        Instances of the <span class="code">JSPlot_Label_Arrow</span> class can be used to superimpose arrows on top of
        graphs. A list of annotations to superimpose over a graph should be passed as that graph's
        <a href="#annotations_setting"><span class="code">annotations</span></a> setting.
    </p>
    <p class="code">
        my_annotation = new JSPlot_Label_Arrow(settings);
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
            <td class="code">axis_x</td>
            <td>
                Any valid
                <a href="<?php echo $const->server; ?>doc/documentation12.php#JSPlot_Axis">
                    <span class="code">JSPlot_Axis</span>
                </a> instance
            </td>
            <td>
                The horizontal axis along which the position of this arrow is specified. Required. Pass one of the graph's own axes, for example
                <span class="code">my_graph.axes['x1']</span>.
            </td>
        </tr>
        <tr>
            <td class="code">axis_y</td>
            <td>
                Any valid
                <a href="<?php echo $const->server; ?>doc/documentation12.php#JSPlot_Axis">
                    <span class="code">JSPlot_Axis</span>
                </a> instance
            </td>
            <td>
                The vertical axis along which the position of this arrow is specified. Required. Pass one of the graph's own axes, for example
                <span class="code">my_graph.axes['y1']</span>.
            </td>
        </tr>
        <tr>
            <td class="code">axis_z</td>
            <td>
                Any valid
                <a href="<?php echo $const->server; ?>doc/documentation12.php#JSPlot_Axis">
                    <span class="code">JSPlot_Axis</span>
                </a> instance
            </td>
            <td>
                The Z-axis along which the position of this arrow is specified. Required, even on 2D graphs.
                Pass one of the graph's own axes, for example <span class="code">my_graph.axes['z1']</span>.
            </td>
        </tr>
        <tr>
            <td class="code">arrowType</td>
            <td>
                string
            </td>
            <td>
                Allowed values:
                <br/>
                <span class="code">single</span> &ndash; A single-headed arrow
                <br/>
                <span class="code">double</span> &ndash; A double-headed bi-directional arrow
                <br/>
                <span class="code">back</span> &ndash; A single-headed arrow pointing backwards
                <br/>
                <span class="code">none</span> &ndash; A line with no arrow head
            </td>
        </tr>
        <tr>
            <td class="code">color</td>
            <td>
                Any valid
                <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Color">
                    <span class="code">JSPlot_Color</span>
                </a> instance
            </td>
            <td>
                The color of this arrow.
            </td>
        </tr>
        <tr>
            <td class="code">strokeLineWidth</td>
            <td>
                Number
            </td>
            <td>
                The width of line to use when drawing this arrow. Default: 1
            </td>
        </tr>
        <tr>
            <td class="code">origin</td>
            <td>[Number, Number]</td>
            <td>
                The coordinates of the start of the arrow, measured against the selected axes. Two coordinates should
                be supplied on 2D graphs, and three coordinates on 3D graphs.
            </td>
        </tr>
        <tr>
            <td class="code">target</td>
            <td>[Number, Number]</td>
            <td>
                The coordinates of the end of the arrow, measured against the selected axes. Two coordinates should
                be supplied on 2D graphs, and three coordinates on 3D graphs.
            </td>
        </tr>
        <tr>
            <td class="code">z_index</td>
            <td>Number</td>
            <td>
                The stack order of the items to be superimposed over this graph. An element with greater stack order
                is always in front of an element with a lower stack order.
            </td>
        </tr>
        </tbody>
    </table>

    <?php
}
