<?php

// documentation04.php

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

$php_path = realpath(dirname(__FILE__)) . "/../php";
require_once $php_path . "/imports.php";
require_once $php_path . "/../doc/sections/contents.php";
require_once $php_path . "/../doc/sections/tutorial_plotting_functions.php";

$pageInfo = [
    "pageTitle" => "JSPlot Documentation: Plotting functions",
    "pageDescription" => "JSPlot - Documentation: Plotting functions",
    "activeTab" => "documentation",
    "teaserImg" => null,
    "cssextra" => null,
    "includes" => [],
    "linkRSS" => null,
    "options" => []
];

$pageTemplate->header($pageInfo);

$this_url = "doc/documentation04.php";
$sections = [
    ["function_evaluator", "Evaluating a function"],
    ["function_auto_update", "Re-evaluating functions as the graph moves"],
    ["function_columns", "Functions which make several columns of data"],
    ["function_log_axes", "Functions on logarithmic axes"],
    ["function_surfaces", "Surfaces"],
];
contents_panel($this_url, $sections);

echo "<hr />";

echo "<h3 class='tutorial_title'>Introduction to the function evaluator class</h3>";

tutorial_plotting_functions($this_url);

$pageTemplate->footer($pageInfo);
