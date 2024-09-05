<?php

// contents.php

// -------------------------------------------------
// Copyright 2020-2024 Dominic Ford.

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

function contents_panel($this_url)
{

    ?>

    <div>
        <div style="float: left;">
            <h3>Tutorial</h3>
            <ol>
                <li><?php utils::link($this_url, "doc/documentation.php", "The plotting canvas"); ?></li>
                <li><?php utils::link($this_url, "doc/documentation02.php", "Plotting data"); ?></li>
                <li><?php utils::link($this_url, "doc/documentation03.php", "Graph plotting styles"); ?></li>
                <li><?php utils::link($this_url, "doc/documentation04.php", "Plotting functions"); ?></li>
                <li><?php utils::link($this_url, "doc/documentation05.php", "Vector graphics"); ?></li>
            </ol>
        </div>
        <div style="float: left;">
            <h3>API reference</h3>
            <ol>
                <li><?php utils::link($this_url, "doc/documentation10.php", "The plotting canvas"); ?></li>
                <li><?php utils::link($this_url, "doc/documentation11.php", "Plotting graphs"); ?></li>
                <li><?php utils::link($this_url, "doc/documentation12.php", "Graph axis options"); ?></li>
                <li><?php utils::link($this_url, "doc/documentation13.php", "Graph plotting styles"); ?></li>
                <li><?php utils::link($this_url, "doc/documentation14.php", "Plotting functions"); ?></li>
                <li><?php utils::link($this_url, "doc/documentation15.php", "Vector graphics objects"); ?></li>
            </ol>
        </div>
    </div>

    <div style="clear: both;"></div>

    <?php
}
