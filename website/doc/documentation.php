<?php

// documentation.php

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

$php_path = realpath(dirname(__FILE__)) . "/../php";
require_once $php_path . "/imports.php";
require_once $php_path . "/../doc/sections/contents.php";
require_once $php_path . "/../doc/sections/tutorial_plotting_canvas.php";

$pageInfo = [
    "pageTitle" => "JSPlot Documentation: The plotting canvas",
    "pageDescription" => "JSPlot - Documentation: The plotting canvas",
    "activeTab" => "documentation",
    "teaserImg" => null,
    "cssextra" => null,
    "includes" => [],
    "linkRSS" => null,
    "options" => []
];

$pageTemplate->header($pageInfo);

$this_url = "doc/documentation.php";
$sections = [
    ["including_jsplot", "Including JSPlot in a web page"],
    ["first_plot", "A first plot"],
    ["canvas_items", "Items on the canvas"],
    ["canvas_layout", "Size and layout"],
    ["canvas_export", "Exporting plots"],
];
contents_panel($this_url, $sections);

echo "<hr />";

echo "<h3 class='tutorial_title'>Introduction to the plotting canvas</h3>";

tutorial_plotting_canvas($this_url);

$pageTemplate->footer($pageInfo);
