<?php

// api_jsplot_label_text.php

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

function api_jsplot_label_text($this_url)
{
    global $const;

    ?>

    <h5 id="JSPlot_Label_Text"><span class="code">JSPlot_Label_Text</span> class</h5>

    <p>
        Instances of the <span class="code">JSPlot_Label_Text</span> class can be used to superimpose text labels on
        top of graphs. A list of annotations to superimpose over a graph should be passed as that graph's
        <a href="#annotations_setting"><span class="code">annotations</span></a> setting.
    </p>
    <p class="code">
        my_annotation = new JSPlot_Label_Text(settings);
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
                The horizontal axis along which the position of this text label is specified. Required. Pass one of the graph's own axes, for example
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
                The vertical axis along which the position of this text label is specified. Required. Pass one of the graph's own axes, for example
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
                The Z-axis along which the position of this text label is specified. Required, even on 2D graphs.
                Pass one of the graph's own axes, for example <span class="code">my_graph.axes['z1']</span>.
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
                The color of this text label.
            </td>
        </tr>
        <tr>
            <td class="code">fontFamily</td>
            <td>
                String
            </td>
            <td>
                The font family to use for this text label.
                Default: <span class="code">Arial,Helvetica,sans-serif</span>
            </td>
        </tr>
        <tr>
            <td class="code">fontSize</td>
            <td>
                Number
            </td>
            <td>
                The font size for this text label (pixels). Default: 13
            </td>
        </tr>
        <tr>
            <td class="code">fontStyle</td>
            <td>
                String
            </td>
            <td>
                The font style to use for this text label: either a blank string, or <span class="code">italic</span>
                Default: None.
            </td>
        </tr>
        <tr>
            <td class="code">fontWeight</td>
            <td>
                String
            </td>
            <td>
                The font weight to use for this text label: either a blank string, or <span class="code">bold</span>
                Default: None.
            </td>
        </tr>
        <tr>
            <td class="code">h_align</td>
            <td>
                String
            </td>
            <td>
                The horizontal alignment of this label, relative to the specified position.
                Options: <span class="code">left</span>, <span class="code">center</span>,
                <span class="code">right</span>.
                Default: <span class="code">center</span>.
            </td>
        </tr>
        <tr>
            <td class="code">position</td>
            <td>[Number, Number]</td>
            <td>
                The coordinates of the position of the label, measured against the selected axes. Two coordinates should
                be supplied on 2D graphs, and three coordinates on 3D graphs.
            </td>
        </tr>
        <tr>
            <td class="code">text</td>
            <td>
                String
            </td>
            <td>
                The text string to display.
            </td>
        </tr>
        <tr>
            <td class="code">v_align</td>
            <td>
                String
            </td>
            <td>
                The vertical alignment of this label, relative to the specified position.
                Options: <span class="code">top</span>, <span class="code">center</span>,
                <span class="code">bottom</span>.
                Default: <span class="code">center</span>.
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
