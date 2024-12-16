<?php

// api_jsplot_text.php

// -------------------------------------------------
// Copyright 2020-2025 Dominic Ford.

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

function api_jsplot_text($this_url)
{
    global $const;

    ?>

    <h5 id="JSPlot_Text"><span class="code">JSPlot_Text</span> class</h5>

    <p>
        Instances of the <span class="code">JSPlot_Text</span> class can be used to add text labels to the
        drawing canvas.
    </p>
    <p class="code">
        my_label = new JSPlot_Text(settings);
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
            <td class="code">color</td>
            <td>
                Any valid
                <a href="<?php echo $const->server; ?>doc/documentation15.php#JSPlot_Color">
                    <span class="code">JSPlot_Color</span>
                </a> instance
            </td>
            <td>
                The color of the text
            </td>
        </tr>
        <tr>
            <td class="code">fontSize</td>
            <td>
                Number
            </td>
            <td>
                The font size for the text (pixels)
            </td>
        </tr>
        <tr>
            <td class="code">fontFamily</td>
            <td>String</td>
            <td>The name of the CSS font family to use</td>
        </tr>
        <tr>
            <td class="code">fontStyle</td>
            <td>String</td>
            <td>
                Allowed options:
                <br/>
                "" &ndash; Normal text
                <br/>
                "<span class="code">italic</span>" &ndash; Italic text
            </td>
        </tr>
        <tr>
            <td class="code">fontWeight</td>
            <td>String</td>
            <td>
                Allowed options:
                <br/>
                "" &ndash; Normal text
                <br/>
                "<span class="code">bold</span>" &ndash; Bold text
            </td>
        </tr>
        <tr>
            <td class="code">h_align</td>
            <td>String</td>
            <td>
                The horizontal alignment of the text relative to the anchor point. Allowed options:
                <br/>
                <span class="code">left</span> &ndash; Left alignment
                <br/>
                <span class="code">center</span> &ndash; Center alignment
                <br/>
                <span class="code">right</span> &ndash; Right alignment
            </td>
        </tr>
        <tr>
            <td class="code">v_align</td>
            <td>String</td>
            <td>
                The vertical alignment of the text relative to the anchor point. Allowed options:
                <br/>
                <span class="code">top</span> &ndash; Top alignment
                <br/>
                <span class="code">middle</span> &ndash; Central alignment
                <br/>
                <span class="code">bottom</span> &ndash; Bottom alignment
            </td>
        </tr>
        <tr>
            <td class="code">origin</td>
            <td>[Number, Number]</td>
            <td>The pixel coordinates of the anchor point for the text</td>
        </tr>
        <tr>
            <td class="code">text</td>
            <td>String</td>
            <td>The text string to be rendered</td>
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
